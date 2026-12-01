/* ===== NOOR - Quran Library ===== */
(function () {
  "use strict";

  const DESC = {
    salah: "നമസ്കാരം",
    fasting: "റമദാൻ നോമ്പ്",
    hajj: "ഹജ്ജ് · ഉംറ",
    zakat: "സകാത്ത് · ദാനം",
    quran: "ഖുർആൻ മഹത്വം",
    dua: "ദുആകൾ",
    general: "പൊതു പാഠങ്ങൾ",
    character: "അഖ്ലാഖ് · പെരുമാറ്റം"
  };

  const QURAN = [
    { id:"q-salah-01", cat:"salah", surah:"അൽ-ബഖറ", ayah:"2:43", title:"നമസ്കാരം നിലനിർത്തുക", arabic:"وَأَقِيمُوا الصَّلَاةَ", translit:"Wa aqimis-salata", meaning:"നമസ്കാരം നിർവഹിക്കുക.", ref:"ഖുർആൻ 2:43", grade:"quran", benefit:"നമസ്കാരം പാലിക്കാം." },
    { id:"q-salah-02", cat:"salah", surah:"അൽ-അൻകാബൂത്ത്", ayah:"29:45", title:"നമസ്കാരം പാപം നീക്കുന്നു", arabic:"إِنَّ الصَّلَاةَ تَنْهَى عَنِ الْفَحْشَاءِ وَالْمُنْكَرِ", translit:"Innaṣ-ṣalata tanhā ʿanil-faḥshāʾi wal-munkar", meaning:"നമസ്കാരം പരസ്യമുള്ളതും മോശമായതും നിർത്തുന്നു.", ref:"ഖുർആൻ 29:45", grade:"quran", benefit:"മനസ്സ് ശുദ്ധമാകുന്നു." },
    { id:"q-fasting-01", cat:"fasting", surah:"അൽ-ബഖറ", ayah:"2:183", title:"നോമ്പ് നിർബന്ധമാക്കപ്പെട്ടു", arabic:"يَا أَيُّهَا الَّذِينَ آمَنُوا كُتِبَ عَلَيْكُمُ الصِّيَامُ", translit:"Yā ayyuhal-ladhīna āmanū kutiba ʿalaykumuṣ-ṣiyām", meaning:"വിശ്വാസികൾക്ക് നോമ്പ് നിർബന്ധമാക്കി.", ref:"ഖുർആൻ 2:183", grade:"quran", benefit:"തഖ്‌വ കൈവരിക്കാം." },
    { id:"q-hajj-01", cat:"hajj", surah:"ആലു ഇംറാൻ", ayah:"3:97", title:"ഹജ്ജ് അല്ലാഹുവിന്റെ അവകാശം", arabic:"وَلِلَّهِ عَلَى النَّاسِ حِجُّ الْبَيْتِ", translit:"Wa lillāhi ʿalan-nāsi ḥijjul-bayt", meaning:"സാധ്യമുള്ളവർക്ക് അല്ലാഹുവിന്റെ വേണ്ടിയിൽ വീടിന്റെ ഹജ്ജ് കടമയാണ്.", ref:"ഖുർആൻ 3:97", grade:"quran", benefit:"ഹജ്ജ് ഇസ്‌ലാമിന്റെ അടിസ്ഥാനം." },
    { id:"q-zakat-01", cat:"zakat", surah:"അത്തൗബ", ayah:"9:103", title:"സകാത്ത് മാലത്തെ ശുദ്ധീകരിക്കുന്നു", arabic:"خُذْ مِنْ أَمْوَالِهِمْ صَدَقَةً تُطَهِّرُهُمْ وَتُزَكِّيهِمْ بِهَا", translit:"Khudh min amwālihim ṣadaqatan tuṭahhiruhum wa tuzakkīhim bihā", meaning:"അവരുടെ മാൽസമ്പത്തിൽ നിന്ന് സദക സ്വീകരിച്ച് അവരെ ശുദ്ധീകരിക്കുക.", ref:"ഖുർആൻ 9:103", grade:"quran", benefit:"മാലവും മനസ്സും ശുദ്ധമാകുന്നു." },
    { id:"q-quran-01", cat:"quran", surah:"അൽ-അൻബിയാ", ayah:"21:10", title:"ഖുർആൻ പഠിക്കാം", arabic:"لَقَدْ أَنْزَلْنَا إِلَيْكُمْ كِتَابًا فِيهِ ذِكْرُكُمْ", translit:"Laqad anzalnā ilaykum kitāban fīhi dhikrukum", meaning:"നിങ്ങൾക്കായി ഓർമ്മപ്പെടുത്തലായ ഒരു കൃതി ഞങ്ങൾ ഇറക്കിനൽകി.", ref:"ഖുർആൻ 21:10", grade:"quran", benefit:"ഖുർആൻ ദൈനംദിന സ്വഭാവമാക്കുക." },
    { id:"q-dua-01", cat:"dua", surah:"അൽ-ബഖറ", ayah:"2:201", title:"ലോകത്തിലും അഖിറത്തിലും നന്മ", arabic:"رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ", translit:"Rabbanā ātinā fid-dunyā ḥasanatan wa fil-ākhirati ḥasanatan wa qinā ʿadhāban-nār", meaning:"ലോകത്തിലും അഖിറത്തിലും നന്മ നൽകുകയും നരകശിക്ഷയിൽ നിന്ന് രക്ഷിക്കുകയും ചെയ്യേണമേ.", ref:"ഖുർആൻ 2:201", grade:"quran", benefit:"എല്ലാ ദുആയിലും ഉൾപ്പെടുത്താം." },
    { id:"q-general-01", cat:"general", surah:"അദ്ദാരിയാത്ത്", ayah:"51:56", title:"ഇബാദത്തിന്റെ ലക്ഷ്യം", arabic:"وَمَا خَلَقْتُ الْجِنَّ وَالْإِنْسَ إِلَّا لِيَعْبُدُونِ", translit:"Wa mā khalaqtu-l-jinna wal-insa illā li-yaʿbudūn", meaning:"ജിന്നുകളെയും മനുഷ്യരെയും ആരാധനയ്ക്കായി മാത്രം സൃഷ്ടിച്ചിരിക്കുന്നു.", ref:"ഖുർആൻ 51:56", grade:"quran", benefit:"എല്ലാ പ്രവർത്തനങ്ങളും അല്ലാഹുവിന് അർപ്പിക്കുക." },
    { id:"q-character-01", cat:"character", surah:"അൽ-ഹുജ്റാത്ത്", ayah:"49:13", title:"പരസ്പരം അവഹേളിക്കരുത്", arabic:"يَا أَيُّهَا الَّذِينَ آمَنُوا لَا يَسْخَرْ قَوْمٌ مِنْ قَوْمٍ", translit:"Yā ayyuhal-ladhīna āmanū lā yaskhar qawmun min qawmin", meaning:"വിശ്വാസികളേ, ഒരു വിഭാഗം മറ്റൊരു വിഭാഗത്തെ അവഹേളിക്കരുത്.", ref:"ഖുർആൻ 49:11", grade:"quran", benefit:"പരസ്പരം ബഹുമാനിക്കുക." },
    { id:"q-character-02", cat:"character", surah:"അൽ-ഹുജ്റാത്ത്", ayah:"49:13", title:"മനുഷ്യരുടെ സമത്വം", arabic:"إِنَّ أَكْرَمَكُمْ عِنْدَ اللَّهِ أَتْقَاكُمْ", translit:"Inna akramakum ʿindallāhi atqākum", meaning:"നിങ്ങളിൽ അല്ലാഹുവിങ്കൽ ഏറ്റവും সম্মാനിക്കുന്നത് ഏറ്റവും ധർമ്മനിഷ്ഠനായവൻ ആണ്.", ref:"ഖുർആൻ 49:13", grade:"quran", benefit:"എല്ലാവരും മൂല്യമുള്ളവരാണ്." }
  ];

  const CAT = {
    all: { label:"എല്ലാം", icon:"۞" },
    salah: { label:"നമസ്കാരം", icon:"☪" },
    fasting: { label:"നോമ്പ്", icon:"☾" },
    hajj: { label:"ഹജ്ജ് · ഉംറ", icon:"🕋" },
    zakat: { label:"സകാത്ത്", icon:"💰" },
    quran: { label:"ഖുർആൻ", icon:"۞" },
    dua: { label:"ദുആ", icon:"🤲" },
    general: { label:"പൊതു", icon:"✦" },
    character: { label:"അഖ്ലാഖ്", icon:"✨" }
  };

  const GRADE_LABEL = { quran:"ഖുർആൻ", sahih:"സഹീഹ്", hasan:"ഹസൻ", daif:"ദഈഫ്" };
  const state = { category:"all", query:"" };
  let bookmarks = [];
  try {
    const stored = JSON.parse(localStorage.getItem("noor_quran_bookmarks") || "[]");
    bookmarks = Array.isArray(stored) ? stored : [];
  } catch (_) {
    bookmarks = [];
  }

  const GRID = document.getElementById("quran-grid");
  if (!GRID) return;

  function esc(text) {
    return String(text).replace(/[&<>\"']/g, char => ({
      "&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;", "'":"&#39;"
    }[char]));
  }

  function entryHTML(entry) {
    const marked = bookmarks.includes(entry.id);
    return `<article class="entry-card" data-id="${esc(entry.id)}" data-category="${esc(entry.cat)}">
      <div class="entry-head">
        <span class="entry-category">${esc(CAT[entry.cat].label)}</span>
        <span class="entry-grade grade-${entry.grade}">${GRADE_LABEL[entry.grade]}</span>
      </div>
      <h3 class="entry-title">${esc(entry.title)}</h3>
      <div class="entry-meta" style="margin:6px 0;font-size:12px;color:#a17e43;font-weight:700;letter-spacing:1px">${esc(entry.surah)} · ${esc(entry.ayah)}</div>
      <div class="entry-arabic" dir="rtl">${esc(entry.arabic)}</div>
      <div class="entry-translit">${esc(entry.translit)}</div>
      <p class="entry-meaning">${esc(entry.meaning)}</p>
      <p class="entry-benefit"><strong>പരിശീലനം:</strong> ${esc(entry.benefit)}</p>
      <div class="entry-meta">
        <span class="entry-ref">${esc(entry.ref)}</span>
        <button class="bookmark-btn" aria-label="ബുക്ക്മാർക്ക്" data-id="${esc(entry.id)}" aria-pressed="${marked}">${marked ? "♥" : "♡"}</button>
      </div>
      <div class="entry-actions">
        <button class="button button-light btn-sm" data-copy="${esc(entry.id)}" title="പകർത്തുക">പകർത്തുക</button>
        <a class="button button-light btn-sm" href="index.html" title="ഹോം">ഹോം ↗</a>
      </div>
    </article>`;
  }

  function render() {
    const query = state.query.toLocaleLowerCase();
    const filtered = QURAN.filter(entry => {
      if (state.category !== "all" && entry.cat !== state.category) return false;
      if (!query) return true;
      const text = `${entry.title} ${entry.meaning} ${entry.arabic} ${entry.translit} ${entry.surah} ${entry.ref}`.toLocaleLowerCase();
      return text.includes(query);
    });

    document.getElementById("quran-count").textContent = `${filtered.length} ആയത്തുകൾ`;
    GRID.innerHTML = filtered.length
      ? filtered.map(entryHTML).join("")
      : `<p class="empty-state">അനുയോജ്യമായ ആയത്തുകൾ കണ്ടെത്തിയില്ല.</p>`;

    document.querySelectorAll("#quran-pills .pill-btn").forEach(button => {
      const active = button.dataset.category === state.category;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    attachBookmarks();
    attachCopies();
  }

  function attachBookmarks() {
    document.querySelectorAll(".bookmark-btn").forEach(button => {
      button.addEventListener("click", () => {
        const index = bookmarks.indexOf(button.dataset.id);
        if (index > -1) bookmarks.splice(index, 1);
        else bookmarks.push(button.dataset.id);
        try { localStorage.setItem("noor_quran_bookmarks", JSON.stringify(bookmarks)); } catch (_) {}
        render();
      });
    });
  }

  function attachCopies() {
    document.querySelectorAll("[data-copy]").forEach(button => {
      button.addEventListener("click", () => {
        const entry = QURAN.find(item => item.id === button.dataset.copy);
        if (!entry) return;
        const text = `${entry.title}\n${entry.surah} ${entry.ayah}\n${entry.arabic}\n${entry.translit}\n${entry.meaning}\n${entry.ref}`;
        if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard.writeText(text).then(() => {
            const old = button.textContent;
            button.textContent = "പകർത്തി!";
            setTimeout(() => { button.textContent = old; }, 1200);
          }).catch(() => prompt("പകർത്തുക:", text));
        } else {
          prompt("പകർത്തുക:", text);
        }
      });
    });
  }

  const guide = document.getElementById("quran-guide");
  if (guide) {
    guide.innerHTML = Object.entries(CAT).filter(([key]) => key !== "all").map(([key, category]) => {
      const count = QURAN.filter(entry => entry.cat === key).length;
      return `<article class="guide-card"><div class="guide-top"><span class="guide-icon">${category.icon}</span><span>${esc(category.label)}</span></div><p>${esc(DESC[key])}</p><div class="guide-foot">${count} ആയത്തുകൾ · ഖുർആൻ ലൈബ്രറി</div></article>`;
    }).join("");
  }

  const pills = document.getElementById("quran-pills");
  if (pills) {
    pills.innerHTML = Object.entries(CAT).map(([key, category]) =>
      `<button class="pill-btn" data-category="${key}" aria-pressed="${key === state.category}">${category.icon} ${esc(category.label)}</button>`
    ).join("");
    pills.querySelectorAll(".pill-btn").forEach(button => {
      button.addEventListener("click", () => {
        state.category = button.dataset.category;
        render();
      });
    });
  }

  const search = document.getElementById("quran-search");
  if (search) {
    search.addEventListener("input", () => {
      state.query = search.value.trim();
      render();
    });
  }

  const verseContainer = document.getElementById("quran-verse-of-day");
  if (verseContainer) {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    const day = Math.floor((now - start) / 86400000);
    const entry = QURAN[day % QURAN.length];
    let dayLabel = "";
    try {
      dayLabel = new Intl.DateTimeFormat("ml-IN", { weekday:"long", day:"numeric", month:"long" }).format(now);
    } catch (_) {
      dayLabel = now.toDateString();
    }
    verseContainer.innerHTML = `
      <div class="day-mark">ഇന്നത്തെ ആയത്ത് · ${esc(dayLabel)}</div>
      <h3>${esc(entry.title)}</h3>
      <div class="day-arabic" dir="rtl">${esc(entry.arabic)}</div>
      <div style="font-size:12.5px;color:var(--muted);font-style:italic;margin-bottom:6px">${esc(entry.translit)}</div>
      <p>${esc(entry.meaning)}</p>
      <p class="day-source">${esc(entry.surah)} ${esc(entry.ayah)} · ${GRADE_LABEL[entry.grade]}</p>
      <p>${esc(entry.benefit)}</p>`;
  }

  render();
})();
