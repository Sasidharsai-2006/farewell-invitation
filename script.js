document.addEventListener('DOMContentLoaded', () => {
    // 1. Background Hearts Effect
    function createFloatingHearts() {
        const bg = document.getElementById('background');
        const heartCount = 20;

        for (let i = 0; i < heartCount; i++) {
            const heart = document.createElement('div');
            heart.classList.add('floating-heart');
            heart.innerHTML = '💖';
            
            // Random positioning and sizes
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
            heart.style.animationDelay = (Math.random() * 5) + 's';
            heart.style.fontSize = (Math.random() * 1.5 + 0.5) + 'rem';
            
            bg.appendChild(heart);
        }
    }

    createFloatingHearts();

    // 2. Button Interactions
    const btnYes = document.getElementById('btnYes');
    const btnNo = document.getElementById('btnNo');
    const mainCard = document.getElementById('mainCard');
    const successMsg = document.getElementById('successMessage');

    // Make the "No" button dodge
    function moveButtonRandomly() {
        // Change position to fixed to break layout flow safely
        btnNo.style.position = 'fixed';
        
        // Window dimensions
        const windowWidth = document.documentElement.clientWidth;
        const windowHeight = document.documentElement.clientHeight;
        
        // Button dimensions to avoid going off screen
        const btnWidth = btnNo.offsetWidth;
        const btnHeight = btnNo.offsetHeight;

        // Force explicit width to prevent resizing when position changes on mobile
        btnNo.style.width = btnWidth + 'px';
        
        // Calculate maximum allowed X and Y keeping safe margins
        const maxX = windowWidth - btnWidth - 40;
        const maxY = windowHeight - btnHeight - 40;
        
        // Generate random coordinates
        const randomX = Math.max(20, Math.floor(Math.random() * maxX));
        const randomY = Math.max(20, Math.floor(Math.random() * maxY));
        
        // Apply new coordinates
        btnNo.style.left = randomX + 'px';
        btnNo.style.top = randomY + 'px';
    }

    // Trigger dodge on both hover and touch
    btnNo.addEventListener('mouseover', moveButtonRandomly);
    btnNo.addEventListener('touchstart', (e) => {
        e.preventDefault(); // Prevents click execution completely
        moveButtonRandomly();
    });

    // 3. "Yes" Button Action (Confetti and Success Message)
    btnYes.addEventListener('click', () => {
        // Hide Main Card
        mainCard.style.display = 'none';
        
        // Show Success Message
        successMsg.style.display = 'block';
        
        // Trigger generic confetti explosion
        triggerConfetti();
    });

    function triggerConfetti() {
        const colors = ['#ff8fa3', '#ffb3c1', '#fad2e1', '#ffffff', '#ffccd5'];
        const confettiContainer = document.getElementById('confettiContainer');

        for (let i = 0; i < 150; i++) {
            const confetti = document.createElement('div');
            confetti.classList.add('confetti');
            
            // Random colors and animation paths
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.top = -10 + 'px';
            
            // Animation logic via inline keyframe generation
            const angle = Math.random() * 360;
            const size = Math.random() * 10 + 5;
            const duration = Math.random() * 2 + 3; // 3-5 seconds
            
            confetti.style.width = size + 'px';
            confetti.style.height = (size * Math.random() * 2) + 'px';
            confetti.style.transform = `rotate(${angle}deg)`;
            
            // Use Web Animations API
            confetti.animate([
                { transform: `translate3d(0, 0, 0) rotate(0deg)`, opacity: 1 },
                { transform: `translate3d(${(Math.random() - 0.5) * 200}px, ${Math.random() * 100 + 100}vh, 0) rotate(${Math.random() * 720}deg)`, opacity: 0 }
            ], {
                duration: duration * 1000,
                easing: 'cubic-bezier(.37,0,.63,1)',
                fill: 'forwards'
            });

            confettiContainer.appendChild(confetti);
            
            // Clean up old confetti
            setTimeout(() => {
                confetti.remove();
            }, duration * 1000);
        }
    }
});
