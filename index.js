
        //floating hearts background
        function createHearts() {
            const heartContainer = document.getElementById('heart-bg');
            const heartSymbols = ['❤️', '💖', '🥰', '💕', '🤭'];
            
            for (let i = 0; i < 20; i++) {
                const heart = document.createElement('div');
                heart.classList.add('heart');
                heart.innerText = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
                heart.style.left = Math.random() * 100 + 'vw';
                heart.style.animationDuration = (Math.random() * 3 + 7) + 's'; // 7-10s
                heart.style.fontSize = (Math.random() * 20 + 20) + 'px';
                heartContainer.appendChild(heart);
            }
        }
        
        // 2. The "No" button runs away
        function moveButton() {
            const noBtn = document.getElementById('no-btn');
            const x = Math.random() * (window.innerWidth - noBtn.offsetWidth - 50);
            const y = Math.random() * (window.innerHeight - noBtn.offsetHeight - 50);
            
            // Make sure it doesn't fly off screen too much, limit to simple absolute positioning for effect
            // In a real complex layout, we might just transform translate
            noBtn.style.position = 'absolute';
            noBtn.style.left = `${x}px`;
            noBtn.style.top = `${y}px`;
        }

        // 3. The "Yes" button reveals the message
        function sayYes() {
            document.getElementById('secret-message').style.display = 'block';
            document.getElementById('no-btn').style.display = 'none'; // Hide the no button
            
            // Trigger a confetti burst (simple version using emoji rain)
            for(let i=0; i<30; i++) {
                setTimeout(createHeartBurst, i * 50);
            }
        }

        function createHeartBurst() {
            const heart = document.createElement('div');
            heart.innerText = '💝';
            heart.style.position = 'fixed';
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.top = '-50px';
            heart.style.fontSize = '30px';
            heart.style.transition = 'top 2s ease-in';
            heart.style.zIndex = '9999';
            document.body.appendChild(heart);
            
            setTimeout(() => {
                heart.style.top = '110vh';
            }, 100);

            setTimeout(() => {
                heart.remove();
            }, 2100);
        }

        function toggleMusic() {
            alert("Imagine our favorite song is playing right now! 🎶");
        }

        // Initialize background on load
        window.onload = createHearts;
