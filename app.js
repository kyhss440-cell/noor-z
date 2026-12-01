document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const opened = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(opened));
      toggle.textContent = opened ? "✕" : "☰";
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.textContent = "☰";
    }));
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && nav.classList.contains("open")) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.textContent = "☰";
        toggle.focus();
      }
    });
  }
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const form = document.querySelector("[data-search-form]");
  if (form) form.addEventListener("submit", event => {
    event.preventDefault();
    const query = document.getElementById("site-search").value.trim().toLocaleLowerCase();
    const message = document.getElementById("search-message");
    if (!query) { message.textContent = "തിരയാൻ ഒരു വിഷയം എഴുതുക."; return; }
    const pages = [
      ["നമസ്കാരം","salah.html",["നമസ്കാരം","സലാഹ്","വുദൂ","പ്രാർത്ഥന","നമസ്കാര ഗൈഡ്","noor prayer"]],
      ["ഹജ്ജ് & ഉംറ","hajj.html",["ഹജ്ജ്","ഉംറ","തവാഫ്","സഅ്‌യ്"]],
      ["നോമ്പ്","fasting.html",["നോമ്പ്","റമദാൻ","സൗം","ഇഫ്താർ","നോമ്പ് ഗൈഡ്","noor nomb"]],
      ["ഖുർആൻ","quran.html",["ഖുർആൻ","ആയത്ത്","സൂറത്ത്","കുർആൻ"]],
      ["ഹദീസ്","hadith.html",["ഹദീസ്","ബുഖാരി","മുസ്‌ലിം"]],
      ["ദുആകൾ","duas.html",["ദുആ","ദിക്റ്","പ്രാർത്ഥന"]],
      ["ഇബാദത്ത് · ദിക്റ് · ഹദീസ്","ibaadah.html",["ഇബാദത്ത്","ദിക്റ്","ഹദീസ്","സവാബ്"]],
      ["ഹദ്ദാദ് പദത്തുകൾ","haddad.html",["ഹദ്ദാദ്","പദത്തുകൾ","പിഡിഎഫ്","പഠനസാമഗ്രി"]]
    ];
    const matches = pages.filter(p => p[0].toLocaleLowerCase().includes(query) || p[2].some(k => k.includes(query) || query.includes(k)));
    if (matches.length) {
      message.innerHTML = matches.map(p => `<a class="text-link" href="${p[1]}">${p[0]} തുറക്കുക ↗</a>`).join(" · ");
    } else message.textContent = "ഈ വിഷയത്തിന് നേരിട്ടുള്ള പേജ് കണ്ടെത്തിയില്ല. മറ്റൊരു വാക്ക് ഉപയോഗിച്ച് തിരയൂ.";
  });
});