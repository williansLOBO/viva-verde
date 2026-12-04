// EcoViva – interações da página
document.addEventListener("DOMContentLoaded", () => {
  // Menu móvel
  const btn = document.querySelector('header button[aria-label]');
  const menu = document.getElementById("menu-movel");
  const iconOpen = btn.innerHTML;
  const iconClose = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';
  const setMenu = (open) => {
    menu.hidden = !open;
    btn.setAttribute("aria-expanded", String(open));
    btn.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    btn.innerHTML = open ? iconClose : iconOpen;
  };
  btn.addEventListener("click", () => setMenu(menu.hidden));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
  window.matchMedia("(min-width: 1024px)").addEventListener("change", (e) => { if (e.matches) setMenu(false); });
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

  // Dúvidas frequentes (acordeão)
  const respostas = [
    "Sim. Somadas, as escolhas de milhões de pessoas reduzem resíduos, emissões e consumo de recursos de forma significativa.",
    "Comece pelo que é mais simples: reduzir descartáveis, economizar água e energia e separar o lixo. Depois, avance aos poucos.",
    "Organize mutirões de limpeza, hortas comunitárias e rodas de conversa. Assine nosso compromisso e compartilhe com seu grupo.",
  ];
  const faqBtns = document.querySelectorAll("#faq button");
  faqBtns.forEach((b, i) => {
    let p = b.nextElementSibling;
    if (!p) { p = document.createElement("p"); p.className = "px-5 pb-5 text-muted-foreground"; p.textContent = respostas[i]; b.after(p); }
    p.hidden = b.getAttribute("aria-expanded") !== "true";
    b.addEventListener("click", () => {
      const abrir = b.getAttribute("aria-expanded") !== "true";
      faqBtns.forEach((o) => { o.setAttribute("aria-expanded", "false"); o.nextElementSibling.hidden = true; o.querySelector("svg").classList.remove("rotate-180"); });
      if (abrir) { b.setAttribute("aria-expanded", "true"); p.hidden = false; b.querySelector("svg").classList.add("rotate-180"); }
    });
  });

  // Teste da pegada ambiental
  const pontos = [3, 2, 2, 1, 1];
  const boxes = document.querySelectorAll('#pegada input[type="checkbox"]');
  const resultado = document.querySelector('#pegada [aria-live]');
  const titulo = resultado.querySelector("p.font-display");
  const barra = resultado.querySelector(".bg-accent");
  const desc = titulo.nextElementSibling.nextElementSibling;
  const atualizar = () => {
    let s = 0;
    boxes.forEach((b, i) => { if (b.checked) s += pontos[i]; });
    const n = s <= 2 ? ["Pegada leve", "Ótimo! Você já tem hábitos sustentáveis. Continue inspirando outras pessoas."]
      : s <= 5 ? ["Pegada moderada", "Bom caminho! Escolha um hábito para mudar esta semana."]
      : ["Pegada alta", "Há muito espaço para melhorar. Confira nossas práticas e comece hoje."];
    titulo.textContent = n[0]; desc.textContent = n[1]; barra.style.width = (s / 9) * 100 + "%";
  };
  boxes.forEach((b) => b.addEventListener("change", atualizar));
  atualizar();

  // Formulário de compromisso
  const form = document.querySelector("#compromisso form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const ok = document.createElement("div");
    ok.className = "rounded-2xl bg-background p-8 text-center text-foreground";
    ok.setAttribute("role", "status");
    ok.innerHTML = '<p class="font-display text-2xl font-bold">Obrigado por fazer parte!</p><p class="mt-2 text-muted-foreground">Seu compromisso foi registrado. Juntos, preservamos o futuro.</p>';
    form.replaceWith(ok);
  });
});

// Contadores animados — apenas na primeira aparição
(() => {
  // src/lib/animated-counters.ts
  function initAnimatedCounters(section) {
    const counters = Array.from(section.querySelectorAll("[data-counter-value]"));
    let started = false;
    let frame = 0;
    const duration = 2200;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    function render(progress) {
      const eased = 1 - Math.pow(1 - progress, 3);
      counters.forEach((counter) => {
        const target = Number(counter.dataset["counterValue"]);
        const decimals = Number(counter.dataset["counterDecimals"] ?? 0);
        const scale = 10 ** decimals;
        const value = progress === 1 ? target : Math.floor(target * eased * scale) / scale;
        counter.textContent = value.toLocaleString("pt-BR", {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals
        });
      });
    }
    render(0);
    const finish = () => {
      window.cancelAnimationFrame(frame);
      render(1);
      section.dataset["counterState"] = "complete";
    };
    const onMotionChange = () => {
      if (motion.matches && started)
        finish();
    };
    motion.addEventListener("change", onMotionChange);
    function start() {
      if (started)
        return;
      started = true;
      section.dataset["counterState"] = "running";
      if (motion.matches) {
        finish();
        return;
      }
      let startTime;
      const tick = (time) => {
        startTime ??= time;
        const progress = Math.min((time - startTime) / duration, 1);
        render(progress);
        if (progress < 1)
          frame = window.requestAnimationFrame(tick);
        else
          section.dataset["counterState"] = "complete";
      };
      frame = window.requestAnimationFrame(tick);
    }
    const observer = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        start();
        observer?.disconnect();
      }
    }, { threshold: 0.15 });
    if (observer)
      observer.observe(section);
    else {
      started = true;
      finish();
    }
    return () => {
      observer?.disconnect();
      window.cancelAnimationFrame(frame);
      motion.removeEventListener("change", onMotionChange);
    };
  }

  // ../tmp/ecoviva-counter-entry.ts
  document.addEventListener("DOMContentLoaded", () => {
    const section = document.querySelector("[data-animated-counters]");
    if (section)
      initAnimatedCounters(section);
  });
})();

// Navbar com efeito de vidro: sombra mais forte ao rolar
document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector("header");
  if (!header) return;
  const on = ["bg-deep/80", "shadow-[0_8px_32px_-8px_rgb(0_0_0/0.45)]"];
  const off = ["shadow-[0_4px_20px_-10px_rgb(0_0_0/0.3)]"];
  const update = () => {
    const s = window.scrollY > 10;
    on.forEach((c) => header.classList.toggle(c, s));
    off.forEach((c) => header.classList.toggle(c, !s));
  };
  update();
  window.addEventListener("scroll", update, { passive: true });
});
