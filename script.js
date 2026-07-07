document.addEventListener("DOMContentLoaded", function() {

    // 1. Digital Fire Canvas Background Effect
    // This creates the subtle, Matrix-like digital grid in the background
    const canvas = document.getElementById('digitalFireCanvas');
    const ctx = canvas.getContext('2d');

    // Set canvas size to full screen
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Characters for the Matrix-style rain (can be customization)
    const characters = '01morenoforger01responsive01clean01fire01';
    const drops = [];
    const fontSize = 14;
    const columns = canvas.width / fontSize; // Number of rain columns

    // Set initial position of rain drops
    for (let x = 0; x < columns; x++) {
        drops[x] = 1; // Start with drop at vertical position 1
    }

    // Function to draw Matrix rain
    function draw() {
        // Draw slightly translucent black background to create fading effect
        ctx.fillStyle = 'rgba(17, 30, 32, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Set character color (vibrant neon green with glow effect)
        ctx.fillStyle = '#11f26f'; 
        ctx.font = fontSize + 'px monospace';
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#11f26f';

        // Draw drops
        for (let i = 0; i < drops.length; i++) {
            const text = characters[Math.floor(Math.random() * characters.length)];
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);

            // If drop reaches bottom or randomly resets, move back to top
            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
    }
    // Render loop
    setInterval(draw, 33); // Higher interval for smooth performance

    // Handle resize
    window.addEventListener('resize', function() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });


    // 2. Typing Effect (Advanced Engine)
    const textElement = document.querySelector(".typing-text");
    const words = ["Frontend Developer", "Interface Designer", "Clean Coder", "UI Optimize"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    function typeEffect() {
        const currentWord = words[wordIndex];
        const displayedText = isDeleting 
            ? currentWord.substring(0, charIndex--) 
            : currentWord.substring(0, charIndex++);

        textElement.textContent = displayedText;

        // Speed adjustment logic
        if (isDeleting) typeSpeed = 50; // Deleting speed
        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true; // Finished typing word
            typeSpeed = 2000; // Pause at the end of the word
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false; // Finished deleting word
            wordIndex = (wordIndex + 1) % words.length; // Move to next word
            typeSpeed = 300; // Pause before typing next word
        } else {
            if (!isDeleting) typeSpeed = 100; // Normal typing speed
        }

        setTimeout(typeEffect, typeSpeed);
    }
    // Start typing
    typeEffect();


    // 3. Scroll Reveal & Intersection Observer (For advanced interaction)
    // This observer triggers effects only when the section is scrolled into view
    const revealElements = document.querySelectorAll('.reveal');
    const progressBars = document.querySelectorAll('.skill-bar .progress');
    const skillSection = document.getElementById('skills');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active'); // Fade in/up section
                observer.unobserve(entry.target); // Only trigger once

                // Specialized logic for skill section: Animate the progress bars
                if(entry.target === skillSection) {
                    animateSkills();
                }
            }
        });
    }, { 
        threshold: 0.15 // Section must be 15% visible before triggering
    });

    revealElements.forEach(element => revealObserver.observe(element));

    // Function specifically to animate skill bar width
    function animateSkills() {
        progressBars.forEach(bar => {
            const width = bar.dataset.width; // Retrieve percentage from HTML
            bar.style.width = width; // Apply width to activate transition
        });
    }


    // 4. Smooth Scroll for internal navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });


    // 5. Mobile Menu Toggle (Functionality)
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    if(mobileMenu) {
        mobileMenu.addEventListener('click', () => {
            mobileMenu.classList.toggle('active'); // Hamburger animation
            navLinks.classList.toggle('active'); // Nav expanded
        });
    }

});