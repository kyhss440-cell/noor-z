/* ===== NOOR · Advanced Ibadah Library (Dhikr & Hadith) ===== */
(function(){
  "use strict";

  const DESC = {
    salah:'അഞ്ചുനേരത്തെ നമസ്കാരത്തിനുമുള്ള ദിക്റുകൾ',
    dhikr:'നബി ﷺ പഠിപ്പിച്ച ദൈനംദിന ദിക്റുകൾ',
    fasting:'റമദാനിലെ നോമ്പുമായി ബന്ധപ്പെട്ട ദുആകൾ',
    hajj:'ഹജ്ജ് · ഉംറ യാത്രയിലെ തൽബിയായും ദിക്റുകളും',
    zakat:'സകാത്ത് · ദാനധർമ്മവുമായി ബന്ധപ്പെട്ട്',
    quran:'ഖുർആൻ പാരായണത്തിന് മുൻപുള്ള ദുആകൾ',
    dua:'ജീവിത സാഹചര്യങ്ങൾക്ക് അനുയോജ്യമായ ദുആകൾ',
    general:'എല്ലാ ഇബാദത്തിലും പൊതുവായ പാഠങ്ങൾ'
  };

  const IBAADAH = [
    {id:'dhikr-ruku',cat:'salah',title:'റുകൂക്കിലെ ദിക്റ്',arabic:'سُبْحَانَ رَبِّيَ الْعَظِيمِ',translit:'Subḥāna Rabbīyal-ʿAẓīm',meaning:'എന്റെ മഹത്വവൻ്റെ കർത്താവ് പവിത്രനാണ്.',ref:'സഹീഹുൽ ബുഖാരി · 739; സഹീഹ് മുസ്‌ലിം · 482',grade:'sahih',benefit:'റുകൂക്കിൽ അല്ലാഹുവിന്റെ മഹത്വം ഓർമ്മപ്പെടുത്താം.',times:3,related:'salah.html'},
    {id:'dhikr-sujood',cat:'salah',title:'സുജൂദിലെ ദിക്റ്',arabic:'سُبْحَانَ رَبِّيَ الْأَعْلَى',translit:'Subḥāna Rabbīyal-Aʿlā',meaning:'എന്റെ ഉയർന്ന കർത്താവ് പവിത്രനാണ്.',ref:'സഹീഹുൽ ബുഖാരി · 791; സഹീഹ് മുസ്‌ലിം · 482',grade:'sahih',benefit:'സുജൂദിൽ അല്ലാഹുവിനോട് വിനയിക്കാം.',times:3,related:'salah.html'},
    {id:'salah-tasbih',cat:'salah',title:'നമസ്കാരം കഴിഞ്ഞുള്ള തസ്ബീഹ്',arabic:'سُبْحَانَ اللَّهِ · الْحَمْدُ لِلَّهِ · اللَّهُ أَكْبَرُ',translit:'Subḥānallāh · al-ḥamdu lillāh · Allāhu akbar',meaning:'അல்லാഹു പവിത്രനാണ് · അല്ലാഹുവിന് സ്തുതി · അല്ലാഹു മഹത്വവാൻ.',ref:'സഹീഹുൽ ബുഖാരി · 3171; സഹീഹ് മുസ്‌ലിം · 2725',grade:'sahih',benefit:'നമസ്കാരം കഴിഞ്ഞ് ഓരോ ദിക്റും 33 തവണം ചൊല്ലാം.',times:33,related:'salah.html'},
    {id:'salah-fajr',cat:'salah',title:'ഫജ്ർ ശേഷത്തെ ദിക്റ്',arabic:'لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ',translit:'Lā ilāha illallāhu waḍdahu lā sharīka lahū',meaning:'അല്ലാഹുവിനു സമান্তര ആരും ഇല്ല; അവരുടെ ഏകപതിയായി വിശ്വസിക്കുന്നു.',ref:'സഹീഹ് മുസ്‌ലിം · പതിപ്പുകൾക്കനുസരിച്ച് നമ്പറിൽ വ്യത്യാസമുണ്ടാകാം',grade:'hasan',benefit:'ഫജ്ർ നമസ്കാര ശേഷം ദിവസം ആരംഭിക്കാം.',related:'salah.html'},
    {id:'dhikr-morning',cat:'dhikr',title:'പ്രഭാത ദിക്റുകൾ',arabic:'اللَّهُمَّ بِكَ أَصْبَحْنَا · وَبِكَ أَمْسَيْنَا',translit:'Allāhumma bika aṣbaḥnā · wa bika amsaynā',meaning:'അല്ലാഹുവേ, പുലര്ച്ചിനും വൈകുന്നേരത്തിനും നിങ്ങളുടെ അനുഗ്രഹത്തിന് നന്ദി.',ref:'സുനൻ അബൂ ദാവൂദ് · 5068',grade:'hasan',benefit:'പ്രഭാതസമയത്ത് അല്ലാഹുവിന്റെ അനുഗ്രഹം അഭ്യർത്ഥിക്കാം.',related:'duas.html'},
    {id:'dhikr-100',cat:'dhikr',title:'അല്ലാഹുവിനെ നൂറ് തവണം സ്മരിക്കൽ',arabic:'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',translit:'Subḥānallāhi wa biḥamdihī',meaning:'അല്ലാഹുവിന് സ്തുതിയോടെ പവിത്രത അർപ്പിക്കുന്നു.',ref:'സഹീഹുൽ ബുഖാരി · 6405; സഹീഹ് മുസ്‌ലിം · 2692',grade:'sahih',benefit:'ദിവസത്തിൽ നൂറ് തവണം ഈ ദിക്റ് ചൊല്ലാൻ ശ്രമിക്കാം.',times:100,related:'duas.html'},
    {id:'dhikr-kalimah',cat:'dhikr',title:'ഉത്തമ ദിക്റ്',arabic:'لَا إِلَٰهَ إِلَّا اللَّهُ',translit:'Lā ilāha illallāh',meaning:'അല്ലാഹുവിനു സമാനം ആരും ഇല്ല.',ref:'സുനൻ തിര്‌മിദി · 3383',grade:'hasan',benefit:'ഉത്തമ ദിക്റായി “ലാ ഇലാഹ ഇല്ലല്ലാഹ്” ചൊല്ലാം.',related:'duas.html'},
    {id:'fast-iftar',cat:'fasting',title:'നോമ്പ് തുറക്ക 때의 ദുആ',arabic:'اللَّهُمَّ لَكَ صُمْتُ وَعَلَى رِزْقِكَ أَفْطَرْتُ',translit:'Allāhumma laka ṣumtu wa ʿalā rizqika afṭartu',meaning:'അല്ലാഹുവേ, ഞാൻ നോമ്പ് നിർത്തി, നിങ്ങളുടെ നല്കിയതിലൂടെ നോമ്പ് തുറക്കുന്നു.',ref:'സുനൻ അബൂ ദാവൂദ് · 2358',grade:'hasan',benefit:'നോമ്പ് തുറക്കുമ്പോൾ നന്ദിയോടെ അല്ലാഹുവിനെ ഓർമ്മിക്കുക.',related:'fasting.html'},
    {id:'fast-shield',cat:'fasting',title:'നോമ്പ് ഒരു കവചമാണ്',arabic:'الصِّيَامُ جُنَّةٌ',translit:'Aṣ-ṣiyāmu junnatun',meaning:'നോമ്പ് ഒരു സംരക്ഷണ കവചമാണ്.',ref:'സഹീഹുൽ ബുഖാരി · 1894; സഹീഹ് മുസ്‌ലിം · 1151',grade:'sahih',benefit:'നോമ്പുകാലത്ത് മോശമായ സംസാരവും പെരുമാറ്റവും ഒഴിവാക്കാം.',related:'fasting.html'},
    {id:'fast-lq',cat:'fasting',title:'ലൈലതുൽ ഖദ്ര ദുആ',arabic:'اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَن्ِदी',translit:'Allāhumma innaka ʿafuwwun tuḥibbul-ʿafwa faʿfu ʿannī',meaning:'അല്ലാഹുവേ, നിങ്ങൾ ക്ഷമിക്കുന്നവനും ക്ഷമയെ ഇഷ്ടപ്പെടുകയും ചെയ്യുന്നവനുമാണ്; എന്നെ ക്ഷമിക്കേണമേ.',ref:'സുനൻ തിര്‌മിദി · 3513',grade:'hasan',benefit:'റമദാനിലെ അവസാന രാത്രികളിൽ ഈ ദുആ വർദ്ധിപ്പിക്കുക.',related:'fasting.html'},
    {id:'hajj-talbiyah',cat:'hajj',title:'തൽബിയാഹ്',arabic:'لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ · لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ',translit:'Labbayka Allāhumma labbayk · labbayka lā sharīka laka labbayk',meaning:'അല്ലാഹുവേ, ഞാൻ എത്തിയിരിക്കുന്നു; നിങ്ങൾക്ക് പങ്കാളിയില്ല; ഞാൻ എത്തിയിരിക്കുന്നു.',ref:'സുനൻ അബൂ ദാവൂദ് · 1751',grade:'sahih',benefit:'ഹജ്ജ് · ഉംറ യാത്രയിൽ തൽബിയായി ആവർത്തിക്കാം.',related:'hajj.html'},
    {id:'hajj-arafah',cat:'hajj',title:'അറഫ ദിനത്തെ ദിക്റ്',arabic:'لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ · لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ · وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',translit:'Lā ilāha illallāhu waḍdahu lā sharīka lahū · lahul-mulku wa lahul-ḥamdu · wa huwa ʿalā kulli shayʾin qadīrun',meaning:'അல்லാഹുവിനു സമന്തര ആരും ഇല്ല; രാജ്യവും സ്തുതിയും അല്ലാഹുവിന്.',ref:'സുനൻ അബൂ ദാവൂദ് · 1795',grade:'hasan',benefit:'അറഫ ദിനത്തിൽ ദിക്റുകളും ദുആകളും വർദ്ധിപ്പിക്കാം.',related:'hajj.html'},
    {id:'zakat-01',cat:'zakat',title:'സകാത്തിന്റെ പ്രാധാന്യം',arabic:'خُذْ مِنْ أَمْوَالِهِمْ صَدَقَةً تُطَهِّرُهُمْ وَتُزَكِّیهِمْ بِهَا',translit:'Khudh min amwālihim ṣadaqatan tuṭahhiruhum wa tuzakkīhim bihā',meaning:'അവരുടെ സ്വത്തുവരുമാനത്തിൽ നിന്നും സദқа സ്വീകരിച്ച് അവരെ ശുദ്ധീകരിക്കുക.',ref:'ഖുർആൻ · സൂറത്തുത്തൗബ 9:103',grade:'quran',benefit:'സകാത്ത് മാലത്തെ ശുദ്ധീകരിക്കുകയും ആവശ്യക്കാർക്ക് എത്തുകയും ചെയ്യുന്നു.',related:'index.html'},
    {id:'zakat-hadith',cat:'zakat',title:'സകാത്ത് കുറിച്ചുള്ള ഹദീസ്',arabic:'إِنَّ الصَّدَقَةَ تُطْفِئُ خَطِيئَةَ الْعَبْدِ كَمَا تُطْفِئُ الْمَاءُ النَّارَ',translit:'Innaṣ-ṣadaqata tufṭiʿu khaṭīʿatal-ʿabdi kamā tufṭiʿu almāru n-nāra',meaning:'സദക ദാസത്തിന്റെ പാപത്തെ നീക്കുന്നു, വെള്ളം അഗ്നി നീക്കുന്നതുപോലെ.',ref:'സുനൻ തിര്‌മിദി · 614 · പതിപ്പുകൾക്ക് അനുസരിച്ച് നമ്പറിൽ വ്യത്യാസമുണ്ടാകാം',grade:'hasan',benefit:'ദാനധർമ്മം പാപങ്ങൾ നീക്കുന്നു.',related:'index.html'},
    {id:'quran-01',cat:'quran',title:'ഖുർആൻ പഠിക്കാനുള്ള ഹദീസ്',arabic:'خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ',translit:'Khayrukum man taʿallama al-qurʾāna waʿallamah',meaning:'ഖുർആൻ പഠിക്കുകയും പഠിപ്പിക്കുകയും ചെയ്യുന്നവരാണ് നിങ്ങളിൽ മികച്ചവർ.',ref:'സഹീഹുൽ ബുഖാരി · 5027',grade:'sahih',benefit:'ഖുർആൻ പാരായണവും അർത്ഥപഠനവും ദൈനംദിന സ്വഭാവമാക്കുക.',related:'quran.html'},
    {id:'quran-etiquette',cat:'quran',title:'ഖുർആൻ വായിക്കുമ്പോഴുള്ള ദുആ',arabic:'فَإِذَا قَرَأْتَ الْقُرْآنَ فَاسْتَعِذْ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ',translit:'Fa-idhā qaraʾta al-qurʾāna fa-staʿidh bi-llāhi minash-shayṭānir-rajīm',meaning:'ഖുർആൻ വായിക്കുമ്പോൾ അല്ലാഹുവിലൂടെ ശൈത്താനിൽ നിന്നും സംരക്ഷണം തേടുക.',ref:'ഖുർആൻ · സൂറത്തുൽ നഹ്‌ല് 16:98',grade:'quran',benefit:'ഖുർആൻ വായിക്കുന്നതിന് മുമ്പ് “അഊതुबില്ലാഹി” ചൊല്ലാം.',related:'quran.html'},
    {id:'dua-general',cat:'dua',title:'ദൈനംദിന ദുആ',arabic:'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',translit:'Rabbanā ātanā fid-dunyā ḥasanatan wa fil-ākhirati ḥasanatan waqinā ʿadhāban-nār',meaning:'അല്ലാഹുവേ, ലോകത്തിലും അഖിറातेിലും നന്മ നല്കുകയും തീനരത്തിൽ നിന്നും നമ്മെ രക്ഷിക്കുകയും ചെയ്യുക.',ref:'ഖുർആൻ · സൂറത്തുൽ ബഖറ 2:201',grade:'quran',benefit:'എല്ലാ ദുആകളിലും ഈ അവകാശവാദം ഉൾപ്പെടുത്താം.',related:'duas.html'},
    {id:'general-niyyah',cat:'general',title:'അമലിന്റെ അടിസ്ഥാരം: നിയ്യത്ത്',arabic:'إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ',translit:'Innamā al-aʿmālu bi-l-niyyāt',meaning:'പ്രവർത്തനങ്ങൾ നിയ്യത്തിനനുസരിച്ചാണ്.',ref:'സഹീഹുൽ ബുഖാരി · 1; സഹീഹ് മുസ്‌ലിം · 1907',grade:'sahih',benefit:'എല്ലാ ഇബാദത്തിലും ശുദ്ധിയുള്ള നിയ്യത്ത് പാലിക്കുക.',related:'index.html'},
    {id:'general-ibadah',cat:'general',title:'ഇബാദത്തിന്റെ ലക്ഷ്യം',arabic:'وَمَا خَلَقْتُ الْجِنَّ وَالْإِنْسَ إِلَّا لِيَعْبُدُونِ',translit:'Wa mā khalaqtu-l-jinna wal-insa illā li-yaʿbudūn',meaning:'ഞാൻ ജിന്നുകളെയും മനുഷ്യരെ സൃഷ്ടിച്ചത് അല്ലാഹുവിനെ ആരാധിക്കാനാണ്.',ref:'ഖുർആൻ · സൂറത്ത് അദ്ദാരിയാത് 51:56',grade:'quran',benefit:'എല്ലാ പ്രവർത്തനങ്ങളെയും അല്ലാഹുവിന് അർപ്പിക്കാൻ ശ്രമിക്കുക.',related:'index.html'}
  ];

  const CAT = {
    all:{label:'എല്ലാ വിഭാഗങ്ങളും',icon:'☾'},
    salah:{label:'നമസ്കാരം',icon:'☪'},
    dhikr:{label:'ദിക്റ്',icon:'✧'},
    fasting:{label:'നോമ്പ്',icon:'☾'},
    hajj:{label:'ഹജ്ജ് · ഉംറ',icon:'🕋'},
    zakat:{label:'സകാത്ത്',icon:'💰'},
    quran:{label:'ഖുർആൻ',icon:'۞'},
    dua:{label:'ദുആ',icon:'🤲'},
    general:{label:'പൊതു',icon:'✦'}
  };

  const GRADE_LABEL={sahih:'സഹീഹ്',hasan:'ഹസൻ',daif:'ദഈഫ്',quran:'ഖുർആൻ'};

  const state={category:'all',query:''};
  let bookmarks=[];
  try {
    const stored=JSON.parse(localStorage.getItem('noor_bookmarks')||'[]');
    bookmarks=Array.isArray(stored)?stored:[];
  } catch (_) {
    bookmarks=[];
  }

  const GRID=document.getElementById('ibaadah-grid');
  if(!GRID) return;

  function esc(t){return String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":"&#39;"}[c]));}

  function render(){
    const filtered=IBAADAH.filter(e=>{
      if(state.category!=='all' && e.cat!==state.category) return false;
      if(!state.query) return true;
      const q=state.query;
      const blob=(e.title+' '+e.meaning+' '+e.arabic+' '+e.translit+' '+e.ref).toLocaleLowerCase();
      return blob.includes(q);
    });
    document.getElementById('ibaadah-count').textContent=filtered.length+' ഉള്ളടക്കങ്ങൾ';
    GRID.innerHTML=filtered.length?filtered.map(e=>entryHTML(e)).join(''):`<p class="empty-state">അനുയോജ്യമായ ഉള്ളടക്കങ്ങൾ കണ്ടെത്തിയില്ല. മറ്റ് വാക്കുകളിൽ തിരയൂ.</p>`;
    document.querySelectorAll('#ibaadah-pills .pill-btn').forEach(b=>{
      const on=b.dataset.category===state.category;
      b.classList.toggle('active',on);
      b.setAttribute('aria-pressed',String(on));
    });
    attachBookmarks();
    attachCopies();
  }

  function entryHTML(e){
    const marked=bookmarks.includes(e.id);
    const heart=marked?'♥':'♡';
    const times=e.times?`<span style="font-size:11.5px;color:#a17e43">ഇഷ്ടം: ${e.times} തവണം</span>`:'';
    return `<article class="entry-card" data-id="${esc(e.id)}" data-category="${esc(e.cat)}">
      <div class="entry-head">
        <span class="entry-category">${esc(CAT[e.cat].label)}</span>
        <span class="entry-grade grade-${e.grade}">${GRADE_LABEL[e.grade]}</span>
      </div>
      <h3 class="entry-title">${esc(e.title)}</h3>
      <div class="entry-arabic" dir="rtl">${esc(e.arabic)}</div>
      <div class="entry-translit">${esc(e.translit)}</div>
      <p class="entry-meaning">${esc(e.meaning)}</p>
      <p class="entry-benefit"><strong>പരിശീലനം:</strong> ${esc(e.benefit)}</p>
      <div class="entry-meta">
        <span class="entry-ref">${esc(e.ref)} ${times}</span>
        <button class="bookmark-btn" aria-label="സേവ് ചെയ്യുക" data-id="${esc(e.id)}" aria-pressed="${marked}">${heart}</button>
      </div>
      <div class="entry-actions">
        <button class="button button-light btn-sm" data-copy="${esc(e.id)}" title="പകർത്തുക">പകർത്തുക</button>
        <a class="button button-light btn-sm" href="${esc(e.related)}" title="ബന്ധപ്പെട്ട പേജ്">ബന്ധപ്പെട്ട പേജ് ↗</a>
      </div>
    </article>`;
  }

  function attachBookmarks(){
    document.querySelectorAll('.bookmark-btn').forEach(btn=>{
      btn.onclick=function(){
        const id=this.dataset.id;
        const idx=bookmarks.indexOf(id);
        if(idx>-1) bookmarks.splice(idx,1);
        else bookmarks.push(id);
        localStorage.setItem('noor_bookmarks',JSON.stringify(bookmarks));
        render();
      };
    });
  }

  function attachCopies(){
    document.querySelectorAll('[data-copy]').forEach(btn=>{
      btn.onclick=function(){
        const e=IBAADAH.find(x=>x.id===this.dataset.copy);
        if(!e) return;
        const text=`${e.title}\n${e.arabic}\n${e.translit}\n${e.meaning}\nഉറവിടം: ${e.ref}`;
        if(navigator.clipboard && window.isSecureContext){
          navigator.clipboard.writeText(text).then(()=>{
            const old=btn.textContent; btn.textContent='പകർത്തി!';
            setTimeout(()=>btn.textContent=old,1200);
          }).catch(()=>prompt('പകർത്തുക:',text));
        } else {
          prompt('പകർത്തുക:',text);
        }
      };
    });
  }

  // Category guide cards
  (function(){
    const cont=document.getElementById('ibaadah-guide');
    if(!cont) return;
    cont.innerHTML=Object.entries(CAT).filter(([k])=>k!=='all').map(([k,m])=>{
      const n=IBAADAH.filter(e=>e.cat===k).length;
      return `<article class="guide-card"><div class="guide-top"><span class="guide-icon">${m.icon}</span><span>${esc(m.label)}</span></div><p>${esc(DESC[k])}</p><div class="guide-foot">${n} ഉള്ളടക്കങ്ങൾ · ബന്ധപ്പെട്ട പേജ്</div></article>`;
    }).join('');
  })();

  // Pills + search wiring
  (function(){
    const pills=document.getElementById('ibaadah-pills');
    if(!pills) return;
    pills.innerHTML=Object.entries(CAT).map(([k,m])=>`<button class="pill-btn" data-category="${k}" aria-pressed="${k===state.category}">${m.icon} ${esc(m.label)}</button>`).join('');
    pills.querySelectorAll('.pill-btn').forEach(btn=>{
      btn.onclick=function(){state.category=this.dataset.category; render();};
    });
    const search=document.getElementById('ibaadah-search');
    if(search) search.addEventListener('input',function(){state.query=this.value.trim().toLocaleLowerCase(); render();});
  })();

  // Hadith/Dhikr of the day
  (function(){
    const now=new Date();
    const start=new Date(now.getFullYear(),0,0);
    const day=Math.floor((now-start)/86400000);
    const e=IBAADAH[day % IBAADAH.length];
    const container=document.getElementById('hadith-day-content');
    if(!container) return;
    let dayStr='';
    try{dayStr=new Intl.DateTimeFormat('ml-IN',{weekday:'long',day:'numeric',month:'long'}).format(now);}catch(_){dayStr=now.toDateString();}
    container.innerHTML=`
      <div class="day-mark">ഇന്നത്തെ ഓർമ്മ · ${esc(dayStr)}</div>
      <h3>${esc(e.title)}</h3>
      <div class="day-arabic" dir="rtl">${esc(e.arabic)}</div>
      <div style="font-size:12.5px;color:var(--muted);font-style:italic;margin:0 0 6px">${esc(e.translit)}</div>
      <p>${esc(e.meaning)}</p>
      <p class="day-source">${esc(e.ref)} · ${GRADE_LABEL[e.grade]}</p>
      <p>${esc(e.benefit)}</p>
    `;
  })();

  // Tasbih counter widget
  (function(){
    const display=document.getElementById('tasbih-display');
    if(!display) return;
    let count=Math.max(0,parseInt(localStorage.getItem('noor_tasbih_count')||'0',10)||0);
    let target=Math.min(100000,Math.max(1,parseInt(localStorage.getItem('noor_tasbih_target')||'100',10)||100));
    let sound=localStorage.getItem('noor_tasbih_sound')==='1';
    const minus=document.getElementById('tasbih-minus');
    const plus=document.getElementById('tasbih-plus');
    const reset=document.getElementById('tasbih-reset');
    const targetInput=document.getElementById('tasbih-target');
    const targetVal=document.getElementById('tasbih-target-val');
    const soundBtn=document.getElementById('tasbih-sound-toggle');
    const saveBtn=document.getElementById('tasbih-save');
    const savedMsg=document.getElementById('tasbih-saved');

    let ctx;
    function beep(){
      const AudioContextClass=window.AudioContext||window.webkitAudioContext;
      if(!AudioContextClass) return;
      if(!ctx) ctx=new AudioContextClass();
      const o=ctx.createOscillator(), g=ctx.createGain();
      o.type='sine'; o.frequency.value=900; g.gain.value=0.06;
      o.connect(g); g.connect(ctx.destination);
      o.start(); o.stop(ctx.currentTime+0.06);
    }
    function save(){
      localStorage.setItem('noor_tasbih_count',count);
      display.textContent=count;
      updateProg();
      if(count>=target) celebrate();
    }
    function updateProg(){
      const p=Math.min(100,Math.round((count/target)*100));
      document.documentElement.style.setProperty('--tasbih-progress',p+'%');
    }
    function celebrate(){
      if(navigator.vibrate) navigator.vibrate([100,50,100]);
    }
    function renderCounter(){
      display.textContent=count;
      targetVal.textContent=target;
      updateProg();
      soundBtn.textContent='ശബ്ദം: '+(sound?'ഓൺ':'ഓഫ്');
      savedMsg.textContent='';
    }
    minus.onclick=function(){if(count>0){count--; save();}}
    plus.onclick=function(){count++; if(sound) beep(); if(navigator.vibrate) navigator.vibrate(10); save();}
    reset.onclick=function(){count=0; save();}
    targetInput.onchange=function(){
      target=Math.min(100000,Math.max(1,parseInt(this.value,10)||100));
      this.value=target;
      localStorage.setItem('noor_tasbih_target',target);
      renderCounter();
    }
    soundBtn.onclick=function(){sound=!sound; localStorage.setItem('noor_tasbih_sound',sound?'1':'0'); renderCounter();}
    saveBtn.onclick=function(){savedMsg.textContent='സേവ് ചെയ്തു ✔'; setTimeout(()=>savedMsg.textContent='',1500);}
    renderCounter();
  })();

  render();
})();