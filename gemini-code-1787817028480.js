const canvas = document.getElementById("wheel");
const ctx = canvas.getContext("2d");
const spinBtn = document.getElementById("spin-btn");
const resultText = document.getElementById("result");

// আপনি চাইলে পুরষ্কারের নাম বা পরিমাণ পরিবর্তন করতে পারেন
const rewards = ["১০০ পয়েন্ট", "৫০ টাকা", "লস!", "২০০ পয়েন্ট", "জ্যাকপট!", "ট্রাই এগেইন", "৫০০ টাকা", "১০ পয়েন্ট"];
const colors = ["#f72585", "#7209b7", "#3a0ca3", "#4361ee", "#4cc9f0", "#10b981", "#f59e0b", "#ef4444"];

const numSegments = rewards.length;
const arcSize = (2 * Math.PI) / numSegments;
let currentAngle = 0;
let isSpinning = false;

function drawWheel() {
    ctx.clearRect(0, 0, 350, 350);
    for (let i = 0; i < numSegments; i++) {
        const angle = currentAngle + i * arcSize;
        ctx.beginPath();
        ctx.fillStyle = colors[i];
        ctx.moveTo(175, 175);
        ctx.arc(175, 175, 175, angle, angle + arcSize);
        ctx.lineTo(175, 175);
        ctx.fill();

        ctx.save();
        ctx.translate(175, 175);
        ctx.rotate(angle + arcSize / 2);
        ctx.textAlign = "right";
        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 14px Arial";
        ctx.fillText(rewards[i], 160, 5);
        ctx.restore();
    }
}

function spin() {
    if (isSpinning) return;
    isSpinning = true;
    resultText.innerText = "ঘুরছে...";

    const spinAngle = Math.floor(Math.random() * 360) + 1440; // কমপক্ষে ৪ বার ঘুরবে
    const duration = 4000; 
    const start = performance.now();

    function animate(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const easeOut = 1 - Math.pow(1 - progress, 3);
        
        currentAngle = (easeOut * (spinAngle * Math.PI / 180)) % (2 * Math.PI);
        drawWheel();

        if (progress < 1) {
            requestAnimationFrame(animate);
        } else {
            isSpinning = false;
            calculateResult();
        }
    }
    requestAnimationFrame(animate);
}

function calculateResult() {
    const degrees = (currentAngle * 180 / Math.PI) % 360;
    const index = Math.floor((360 - degrees + 270) % 360 / (360 / numSegments));
    resultText.innerText = `🎉 আপনি পেয়েছেন: ${rewards[index]}!`;
}

drawWheel();