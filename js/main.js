// ========================================
// SYB Builders - Main JavaScript
// ========================================

(function() {
    'use strict';

    // --- DOM Elements (null-safe) ---
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navOverlay = document.getElementById('navOverlay');
    const navLinks = document.querySelectorAll('.nav-link');
    const heroSlides = document.querySelectorAll('.hero-slide');
    const contactForm = document.getElementById('contactForm');
    const phoneInput = document.getElementById('phone');

    // ========================================
    // NAVIGATION
    // ========================================

    // Scroll effect
    if (navbar) {
        let ticking = false;
        window.addEventListener('scroll', function() {
            if (!ticking) {
                window.requestAnimationFrame(function() {
                    if (window.scrollY > 50) {
                        navbar.classList.add('scrolled');
                    } else {
                        navbar.classList.remove('scrolled');
                    }
                    ticking = false;
                });
                ticking = true;
            }
        });
    }

    // Mobile menu toggle
    function openMenu() {
        if (navMenu) navMenu.classList.add('active');
        if (navToggle) navToggle.classList.add('active');
        if (navOverlay) navOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
        if (navMenu) navMenu.classList.remove('active');
        if (navToggle) navToggle.classList.remove('active');
        if (navOverlay) navOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    if (navToggle) {
        navToggle.addEventListener('click', function() {
            if (navMenu && navMenu.classList.contains('active')) {
                closeMenu();
            } else {
                openMenu();
            }
        });
    }

    if (navOverlay) {
        navOverlay.addEventListener('click', closeMenu);
    }

    navLinks.forEach(function(link) {
        link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') closeMenu();
    });

    // ========================================
    // HERO SLIDESHOW
    // ========================================

    if (heroSlides.length > 1) {
        let currentSlide = 0;

        function nextSlide() {
            heroSlides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % heroSlides.length;
            heroSlides[currentSlide].classList.add('active');
        }

        setInterval(nextSlide, 5000);
    }

    // ========================================
    // SCROLL REVEAL
    // ========================================

    var revealElements = document.querySelectorAll('.reveal');

    if (revealElements.length > 0 && 'IntersectionObserver' in window) {
        var revealObserver = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -40px 0px'
        });

        revealElements.forEach(function(el) {
            revealObserver.observe(el);
        });
    } else {
        // Fallback: show all elements immediately
        revealElements.forEach(function(el) {
            el.classList.add('revealed');
        });
    }

    // ========================================
    // COUNTER ANIMATION
    // ========================================

    var statNumbers = document.querySelectorAll('.stat-number');

    function animateCounter(el) {
        var text = el.textContent.trim();
        var suffix = text.replace(/[0-9]/g, '');
        var target = parseInt(text.replace(/\D/g, ''), 10);

        if (isNaN(target)) return;

        var duration = 1500;
        var startTime = null;

        function step(timestamp) {
            if (!startTime) startTime = timestamp;
            var progress = Math.min((timestamp - startTime) / duration, 1);
            var eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
            var current = Math.floor(eased * target);
            el.textContent = current + suffix;

            if (progress < 1) {
                requestAnimationFrame(step);
            } else {
                el.textContent = target + suffix;
            }
        }

        requestAnimationFrame(step);
    }

    if (statNumbers.length > 0 && 'IntersectionObserver' in window) {
        var counterObserver = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting && !entry.target.dataset.counted) {
                    entry.target.dataset.counted = 'true';
                    animateCounter(entry.target);
                }
            });
        }, { threshold: 0.5 });

        statNumbers.forEach(function(stat) {
            counterObserver.observe(stat);
        });
    }

    // ========================================
    // PROJECT FILTER (Projects page)
    // ========================================

    var filterButtons = document.querySelectorAll('.filter-btn');
    var projectCards = document.querySelectorAll('.project-card[data-category]');

    if (filterButtons.length > 0) {
        filterButtons.forEach(function(btn) {
            btn.addEventListener('click', function() {
                var filter = this.dataset.filter;

                // Update active button
                filterButtons.forEach(function(b) { b.classList.remove('active'); });
                this.classList.add('active');

                // Filter cards
                projectCards.forEach(function(card) {
                    if (filter === 'all' || card.dataset.category === filter) {
                        card.style.display = '';
                        // Re-trigger reveal
                        setTimeout(function() {
                            card.classList.add('revealed');
                        }, 50);
                    } else {
                        card.style.display = 'none';
                        card.classList.remove('revealed');
                    }
                });
            });
        });
    }

    // ========================================
    // CONTACT FORM
    // ========================================

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            var formData = new FormData(contactForm);
            var data = {};
            formData.forEach(function(value, key) {
                data[key] = value;
            });

            var emailBody = [
                'New Contact Form Submission - SYB Builders Website',
                '',
                'Name: ' + data.name,
                'Phone: ' + data.phone,
                'Email: ' + data.email,
                'Project Type: ' + (data.projectType || 'Not specified'),
                '',
                'Message:',
                data.message
            ].join('\n');

            var subject = 'New Website Inquiry: ' + data.name;
            var mailtoLink = 'mailto:info@sybbuilders.com?subject=' +
                encodeURIComponent(subject) + '&body=' + encodeURIComponent(emailBody);

            var button = contactForm.querySelector('button[type="submit"]');
            var originalText = button.textContent;

            button.textContent = 'Opening Email Client...';
            button.style.opacity = '0.7';

            window.location.href = mailtoLink;

            setTimeout(function() {
                contactForm.reset();
                button.textContent = 'Message Sent!';
                button.style.opacity = '1';

                setTimeout(function() {
                    button.textContent = originalText;
                }, 2500);
            }, 1000);
        });
    }

    // Phone number formatting
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            var value = e.target.value.replace(/\D/g, '');

            if (value.length > 10) value = value.substring(0, 10);

            if (value.length > 6) {
                value = '(' + value.substring(0, 3) + ') ' + value.substring(3, 6) + '-' + value.substring(6);
            } else if (value.length > 3) {
                value = '(' + value.substring(0, 3) + ') ' + value.substring(3);
            } else if (value.length > 0) {
                value = '(' + value;
            }

            e.target.value = value;
        });
    }

    // Form field focus styling
    var formInputs = document.querySelectorAll('.contact-form input, .contact-form textarea, .contact-form select');
    formInputs.forEach(function(input) {
        input.addEventListener('blur', function() {
            if (this.hasAttribute('required') && !this.value.trim()) {
                this.style.borderColor = '#e74c3c';
            } else {
                this.style.borderColor = '';
            }
        });
        input.addEventListener('focus', function() {
            this.style.borderColor = '';
        });
    });

    // ========================================
    // SMOOTH SCROLL (for anchor links)
    // ========================================

    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
            var targetId = this.getAttribute('href');
            if (targetId === '#') return;

            var target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                var offset = navbar ? navbar.offsetHeight : 80;
                var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({ top: top, behavior: 'smooth' });
            }
        });
    });

})();
