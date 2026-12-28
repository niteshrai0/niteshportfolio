const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const header = document.querySelector(".nav");
const menuToggle = document.querySelector(".menu-toggle");
const primaryNavigation = document.getElementById("primary-navigation");
if (header && menuToggle && primaryNavigation) {
  const closeMenu = () => {
    header.classList.remove("menu-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  };
  menuToggle.addEventListener("click", () => {
    const isOpen = header.classList.toggle("menu-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  });
  primaryNavigation.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", event => { if (event.key === "Escape") closeMenu(); });
  window.addEventListener("resize", () => { if (window.innerWidth > 800) closeMenu(); });
}

document.querySelectorAll("details").forEach(d=>{
  d.addEventListener("toggle",()=>{
    const s=d.querySelector("summary span");
    if(s) s.textContent=d.open?"−":"+";
  });
});
document.querySelectorAll('[data-awign-tab]').forEach(btn=>{
  btn.addEventListener('click',()=>{
    const key=btn.dataset.awignTab;
    document.querySelectorAll('[data-awign-tab]').forEach(b=>{
      const on=b===btn;b.classList.toggle('active',on);b.setAttribute('aria-pressed',on?'true':'false');
    });
    document.querySelectorAll('[data-awign-panel]').forEach(p=>p.classList.toggle('active',p.dataset.awignPanel===key));
  });
});

document.querySelectorAll('[data-risk-tab]').forEach(btn=>{
  btn.addEventListener('click',()=>{
    const key=btn.dataset.riskTab;
    document.querySelectorAll('[data-risk-tab]').forEach(b=>{
      const on=b===btn;b.classList.toggle('active',on);b.setAttribute('aria-pressed',on?'true':'false');
    });
    document.querySelectorAll('[data-risk-panel]').forEach(p=>p.classList.toggle('active',p.dataset.riskPanel===key));
  });
});
