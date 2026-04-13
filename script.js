document.addEventListener("DOMContentLoaded", () => {
    // 1. Smooth scrolling for navigation links
    document.querySelectorAll('.nav-links a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            if(targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // 2. Intersection Observer for sleek fade-up animations on scroll
    // This gives the "Lusion" or high-end agency feel as things enter the viewport
    const observerOptions = {
        threshold: 0.1, // Trigger when 10% of the element is visible
        rootMargin: "0px 0px -50px 0px" // Trigger slightly before the element fully hits the bottom
    };

    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add the visible class to trigger CSS transition
                entry.target.classList.add('visible');
                
                // Unobserve once it's visible so it doesn't animate out and in constantly
                scrollObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Grab all elements we tagged with our fade animation class
    const animatedElements = document.querySelectorAll('.fade-up-element');
    
    animatedElements.forEach(el => {
        scrollObserver.observe(el);
    });

    // 3. Optional: Add a subtle parallax effect on the hero image on mouse move
    const heroImage = document.querySelector('.profile-container img');
    if (heroImage) {
        document.addEventListener('mousemove', (e) => {
            const xAxis = (window.innerWidth / 2 - e.pageX) / 50;
            const yAxis = (window.innerHeight / 2 - e.pageY) / 50;
            heroImage.style.transform = `translateY(${yAxis}px) translateX(${xAxis}px) scale(1.02)`;
        });
        
        // Reset when mouse leaves
        document.addEventListener('mouseleave', () => {
            heroImage.style.transform = `translateY(0px) translateX(0px) scale(1)`;
        });
    }

    // 4. Custom Cursor Logic & Ambient Lighting
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');

    if (window.innerWidth > 992) {
        window.addEventListener('mousemove', (e) => {
            const posX = e.clientX;
            const posY = e.clientY;

            // Dispatch variables for ambient background glow
            document.documentElement.style.setProperty('--mouse-x', `${posX}px`);
            document.documentElement.style.setProperty('--mouse-y', `${posY}px`);

            if (cursorDot && cursorOutline) {
                cursorDot.style.left = `${posX}px`;
                cursorDot.style.top = `${posY}px`;

                cursorOutline.animate({
                    left: `${posX}px`,
                    top: `${posY}px`
                }, { duration: 500, fill: "forwards" });
            }
        });

        const interactables = document.querySelectorAll('a, button, .skill-pill, .resume-item');
        interactables.forEach(el => {
            el.addEventListener('mouseenter', () => {
                document.body.classList.add('cursor-hover');
            });
            el.addEventListener('mouseleave', () => {
                document.body.classList.remove('cursor-hover');
            });
        });
    }

    // 5. Magnetic effect for interactive UI elements
    const magnetics = document.querySelectorAll('.social-icons a, .nav-links li a');

    if (window.innerWidth > 992) {
        magnetics.forEach(btn => {
            btn.addEventListener('mousemove', (e) => {
                const position = btn.getBoundingClientRect();
                const x = e.clientX - position.left - position.width / 2;
                const y = e.clientY - position.top - position.height / 2;
                
                btn.style.transform = `translate(${x * 0.3}px, ${y * 0.5}px)`;
            });

            btn.addEventListener('mouseleave', () => {
                btn.style.transform = `translate(0px, 0px)`;
            });
        });
    }

    // 6. Kinetic Text Opening Credits Reveal
    const kineticTexts = document.querySelectorAll('.kinetic-text');
    kineticTexts.forEach((text, index) => {
        setTimeout(() => {
            text.classList.add('loaded');
        }, 100 + (index * 150)); // Stagger delay: 150ms per line
    });

    // 7. Scroll Progress Bar
    const progressBar = document.querySelector('.scroll-progress');
    window.addEventListener('scroll', () => {
        if (!progressBar) return;
        const scrollPx = document.documentElement.scrollTop;
        const winHeightPx = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = `${(scrollPx / winHeightPx) * 100}%`;
        progressBar.style.width = scrolled;
    });

    // 8. 3D Card Hover Physics
    const cards3D = document.querySelectorAll('.resume-item, .cert-item');
    if (window.innerWidth > 992) {
        cards3D.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left; 
                const y = e.clientY - rect.top;  
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = ((y - centerY) / centerY) * -10; // Max rotation 10deg
                const rotateY = ((x - centerX) / centerX) * 10;
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
            });
        });
    }
});
