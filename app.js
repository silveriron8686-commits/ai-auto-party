(() => {
  // Organizer display name shown in copy / instructions
  const ORGANIZER_NAME = "은철";
  // Optional one-line hint, e.g. "디비전 OO 채널에서 DM"
  // Leave empty if you don't want an extra hint. No fake deep links.
  const TEAMS_CHAT_HINT = "";

  const nameEls = document.querySelectorAll("[data-organizer-name]");
  nameEls.forEach((el) => {
    el.textContent = ORGANIZER_NAME;
  });

  const hintEl = document.getElementById("teams-hint");
  if (hintEl && TEAMS_CHAT_HINT.trim()) {
    hintEl.hidden = false;
    hintEl.textContent = TEAMS_CHAT_HINT.trim();
  }

  const template = [
    `${ORGANIZER_NAME}님, AI 업무자동화 실전 파티 신청합니다.`,
    `이름: (이름)`,
    `참여 의지: (왜 참여하고 싶은지 / 자동화하고 싶은 업무를 한두 줄로)`,
  ].join("\n");

  const templateEl = document.getElementById("apply-template");
  if (templateEl) templateEl.textContent = template;

  const copyBtn = document.getElementById("copy-template");
  const statusEl = document.getElementById("copy-status");

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.left = "-9999px";
    document.body.appendChild(area);
    area.select();
    document.execCommand("copy");
    document.body.removeChild(area);
  }

  copyBtn?.addEventListener("click", async () => {
    try {
      await copyText(template);
      if (statusEl) {
        statusEl.textContent = "복사됐어요. 단톡·Teams에 붙여넣고 이름·의지만 채워 보내 주세요.";
        statusEl.className = "form-status ok";
      }
    } catch {
      if (statusEl) {
        statusEl.textContent = "복사에 실패했어요. 위 문구를 길게 눌러 직접 복사해 주세요.";
        statusEl.className = "form-status error";
      }
    }
  });

  // Section reveal on scroll (skipped when reduced motion)
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion && "IntersectionObserver" in window) {
    const targets = document.querySelectorAll(
      "main > section .section-inner, .case, .snippet, .outcome-list li"
    );
    targets.forEach((el) => el.classList.add("reveal"));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );

    targets.forEach((el) => observer.observe(el));
  }
})();
