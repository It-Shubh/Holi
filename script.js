// 🌸 HAPPY HOLI 2026 - FINAL SCRIPT 🌸
// Made with ❤️ by Shubh

document.addEventListener("DOMContentLoaded", () => {

  /* --------------------------------------------
     🌈 QUOTES (Auto Rotate)
  -------------------------------------------- */
  const quotes = [
    "🌈 Rangon se bhara ye din, khushiyon se bhara ho man 💜",
    "💗 Dosti ke rang, pyaar ke sang — Happy Holi!",
    "💚 Muskurahat aur rang, dono faila do!",
    "💙 Har pal ho gulal jaisa — mast aur rangeen!",
    "🩷 Khushiyon ka rang, Holi ke sang!"
  ];

  const quoteEl = document.getElementById("quoteText");
  if (quoteEl) {
    let i = 0;
    quoteEl.textContent = quotes[i];
    setInterval(() => {
      i = (i + 1) % quotes.length;
      quoteEl.style.opacity = 0;
      setTimeout(() => {
        quoteEl.textContent = quotes[i];
        quoteEl.style.opacity = 1;
      }, 350);
    }, 4200);
  }

  /* --------------------------------------------
     🎵 MUSIC PLAY / PAUSE
  -------------------------------------------- */
  const audio = document.getElementById("bgAudio");
  const audioBtn = document.getElementById("audioBtn");
  if (audioBtn) {
    audioBtn.addEventListener("click", () => {
      if (!audio) return;
      if (audio.paused) {
        audio.play().catch(() => {
          audioBtn.textContent = "▶ Tap to Play";
        });
        audioBtn.textContent = "⏸ Pause Music";
        audioBtn.style.boxShadow = "0 0 25px rgba(51,204,255,0.7)";
      } else {
        audio.pause();
        audioBtn.textContent = "🎵 Play Music";
        audioBtn.style.boxShadow = "0 0 18px rgba(51,204,255,0.3)";
      }
    });
  }

  /* --------------------------------------------
     🔗 BUTTON LINKS (Home → Video / Wish)
  -------------------------------------------- */
  function linkBtn(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener("click", () => {
      const href = el.dataset.href || el.getAttribute("data-href");
      if (href) window.location.href = href;
    });
  }
  linkBtn("openVideo");
  linkBtn("openWish");

  /* --------------------------------------------
     🔙 BACK BUTTONS
  -------------------------------------------- */
  function backBtn(id) {
    const b = document.getElementById(id);
    if (!b) return;
    b.addEventListener("click", () => {
      if (window.history.length > 1) {
        window.history.back();
        setTimeout(() => {
          if (document.visibilityState === "visible") {
            window.location.href = "index.html";
          }
        }, 400);
      } else {
        window.location.href = "index.html";
      }
    });
  }
  backBtn("backBtnVideo");
  backBtn("backBtnWish");

  /* --------------------------------------------
     💌 FORM (Wish Page + Formspree)
  -------------------------------------------- */
  const form = document.getElementById("wishForm");
  const clearBtn = document.getElementById("clearBtn");

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const name = form.querySelector("input[name='name']").value.trim();
      const msg = form.querySelector("textarea[name='message']").value.trim();

      if (!name || !msg) {
        alert("⚠️ Please fill in your Name and Message before submitting!");
        return;
      }

      try {
        const formData = new FormData(form);
        const response = await fetch(form.action, {
          method: "POST",
          body: formData,
          headers: { Accept: "application/json" },
        });

        if (response.ok) {
          // 🎉 Success message
          form.innerHTML = `
            <div style="text-align:center; padding:40px;">
              <h2 style="color:#66ccff;">💌 Thank You, ${name}!</h2>
              <p style="font-size:16px;">Your colorful Holi wish has been sent successfully! 🌈</p>
              <button class="neon-btn" id="backToHome" style="margin-top:20px;">⬅ Back to Home</button>
            </div>
          `;

          const backHome = document.getElementById("backToHome");
          backHome.addEventListener("click", () => {
            window.location.href = "index.html";
          });
        } else {
          alert("❌ Oops! Something went wrong. Please try again later.");
        }
      } catch (error) {
        alert("⚠️ Network Error. Please check your connection.");
      }
    });

    if (clearBtn) clearBtn.addEventListener("click", () => form.reset());
  }

  /* --------------------------------------------
     🎥 VIDEO AUTOPLAY HANDLER
  -------------------------------------------- */
  const video = document.getElementById("holiVideo");
  if (video) {
    const auto = location.hash.includes("autoplay") || location.search.includes("autoplay=1");
    if (auto) {
      video.play().catch(() => {});
    }

    video.addEventListener("play", () => {
      if (audio && !audio.paused) audio.pause();
    });
  }

  /* --------------------------------------------
     🎆 GULAL PARTICLE BACKGROUND
  -------------------------------------------- */
  const canvas = document.getElementById("bgCanvas");
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext("2d");
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    const colors = ["#ff66cc", "#33ccff", "#ff9933", "#ffff66", "#66ff99"];
    let particles = [];

    function makeParticles() {
      particles = [];
      const count = Math.min(150, Math.floor(w / 8));
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 1 + Math.random() * 4,
          color: colors[Math.floor(Math.random() * colors.length)],
          vx: -0.6 + Math.random() * 1.2,
          vy: 0.3 + Math.random() * 1.8,
          alpha: 0.5 + Math.random() * 0.6,
        });
      }
    }

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      makeParticles();
    }
    window.addEventListener("resize", resize);

    function animate() {
      ctx.clearRect(0, 0, w, h);
      const g = ctx.createRadialGradient(w / 2, h / 2, w / 5, w / 2, h / 2, Math.max(w, h));
      g.addColorStop(0, "rgba(51,204,255,0.04)");
      g.addColorStop(1, "rgba(5,0,10,1)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      for (let p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();

        p.x += p.vx;
        p.y += p.vy;
        p.x += Math.sin((p.y + Date.now() / 1000) * 0.01) * 0.2;
        if (p.y > h + 10) p.y = -10;
        if (p.x > w + 10) p.x = -10;
        if (p.x < -10) p.x = w + 10;
      }

      ctx.globalAlpha = 1;
      requestAnimationFrame(animate);
    }

    makeParticles();
    animate();
  }

  /* --------------------------------------------
     ⌨️ Accessibility shortcut
  -------------------------------------------- */
  window.addEventListener("keydown", (e) => {
    if (e.code === "Space" && document.activeElement === audioBtn) {
      e.preventDefault();
      audioBtn.click();
    }
  });

});