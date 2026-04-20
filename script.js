document.addEventListener('DOMContentLoaded', () => {
    // 1. Performance-First Scroll Navigation
    const navbar = document.getElementById('navbar');
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    // 2. Advanced Intersection Observer for reveals
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Remove some weight once animated
                observer.unobserve(entry.target);
            }
        });
    };

    const revealObserver = new IntersectionObserver(revealCallback, {
        threshold: 0.15,
        rootMargin: '0px 0px -80px 0px'
    });

    document.querySelectorAll('.reveal').forEach(element => {
        revealObserver.observe(element);
    });

    // 3. Magnetic Hero CTA (Subtle physics effect)
    const primaryBtn = document.querySelector('.btn-solid');
    if (primaryBtn) {
        primaryBtn.addEventListener('mousemove', (e) => {
            const rect = primaryBtn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            primaryBtn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
        });

        primaryBtn.addEventListener('mouseleave', () => {
            primaryBtn.style.transform = `translate(0, 0)`;
        });
    }

    // 4. Smooth Anchor Control
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 100;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 5. Engineering Easter Egg: Latency Counter
    const latencyEl = document.querySelector('footer p:last-child');
    if (latencyEl) {
        setInterval(() => {
            const base = Math.floor(Math.random() * 5) + 10;
            latencyEl.innerText = `LATENCY: ${base}MS`;
        }, 3000);
    }

    // Console Signature for Recruiters
    console.log(
        "%c [ SYSTEM STATUS: OPTIMIZED ] %c Ritam's Portfolio V2.0 initialized.",
        "background: #10b981; color: #fff; padding: 4px 8px; border-radius: 4px; font-weight: bold;",
        "color: #3b82f6;"
    );
});
