// document.addEventListener('DOMContentLoaded', function() {
//     // Set active nav item based on current page
//     const currentPage = window.location.pathname.split('/').pop() || 'index.html';
//     const navLinks = document.querySelectorAll('nav ul li a');
    
//     navLinks.forEach(link => {
//         const href = link.getAttribute('href');
//         if (href === currentPage || (currentPage === 'index.html' && href === 'index.html')) {
//             link.classList.add('active');
//         }
//     });

//     // Smooth scroll for navigation
//     document.querySelectorAll('a[href^="#"]').forEach(anchor => {
//         anchor.addEventListener('click', function (e) {
//             e.preventDefault();
//             const target = document.querySelector(this.getAttribute('href'));
//             if (target) {
//                 target.scrollIntoView({
//                     behavior: 'smooth',
//                     block: 'start'
//                 });
//             }
//         });
//     });
// });

// // Form submission handler
// document.querySelector('.contact-form').addEventListener('submit', function(e) {
//     e.preventDefault();
//     const formData = new FormData(this);
//     // Add form handling logic here
//     console.log('Form submitted:', Object.fromEntries(formData));
//     this.reset();
//     alert('Thank you for your message! We will get back to you soon.');
// });

// // Service cards hover effect
// document.querySelectorAll('#services li').forEach(card => {
//     card.addEventListener('mouseenter', function() {
//         this.style.transform = 'translateY(-10px)';
//     });
//     card.addEventListener('mouseleave', function() {
//         this.style.transform = 'translateY(0)';
//     });
// });

// // Initialize animations when elements come into view
// const observer = new IntersectionObserver((entries) => {
//     entries.forEach(entry => {
//         if (entry.isIntersecting) {
//             entry.target.classList.add('animate');
//         }
//     });
// }, {
//     threshold: 0.1
// });

// // Observe sections for animations
// document.querySelectorAll('section').forEach(section => {
//     observer.observe(section);
// });

document.addEventListener('DOMContentLoaded', function() {
    // Hamburger Menu Toggle
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking on a nav link
        const navLinks = document.querySelectorAll('nav ul li a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            const isClickInsideNav = navMenu.contains(event.target);
            const isClickOnHamburger = hamburger.contains(event.target);
            
            if (!isClickInsideNav && !isClickOnHamburger && navMenu.classList.contains('active')) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }

    // Set active nav item based on current page
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('nav ul li a');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === 'index.html' && href === 'index.html')) {
            link.classList.add('active');
        }
    });

    // Smooth scroll for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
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


  //  Form submission handler
document.querySelector('.contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const formData = new FormData(this);
    // Add form handling logic here
    console.log('Form submitted:', Object.fromEntries(formData));
    this.reset();
    alert('Thank you for your message! We will get back to you soon.');
});

    // Service cards hover effect
    document.querySelectorAll('#services li').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Initialize animations when elements come into view
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, {
        threshold: 0.1
    });

    // Observe sections for animations
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
});