// // class LearningManagementSystem {
// //     constructor() {
// //         this.currentUser = null;
// //         this.courses = [];
// //         this.init();
// //     }

 

// //     init() {
// //         this.setupEventListeners();
// //         this.loadCourses();
// //         this.checkAuthStatus();
// //         this.showSection('dashboard');
// //     }

// //     setupEventListeners() {
// //         // Navigation
// //         document.querySelectorAll('.nav-link').forEach(link => {
// //             link.addEventListener('click', (e) => {
// //                 e.preventDefault();
// //                 const section = e.target.getAttribute('href').substring(1);
// //                 this.showSection(section);
// //             });
// //         });

// //         // Auth buttons
// //         document.getElementById('loginBtn').addEventListener('click', () => {
// //             this.showModal('loginModal');
// //         });

// //         document.getElementById('registerBtn').addEventListener('click', () => {
// //             this.showModal('registerModal');
// //         });

// //         // Modal close buttons
// //         document.querySelectorAll('.close').forEach(closeBtn => {
// //             closeBtn.addEventListener('click', (e) => {
// //                 e.target.closest('.modal').style.display = 'none';
// //             });
// //         });

// //         // Forms
// //         document.getElementById('loginForm').addEventListener('submit', (e) => {
// //             e.preventDefault();
// //             this.handleLogin(e.target);
// //         });

// //         document.getElementById('registerForm').addEventListener('submit', (e) => {
// //             e.preventDefault();
// //             this.handleRegister(e.target);
// //         });

// //         // Edit profile
// //         document.getElementById('editProfileBtn').addEventListener('click', () => {
// //             this.editProfile();
// //         });
// //     }

// //     showSection(sectionName) {
// //         // Hide all sections
// //         document.querySelectorAll('.section').forEach(section => {
// //             section.classList.remove('active');
// //         });

// //         // Show target section
// //         document.getElementById(sectionName).classList.add('active');

// //         // Update navigation
// //         document.querySelectorAll('.nav-link').forEach(link => {
// //             link.classList.remove('active');
// //             if (link.getAttribute('href') === `#${sectionName}`) {
// //                 link.classList.add('active');
// //             }
// //         });

// //         // Load section-specific content
// //         this.loadSectionContent(sectionName);
// //     }

// //     showModal(modalId) {
// //         document.getElementById(modalId).style.display = 'block';
// //     }

// //     hideModal(modalId) {
// //         document.getElementById(modalId).style.display = 'none';
// //     }

// //     async handleLogin(form) {
// //         const formData = new FormData(form);
// //         const credentials = {
// //             email: formData.get('email') || form.querySelector('input[type="email"]').value,
// //             password: formData.get('password') || form.querySelector('input[type="password"]').value
// //         };

// //         try {
// //             const response = await fetch('/api/auth/login', {
// //                 method: 'POST',
// //                 headers: {
// //                     'Content-Type': 'application/json',
// //                 },
// //                 body: JSON.stringify(credentials)
// //             });

// //             const data = await response.json();

// //             if (response.ok) {
// //                 this.currentUser = data.user;
// //                 localStorage.setItem('token', data.token);
// //                 this.updateUI();
// //                 this.hideModal('loginModal');
// //                 form.reset();
// //             } else {
// //                 alert(data.message || 'Login failed');
// //             }
// //         } catch (error) {
// //             console.error('Login error:', error);
// //             alert('Login failed. Please try again.');
// //         }
// //     }

// //     async handleRegister(form) {
// //         const formData = new FormData(form);
// //         const userData = {
// //             name: formData.get('name') || form.querySelector('input[type="text"]').value,
// //             email: formData.get('email') || form.querySelector('input[type="email"]').value,
// //             password: formData.get('password') || form.querySelector('input[type="password"]').value
// //         };

// //         try {
// //             const response = await fetch('/api/auth/register', {
// //                 method: 'POST',
// //                 headers: {
// //                     'Content-Type': 'application/json',
// //                 },
// //                 body: JSON.stringify(userData)
// //             });

// //             const data = await response.json();

// //             if (response.ok) {
// //                 alert('Registration successful! Please login.');
// //                 this.hideModal('registerModal');
// //                 form.reset();
// //                 this.showModal('loginModal');
// //             } else {
// //                 alert(data.message || 'Registration failed');
// //             }
// //         } catch (error) {
// //             console.error('Registration error:', error);
// //             alert('Registration failed. Please try again.');
// //         }
// //     }

// //     checkAuthStatus() {
// //         const token = localStorage.getItem('token');
// //         if (token) {
// //             // Verify token with backend
// //             this.verifyToken(token);
// //         }
// //     }

// //     async verifyToken(token) {
// //         try {
// //             const response = await fetch('/api/auth/verify', {
// //                 headers: {
// //                     'Authorization': `Bearer ${token}`
// //                 }
// //             });

// //             if (response.ok) {
// //                 const user = await response.json();
// //                 this.currentUser = user;
// //                 this.updateUI();
// //             } else {
// //                 localStorage.removeItem('token');
// //             }
// //         } catch (error) {
// //             console.error('Token verification failed:', error);
// //             localStorage.removeItem('token');
// //         }
// //     }

// //     updateUI() {
// //         const navAuth = document.querySelector('.nav-auth');
// //         if (this.currentUser) {
// //             navAuth.innerHTML = `
// //                 <span>Welcome, ${this.currentUser.name}</span>
// //                 <button id="logoutBtn" class="btn btn-outline">Logout</button>
// //             `;
// //             document.getElementById('logoutBtn').addEventListener('click', () => {
// //                 this.logout();
// //             });
// //         } else {
// //             navAuth.innerHTML = `
// //                 <button id="loginBtn" class="btn btn-outline">Login</button>
// //                 <button id="registerBtn" class="btn btn-primary">Register</button>
// //             `;
// //             // Re-attach event listeners
// //             document.getElementById('loginBtn').addEventListener('click', () => {
// //                 this.showModal('loginModal');
// //             });
// //             document.getElementById('registerBtn').addEventListener('click', () => {
// //                 this.showModal('registerModal');
// //             });
// //         }
// //     }

// //     logout() {
// //         this.currentUser = null;
// //         localStorage.removeItem('token');
// //         this.updateUI();
// //         this.showSection('dashboard');
// //     }

// //     async loadCourses() {
// //         try {
// //             const response = await fetch('/api/courses');
// //             if (response.ok) {
// //                 this.courses = await response.json();
// //                 this.renderCourses();
// //             }
// //         } catch (error) {
// //             console.error('Failed to load courses:', error);
// //             // Fallback to sample data
// //             this.courses = this.getSampleCourses();
// //             this.renderCourses();
// //         }
// //     }

// //     getSampleCourses() {
// //         return [
// //             {
// //                 id: 1,
// //                 title: "Web Development Fundamentals",
// //                 description: "Learn the basics of HTML, CSS, and JavaScript",
// //                 duration: "8 weeks",
// //                 level: "Beginner",
// //                 image: "web-dev"
// //             },
// //             {
// //                 id: 2,
// //                 title: "Advanced JavaScript",
// //                 description: "Master modern JavaScript concepts and frameworks",
// //                 duration: "10 weeks",
// //                 level: "Intermediate",
// //                 image: "js-advanced"
// //             },
// //             {
// //                 id: 3,
// //                 title: "Node.js Backend Development",
// //                 description: "Build scalable server-side applications with Node.js",
// //                 duration: "12 weeks",
// //                 level: "Advanced",
// //                 image: "nodejs"
// //             }
// //         ];
// //     }

// //     renderCourses() {
// //         const coursesGrid = document.getElementById('coursesGrid');
// //         coursesGrid.innerHTML = this.courses.map(course => `
// //             <div class="course-card">
// //                 <div class="course-image">${course.image}</div>
// //                 <div class="course-content">
// //                     <h3 class="course-title">${course.title}</h3>
// //                     <p class="course-description">${course.description}</p>
// //                     <div class="course-meta">
// //                         <span class="course-duration">${course.duration}</span>
// //                         <span class="course-level">${course.level}</span>
// //                     </div>
// //                     <button class="btn btn-primary" onclick="lms.enrollCourse(${course.id})">
// //                         Enroll Now
// //                     </button>
// //                 </div>
// //             </div>
// //         `).join('');
// //     }

// //     async enrollCourse(courseId) {
// //         if (!this.currentUser) {
// //             alert('Please login to enroll in courses');
// //             this.showModal('loginModal');
// //             return;
// //         }

// //         try {
// //             const response = await fetch('/api/courses/enroll', {
// //                 method: 'POST',
// //                 headers: {
// //                     'Content-Type': 'application/json',
// //                     'Authorization': `Bearer ${localStorage.getItem('token')}`
// //                 },
// //                 body: JSON.stringify({ courseId })
// //             });

// //             if (response.ok) {
// //                 alert('Successfully enrolled in the course!');
// //                 this.loadSectionContent('dashboard');
// //             } else {
// //                 alert('Enrollment failed. Please try again.');
// //             }
// //         } catch (error) {
// //             console.error('Enrollment error:', error);
// //             alert('Enrollment failed. Please try again.');
// //         }
// //     }

// //     loadSectionContent(sectionName) {
// //         switch (sectionName) {
// //             case 'dashboard':
// //                 this.loadDashboard();
// //                 break;
// //             case 'courses':
// //                 this.renderCourses();
// //                 break;
// //             case 'progress':
// //                 this.loadProgress();
// //                 break;
// //             case 'profile':
// //                 this.loadProfile();
// //                 break;
// //         }
// //     }

// //     loadDashboard() {
// //         // Load enrolled courses
// //         const enrolledCourses = document.getElementById('enrolledCourses');
// //         enrolledCourses.innerHTML = this.currentUser ? 
// //             '<div class="course-item">Web Development Fundamentals - Progress: 75%</div>' :
// //             '<div class="course-item">Please login to view your courses</div>';

// //         // Load recent activity
// //         const recentActivity = document.getElementById('recentActivity');
// //         recentActivity.innerHTML = this.currentUser ?
// //             '<div class="activity-item">Completed: JavaScript Basics</div>' :
// //             '<div class="activity-item">No recent activity</div>';

// //         // Load progress overview
// //         const progressOverview = document.getElementById('progressOverview');
// //         progressOverview.innerHTML = this.currentUser ?
// //             '<div class="progress-item">Overall Progress: 60%</div>' :
// //             '<div class="progress-item">Login to track progress</div>';
// //     }

// //     loadProgress() {
// //         const progressChart = document.getElementById('progressChart');
// //         const courseProgress = document.getElementById('courseProgress');

// //         if (this.currentUser) {
// //             progressChart.innerHTML = `
// //                 <h3>Learning Progress</h3>
// //                 <div style="background: #f0f0f0; height: 20px; border-radius: 10px; margin: 1rem 0;">
// //                     <div style="background: #3498db; width: 60%; height: 100%; border-radius: 10px;"></div>
// //                 </div>
// //                 <p>Overall Completion: 60%</p>
// //             `;

// //             courseProgress.innerHTML = `
// //                 <h3>Course Progress</h3>
// //                 <div class="progress-item">Web Development: 75%</div>
// //                 <div class="progress-item">JavaScript: 45%</div>
// //                 <div class="progress-item">Node.js: 20%</div>
// //             `;
// //         } else {
// //             progressChart.innerHTML = '<p>Please login to view your progress</p>';
// //             courseProgress.innerHTML = '';
// //         }
// //     }

// //     loadProfile() {
// //         const userInfo = document.getElementById('userInfo');
        
// //         if (this.currentUser) {
// //             userInfo.innerHTML = `
// //                 <div class="info-item"><strong>Name:</strong> ${this.currentUser.name}</div>
// //                 <div class="info-item"><strong>Email:</strong> ${this.currentUser.email}</div>
// //                 <div class="info-item"><strong>Member Since:</strong> ${new Date().toLocaleDateString()}</div>
// //                 <div class="info-item"><strong>Courses Enrolled:</strong> 3</div>
// //             `;
// //         } else {
// //             userInfo.innerHTML = '<p>Please login to view your profile</p>';
// //         }
// //     }

// //     editProfile() {
// //         if (!this.currentUser) {
// //             alert('Please login to edit your profile');
// //             return;
// //         }
// //         alert('Profile editing feature coming soon!');
// //     }
// // }

// // // Initialize the LMS when the page loads
// // const lms = new LearningManagementSystem();

// // // Close modals when clicking outside
// // window.addEventListener('click', (e) => {
// //     if (e.target.classList.contains('modal')) {
// //         e.target.style.display = 'none';
// //     }
// // });


// //second attempt

// class LearningManagementSystem {
//     constructor() {
//         this.currentUser = null;
//         this.courses = [];
//         this.init();
//     }

//     init() {
//         this.setupEventListeners();
//         this.loadCourses();
//         this.showSection('dashboard');
//     }

//     setupEventListeners() {
//         // Navigation
//         document.querySelectorAll('.nav-link').forEach(link => {
//             link.addEventListener('click', (e) => {
//                 e.preventDefault();
//                 const section = e.target.getAttribute('href').substring(1);
//                 this.showSection(section);
//             });
//         });

//         // Auth buttons
//         document.getElementById('loginBtn').addEventListener('click', () => {
//             this.showModal('loginModal');
//         });

//         document.getElementById('registerBtn').addEventListener('click', () => {
//             this.showModal('registerModal');
//         });

//         // Modal close buttons
//         document.querySelectorAll('.close').forEach(closeBtn => {
//             closeBtn.addEventListener('click', (e) => {
//                 e.target.closest('.modal').style.display = 'none';
//             });
//         });

//         // Forms
//         document.getElementById('loginForm').addEventListener('submit', (e) => {
//             e.preventDefault();
//             this.handleLogin(e.target);
//         });

//         document.getElementById('registerForm').addEventListener('submit', (e) => {
//             e.preventDefault();
//             this.handleRegister(e.target);
//         });

//         // Edit profile
//         document.getElementById('editProfileBtn').addEventListener('click', () => {
//             this.editProfile();
//         });
//     }

//     showSection(sectionName) {
//         document.querySelectorAll('.section').forEach(section => {
//             section.classList.remove('active');
//         });
//         document.getElementById(sectionName).classList.add('active');

//         document.querySelectorAll('.nav-link').forEach(link => {
//             link.classList.remove('active');
//             if (link.getAttribute('href') === `#${sectionName}`) {
//                 link.classList.add('active');
//             }
//         });

//         this.loadSectionContent(sectionName);
//     }

//     showModal(modalId) {
//         document.getElementById(modalId).style.display = 'block';
//     }

//     hideModal(modalId) {
//         document.getElementById(modalId).style.display = 'none';
//     }

//     async handleLogin(form) {
//         const formData = new FormData(form);
//         const credentials = {
//             email: formData.get('email'),
//             password: formData.get('password')
//         };

//         try {
//             const { data } = await axios.post('/api/auth/login', credentials);

//             // সরাসরি ইউজার ডেটা ব্যবহার
//             this.currentUser = data.user;
//             this.updateUI();
//             this.hideModal('loginModal');
//             form.reset();
//         } catch (error) {
//             console.error('Login error:', error);
//             alert(error.response?.data?.message || 'Login failed. Please try again.');
//         }
//     }

//     async handleRegister(form) {
//         const formData = new FormData(form);
//         const userData = {
//             name: formData.get('name'),
//             email: formData.get('email'),
//             password: formData.get('password')
//         };

//         try {
//             await axios.post('/api/auth/register', userData);
//             alert('Registration successful! Please login.');
//             this.hideModal('registerModal');
//             form.reset();
//             this.showModal('loginModal');
//         } catch (error) {
//             console.error('Registration error:', error);
//             alert(error.response?.data?.message || 'Registration failed. Please try again.');
//         }
//     }

//     updateUI() {
//         const navAuth = document.querySelector('.nav-auth');
//         if (this.currentUser) {
//             navAuth.innerHTML = `
//                 <span>Welcome, ${this.currentUser.name}</span>
//                 <button id="logoutBtn" class="btn btn-outline">Logout</button>
//             `;
//             document.getElementById('logoutBtn').addEventListener('click', () => {
//                 this.logout();
//             });
//         } else {
//             navAuth.innerHTML = `
//                 <button id="loginBtn" class="btn btn-outline">Login</button>
//                 <button id="registerBtn" class="btn btn-primary">Register</button>
//             `;
//             document.getElementById('loginBtn').addEventListener('click', () => {
//                 this.showModal('loginModal');
//             });
//             document.getElementById('registerBtn').addEventListener('click', () => {
//                 this.showModal('registerModal');
//             });
//         }
//     }

//     logout() {
//         this.currentUser = null;
//         this.updateUI();
//         this.showSection('dashboard');
//     }

//     async loadCourses() {
//         try {
//             const { data } = await axios.get('/api/courses');
//             this.courses = data;
//             this.renderCourses();
//         } catch (error) {
//             console.error('Failed to load courses:', error);
//             this.courses = this.getSampleCourses();
//             this.renderCourses();
//         }
//     }

//     async enrollCourse(courseId) {
//         if (!this.currentUser) {
//             alert('Please login to enroll in courses');
//             this.showModal('loginModal');
//             return;
//         }

//         try {
//             await axios.post('/api/courses/enroll', { courseId, userId: this.currentUser.id });
//             alert('Successfully enrolled in the course!');
//             this.loadSectionContent('dashboard');
//         } catch (error) {
//             console.error('Enrollment error:', error);
//             alert('Enrollment failed. Please try again.');
//         }
//     }

//     // ...rest of the methods like renderCourses, getSampleCourses, loadSectionContent remain the same
// }

// // Initialize the LMS
// const lms = new LearningManagementSystem();

// window.addEventListener('click', (e) => {
//     if (e.target.classList.contains('modal')) {
//         e.target.style.display = 'none';
//     }
// });

// third attempt

 
class LearningManagementSystem {
    constructor() {
        this.currentUser = null;
        this.courses = [];
        this.API_BASE_URL = 'http://localhost:5000';
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadCourses();
        this.showSection('dashboard');
    }

    setupEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const section = e.target.getAttribute('href').substring(1);
                this.showSection(section);
            });
        });

        // Auth buttons
        document.getElementById('loginBtn').addEventListener('click', () => {
            this.showModal('loginModal');
        });

        document.getElementById('registerBtn').addEventListener('click', () => {
            this.showModal('registerModal');
        });

        // Modal close buttons
        document.querySelectorAll('.close').forEach(closeBtn => {
            closeBtn.addEventListener('click', (e) => {
                e.target.closest('.modal').style.display = 'none';
            });
        });

        // Forms
        document.getElementById('loginForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleLogin(e.target);
        });

        document.getElementById('registerForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleRegister(e.target);
        });

        // Edit profile
        document.getElementById('editProfileBtn').addEventListener('click', () => {
            this.editProfile();
        });
    }

    showSection(sectionName) {
        document.querySelectorAll('.section').forEach(section => {
            section.classList.remove('active');
        });
        document.getElementById(sectionName).classList.add('active');

        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${sectionName}`) {
                link.classList.add('active');
            }
        });

        this.loadSectionContent(sectionName);
    }

    showModal(modalId) {
        document.getElementById(modalId).style.display = 'block';
    }

    hideModal(modalId) {
        document.getElementById(modalId).style.display = 'none';
    }

    async handleLogin(form) {
        const email = form.querySelector('input[type="email"]').value;
        const password = form.querySelector('input[type="password"]').value;

        if (!email || !password) {
            alert('Please fill in all fields');
            return;
        }

        try {
            const response = await fetch(`${this.API_BASE_URL}/api/auth/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (response.ok) {
                this.currentUser = data.user;
                this.updateUI();
                this.hideModal('loginModal');
                form.reset();
                this.loadSectionContent('dashboard');
            } else {
                alert(data.message || 'Login failed. Please try again.');
            }
        } catch (error) {
            console.error('Login error:', error);
            alert('Login failed. Please try again.');
        }
    }

    async handleRegister(form) {
        const name = form.querySelector('input[type="text"]').value;
        const email = form.querySelector('input[type="email"]').value;
        const password = form.querySelector('input[type="password"]').value;

        if (!name || !email || !password) {
            alert('Please fill in all fields');
            return;
        }

        try {
            const response = await fetch(`${this.API_BASE_URL}/api/auth/register`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ name, email, password })
            });

            const data = await response.json();

            if (response.ok) {
                alert('Registration successful! Please login.');
                this.hideModal('registerModal');
                form.reset();
                this.showModal('loginModal');
            } else {
                alert(data.message || 'Registration failed. Please try again.');
            }
        } catch (error) {
            console.error('Registration error:', error);
            alert('Registration failed. Please try again.');
        }
    }

    updateUI() {
        const navAuth = document.querySelector('.nav-auth');
        if (this.currentUser) {
            navAuth.innerHTML = `
                <span>Welcome, ${this.currentUser.name}</span>
                <button id="logoutBtn" class="btn btn-outline">Logout</button>
            `;
            document.getElementById('logoutBtn').addEventListener('click', () => {
                this.logout();
            });
        } else {
            navAuth.innerHTML = `
                <button id="loginBtn" class="btn btn-outline">Login</button>
                <button id="registerBtn" class="btn btn-primary">Register</button>
            `;
            document.getElementById('loginBtn').addEventListener('click', () => {
                this.showModal('loginModal');
            });
            document.getElementById('registerBtn').addEventListener('click', () => {
                this.showModal('registerModal');
            });
        }
    }

    logout() {
        this.currentUser = null;
        this.updateUI();
        this.showSection('dashboard');
    }

    async loadCourses() {
        try {
            const response = await fetch(`${this.API_BASE_URL}/api/courses`);
            if (response.ok) {
                this.courses = await response.json();
                this.renderCourses();
            } else {
                throw new Error('Failed to fetch courses');
            }
        } catch (error) {
            console.error('Failed to load courses:', error);
            this.courses = this.getSampleCourses();
            this.renderCourses();
        }
    }

    getSampleCourses() {
        return [
            {
                id: 1,
                title: "Web Development Fundamentals",
                description: "Learn the basics of HTML, CSS, and JavaScript",
                duration: "8 weeks",
                level: "Beginner",
                image: "web-dev"
            },
            {
                id: 2,
                title: "Advanced JavaScript",
                description: "Master modern JavaScript concepts and frameworks",
                duration: "10 weeks",
                level: "Intermediate",
                image: "js-advanced"
            },
            {
                id: 3,
                title: "Node.js Backend Development",
                description: "Build scalable server-side applications with Node.js",
                duration: "12 weeks",
                level: "Advanced",
                image: "nodejs"
            }
        ];
    }

    renderCourses() {
        const coursesGrid = document.getElementById('coursesGrid');
        coursesGrid.innerHTML = this.courses.map(course => `
            <div class="course-card">
                <div class="course-image">${course.image}</div>
                <div class="course-content">
                    <h3 class="course-title">${course.title}</h3>
                    <p class="course-description">${course.description}</p>
                    <div class="course-meta">
                        <span class="course-duration">${course.duration}</span>
                        <span class="course-level">${course.level}</span>
                    </div>
                    <button class="btn btn-primary" onclick="lms.enrollCourse('${course.id}')">
                        Enroll Now
                    </button>
                </div>
            </div>
        `).join('');
    }

    async enrollCourse(courseId) {
        if (!this.currentUser) {
            alert('Please login to enroll in courses');
            this.showModal('loginModal');
            return;
        }

        try {
            const response = await fetch(`${this.API_BASE_URL}/api/courses/enroll`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ 
                    courseId, 
                    userId: this.currentUser.id 
                })
            });

            const data = await response.json();

            if (response.ok) {
                alert('Successfully enrolled in the course!');
                this.loadSectionContent('dashboard');
            } else {
                alert(data.message || 'Enrollment failed. Please try again.');
            }
        } catch (error) {
            console.error('Enrollment error:', error);
            alert('Enrollment failed. Please try again.');
        }
    }

    loadSectionContent(sectionName) {
        switch (sectionName) {
            case 'dashboard':
                this.loadDashboard();
                break;
            case 'courses':
                this.renderCourses();
                break;
            case 'progress':
                this.loadProgress();
                break;
            case 'profile':
                this.loadProfile();
                break;
        }
    }

    loadDashboard() {
        const enrolledCourses = document.getElementById('enrolledCourses');
        const recentActivity = document.getElementById('recentActivity');
        const progressOverview = document.getElementById('progressOverview');

        if (this.currentUser) {
            enrolledCourses.innerHTML = '<div class="course-item">Web Development Fundamentals - Progress: 75%</div>';
            recentActivity.innerHTML = '<div class="activity-item">Completed: JavaScript Basics</div>';
            progressOverview.innerHTML = '<div class="progress-item">Overall Progress: 60%</div>';
        } else {
            enrolledCourses.innerHTML = '<div class="course-item">Please login to view your courses</div>';
            recentActivity.innerHTML = '<div class="activity-item">No recent activity</div>';
            progressOverview.innerHTML = '<div class="progress-item">Login to track progress</div>';
        }
    }

    loadProgress() {
        const progressChart = document.getElementById('progressChart');
        const courseProgress = document.getElementById('courseProgress');

        if (this.currentUser) {
            progressChart.innerHTML = `
                <h3>Learning Progress</h3>
                <div style="background: #f0f0f0; height: 20px; border-radius: 10px; margin: 1rem 0;">
                    <div style="background: #3498db; width: 60%; height: 100%; border-radius: 10px;"></div>
                </div>
                <p>Overall Completion: 60%</p>
            `;
            courseProgress.innerHTML = `
                <h3>Course Progress</h3>
                <div class="progress-item">Web Development: 75%</div>
                <div class="progress-item">JavaScript: 45%</div>
                <div class="progress-item">Node.js: 20%</div>
            `;
        } else {
            progressChart.innerHTML = '<p>Please login to view your progress</p>';
            courseProgress.innerHTML = '';
        }
    }

    loadProfile() {
        const userInfo = document.getElementById('userInfo');
        
        if (this.currentUser) {
            userInfo.innerHTML = `
                <div class="info-item"><strong>Name:</strong> ${this.currentUser.name}</div>
                <div class="info-item"><strong>Email:</strong> ${this.currentUser.email}</div>
                <div class="info-item"><strong>Member Since:</strong> ${new Date().toLocaleDateString()}</div>
                <div class="info-item"><strong>Courses Enrolled:</strong> 3</div>
            `;
        } else {
            userInfo.innerHTML = '<p>Please login to view your profile</p>';
        }
    }

    editProfile() {
        if (!this.currentUser) {
            alert('Please login to edit your profile');
            return;
        }
        alert('Profile editing feature coming soon!');
    }
}

// Initialize the LMS
const lms = new LearningManagementSystem();

window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        e.target.style.display = 'none';
    }
});