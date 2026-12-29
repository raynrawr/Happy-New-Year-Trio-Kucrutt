/* ================= VIEWPORT FIX (HP DESKTOP MODE) ================= */
function setVh() {
  let vh = window.innerHeight * 0.01;
  document.documentElement.style.setProperty('--vh', `${vh}px`);
}
setVh();
window.addEventListener('resize', setVh);

/* ================= START BUTTON ================= */
document.addEventListener("DOMContentLoaded", () => {
  const startBtn = document.getElementById("startBtn");
  const fireworksContainer = document.getElementById("jsi-fireworks-container");
  const typingBox = document.querySelector(".typing-box");
  const audio = document.getElementById("backsound");

  fireworksContainer.style.display = "none";
  typingBox.style.display = "none";

  startBtn.addEventListener("click", () => {
    startBtn.style.display = "none";
    fireworksContainer.style.display = "block";
    typingBox.style.display = "block";

    if (audio) {
      audio.volume = 0.4;
      audio.play().catch(() => {});
    }

    startFireworks();
    startTyping();
  });
});

/* ================= FIREWORKS ================= */
let fireworksStarted = false;
let fireworkTimer;
let spawnFirework; // 🔑 dibuat global

function startFireworks() {
  if (fireworksStarted) return;
  fireworksStarted = true;

  const container = $('#jsi-fireworks-container');

  const canvas = $('<canvas/>').appendTo(container)[0];
  const ctx = canvas.getContext('2d');

  function resizeCanvas() {
    canvas.width = container.width();
    canvas.height = container.height();
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  let particles = [];

  spawnFirework = function () {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height * 0.5;
    const color = `hsl(${Math.random() * 360}, 100%, 60%)`;

    for (let i = 0; i < 50; i++) {
      const angle = (Math.PI * 2 / 50) * i;
      const speed = Math.random() * 3 + 2;

      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 70,
        color
      });
    }
  };

  function loop() {
    requestAnimationFrame(loop);
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles = particles.filter(p => p.life > 0);

    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.05;
      p.life--;

      ctx.shadowBlur = 12;
      ctx.shadowColor = p.color;
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x, p.y, 3, 3);
    });
  }

  fireworkTimer = setInterval(spawnFirework, 900);
  loop();
}

function boostFireworks() {
  clearInterval(fireworkTimer);
  fireworkTimer = setInterval(() => {
    for (let i = 0; i < 4; i++) spawnFirework();
  }, 300);
}

/* ================= AUDIO FADE ================= */
function fadeOutAudio(audio, duration = 5000) {
  const step = audio.volume / (duration / 100);
  const fade = setInterval(() => {
    if (audio.volume > step) {
      audio.volume -= step;
    } else {
      audio.volume = 0;
      audio.pause();
      clearInterval(fade);
    }
  }, 100);
}

/* ================= TYPING ================= */
function startTyping() {
  const typingElement = document.getElementById("typing-text");
  if (!typingElement) return;

  const texts = [ /* (ISI TEKS KAMU — TIDAK DIUBAH) */ 
   "ㅤ", 
   "ㅤ ", 
   "ㅤ", 
   "ㅤ", 
   "ㅤ", 
   "Intro dulu ", 
   "ㅤ", 
   "ㅤ", 
   "ㅤ", 
   "Hi, halo, ini Juandra", 
   "Happy New Year 2027", 
   "Untuk my bisti", 
   "Yey, udah setahun temenan juga", 
   "Tahun baru 2027, dengan teman yang sama di tahun 2025 dan 2026", 
   "Asik deh", 
   "Makasih udah bertahan temenan sama gua", 
   "Walau suka bikin lu pada marah-marah", 
   "Itu bentuk gua menunjukkan rasa sayang", 
   "Love language kalo kata anak jaman sekarang ", 
   "Maaf, deh kalo gua sok ngartis", 
   "Sienna, jangan benci gua lagi", 
   "Jujur, sedih:((", 
   "Senan, jangan marah-marah terus", 
   "Ntar cepet tua", 
   "Makasih udah nemenin gua di tahun 2026", 
   "Semoga tahun depan masih bisa begini lagi ya ", 
   "2027, 2028, 2029, 2030...", 
   "dan seterusnya", 
   "Adik, semoga kita bisa ketemu juga ya", 
   "Kita main bertiga", 
   "Maafin kelakuan gua di tahun ini ya", 
   "Kalo nanti ada salah lagi...", 
   "Ya gua minta maaf lagi, wkwkwk", 
   "Tapi kalo udah kelewat batas", 
   "Tegur aja langsung, jangan diem-diem", 
   ".......", 
   "Bye bye, adik, bebek", 
   "Makasih udah mau baca sampai akhir", 
   "I Love You All", 
   "❤️❤️❤️", 
   "-Juandra"
  ];

  let textIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typingLoop() {
    const currentText = texts[textIndex];

    if (!isDeleting) {
      typingElement.textContent = currentText.substring(0, charIndex + 1);
      charIndex++;

      if (charIndex === currentText.length) {
        if (textIndex === texts.length - 1) {
          triggerEnding();
          return;
        }
        setTimeout(() => isDeleting = true, 1500);
      }
    } else {
      typingElement.textContent = currentText.substring(0, charIndex - 1);
      charIndex--;

      if (charIndex === 0) {
        isDeleting = false;
        textIndex++;
      }
    }

    setTimeout(typingLoop, isDeleting ? 50 : 100);
  }

  typingLoop();
}

/* ================= ENDING ================= */
function triggerEnding() {
  boostFireworks();

  const audio = document.getElementById("backsound");
  if (audio) fadeOutAudio(audio, 5000);

  setTimeout(() => {
    document.body.classList.add("fade-out");
  }, 4000);
}
