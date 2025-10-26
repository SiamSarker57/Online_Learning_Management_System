const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = 'your-secret-key-here'; // In production, use environment variable

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// Database initialization
const db = new sqlite3.Database(':memory:');

// Initialize database tables
db.serialize(() => {
    // Users table
    db.run(`CREATE TABLE users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // Courses table
    db.run(`CREATE TABLE courses (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        description TEXT,
        duration TEXT,
        level TEXT,
        image TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // Enrollments table
    db.run(`CREATE TABLE enrollments (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER,
        course_id INTEGER,
        progress INTEGER DEFAULT 0,
        enrolled_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY(user_id) REFERENCES users(id),
        FOREIGN KEY(course_id) REFERENCES courses(id)
    )`);

    // Insert sample courses
    const sampleCourses = [
        ['Web Development Fundamentals', 'Learn the basics of HTML, CSS, and JavaScript', '8 weeks', 'Beginner', 'web-dev'],
        ['Advanced JavaScript', 'Master modern JavaScript concepts and frameworks', '10 weeks', 'Intermediate', 'js-advanced'],
        ['Node.js Backend Development', 'Build scalable server-side applications with Node.js', '12 weeks', 'Advanced', 'nodejs'],
        ['React Masterclass', 'Learn React with hooks, context, and advanced patterns', '10 weeks', 'Intermediate', 'react'],
        ['Database Design', 'Learn SQL and database design principles', '6 weeks', 'Beginner', 'database']
    ];

    const stmt = db.prepare("INSERT INTO courses (title, description, duration, level, image) VALUES (?, ?, ?, ?, ?)");
    sampleCourses.forEach(course => {
        stmt.run(course);
    });
    stmt.finalize();

    // Insert a sample user (password: password123)
    const hashedPassword = bcrypt.hashSync('password123', 10);
    db.run("INSERT INTO users (name, email, password) VALUES (?, ?, ?)", 
        ['John Doe', 'john@example.com', hashedPassword]);
});

// Authentication middleware
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ message: 'Access token required' });
    }

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({ message: 'Invalid token' });
        }
        req.user = user;
        next();
    });
};

// Routes

// Auth routes
app.post('/api/auth/register', async (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({ message: 'All fields are required' });
    }

    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        
        db.run("INSERT INTO users (name, email, password) VALUES (?, ?, ?)", 
            [name, email, hashedPassword], 
            function(err) {
                if (err) {
                    if (err.message.includes('UNIQUE constraint failed')) {
                        return res.status(400).json({ message: 'Email already exists' });
                    }
                    return res.status(500).json({ message: 'Database error' });
                }

                const token = jwt.sign(
                    { id: this.lastID, email, name }, 
                    JWT_SECRET, 
                    { expiresIn: '24h' }
                );

                res.status(201).json({
                    message: 'User created successfully',
                    token,
                    user: { id: this.lastID, name, email }
                });
            });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required' });
    }

    db.get("SELECT * FROM users WHERE email = ?", [email], async (err, user) => {
        if (err) {
            return res.status(500).json({ message: 'Database error' });
        }

        if (!user) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        try {
            const isValid = await bcrypt.compare(password, user.password);
            if (!isValid) {
                return res.status(401).json({ message: 'Invalid credentials' });
            }

            const token = jwt.sign(
                { id: user.id, email: user.email, name: user.name }, 
                JWT_SECRET, 
                { expiresIn: '24h' }
            );

            res.json({
                message: 'Login successful',
                token,
                user: { id: user.id, name: user.name, email: user.email }
            });
        } catch (error) {
            res.status(500).json({ message: 'Server error' });
        }
    });
});

app.get('/api/auth/verify', authenticateToken, (req, res) => {
    db.get("SELECT id, name, email FROM users WHERE id = ?", [req.user.id], (err, user) => {
        if (err || !user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.json(user);
    });
});

// Courses routes
app.get('/api/courses', (req, res) => {
    db.all("SELECT * FROM courses", (err, rows) => {
        if (err) {
            return res.status(500).json({ message: 'Database error' });
        }
        res.json(rows);
    });
});

app.post('/api/courses/enroll', authenticateToken, (req, res) => {
    const { courseId } = req.body;

    if (!courseId) {
        return res.status(400).json({ message: 'Course ID is required' });
    }

    // Check if already enrolled
    db.get("SELECT * FROM enrollments WHERE user_id = ? AND course_id = ?", 
        [req.user.id, courseId], (err, enrollment) => {
            if (err) {
                return res.status(500).json({ message: 'Database error' });
            }

            if (enrollment) {
                return res.status(400).json({ message: 'Already enrolled in this course' });
            }

            // Enroll the user
            db.run("INSERT INTO enrollments (user_id, course_id) VALUES (?, ?)", 
                [req.user.id, courseId], function(err) {
                    if (err) {
                        return res.status(500).json({ message: 'Database error' });
                    }
                    res.json({ message: 'Successfully enrolled in the course' });
                });
        });
});

app.get('/api/user/courses', authenticateToken, (req, res) => {
    const query = `
        SELECT c.*, e.progress 
        FROM courses c 
        JOIN enrollments e ON c.id = e.course_id 
        WHERE e.user_id = ?
    `;
    
    db.all(query, [req.user.id], (err, rows) => {
        if (err) {
            return res.status(500).json({ message: 'Database error' });
        }
        res.json(rows);
    });
});

// Serve frontend
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Visit: http://localhost:${PORT}`);
});

module.exports = app;