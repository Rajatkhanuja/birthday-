// Cursor following effect
const cursor = document.querySelector('.cursor');
document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

// Typing effect
const greetingText = "Hey You Know What! You're the most adorable girl I ever met! 💖";
const greetingElement = document.querySelector('.greeting');
let charIndex = 0;

function typeGreeting() {
    if (charIndex < greetingText.length) {
        greetingElement.textContent += greetingText.charAt(charIndex);
        charIndex++;
        setTimeout(typeGreeting, 100);
    }
}

// Floating elements
const floatingElements = ['click','💖', '✨', '🌸', '💫', '💕'];
function createFloating() {
    const element = document.createElement('div');
    element.className = 'floating';
    element.textContent = floatingElements[Math.floor(Math.random() * floatingElements.length)];
    element.style.left = Math.random() * 100 + 'vw';
    element.style.top = Math.random() * 100 + 'vh';
    element.style.fontSize = (Math.random() * 20 + 20) + 'px';
    document.body.appendChild(element);

    gsap.to(element, {
        y: -500,
        x: Math.random() * 100 - 50,
        rotation: Math.random() * 360,
        duration: Math.random() * 3 + 3,
        opacity: 1,
        ease: "none",
        onComplete: () => element.remove()
    });
}

// Initialize animations
window.addEventListener('load', () => {
    gsap.to('h1', { opacity: 1, duration: 1, y: 20, ease: "bounce.out" });
    gsap.to('.cta-button', { opacity: 1, duration: 1, y: -20, ease: "back.out" });
    typeGreeting();
    setInterval(createFloating, 1000);
});

// Music handling
const bgMusic = document.getElementById('bg-music');
let musicPlayed = false;

// Play music when user interacts ANYWHERE on the page
document.body.addEventListener('click', () => {
    if (!musicPlayed) {
        bgMusic.play().then(() => {
            musicPlayed = true;
            console.log('Music started 🎶');
        }).catch((err) => {
            console.log('Autoplay blocked:', err);
        });
    }
});

const button = document.querySelector('.cta-button');

// Button hover + transition
button.addEventListener('mouseenter', () => {
    gsap.to(button, { scale: 1.1, duration: 0.3 });
});
button.addEventListener('mouseleave', () => {
    gsap.to(button, { scale: 1, duration: 0.3 });
});

// Smooth fade-out transition when button clicked
button.addEventListener('click', () => {
    gsap.to('body', {
        opacity: 0,
        duration: 1,
        onComplete: () => {
            window.location.href = 'cause.html'; // your next page
        }
    });
});
