// Custom Cursor
        const cursor = document.querySelector('.cursor');
        const cursorFollower = document.querySelector('.cursor-follower');

        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
            
            setTimeout(() => {
                cursorFollower.style.left = e.clientX + 'px';
                cursorFollower.style.top = e.clientY + 'px';
            }, 100);
        });

        // Typewriter Effect
        const texts = [
            'Professional Web Design',
            'Fast Mobile Apps',
            'E-Commerce Solutions',
            'Custom Software Development',
            'Beautiful UI/UX Design',
            'Global Client Support'
        ];
        let textIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        const typewriterElement = document.getElementById('typewriter');
        if (typewriterElement) {
            function typeWriter() {
                const currentText = texts[textIndex];
                
                if (!isDeleting) {
                    typewriterElement.textContent = currentText.substring(0, charIndex + 1);
                    charIndex++;
                    
                    if (charIndex === currentText.length) {
                        isDeleting = true;
                        setTimeout(typeWriter, 2000);
                        return;
                    }
                } else {
                    typewriterElement.textContent = currentText.substring(0, charIndex - 1);
                    charIndex--;
                    
                    if (charIndex === 0) {
                        isDeleting = false;
                        textIndex = (textIndex + 1) % texts.length;
                    }
                }
                
                setTimeout(typeWriter, isDeleting ? 50 : 100);
            }
            typeWriter();
        }

        // Smooth Scroll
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

        // Form Submission
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                alert('Thank you for your message! We will contact you soon at the email or phone number you provided.');
                e.target.reset();
            });
        }

        // Parallax Effect for Orbs
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallaxElements = document.querySelectorAll('.orb');
            
            parallaxElements.forEach((element, index) => {
                const speed = (index + 1) * 0.1; /* Adjust speed for more or less parallax */
                element.style.transform = `translateY(${scrolled * speed}px)`;
            });
        });

        // Hamburger Menu Toggle
        const hamburger = document.querySelector('.hamburger-menu');
        const navLinks = document.querySelector('.nav-links');

        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });

        // Close nav links when a link is clicked
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
// FAQ Accordion Toggle Handler
document.addEventListener('click', (e) => {
    const question = e.target.closest('.faq-question');
    if (question) {
        const item = question.parentElement;
        item.classList.toggle('active');
    }
});

// Modal Event Listeners
document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-modal]');
    if (trigger) {
        e.preventDefault();
        const modalId = trigger.getAttribute('data-open-modal');
        const modal = document.getElementById(modalId);
        if (modal) modal.classList.add('active');
    }
    const closeBtn = e.target.closest('.modal-close') || (e.target.closest('.modal-overlay') && !e.target.closest('.modal-content'));
    if (closeBtn) {
        const activeModal = document.querySelector('.modal-overlay.active');
        if (activeModal) activeModal.classList.remove('active');
    }
});

const modalForms = document.querySelectorAll('.modal-content form');
modalForms.forEach(form => {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for registering! Your premium download has started successfully.');
        const activeModal = document.querySelector('.modal-overlay.active');
        if (activeModal) activeModal.classList.remove('active');
        form.reset();
    });
});
