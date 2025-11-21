document.addEventListener('DOMContentLoaded', function() {
    // Sample job data - In real application, this would come from a backend
    const jobs = [
        {
            title: 'Senior Software Engineer',
            type: 'experienced',
            location: 'Bhubaneswar',
            department: 'Engineering',
            experience: '5+ years'
        },
        {
            title: 'Full Stack Developer',
            type: 'experienced',
            location: 'Bhubaneswar',
            department: 'Engineering',
            experience: '3-5 years'
        },
        {
            title: 'Graduate Engineer Trainee',
            type: 'graduate',
            location: 'Bhubaneswar',
            department: 'Engineering',
            experience: 'Fresh Graduate'
        },
        {
            title: 'Junior Web Developer',
            type: 'graduate',
            location: 'Bhubaneswar',
            department: 'Engineering',
            experience: '0-1 year'
        },
        {
            title: 'Summer Intern - Software Development',
            type: 'internship',
            location: 'Remote/Bhubaneswar',
            department: 'Technology',
            experience: 'Currently Studying'
        },
        {
            title: 'Data Science Intern',
            type: 'internship',
            location: 'Remote',
            department: 'Analytics',
            experience: 'Currently Studying'
        },
        {
            title: 'Cloud Solutions Architect',
            type: 'experienced',
            location: 'Bhubaneswar',
            department: 'Cloud Services',
            experience: '4-6 years'
        },
        {
            title: 'Cybersecurity Analyst',
            type: 'experienced',
            location: 'Bhubaneswar',
            department: 'Security',
            experience: '2-4 years'
        },
        {
            title: 'UI/UX Designer',
            type: 'experienced',
            location: 'Bhubaneswar',
            department: 'Design',
            experience: '3-5 years'
        }
    ];

    // Filter functionality
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active state
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Filter jobs
            const filter = button.getAttribute('data-filter');
            displayJobs(filter);
        });
    });

    // Search functionality
    const searchInput = document.querySelector('#job-search');
    const searchButton = document.querySelector('.search-box button');
    
    function performSearch() {
        const searchTerm = searchInput.value.toLowerCase().trim();
        
        if (searchTerm === '') {
            displayJobs('all');
            return;
        }
        
        const filteredJobs = jobs.filter(job => 
            job.title.toLowerCase().includes(searchTerm) ||
            job.location.toLowerCase().includes(searchTerm) ||
            job.department.toLowerCase().includes(searchTerm) ||
            job.experience.toLowerCase().includes(searchTerm)
        );
        renderJobs(filteredJobs);
    }
    
    if (searchInput) {
        // Search on button click
        searchButton.addEventListener('click', performSearch);
        
        // Search on Enter key press
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
        
        // Real-time search as user types
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase().trim();
            
            if (searchTerm === '') {
                displayJobs('all');
                return;
            }
            
            const filteredJobs = jobs.filter(job => 
                job.title.toLowerCase().includes(searchTerm) ||
                job.location.toLowerCase().includes(searchTerm) ||
                job.department.toLowerCase().includes(searchTerm) ||
                job.experience.toLowerCase().includes(searchTerm)
            );
            renderJobs(filteredJobs);
        });
    }

    // Display jobs based on filter
    function displayJobs(filter) {
        const filteredJobs = filter === 'all' 
            ? jobs 
            : jobs.filter(job => job.type === filter);
        renderJobs(filteredJobs);
    }

    // Render jobs to the page
    function renderJobs(jobsToRender) {
        const jobsGrid = document.querySelector('.jobs-grid');
        
        if (jobsToRender.length === 0) {
            jobsGrid.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px; color: #cbd5e1;">
                    <i class="fas fa-search fa-3x" style="color: #38bdf8; margin-bottom: 20px; display: block;"></i>
                    <h3 style="color: #f1f5f9; font-size: 1.8rem; margin-bottom: 10px;">Result Not Found</h3>
                    <p style="font-size: 1.1rem; color: #cbd5e1;">No jobs match your search criteria. Try different keywords or filters.</p>
                </div>
            `;
            return;
        }

        jobsGrid.innerHTML = jobsToRender.map((job, index) => `
            <div class="job-card" style="animation: fadeInUp 0.5s ease-out ${index * 0.1}s forwards; opacity: 0;">
                <h3>${job.title}</h3>
                <p><i class="fas fa-map-marker-alt"></i> ${job.location}</p>
                <p><i class="fas fa-briefcase"></i> ${job.department}</p>
                <p><i class="fas fa-clock"></i> ${job.experience}</p>
                <button class="apply-btn" onclick="alert('Application feature coming soon! Please send your resume to harshanand@gmail.com')">Apply Now</button>
            </div>
        `).join('');
    }

    // Initialize with all jobs
    displayJobs('all');

    // Smooth scroll for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Animation on scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { 
        threshold: 0.1,
        rootMargin: '50px'
    });

    // Observe cards
    document.querySelectorAll('.path-card, .benefit-card, .step').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });

    // Add hover effect for cards
    document.querySelectorAll('.path-card, .benefit-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Animate step numbers on scroll
    const stepObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'scale(1)';
                }, index * 200);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.step-number').forEach(step => {
        step.style.opacity = '0';
        step.style.transform = 'scale(0)';
        step.style.transition = 'all 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
        stepObserver.observe(step);
    });

    // Add ripple effect to buttons
    document.addEventListener('click', function(e) {
        if (e.target.matches('.apply-btn, .path-link, .filter-btn')) {
            const ripple = document.createElement('span');
            const rect = e.target.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple-effect');

            e.target.appendChild(ripple);

            setTimeout(() => ripple.remove(), 600);
        }
    });

    // Add CSS for ripple effect
    const style = document.createElement('style');
    style.textContent = `
        .ripple-effect {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.6);
            transform: scale(0);
            animation: ripple-animation 0.6s ease-out;
            pointer-events: none;
        }
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
});