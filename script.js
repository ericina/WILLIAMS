document.addEventListener('DOMContentLoaded', () => {

    // 1. PRELOADER
    const preloader = document.getElementById('preloader');
    setTimeout(() => {
        preloader.style.opacity = '0';
        setTimeout(() => preloader.style.visibility = 'hidden', 800);
    }, 1500); // Wait 1.5s then fade out

    // 2. SCROLL PROGRESS BAR & 3. DYNAMIC NAVBAR & 13. BACK TO TOP
    const progressBar = document.getElementById('scroll-progress');
    const navbar = document.getElementById('navbar');
    const backToTop = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        let scrollTotal = document.documentElement.scrollTop;
        let height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        let scrollValue = (scrollTotal / height) * 100;
        
        // Progress Bar
        progressBar.style.width = scrollValue + '%';
        
        // Navbar glassmorphism
        if (scrollTotal > 50) navbar.classList.add('scrolled');
        else navbar.classList.remove('scrolled');

        // Back to top button
        if (scrollTotal > 500) backToTop.classList.add('show');
        else backToTop.classList.remove('show');
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // 4. DYNAMIC TYPING EFFECT
    const typeTarget = document.getElementById('typewriter');
    const textToType = "We engineer premium digital experiences, crafting high-end visuals for global brands.";
    let charIndex = 0;
    
    function typeText() {
        if (charIndex < textToType.length) {
            typeTarget.innerHTML += textToType.charAt(charIndex);
            charIndex++;
            setTimeout(typeText, 30); // typing speed
        }
    }
    setTimeout(typeText, 1800); // Start typing after preloader finishes

    // 8. STATS COUNTER ANIMATION
    const counters = document.querySelectorAll('.counter');
    const runCounter = (counter) => {
        const target = +counter.getAttribute('data-target');
        const speed = 200; // lower is faster
        const updateCount = () => {
            const count = +counter.innerText;
            const inc = target / speed;
            if (count < target) {
                counter.innerText = Math.ceil(count + inc);
                setTimeout(updateCount, 15);
            } else {
                counter.innerText = target + "+";
            }
        };
        updateCount();
    };

    // GENERAL SCROLL REVEAL (Intersection Observer)
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // Trigger counter if it's a stat item
                if(entry.target.classList.contains('stat-item')) {
                    runCounter(entry.target.querySelector('.counter'));
                }
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // 9. TESTIMONIAL SLIDER
    const slides = document.querySelectorAll('.slide');
    let currentSlide = 0;
    setInterval(() => {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }, 4000); // Change slide every 4 seconds

    // 10. FAQ ACCORDION
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const content = header.nextElementSibling;
            const icon = header.querySelector('.icon');
            if (content.style.maxHeight) {
                content.style.maxHeight = null;
                icon.innerText = "+";
            } else {
                // Close others (optional)
                document.querySelectorAll('.accordion-content').forEach(c => c.style.maxHeight = null);
                document.querySelectorAll('.icon').forEach(i => i.innerText = "+");
                
                content.style.maxHeight = content.scrollHeight + "px";
                icon.innerText = "-";
            }
        });
    });

    // 14. LIVE FORM VALIDATION
    const inputs = document.querySelectorAll('.input-group input, .input-group textarea');
    inputs.forEach(input => {
        input.addEventListener('input', () => {
            if (input.checkValidity()) {
                input.classList.add('valid');
                input.classList.remove('invalid');
            } else {
                input.classList.add('invalid');
                input.classList.remove('valid');
            }
        });
    });

    // Form Submit block default
    document.getElementById('contactForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = e.target.querySelector('button');
        btn.innerText = "Sent Successfully!";
        btn.style.backgroundColor = "#28a745";
        setTimeout(() => { btn.innerText = "Send Message"; btn.style.backgroundColor = "var(--accent-red)"; e.target.reset(); inputs.forEach(i => i.classList.remove('valid'))}, 3000);
    });
});