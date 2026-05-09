document.addEventListener('DOMContentLoaded', () => {

    /* =========================================
       1. PRELOADER & CORE UI
       ========================================= */
    const preloader = document.getElementById('preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.style.opacity = '0';
            setTimeout(() => preloader.style.visibility = 'hidden', 800);
        }, 1200);
    }

    const progressBar = document.getElementById('scroll-progress');
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        let scrollTotal = document.documentElement.scrollTop;
        let height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        
        if (progressBar) progressBar.style.width = `${(scrollTotal / height) * 100}%`;
        if (navbar) scrollTotal > 50 ? navbar.classList.add('scrolled') : navbar.classList.remove('scrolled');
    });

    /* =========================================
       2. TYPEWRITER EFFECT (Home Page)
       ========================================= */
    const typeTarget = document.getElementById('typewriter');
    if (typeTarget) {
        const textToType = "We engineer premium digital experiences, crafting high-end visuals for global brands.";
        let charIndex = 0;
        const typeText = () => {
            if (charIndex < textToType.length) {
                typeTarget.innerHTML += textToType.charAt(charIndex);
                charIndex++;
                setTimeout(typeText, 35);
            }
        };
        setTimeout(typeText, 1500);
    }

    /* =========================================
       3. INTERSECTION OBSERVER (Scroll Reveals & Stats)
       ========================================= */
    const runCounter = (counter) => {
        const target = +counter.getAttribute('data-target');
        const speed = 100;
        const updateCount = () => {
            const count = +counter.innerText;
            const inc = target / speed;
            if (count < target) {
                counter.innerText = Math.ceil(count + inc);
                setTimeout(updateCount, 20);
            } else {
                counter.innerText = target + "+";
            }
        };
        updateCount();
    };

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                if(entry.target.classList.contains('stat-item')) {
                    runCounter(entry.target.querySelector('.counter'));
                }
                obs.unobserve(entry.target); // Run once
            }
        });
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    /* =========================================
       4. TESTIMONIALS & ACCORDION (Home Page)
       ========================================= */
    const slides = document.querySelectorAll('.slide');
    if (slides.length > 0) {
        let currentSlide = 0;
        setInterval(() => {
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add('active');
        }, 5000);
    }

    const accordionHeaders = document.querySelectorAll('.accordion-header');
    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const content = header.nextElementSibling;
            const icon = header.querySelector('.icon');
            const isOpen = content.style.maxHeight;

            // Close all first
            document.querySelectorAll('.accordion-content').forEach(c => c.style.maxHeight = null);
            document.querySelectorAll('.icon').forEach(i => i.innerText = "+");
            
            // Open clicked if it wasn't open
            if (!isOpen) {
                content.style.maxHeight = content.scrollHeight + "px";
                icon.innerText = "-";
            }
        });
    });

    /* =========================================
       5. PORTFOLIO BENTO FILTERS (Portfolio Page)
       ========================================= */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const bentoItems = document.querySelectorAll('.bento-item');

    if (filterBtns.length > 0 && bentoItems.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const filterValue = btn.getAttribute('data-filter');

                bentoItems.forEach(item => {
                    const category = item.getAttribute('data-category');
                    if (filterValue === 'all' || filterValue === category) {
                        item.classList.remove('hide');
                        setTimeout(() => item.style.position = 'relative', 50);
                    } else {
                        item.classList.add('hide');
                        setTimeout(() => {
                            if(item.classList.contains('hide')) item.style.position = 'absolute';
                        }, 500);
                    }
                });
            });
        });
    }

    /* =========================================
       6. CONTACT FORM UI
       ========================================= */
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = e.target.querySelector('button');
            const originalText = btn.innerText;
            btn.innerText = "Message Sent!";
            btn.style.backgroundColor = "#28a745";
            setTimeout(() => { 
                btn.innerText = originalText; 
                btn.style.backgroundColor = "var(--accent-red)"; 
                e.target.reset(); 
            }, 3000);
        });
    }
    /* =========================================
       7. LIGHTBOX MODAL (Gallery & Video)
       ========================================= */
    const triggers = document.querySelectorAll('.gallery-trigger');
    const modal = document.getElementById('mediaModal');
    const modalContent = document.getElementById('modalContent');
    const closeModal = document.getElementById('closeModal');

    if (modal && triggers.length > 0) {
        triggers.forEach(trigger => {
            trigger.addEventListener('click', () => {
                const type = trigger.getAttribute('data-type');
                const src = trigger.getAttribute('data-src');
                
                // Clear old content
                modalContent.innerHTML = '';

                if (type === 'image') {
                    const img = document.createElement('img');
                    img.src = src;
                    modalContent.appendChild(img);
                } else if (type === 'video') {
                    const video = document.createElement('video');
                    video.src = src;
                    video.controls = true;
                    video.autoplay = true;
                    modalContent.appendChild(video);
                }

                modal.classList.add('active');
                document.body.style.overflow = 'hidden'; // Stop background scrolling
            });
        });

        // Close logic
        const closeMediaModal = () => {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto'; // Restore scrolling
            setTimeout(() => { modalContent.innerHTML = ''; }, 400); // clear after fade out
        };

        closeModal.addEventListener('click', closeMediaModal);
        
        // Close if clicking outside the media
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeMediaModal();
        });
        
        // Close on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('active')) {
                closeMediaModal();
            }
        });
    }
});