/* ================= START BUTTON ================= */
document.addEventListener("DOMContentLoaded", () => {
  const startBtn = document.getElementById("startBtn");
  const fireworksContainer = document.getElementById("jsi-fireworks-container");
  const typingBox = document.querySelector(".typing-box");
  const audio = document.getElementById("backsound");

  // pastikan awalnya hidden
  fireworksContainer.style.display = "none";
  typingBox.style.display = "none";

  startBtn.addEventListener("click", () => {
    console.log("START CLICKED"); // DEBUG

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
let fireworkInterval = 900;
let fireworkTimer;

function startFireworks() {
  if (fireworksStarted) return;
  fireworksStarted = true;

  const container = $('#jsi-fireworks-container');
  const width = container.width();
  const height = container.height();

  const canvas = $('<canvas/>')
    .attr({ width, height })
    .appendTo(container)[0];

  const ctx = canvas.getContext('2d');
  let particles = [];

  function spawnFirework() {
    const x = Math.random() * width;
    const y = Math.random() * height / 2;
    const color = `hsl(${Math.random() * 360}, 100%, 60%)`;

    for (let i = 0; i < 40; i++) {
      const angle = (Math.PI * 2 / 40) * i;
      const speed = Math.random() * 3 + 1;

      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 60,
        color
      });
    }
  }

  function loop() {
    requestAnimationFrame(loop);
    ctx.clearRect(0, 0, width, height);

    particles = particles.filter(p => p.life > 0);

    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.05;
      p.life--;

      ctx.shadowBlur = 10;
      ctx.shadowColor = p.color;
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x, p.y, 3, 3);
    });
  }

  fireworkTimer = setInterval(spawnFirework, fireworkInterval);
  loop();
}

function boostFireworks() {
  clearInterval(fireworkTimer);
  fireworkTimer = setInterval(() => {
    for (let i = 0; i < 3; i++) spawnFirework();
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

  const texts = [
    "Hi...",
    "Hello...",
    "My twin  ",
    "Edén pake é",
    "Tahun sudah berganti",
    "Tapi twin gua tetep 1",
    "Cuma lu  ",
    "Ga akan pernah terganti",
    "Terima kasih untuk semuanya",
    "Makasih udah hadir di hidup gua",
    "Makasih udah mau jadi twin gua",
    "Makasih udah bikin hari gua jauh lebih berwarna",
    "Baru kali ini gua punya twin yang kaya elu",
    "Asik    ",
    "Ga boring",
    "Bikin happy terus",
    "Makasih udah selalu sabar ngadepin  gua",
    "Maaf    ",
    "Maaf, kalo gua masih banyak kurangnya",
    "Andalin gua terus di sulitnya hari-hari lu ya",
    "Aduin semuanya ke gua den",
    "Gua bakal seneng banget",
    "Deden...",
    "Gua sayang sama lu",
    "Beneran  ",
    "Jangan diketawain",
    "In another life",
    "(Kalo beneran ada)",
    "Gua mau ketemu sama lu lagi",
    "Gua mau jadi twin lu lagi",
    "Denn... ",
    "Kalo gua ada salah",
    "Tolong diingetin ya",
    "Diomongin aja",
    "Biar gua sadar",
    "..........",
    "Gaada istilah new year new me",
    "Gua akan tetap selalu sama",
    "Jadi twin lu seperti di tahun sebelumnya",
    "Harapan gua di tahun ini cuma 1",
    "Semoga kita makin awet ya",
    "Jangan pernah bosen sama gua",
    "Gua masih punya banyak meme yang harus ditunjukin",
    "Jangan cape-cape sama gua ya",
    "..........",
    "Udah deh",
    "Gatau mau ngetik apa lagi",
    "Intinya cuma 3",
    "Terima Kasih",
    "Gua sayang sama lu",
    "dan...",
    "Maaf belum bisa jadi yang terbaik",
    ".......",
    "Bye Edén",
    "Makasih udah mau baca sampai akhir",
    "I Love You",
    "❤️❤️❤️",
    "-Johan ganteng"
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
        // 🔚 STOP DI TEKS TERAKHIR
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
        textIndex++; // ❌ TANPA MODULO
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
