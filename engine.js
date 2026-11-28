/* =====================================================================
   ANALİZ MOTORU — tamamen tarayıcıda çalışır, hiçbir veri sunucuya gitmez.
   ===================================================================== */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./data.js'));
  else root.CVA = factory(root.CVDATA);
})(typeof self !== 'undefined' ? self : this, function (D) {
  'use strict';
  const { RES, SKILLS, CERTS, ROLES } = D;

  /* ---------- metin normalizasyonu (Türkçe karakterleri sadeleştirir) ---------- */
  function fold(s) {
    return String(s || '')
      .replace(/İ/g, 'i').replace(/I/g, 'i')
      .toLowerCase()
      .replace(/ı/g, 'i')
      .normalize('NFD').replace(/[̀-ͯ]/g, '');
  }
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\\/]/g, '\\$&');

  const reCache = {};
  function kwRegex(kw) {
    if (reCache[kw]) return reCache[kw];
    const f = fold(kw).trim();
    let body = esc(f).replace(/\s+/g, '\\s+');
    const lastAlnum = /[a-z0-9]$/.test(f);
    const strict = f.length <= 3 && lastAlnum;
    const tail = lastAlnum ? (strict ? '(?![a-z0-9])' : '') : '';
    return (reCache[kw] = new RegExp('(?:^|[^a-z0-9])' + body + tail, 'g'));
  }
  function countKw(fText, kws) {
    let n = 0;
    for (const k of kws) {
      const m = fText.match(kwRegex(k));
      if (m) n += m.length;
    }
    return n;
  }
  const countSkill = (fText, id) => countKw(fText, SKILLS[id].kw);

  function detectCerts(fText) {
    const held = [];
    for (const id in CERTS) if (countKw(fText, CERTS[id].kw) > 0) held.push(id);
    return held;
  }

  /* ---------- CV / LinkedIn kalite kontrolü ---------- */
  const VERB_STEMS = ['kurul', 'kurdu', 'yapilandir', 'yonet', 'tasarla', 'tasarim', 'analiz', 'izle', 'gelistir', 'otomat', 'optimiz', 'belgele', 'destek', 'cozdu', 'giderdi', 'migrasyon', 'entegre', 'egitim ver', 'implement', 'configur', 'deploy', 'design', 'manage', 'built', 'automat', 'troubleshoot', 'migrat', 'monitor', 'analy', 'develop', 'lead', 'reduc', 'improv', 'maintain'];
  const METRIC_RE = /\b\d{1,5}\s?(?:\+|%|x)?\s?(?:kullanici|cihaz|sunucu|switch|router|sube|lokasyon|site|user|users|device|devices|server|servers|endpoint|vlan|saat|gun|dakika|musteri|client|ticket|alarm|olay|incident|proje|project|sayfa|lab)/g;

  function cvQuality(raw, f, foundCount, held) {
    const words = (raw.trim().match(/\S+/g) || []).length;
    const checks = [];
    const add = (id, label, max, ok, tip, detail) => checks.push({ id, label, max, ok, pts: Math.round(max * ok * 10) / 10, tip, detail: detail || '' });

    add('len', 'Uygun uzunluk', 10, words >= 250 && words <= 1000 ? 1 : words >= 150 && words <= 1300 ? 0.6 : words >= 80 ? 0.3 : 0,
      words < 250 ? 'Metin kısa görünüyor (' + words + ' kelime). Her deneyim/proje için 3–4 madde ekle; hedef 300–700 kelime.' : 'Metin çok uzun (' + words + ' kelime). CV 1–2 sayfa olmalı; eski ve ilgisiz kısımları çıkar.',
      words + ' kelime');
    add('email', 'E-posta / iletişim bilgisi', 5, /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i.test(raw) ? 1 : 0, 'Profesyonel bir e-posta adresi ekle (ad.soyad@…).');
    add('linkedin', 'LinkedIn adresi', 5, /linkedin\.com\/in\//i.test(raw) ? 1 : 0, 'Özel LinkedIn adresini (linkedin.com/in/adin) CV’ne ekle ve profilini herkese açık yap.');
    add('github', 'GitHub / portföy / blog bağlantısı', 9, /(github\.com|gitlab\.com|medium\.com|youtube\.com|portfolio|portfoy|blog|tryhackme\.com|hackthebox)/i.test(raw) ? 1 : 0, 'Yeni mezun/giriş seviyesi adaylarda en güçlü kanıt portföydür: GitHub’a lab dokümanları, script’ler ve writeup’lar koy ve bağlantısını ekle.');
    add('summary', 'Özet / profil bölümü', 6, /(ozet|profil|hakkimda|summary|about me|objective|career objective)/.test(f) ? 1 : 0, 'En üste 3–4 cümlelik özet yaz: hedef rol + 3 temel beceri + en güçlü kanıt (lab, sertifika, proje).');
    add('exp', 'Deneyim / staj bölümü', 7, /(deneyim|is tecrubesi|experience|work history|staj|internship|calisma gecmisi)/.test(f) ? 1 : 0, 'Deneyim yoksa “Staj, Gönüllü Çalışma ve Projeler” başlığıyla lab ve proje çalışmalarını deneyim gibi yaz.');
    add('edu', 'Eğitim bölümü', 4, /(egitim|education|universite|university|lisans|bachelor|onlisans|associate|lise)/.test(f) ? 1 : 0, 'Okul, bölüm ve mezuniyet yılını ekle; ilgili dersleri (ağ, işletim sistemleri) belirt.');
    const hasCertSection = /(sertifika|certification|certificate|kurs|course|training)/.test(f) || held.length > 0;
    add('cert', 'Sertifika / kurs bölümü', 6, hasCertSection ? 1 : 0, 'Tamamladığın kurs ve sertifikaları (ücretsiz olanlar dahil) ayrı bir bölümde, yıl ve veren kurumla yaz.');
    add('skills', 'Yetenekler bölümü', 5, /(yetenek|beceri|skills|teknik beceri|technical skills|araclar|tools)/.test(f) ? 1 : 0, 'Becerileri kategorilere ayır (Ağ, Güvenlik, İşletim sistemi, Araçlar); ilandaki anahtar kelimelerle aynı yazımı kullan.');
    add('proj', 'Proje / lab / CTF kanıtı', 11, /(proje|project|home lab|homelab|\blab\b|laboratuvar|ctf|tryhackme|hackthebox|hack the box|packet tracer|eve-ng|gns3|writeup)/.test(f) ? 1 : 0, 'Giriş seviyesinde proje bölümü şarttır: “Ev laboratuvarı”, “CTF” veya “Packet Tracer projesi” başlığıyla 2–3 proje ekle.');
    const metricN = (f.match(METRIC_RE) || []).length + (f.match(/\d+\s?%/g) || []).length;
    add('metric', 'Ölçülebilir sonuçlar (sayı, yüzde)', 10, metricN >= 3 ? 1 : metricN >= 1 ? 0.5 : 0, 'Maddeleri sayıyla güçlendir: “50 kullanıcılı ağda 4 VLAN kurdum”, “ticket süresini %20 azalttım”.', metricN + ' ölçülebilir ifade');
    let verbN = 0;
    for (const v of VERB_STEMS) if (f.includes(v)) verbN++;
    add('verbs', 'Eylem odaklı anlatım', 6, verbN >= 5 ? 1 : verbN >= 3 ? 0.6 : verbN >= 1 ? 0.3 : 0, 'Maddeleri eylemle başlat: “Yapılandırdım, tasarladım, otomatikleştirdim, analiz ettim”. “Sorumluydum” yerine ne yaptığını yaz.');
    add('english', 'İngilizce seviye bilgisi', 4, /(ingilizce|english|ielts|toefl|yds|yokdil|\bb1\b|\bb2\b|\bc1\b|\bc2\b)/.test(f) ? 1 : 0, 'Dil bölümüne İngilizce seviyeni (ör. B2, teknik doküman okuma) yaz; birçok ilan İngilizce ister.');
    const years = (f.match(/\b(?:19|20)\d{2}\b/g) || []).length;
    add('dates', 'Tarih ve süre bilgisi', 4, years >= 3 ? 1 : years >= 1 ? 0.5 : 0, 'Her deneyim, eğitim ve sertifika için ay/yıl yaz; boşlukları (ör. kurs dönemi) dürüstçe açıkla.');
    add('keywords', 'Teknik anahtar kelime yoğunluğu', 8, foundCount >= 12 ? 1 : foundCount >= 8 ? 0.75 : foundCount >= 4 ? 0.4 : 0, 'İşe alım sistemleri (ATS) anahtar kelimeye bakar: araç ve teknolojileri açık adlarıyla yaz (VLAN, OSPF, Wireshark, FortiGate…).', foundCount + ' farklı teknik başlık');

    const max = checks.reduce((a, c) => a + c.max, 0);
    const got = checks.reduce((a, c) => a + c.pts, 0);
    return { score: Math.round((100 * got) / max), checks, words };
  }

  /* ---------- seviye etiketi ---------- */
  function levelLabel(score) {
    if (score < 30) return { text: 'Başlangıç', tone: 'low' };
    if (score < 55) return { text: 'Gelişiyor', tone: 'mid' };
    if (score < 75) return { text: 'Başvuruya yakın', tone: 'good' };
    return { text: 'Güçlü aday', tone: 'high' };
  }

  /* ---------- 30 günlük plan ---------- */
  function buildPlan(role, rows, cvq, opts, held) {
    const factor = { sifir: 1, orta: 0.8, ileri: 0.6 }[opts.level] || 1;
    const hpd = Math.max(0.5, Number(opts.hours) || 2);
    const cap = Math.round(hpd * 7 * 0.8 * 10) / 10; // haftalık gerçekçi kapasite
    const gaps = rows
      .filter((r) => r.coverage < 1 && (r.coverage === 0 || r.weight >= 3))
      .sort((a, b) => b.weight - a.weight || a.coverage - b.coverage || SKILLS[a.id].mod.hours - SKILLS[b.id].mod.hours);
    let modules = gaps.map((r) => {
      const m = SKILLS[r.id].mod;
      const partial = r.coverage > 0;
      return { id: r.id, title: (partial ? 'Derinleştir: ' : '') + m.title, hours: Math.max(2, Math.round(m.hours * factor * (partial ? 0.5 : 1))), tasks: m.tasks, res: m.res, weight: r.weight, partial };
    });
    if (!modules.length) {
      modules = [{ id: 'stretch', title: 'Derinleşme ve sınav hazırlığı', hours: Math.round(cap), weight: 3, partial: false,
        tasks: ['İlk hedef sertifikanın sınav hedeflerini (blueprint) indir ve her maddeye kendini 1–5 puanla', 'En düşük 5 madde için lab yap ve not çıkar', 'Deneme sınavı çöz; yanlışlarını “neden yanlış” notuyla kaydet'], res: role.res.slice(0, 3) }];
    }

    const weeks = [
      { n: 1, title: 'Temeller ve ölçüm', modules: [], used: 0 },
      { n: 2, title: 'Çekirdek eksiklerin kapatılması', modules: [], used: 0 },
      { n: 3, title: 'Uygulamalı lab ve portföy projesi', modules: [], used: 0 },
      { n: 4, title: 'Vitrin: CV, LinkedIn, mülakat ve sınav planı', modules: [], used: 0 }
    ];
    const projectH = Math.max(4, Math.min(10, Math.round(cap)));
    const overflow = [];
    let w = 0;
    for (const m of modules) {
      while (w <= 2) {
        const limit = w === 2 ? Math.max(0, cap - projectH) : cap;
        if (!weeks[w].modules.length && (w !== 2 || limit >= 2)) break; // boş hafta ilk modülü her zaman alır
        if (weeks[w].used + m.hours <= limit) break;
        w++;
      }
      if (w > 2) { overflow.push(m); continue; }
      weeks[w].modules.push(m);
      weeks[w].used += m.hours;
    }
    weeks[2].project = { title: 'Portföy projesi', hours: projectH, text: role.project };

    // 4. hafta kişiselleştirilmiş görevler
    const weakChecks = cvq.checks.filter((c) => c.ok < 1).sort((a, b) => (b.max * (1 - b.ok)) - (a.max * (1 - a.ok))).slice(0, 4);
    const nextCert = role.certs.find((c) => !c.id || !held.includes(c.id));
    weeks[3].tasks = [
      ...weakChecks.map((c) => 'CV: ' + c.label + ' — ' + c.tip),
      'LinkedIn: başlığını (headline) ve “Hakkında” bölümünü hedef role göre yeniden yaz; 3 projeni “Öne Çıkanlar”a ekle.',
      nextCert ? 'Sertifika: “' + nextCert.name + '” için sınav hedeflerini indir, takvim planı yap ve (ücretli ise) bütçe ayır.' : 'Sertifika: bir sonraki hedefini belirle ve sınav tarihi planla.',
      'Mülakat: aşağıdaki 4 soruyu sesli cevapla, kaydını dinle.',
      'Başvuru: 10 ilan seç, CV’ni her birinin anahtar kelimelerine göre hafifçe uyarla (ilan metnini bu sayfaya yapıştırarak da test edebilirsin).'
    ];
    weeks[3].used = Math.round(cap);

    weeks[0].deliverable = 'Haftalık çıktı: öğrendiklerini içeren 1–2 sayfalık not + GitHub’da ilk commit.';
    weeks[1].deliverable = 'Haftalık çıktı: en az 2 tamamlanmış lab (ekran görüntüsü veya dosya ile) ve LinkedIn’de 1 kısa paylaşım.';
    weeks[2].deliverable = 'Haftalık çıktı: README’si yazılmış tamamlanmış proje + yayında bir sertifika/rozet.';
    weeks[3].deliverable = 'Haftalık çıktı: güncel CV (PDF), güncel LinkedIn, 10 başvuru ve sınav tarihi.';
    return { weeks, overflow, capPerWeek: cap, totalHours: Math.round(cap * 4) };
  }

  /* ---------- ana analiz ---------- */
  function analyze(o) {
    const role = ROLES[o.roleId] || ROLES.generic;
    const raw = o.text || '';
    const f = fold(raw);
    const overrides = o.overrides || {};
    const opts = { level: o.level || 'sifir', hours: o.hours || 2 };
    const held = detectCerts(f);

    // ilan metni varsa gereksinimleri ağırlıklandır
    const req = Object.assign({}, role.req);
    const jobF = fold(o.jobText || '');
    const inJob = {};
    if (jobF.trim().length > 30) {
      for (const id in SKILLS) {
        if (countSkill(jobF, id) > 0) { inJob[id] = true; req[id] = (req[id] || 0) + (role.req[id] ? 1 : 2); }
      }
    }

    // CV'de bulunan tüm beceriler (kalite metriği için)
    let foundAll = 0;
    for (const id in SKILLS) if (countSkill(f, id) > 0) foundAll++;

    const rows = Object.keys(req).map((id) => {
      const count = countSkill(f, id);
      let cov = count >= 2 ? 1 : count === 1 ? 0.75 : 0;
      let source = count ? 'cv' : '';
      for (const c of held) if (CERTS[c].skills.includes(id)) { cov = 1; source = 'sertifika'; }
      const autoFound = cov > 0;
      if (overrides[id] === true) { cov = 1; source = 'manuel'; }
      else if (overrides[id] === false) { cov = 0; source = 'manuel'; }
      return { id, label: SKILLS[id].label, weight: req[id], coverage: cov, count, source, autoFound, inJob: !!inJob[id], core: !!role.req[id] };
    }).sort((a, b) => b.weight - a.weight || a.label.localeCompare(b.label, 'tr'));

    const wSum = rows.reduce((a, r) => a + r.weight, 0);
    const wGot = rows.reduce((a, r) => a + r.weight * r.coverage, 0);
    const skillScore = Math.round((100 * wGot) / wSum);

    const cv = cvQuality(raw, f, foundAll, held);
    const overall = Math.round(skillScore * 0.7 + cv.score * 0.3);

    const plan = buildPlan(role, rows, cv, opts, held);

    // sertifika yol haritası
    const certPath = role.certs.map((c) => ({ ...c, have: !!(c.id && held.includes(c.id)) }));
    const firstOpen = certPath.findIndex((c) => !c.have);
    if (firstOpen >= 0) certPath[firstOpen].next = true;

    // kaynaklar
    const keys = [];
    const push = (k) => { if (RES[k] && !keys.includes(k)) keys.push(k); };
    plan.weeks.forEach((wk) => wk.modules.forEach((m) => m.res.forEach(push)));
    plan.overflow.forEach((m) => m.res.forEach(push));
    role.res.forEach(push);
    const resources = { own: keys.filter((k) => RES[k].kind === 'own').map((k) => ({ key: k, ...RES[k] })), free: keys.filter((k) => RES[k].kind === 'free').map((k) => ({ key: k, ...RES[k] })) };
    // modül başına kaynak nesnelerini ekle
    const withRes = (m) => ({ ...m, resources: m.res.filter((k) => RES[k]).map((k) => ({ key: k, ...RES[k] })) });
    plan.weeks.forEach((wk) => { wk.modules = wk.modules.map(withRes); });
    plan.overflow = plan.overflow.map(withRes);

    // LinkedIn başlık önerisi
    const strong = rows.filter((r) => r.coverage >= 0.75).slice(0, 3).map((r) => r.label.split(/[:(,]/)[0].trim());
    const targetCert = certPath.find((c) => c.next);
    const headline = role.short + ' adayı' + (strong.length ? ' | ' + strong.join(' · ') : '') + (targetCert ? ' | Hedef: ' + targetCert.name.split('(')[0].trim() : '');

    return {
      role: { id: o.roleId, title: role.title, short: role.short, interview: role.interview, li: role.li },
      opts, held: held.map((c) => CERTS[c].name), rows, skillScore, cv, overall, level: levelLabel(overall),
      plan, certPath, resources, headline, jobUsed: Object.keys(inJob).length > 0
    };
  }

  /* ---------- düz metin / markdown çıktı ---------- */
  function toMarkdown(r) {
    const L = [];
    L.push('# ' + r.role.title + ' için 30 günlük yol haritası');
    L.push('');
    L.push('Genel hazırlık: **%' + r.overall + '** (' + r.level.text + ') · Beceri uyumu: %' + r.skillScore + ' · CV kalitesi: %' + r.cv.score);
    if (r.held.length) L.push('Tespit edilen sertifikalar: ' + r.held.join(', '));
    L.push('');
    L.push('## Eksik / zayıf beceriler');
    r.rows.filter((x) => x.coverage < 1).forEach((x) => L.push('- ' + x.label + (x.coverage ? ' (zayıf)' : ' (eksik)') + ' — önem: ' + x.weight + '/3'));
    L.push('');
    L.push('## Sertifika yol haritası');
    r.certPath.forEach((c) => L.push('- ' + (c.have ? '[var] ' : '') + c.name + ' — ' + c.when + ' — ' + c.cost));
    L.push('');
    L.push('## 30 günlük plan (günde ' + r.opts.hours + ' saat)');
    r.plan.weeks.forEach((w) => {
      L.push('');
      L.push('### Hafta ' + w.n + ': ' + w.title);
      w.modules.forEach((m) => { L.push('- **' + m.title + '** (~' + m.hours + ' saat)'); m.tasks.forEach((t) => L.push('  - ' + t)); });
      if (w.project) { L.push('- **' + w.project.title + '** (~' + w.project.hours + ' saat): ' + w.project.text); }
      if (w.tasks) w.tasks.forEach((t) => L.push('- ' + t));
      L.push('- ' + w.deliverable);
    });
    if (r.plan.overflow.length) { L.push(''); L.push('### 30 gün sonrasına kalanlar'); r.plan.overflow.forEach((m) => L.push('- ' + m.title + ' (~' + m.hours + ' saat)')); }
    L.push('');
    L.push('## Önerilen kaynaklar');
    L.push('### Cemal Taner içerikleri');
    r.resources.own.forEach((x) => L.push('- ' + x.t + ' (' + x.type + ')' + (x.u ? ' — ' + x.u : ' — yakında')));
    L.push('### Ücretsiz İngilizce kaynaklar');
    r.resources.free.forEach((x) => L.push('- ' + x.t + ' — ' + x.u));
    L.push('');
    L.push('## LinkedIn başlık önerisi');
    L.push(r.headline);
    return L.join('\n');
  }

  return { analyze, toMarkdown, fold, ROLES, SKILLS, CERTS, RES };
});
