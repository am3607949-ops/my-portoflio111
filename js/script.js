document.addEventListener('DOMContentLoaded', () => {

    /* ==============================
       LOADING SCREEN
       ============================== */
    const loader = document.querySelector('.loader-wrapper');
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500);
    }, 1000);

    /* ==============================
       CUSTOM CURSOR
       ============================== */
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');

    window.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        // Dot follows instantly
        if(cursorDot) {
            cursorDot.style.left = `${posX}px`;
            cursorDot.style.top = `${posY}px`;
        }
        
        // Outline follows with slight delay
        if(cursorOutline) {
            cursorOutline.animate({
                left: `${posX}px`,
                top: `${posY}px`
            }, { duration: 500, fill: "forwards" });
        }
    });

    /* ==============================
       MOBILE MENU & STICKY HEADER
       ============================== */
    const menuIcon = document.querySelector('.menu-icon');
    const navbar = document.querySelector('.navbar');
    const header = document.querySelector('.header');

    menuIcon.addEventListener('click', () => {
        menuIcon.classList.toggle('bx-x');
        navbar.classList.toggle('active');
    });

    window.addEventListener('scroll', () => {
        // Sticky Header
        header.classList.toggle('sticky', window.scrollY > 80);

        // Remove mobile menu on scroll
        menuIcon.classList.remove('bx-x');
        navbar.classList.remove('active');
    });

    /* ==============================
       ACTIVE NAVIGATION LINK
       ============================== */
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.header nav a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    /* ==============================
       TYPING EFFECT
       ============================== */
    const typingText = document.querySelector('.typing-text');
    const textArray = ["Full Stack Developer", "UI/UX Designer", "Data Analyst"];
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        if(!typingText) return;

        const currentText = textArray[textIndex];
        
        if(isDeleting) {
            typingText.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingText.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = 100;
        if(isDeleting) typeSpeed /= 2;

        if(!isDeleting && charIndex === currentText.length) {
            typeSpeed = 2000; // Pause at end
            isDeleting = true;
        } else if(isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % textArray.length;
            typeSpeed = 500; // Pause before start typing
        }

        setTimeout(type, typeSpeed);
    }
    
    if(typingText) type();

    /* ==============================
       NUMBER COUNTER ANIMATION
       ============================== */
    const counters = document.querySelectorAll('.counter');
    let counterStarted = false;

    function startCounters() {
        counters.forEach(counter => {
            counter.innerText = '0';
            const target = +counter.getAttribute('data-target');
            
            const updateCounter = () => {
                const current = +counter.innerText;
                const increment = target / 50; // Speed adjustment
                
                if (current < target) {
                    counter.innerText = Math.ceil(current + increment);
                    setTimeout(updateCounter, 30);
                } else {
                    counter.innerText = target;
                }
            };
            updateCounter();
        });
    }

    // Use Intersection Observer for counters
    const aboutSection = document.querySelector('#about');
    if(aboutSection) {
        const observer = new IntersectionObserver((entries) => {
            if(entries[0].isIntersecting && !counterStarted) {
                startCounters();
                counterStarted = true;
            }
        }, { threshold: 0.5 });
        observer.observe(aboutSection);
    }

    /* ==============================
       SKILL BAR ANIMATION
       ============================== */
    const skillBars = document.querySelectorAll('.skill-per');
    const skillsSection = document.querySelector('#skills');
    
    if(skillsSection) {
        const skillObserver = new IntersectionObserver((entries) => {
            if(entries[0].isIntersecting) {
                skillBars.forEach(bar => {
                    const width = bar.style.width; // Read inline style width
                    bar.style.width = '0'; // Reset
                    setTimeout(() => {
                        bar.style.width = width;
                    }, 100);
                });
                skillObserver.disconnect();
            }
        }, { threshold: 0.3 });
        skillObserver.observe(skillsSection);
    }

    /* ==============================
       PORTFOLIO FILTERING
       ============================== */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioBoxes = document.querySelectorAll('.portfolio-box');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            portfolioBoxes.forEach(box => {
                if (filter === 'all' || box.getAttribute('data-category') === filter) {
                    box.style.display = 'block';
                    setTimeout(() => {
                        box.style.opacity = '1';
                        box.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    box.style.opacity = '0';
                    box.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        box.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    /* ==============================
       MODAL FOR CASE STUDIES
       ============================== */
    const modalBtns = document.querySelectorAll('.modal-btn');
    const modalOverlay = document.getElementById('case-study-modal');
    const closeModal = document.querySelector('.close-modal');

    // Sample data for case studies
    const caseStudies = {
        'modal-1': {
            title: 'Ecommerce Website',
            img: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            problem: 'The client needed a scalable online store that could handle high traffic and provide a seamless checkout experience to reduce cart abandonment.',
            research: 'Conducted user interviews to understand pain points in typical e-commerce flows. Designed a clean, minimalist UI focusing on product imagery and a frictionless 1-page checkout.',
            tech: ['React', 'Node.js', 'Stripe API', 'MongoDB', 'Tailwind CSS'],
            result: 'Increased conversion rate by 35% and reduced average checkout time by 1.5 minutes.'
        },
        'modal-2': {
            title: 'Restaurant Website',
            img: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            problem: 'A local fine-dining restaurant lacked an online presence for reservations and menu viewing, relying heavily on phone calls.',
            research: 'Analyzed competitor websites and identified the need for an intuitive mobile-first reservation system integrated directly into the home page.',
            tech: ['HTML/CSS', 'Vanilla JS', 'PHP', 'MySQL'],
            result: 'Automated 70% of reservation bookings, freeing up staff time and increasing table turnover.'
        },
        // Fallback for others
        'default': {
            title: 'Project Case Study',
            img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            problem: 'Addressing complex business requirements with scalable digital solutions.',
            research: 'Iterative design process starting from low-fidelity wireframes to high-fidelity interactive prototypes.',
            tech: ['JavaScript', 'HTML5', 'CSS3', 'Figma'],
            result: 'Successfully delivered the project on time and exceeded client expectations in performance metrics.'
        }
    };

    modalBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const modalId = btn.getAttribute('data-modal');
            const data = caseStudies[modalId] || caseStudies['default'];
            
            document.getElementById('modal-title').textContent = data.title;
            document.getElementById('modal-img').src = data.img;
            document.getElementById('modal-problem').textContent = data.problem;
            document.getElementById('modal-research').textContent = data.research;
            document.getElementById('modal-result').textContent = data.result;
            
            const techContainer = document.getElementById('modal-tech');
            techContainer.innerHTML = '';
            data.tech.forEach(t => {
                const span = document.createElement('span');
                span.textContent = t;
                techContainer.appendChild(span);
            });

            modalOverlay.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        });
    });

    if(closeModal) {
        closeModal.addEventListener('click', () => {
            modalOverlay.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    }

    if(modalOverlay) {
        modalOverlay.addEventListener('click', (e) => {
            if(e.target === modalOverlay) {
                modalOverlay.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    }

    /* ==============================
       CONTACT FORM VALIDATION
       ============================== */
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.querySelector('.form-message');

    if(contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const message = document.getElementById('message').value.trim();
            
            if(name === '' || email === '' || subject === '' || message === '') {
                formMessage.textContent = 'Please fill in all fields.';
                formMessage.className = 'form-message error';
                return;
            }

            // Simple email regex
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if(!emailRegex.test(email)) {
                formMessage.textContent = 'Please enter a valid email address.';
                formMessage.className = 'form-message error';
                return;
            }

            // Simulate sending data
            const btn = contactForm.querySelector('button[type="submit"]');
            const originalText = btn.textContent;
            btn.textContent = 'Sending...';
            btn.disabled = true;

            setTimeout(() => {
                formMessage.textContent = 'Message sent successfully! I will get back to you soon.';
                formMessage.className = 'form-message success';
                contactForm.reset();
                btn.textContent = originalText;
                btn.disabled = false;
                
                setTimeout(() => {
                    formMessage.textContent = '';
                }, 5000);
            }, 1500);
        });
    }

    /* ==============================
       SCROLL REVEAL (Intersection Observer)
       ============================== */
    const revealElements = document.querySelectorAll('.heading, .about-content, .service-card, .skills-category, .portfolio-box, .timeline-item, .contact-info, .contact-form, .testimonial-card');
    
    // Add base CSS dynamically for reveal elements
    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(50px)';
        el.style.transition = 'all 0.8s ease-out';
    });

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

    revealElements.forEach(el => revealObserver.observe(el));

});
