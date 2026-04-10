/**
 * LEEGEND MUSCLE FACTORY - Premium JS Setup
 * Handles custom cursors, scroll reveals, sticky nav, and diet plan logic.
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. CUSTOM CURSOR LOGIC
    // ==========================================
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');
    const hoverTargets = document.querySelectorAll('.hover-target, button, a, input, textarea, select');

    // Move cursor elements with mouse
    window.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        // Dot follows instantly
        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        // Outline follows with a slight trailing delay
        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 150, fill: "forwards" });
    });

    // Add glowing hover effect to interactive elements
    hoverTargets.forEach(target => {
        target.addEventListener('mouseenter', () => {
            document.body.classList.add('cursor-hover');
        });
        target.addEventListener('mouseleave', () => {
            document.body.classList.remove('cursor-hover');
        });
    });

    // ==========================================
    // 2. STICKY NAVIGATION
    // ==========================================
    const nav = document.querySelector('.premium-nav');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // ==========================================
    // 3. SCROLL REVEAL ANIMATIONS
    // ==========================================
    function reveal() {
        const reveals = document.querySelectorAll('.reveal');
        
        for (let i = 0; i < reveals.length; i++) {
            const windowHeight = window.innerHeight;
            const elementTop = reveals[i].getBoundingClientRect().top;
            const elementVisible = 100; // Point at which the animation triggers
            
            if (elementTop < windowHeight - elementVisible) {
                reveals[i].classList.add('active');
            }
        }
    }

    // Attach event listener and trigger once on load
    window.addEventListener('scroll', reveal);
    reveal();

    // ==========================================
    // 4. DIET PLANNER LOGIC (Veg vs Non-Veg & Days)
    // ==========================================
    
    // Toggle between Vegetarian and Non-Vegetarian Plans
    const typeBtns = document.querySelectorAll('.type-btn');
    const planContents = document.querySelectorAll('.diet-plan-content');

    typeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active state from all type buttons
            typeBtns.forEach(b => b.classList.remove('active'));
            // Add active state to clicked button
            btn.classList.add('active');

            // Hide all plan containers
            planContents.forEach(content => content.classList.remove('active'));
            
            // Show the targeted plan container
            const targetId = `plan-${btn.dataset.type}`;
            document.getElementById(targetId).classList.add('active');
        });
    });

    // Toggle between Days 1-7 within the active plan
    const dayBtns = document.querySelectorAll('.day-btn');

    dayBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Find the specific plan container (Veg or Non-Veg) this button belongs to
            const parentPlan = e.target.closest('.diet-plan-content');
            
            // Remove active state from all day buttons IN THIS SPECIFIC PLAN
            parentPlan.querySelectorAll('.day-btn').forEach(b => b.classList.remove('active'));
            // Add active state to clicked day button
            btn.classList.add('active');

            // Hide all day cards IN THIS SPECIFIC PLAN
            parentPlan.querySelectorAll('.day-card').forEach(card => card.classList.remove('active'));
            
            // Show the targeted day card
            const targetCardId = btn.dataset.day;
            document.getElementById(targetCardId).classList.add('active');
        });
    });

    // ==========================================
    // 5. MOBILE MENU TOGGLE
    // ==========================================
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    mobileBtn.addEventListener('click', () => {
        if (navLinks.style.display === 'flex') {
            navLinks.style.display = 'none';
        } else {
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '100%';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.background = 'rgba(5, 5, 5, 0.95)';
            navLinks.style.padding = '20px 0';
            navLinks.style.textAlign = 'center';
            navLinks.style.gap = '20px';
        }
    });

    // Close mobile menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 992) {
                navLinks.style.display = 'none';
            }
        });
    });

    // ==========================================
    // 6. FORM SUBMISSION HANDLING
    // ==========================================
    const leadForm = document.getElementById('leadForm');
    if (leadForm) {
        leadForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent page reload
            
            // In a real scenario, you'd send data to a server here.
            // For now, we show a premium alert and reset the form.
            alert('Application Received. Welcome to the elite tier. Our coaches will contact you within 24 hours.');
            leadForm.reset();
        });
    }

});