
const home = document.getElementById("home");
const celebration = document.getElementById("celebration");
const nameInput = document.getElementById("nameInput");
const bgMusic = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

// COUNTDOWN
function updateCountdown() {
    const target = new Date("January 1, 2027 00:00:00").getTime();
    const now = Date.now();
    const distance = Math.max(0, target - now);

    document.getElementById("days").textContent =
        Math.floor(distance / 86400000).toString().padStart(2, "0");

    document.getElementById("hours").textContent =
        Math.floor((distance % 86400000) / 3600000).toString().padStart(2, "0");

    document.getElementById("minutes").textContent =
        Math.floor((distance % 3600000) / 60000).toString().padStart(2, "0");

    document.getElementById("seconds").textContent =
        Math.floor((distance % 60000) / 1000).toString().padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

// MUSIC
function toggleMusic() {
    if (bgMusic.paused) {
        bgMusic.play();
        musicBtn.textContent = "🔊 MUSIC ON";
    } else {
        bgMusic.pause();
        musicBtn.textContent = "🎵 PLAY MUSIC";
    }
}

// PERSONAL WISH
function openWish() {
    const name = nameInput.value.trim() || "FRIEND";
    document.getElementById("celebrationName").textContent = name.toUpperCase();
    home.style.display = "none";
    celebration.style.display = "flex";
}

// CELEBRATION
function celebrate() {
    openWish();
    launchBalloons();
    startCelebrationFireworks();

    if (bgMusic.paused) {
        bgMusic.play().then(() => {
            musicBtn.textContent = "🔊 MUSIC ON";
        }).catch(() => {
            musicBtn.textContent = "🎵 PLAY MUSIC";
        });
    }
}

function goHome() {
    celebration.style.display = "none";
    home.style.display = "flex";
    clearInterval(celebrationTimer);
    celebrationTimer = null;
}

// BALLOONS
function launchBalloons() {
    const colors = [
        "#ff1744", "#ffd700", "#00e5ff",
        "#76ff03", "#e040fb", "#ff9100", "#ffffff"
    ];

    for (let i = 0; i < 35; i++) {
        setTimeout(() => {
            if (celebration.style.display === "none") return;

            const balloon = document.createElement("div");
            balloon.className = "balloon";

            const color = colors[Math.floor(Math.random() * colors.length)];
            balloon.style.background = color;
            balloon.style.color = color;
            balloon.style.left = Math.random() * 95 + "vw";
            balloon.style.animationDuration = (5 + Math.random() * 5) + "s";

            document.body.appendChild(balloon);
            setTimeout(() => balloon.remove(), 11000);
        }, i * 180);
    }
}

// FIREWORKS
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

let particles = [];
let celebrationTimer = null;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function burst(x, y) {
    const colors = [
        "#ffd700", "#ff4d6d", "#ffffff",
        "#00e5ff", "#ff9f1c", "#bc7aff",
        "#7cff6b", "#ff66d9"
    ];

    const color = colors[Math.floor(Math.random() * colors.length)];
    const count = 125 + Math.floor(Math.random() * 65);

    for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 7.5 + 1.5;

        particles.push({
            x, y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 85 + Math.random() * 45,
            color,
            size: Math.random() * 2.8 + 1
        });
    }
}

function animateFireworks() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p, index) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.035;
        p.vx *= 0.99;
        p.vy *= 0.99;
        p.life--;

        ctx.globalAlpha = Math.max(0, p.life / 130);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        if (p.life <= 0) particles.splice(index, 1);
    });

    ctx.globalAlpha = 1;
    requestAnimationFrame(animateFireworks);
}

animateFireworks();

function startCelebrationFireworks() {
    clearInterval(celebrationTimer);

    for (let i = 0; i < 24; i++) {
        setTimeout(() => {
            if (celebration.style.display !== "none") {
                burst(
                    35 + Math.random() * (window.innerWidth - 70),
                    35 + Math.random() * (window.innerHeight * 0.72)
                );
            }
        }, i * 150);
    }

    celebrationTimer = setInterval(() => {
        if (celebration.style.display === "none") return;

        burst(
            35 + Math.random() * (window.innerWidth - 70),
            35 + Math.random() * (window.innerHeight * 0.72)
        );

        if (Math.random() > 0.45) {
            setTimeout(() => {
                if (celebration.style.display !== "none") {
                    burst(
                        35 + Math.random() * (window.innerWidth - 70),
                        35 + Math.random() * (window.innerHeight * 0.72)
                    );
                }
            }, 180);
        }
    }, 520);
}
