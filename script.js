// New Year countdown: January 1, 2027 at midnight in the visitor's local timezone.
const newYear = new Date(2027, 0, 1, 0, 0, 0);
const byId = (id) => document.getElementById(id);

function updateCountdown() {
  const difference = newYear.getTime() - Date.now();
  if (difference <= 0) {
    byId("countdownTitle").textContent = "THE NEW YEAR IS HERE — LET'S SHINE!";
    document.querySelector(".countdown").innerHTML =
      '<div class="time-box" style="width:auto;padding:16px 24px"><strong style="font-size:clamp(17px,4vw,25px)">HAPPY NEW YEAR 2027!</strong></div>';
    clearInterval(countdownTimer);
    return;
  }
  const values = [
    Math.floor(difference / 86400000),
    Math.floor((difference % 86400000) / 3600000),
    Math.floor((difference % 3600000) / 60000),
    Math.floor((difference % 60000) / 1000)
  ];
  ["days", "hours", "minutes", "seconds"].forEach((id, index) => {
    byId(id).textContent = String(values[index]).padStart(2, "0");
  });
}
updateCountdown();
const countdownTimer = setInterval(updateCountdown, 1000);

// Share the public greeting. The visitor confirms sending inside WhatsApp.
byId("shareButton").addEventListener("click", async () => {
  const message = "✨ Happy New Year 2027! ✨\n\nMay this year bring you happiness, peace, good health, exciting opportunities and success in everything you do. May your dreams grow, your worries fade, and your days be filled with beautiful moments. Here's to a bright and wonderful 2027! 💙💜";
  const shareData = { title: "Happy New Year 2027!", text: message, url: window.location.href };
  if (navigator.share) {
    try {
      await navigator.share(shareData);
      byId("shareStatus").textContent = "Thanks for spreading the good vibes!";
    } catch (error) {
      if (error.name !== "AbortError") byId("shareStatus").textContent = "Sharing was not available. Try WhatsApp below.";
    }
  } else {
    const whatsapp = "https://wa.me/?text=" + encodeURIComponent(message + "\n" + window.location.href);
    window.open(whatsapp, "_blank", "noopener,noreferrer");
    byId("shareStatus").textContent = "WhatsApp opened. Review your message and press Send.";
  }
});

// Decorative glowing particles and occasional fireworks bursts.
const canvas = byId("particles");
const ctx = canvas.getContext("2d");
let w = 0, h = 0, sparks = [];
function resize() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  w = window.innerWidth; h = window.innerHeight;
  canvas.width = w * ratio; canvas.height = h * ratio;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}
window.addEventListener("resize", resize);
resize();

function burst(x, y) {
  const colors = [185, 205, 225, 260, 280];
  for (let i = 0; i < 52; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = .7 + Math.random() * 2.8;
    sparks.push({
      x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
      life: 45 + Math.random() * 40, max: 85, hue: colors[Math.floor(Math.random() * colors.length)],
      radius: .8 + Math.random() * 1.7
    });
  }
}
let lastBurst = 0;
function draw(time) {
  ctx.clearRect(0, 0, w, h);
  if (time - lastBurst > 1250) {
    burst(w * (.15 + Math.random() * .7), h * (.1 + Math.random() * .42));
    lastBurst = time;
  }
  sparks = sparks.filter(s => s.life > 0);
  for (const s of sparks) {
    s.x += s.vx; s.y += s.vy; s.vy += .012; s.vx *= .992; s.life--;
    ctx.globalAlpha = Math.max(0, s.life / s.max) * .75;
    ctx.fillStyle = `hsl(${s.hue}, 100%, 72%)`;
    ctx.shadowBlur = 8; ctx.shadowColor = ctx.fillStyle;
    ctx.beginPath(); ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1; ctx.shadowBlur = 0;
  requestAnimationFrame(draw);
}
requestAnimationFrame(draw);
