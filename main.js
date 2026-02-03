const canvas = document.getElementById("bg");
if (canvas) {
    const ctx = canvas.getContext("2d");

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = 800;
    }
    resize();
    window.addEventListener("resize", resize);

    let t = 0;

    function drawWave(y, amp, freq, color) {
        ctx.beginPath();
        ctx.moveTo(0, canvas.height / 2);
        for (let x = 0; x <= canvas.width; x += 10) {
            const waveY =
                y +
                Math.sin(x * freq + t) * amp +
                Math.cos(x * freq * 0.5 + t) * amp * 0.5;

            ctx.lineTo(x, waveY);
        }

        ctx.strokeStyle = color;
        ctx.lineWidth = 1.5;
        ctx.stroke();
    }

    function animate() {
        t += 0.02;
        const bg = ctx.createLinearGradient(0, 0, 0, canvas.height);
        bg.addColorStop(0, "#0b0f1a");
        bg.addColorStop(1, "#06070c");
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        drawWave(canvas.height * 0.45, 40, 0.02, "rgba(221, 223, 229, 0.5)");
        drawWave(canvas.height * 0.5, 60, 0.015, "rgba(0,255,200,0.25)");
        drawWave(canvas.height * 0.55, 80, 0.01, "rgba(180,120,255,0.2)");

        requestAnimationFrame(animate);
    }

    animate();
}


const words = [
    "We School",
    "Front-End Developer",
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
const speed = 100;
const delayBetweenWords = 1200;
const typingElement = document.getElementById("typing");

function typeEffect() {
    const currentWord = words[wordIndex];

    if (!isDeleting) {
        typingElement.textContent = currentWord.slice(0, charIndex + 1);
        charIndex++;

        if (charIndex === currentWord.length) {
            setTimeout(() => isDeleting = true, delayBetweenWords);
        }
    }
    else {
        typingElement.textContent = currentWord.slice(0, charIndex - 1);
        charIndex--;

        if (charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
        }
    }

    setTimeout(typeEffect, isDeleting ? speed / 3 : speed);
}

typeEffect();
