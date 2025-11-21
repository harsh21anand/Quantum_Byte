// Initialize when document is loaded
document.addEventListener('DOMContentLoaded', function() {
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

    // Intersection Observer for service sections
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                
                // Add specific animations for service content
                const serviceContent = entry.target.querySelector('.service-content');
                const serviceImage = entry.target.querySelector('.service-image');
                
                if (serviceContent) {
                    serviceContent.style.opacity = '1';
                    serviceContent.style.transform = 'translateY(0)';
                }
                
                if (serviceImage) {
                    serviceImage.style.opacity = '1';
                    serviceImage.style.transform = 'translateY(0)';
                }

                // Animate list items sequentially
                const listItems = entry.target.querySelectorAll('.service-info ul li');
                listItems.forEach((item, index) => {
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateX(0)';
                    }, 100 * index);
                });
            }
        });
    }, observerOptions);

    // Observe all service sections
    document.querySelectorAll('.service-section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(50px)';
        section.style.transition = 'all 0.6s ease-out';
        observer.observe(section);

        // Set initial state for list items
        const listItems = section.querySelectorAll('.service-info ul li');
        listItems.forEach(item => {
            item.style.opacity = '0';
            item.style.transform = 'translateX(-20px)';
            item.style.transition = 'all 0.5s ease';
        });
    });

    // Image loading animation handler
    const images = document.querySelectorAll('.service-image img');
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.parentElement.classList.add('loaded');
        });

        if (img.complete) {
            img.parentElement.classList.add('loaded');
        }
    });

    // Add hover effects for service cards
    document.querySelectorAll('.service-content').forEach(content => {
        content.addEventListener('mouseenter', function() {
            const image = this.querySelector('.service-image');
            if (image && window.innerWidth > 768) {
                image.style.transform = 'translateY(-10px)';
            }
        });

        content.addEventListener('mouseleave', function() {
            const image = this.querySelector('.service-image');
            if (image) {
                image.style.transform = 'translateY(0)';
            }
        });
    });

    // Add hover effects for service info sections (desktop only)
    if (window.innerWidth > 768) {
        document.querySelectorAll('.service-info').forEach(info => {
            info.addEventListener('mouseenter', function() {
                const icon = this.querySelector('i');
                const heading = this.querySelector('h2');
                if (icon) icon.style.transform = 'rotate(360deg) scale(1.2)';
                if (heading) heading.style.color = '#0ea5e9';
            });

            info.addEventListener('mouseleave', function() {
                const icon = this.querySelector('i');
                const heading = this.querySelector('h2');
                if (icon) icon.style.transform = 'rotate(0) scale(1)';
                if (heading) heading.style.color = '#38bdf8';
            });
        });
    }

    // Add ripple effect to CTA buttons
    document.querySelectorAll('.service-cta').forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            this.appendChild(ripple);
            
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;
            ripple.style.width = '100px';
            ripple.style.height = '100px';
            
            setTimeout(() => ripple.remove(), 1000);
        });
    });

    // Parallax effect for service images (desktop only)
    if (window.innerWidth > 992) {
        let ticking = false;
        
        window.addEventListener('scroll', () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    document.querySelectorAll('.service-image').forEach(image => {
                        const rect = image.getBoundingClientRect();
                        const scrolled = window.pageYOffset;
                        
                        if (rect.top < window.innerHeight && rect.bottom > 0) {
                            const speed = 0.3;
                            const yPos = -(rect.top * speed);
                            image.style.transform = `translateY(${yPos}px)`;
                        }
                    });
                    ticking = false;
                });
                ticking = true;
            }
        });
    }

    // Performance: Disable heavy animations on mobile
    if (window.innerWidth <= 768) {
        document.querySelectorAll('.service-info i').forEach(icon => {
            icon.style.animation = 'none';
        });
    }

    // Handle window resize
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            // Re-enable or disable animations based on screen size
            const icons = document.querySelectorAll('.service-info i');
            if (window.innerWidth <= 768) {
                icons.forEach(icon => icon.style.animation = 'none');
            } else {
                icons.forEach(icon => icon.style.animation = 'float 3s ease-in-out infinite');
            }
        }, 250);
    });
});