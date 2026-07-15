document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    /* ==========================================================================
       1. NAVBAR & MOBILE MENU
       ========================================================================== */
    const navbar = document.querySelector('.navbar');
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-links a');

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('mobile-active');
            // Animate hamburger to X
            const spans = menuToggle.querySelectorAll('span');
            if (navMenu.classList.contains('mobile-active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(5px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    }

    // Close mobile menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('mobile-active');
            const spans = menuToggle.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        });
    });

    /* ==========================================================================
       2. SCROLL REVEAL ANIMATIONS
       ========================================================================== */
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, revealOptions);

    revealElements.forEach(el => revealObserver.observe(el));

    /* ==========================================================================
       3. TIMELINE SCROLL ACTIVATION
       ========================================================================== */
    const timelineSteps = document.querySelectorAll('.timeline-step');
    const progressFill = document.querySelector('.timeline-progress-fill');

    const timelineObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Calculate progress based on how many steps are active
                const activeSteps = document.querySelectorAll('.timeline-step.active').length;
                const totalSteps = timelineSteps.length;
                if (progressFill) {
                    progressFill.style.height = `${(activeSteps / totalSteps) * 100}%`;
                }
            }
        });
    }, { threshold: 0.5 });

    timelineSteps.forEach(step => timelineObserver.observe(step));

    /* ==========================================================================
       4. ANIMATED COUNTERS
       ========================================================================== */
    const counters = document.querySelectorAll('.counter');
    
    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = +entry.target.getAttribute('data-target');
                const duration = 2000; // 2 seconds
                const increment = target / (duration / 16); // 60fps
                
                let current = 0;
                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        // Format with Indian Rupee commas if it's a large number
                        entry.target.innerText = Math.ceil(current).toLocaleString('en-IN');
                        requestAnimationFrame(updateCounter);
                    } else {
                        entry.target.innerText = target.toLocaleString('en-IN');
                    }
                };
                
                updateCounter();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => counterObserver.observe(counter));

    /* ==========================================================================
       5. INTERACTIVE DASHBOARD MOCKUP
       ========================================================================== */
    const metricCards = document.querySelectorAll('.dashboard-metrics-grid .metric-card');
    const chartPath = document.querySelector('.chart-path');
    
    // Simulate data changes when clicking dashboard cards
    metricCards.forEach(card => {
        card.addEventListener('click', () => {
            // Highlight active card
            metricCards.forEach(c => c.style.borderColor = 'var(--glass-border)');
            card.style.borderColor = 'var(--accent-purple)';
            
            // Randomize SVG line chart slightly to simulate dynamic data viewing
            if (chartPath) {
                const randomY1 = Math.floor(Math.random() * 50) + 100;
                const randomY2 = Math.floor(Math.random() * 50) + 80;
                chartPath.setAttribute('d', `M 0 180 Q 100 ${randomY1} 200 ${randomY2} T 400 60 T 500 40`);
            }
        });
    });

    /* ==========================================================================
       6. AI INSIGHTS CHAT SIMULATION
       ========================================================================== */
    const presetBtns = document.querySelectorAll('.preset-btn');
    const chatContainer = document.getElementById('chat-body-container');

    const aiResponses = {
        'sales': "Your revenue increased by 18% this month. Electronics generated the highest revenue, but profit margins decreased due to increased supplier costs.",
        'inventory': "Alert: 24 SKUs in 'Apparel' have been stagnant for 60+ days. I recommend a 15% discount campaign to clear stock and free up ₹1.2L in capital.",
        'margins': "Projecting a 4.2% drop in Q3 gross margins based on current ad spend velocity. Consider shifting budget from Top-of-Funnel to Retargeting."
    };

    presetBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Update active button state
            presetBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            const promptType = this.getAttribute('data-prompt');
            const userText = this.innerText;

            // Remove previous typing indicator if exists
            const existingTyping = document.querySelector('.typing-indicator-bubble');
            if (existingTyping) existingTyping.remove();

            // Add User Bubble
            const userBubble = document.createElement('div');
            userBubble.className = 'chat-bubble user-bubble';
            userBubble.innerText = userText;
            chatContainer.appendChild(userBubble);

            // Add Typing Indicator
            const typingBubble = document.createElement('div');
            typingBubble.className = 'chat-bubble ai-bubble typing-indicator-bubble';
            typingBubble.innerHTML = '<div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>';
            chatContainer.appendChild(typingBubble);
            
            // Scroll to bottom
            chatContainer.scrollTop = chatContainer.scrollHeight;

            // Simulate Network Delay and add AI Response
            setTimeout(() => {
                typingBubble.remove();
                
                const aiBubble = document.createElement('div');
                aiBubble.className = 'chat-bubble ai-bubble';
                aiBubble.innerText = aiResponses[promptType];
                chatContainer.appendChild(aiBubble);
                
                chatContainer.scrollTop = chatContainer.scrollHeight;
            }, 1500);
        });
    });

    /* ==========================================================================
       7. PRICING TOGGLE
       ========================================================================== */
    const billingToggle = document.getElementById('billing-toggle');
    const priceValues = document.querySelectorAll('.price-value');

    if (billingToggle) {
        billingToggle.addEventListener('change', function() {
            const isYearly = this.checked;
            
            priceValues.forEach(price => {
                // Fade out slightly
                price.style.opacity = '0';
                
                setTimeout(() => {
                    if (isYearly) {
                        price.innerText = price.getAttribute('data-yearly');
                    } else {
                        price.innerText = price.getAttribute('data-monthly');
                    }
                    // Fade back in
                    price.style.transition = 'opacity 0.3s ease';
                    price.style.opacity = '1';
                }, 150);
            });
        });
    }

    /* ==========================================================================
       8. FAQ ACCORDION
       ========================================================================== */
    const faqTriggers = document.querySelectorAll('.faq-trigger');

    faqTriggers.forEach(trigger => {
        trigger.addEventListener('click', function() {
            const parentItem = this.parentElement;
            const isOpen = parentItem.classList.contains('open');

            // Close all others (optional accordion behavior)
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('open');
            });

            // Toggle current
            if (!isOpen) {
                parentItem.classList.add('open');
            }
        });
    });

    /* ==========================================================================
       9. FORM VALIDATION
       ========================================================================== */
    const contactForm = document.getElementById('saas-contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            let isValid = true;
            
            // Basic custom validation
            const inputs = this.querySelectorAll('input, select, textarea');
            inputs.forEach(input => {
                const group = input.closest('.form-group');
                if (!input.checkValidity() || input.value.trim() === "") {
                    group.classList.add('error');
                    isValid = false;
                } else {
                    group.classList.remove('error');
                }
            });

            if (isValid) {
                // Simulate form submission success
                const btn = this.querySelector('button[type="submit"]');
                const originalText = btn.innerText;
                
                btn.innerText = "Request Sent Successfully ✓";
                btn.style.background = "#10b981"; // Success green
                btn.style.pointerEvents = "none";
                
                this.reset(); // clear form
                
                setTimeout(() => {
                    btn.innerText = originalText;
                    btn.style.background = "var(--gradient-primary)";
                    btn.style.pointerEvents = "auto";
                }, 4000);
            }
        });
        
        // Remove error states on input
        const inputs = contactForm.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('input', function() {
                this.closest('.form-group').classList.remove('error');
            });
        });
    }
});