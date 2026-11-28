(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s);
  const h = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const state = { overrides: {}, last: null };

  /* ---------- form kurulumu ---------- */
  const roleOrder = ['generic', 'helpdesk', 'network', 'netsec', 'soc', 'pentest', 'grc'];
  $('#role').innerHTML = roleOrder.map((id) => '<option value="' + id + '">' + h(CVA.ROLES[id].title) + '</option>').join('');
  $('#role').addEventListener('change', () => { $('#roleDesc').textContent = CVA.ROLES[$('#role').value].desc; });
  $('#roleDesc').textContent = CVA.ROLES[$('#role').value].desc;

  const SAMPLE = `Ayşe Demir
ayse.demir@example.com | linkedin.com/in/aysedemir | github.com/aysedemir

ÖZET
Bilgisayar programcılığı mezunu, SOC analistliği hedefleyen giriş seviyesi aday. Ev laboratuvarında Wazuh ve Wireshark ile log ve ağ trafiği analizi çalışmaları yapıyorum.

EĞİTİM
Isparta Uygulamalı Bilimler Üniversitesi, Bilgisayar Programcılığı, 2022-2024

SERTİFİKALAR VE KURSLAR
Cisco Networking Basics (2024), Temel Siber Hijyen Eğitimi (2025), İngilizce B1

PROJELER
- Ev laboratuvarı: VirtualBox üzerinde 3 VM (Ubuntu, Windows 10, Kali) kurdum, nmap ile tarama yaptım.
- Wireshark ile DNS ve HTTP trafiğini analiz ettim, 4 kısa rapor yazdım.
- TryHackMe'de 15 oda tamamladım.

STAJ
2024 Yaz - Bir kurumda bilgi işlem stajyeri: 40 kullanıcıya teknik destek verdim, yazıcı ve ağ sorunlarını giderdim.

YETENEKLER
TCP/IP, subnetting, Linux, Windows 10, VLAN temelleri, Wireshark, nmap`;

  /* ---------- dosya okuma ---------- */
  function loadScript(src) {
    return new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = () => rej(new Error('script')); document.head.appendChild(s); });
  }
  async function readPdf(file) {
    if (!window.pdfjsLib) await loadScript('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js');
    window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
    const pdf = await window.pdfjsLib.getDocument({ data: await file.arrayBuffer() }).promise;
    let out = '';
    for (let p = 1; p <= Math.min(pdf.numPages, 8); p++) {
      const page = await pdf.getPage(p);
      const tc = await page.getTextContent();
      let lastY = null;
      tc.items.forEach((it) => {
        const y = it.transform ? it.transform[5] : null;
        if (lastY !== null && y !== null && Math.abs(y - lastY) > 3) out += '\n';
        out += it.str + ' ';
        lastY = y;
      });
      out += '\n';
    }
    return out;
  }
  $('#file').addEventListener('change', async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    const note = $('#fileNote');
    note.textContent = 'Okunuyor…';
    try {
      let txt;
      if (/\.pdf$/i.test(f.name)) txt = await readPdf(f);
      else txt = await f.text();
      if (txt.trim().length < 40) throw new Error('empty');
      $('#cv').value = txt.trim();
      note.textContent = '“' + f.name + '” okundu (' + txt.trim().split(/\s+/).length + ' kelime). Dosya yalnızca tarayıcında işlendi.';
    } catch (err) {
      note.textContent = 'Dosyadan metin çıkarılamadı (taranmış/görsel PDF olabilir). Lütfen metni kutuya yapıştır.';
    }
  });

  /* ---------- çalıştırma ---------- */
  function collect() {
    return { text: $('#cv').value, jobText: $('#job').value, roleId: $('#role').value, level: $('#level').value, hours: Number($('#hours').value), overrides: state.overrides };
  }
  function run(fresh) {
    const inp = collect();
    if (inp.text.trim().length < 40) { $('#msg').textContent = 'Lütfen CV veya LinkedIn metnini yapıştır (en az birkaç satır).'; $('#msg').hidden = false; return; }
    $('#msg').hidden = true;
    state.last = CVA.analyze(inp);
    render(state.last);
    if (fresh) $('#results').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  $('#analyze').addEventListener('click', () => { state.overrides = {}; run(true); });
  $('#sample').addEventListener('click', () => { $('#cv').value = SAMPLE; $('#role').value = 'soc'; $('#roleDesc').textContent = CVA.ROLES.soc.desc; });
  $('#clear').addEventListener('click', () => { $('#cv').value = ''; $('#job').value = ''; $('#file').value = ''; $('#fileNote').textContent = ''; state.overrides = {}; $('#results').hidden = true; });

  /* ---------- görünüm ---------- */
  const ring = (v, label, sub, tone) =>
    '<div class="score ' + (tone || '') + '"><div class="ring" style="--p:' + v + '"><span>%' + v + '</span></div><div><b>' + h(label) + '</b><small>' + h(sub) + '</small></div></div>';

  function resLink(r) {
    const badge = '<span class="tag ' + (r.kind === 'own' ? 'own' : 'free') + '">' + h(r.type) + '</span>';
    if (r.status === 'yakinda' || !r.u) return '<li>' + badge + ' <span class="soon">' + h(r.t) + '</span> <em class="muted">Yakında</em></li>';
    return '<li>' + badge + ' <a href="' + h(r.u) + '" target="_blank" rel="noopener">' + h(r.t) + '</a>' + (r.note ? ' <span class="muted">— ' + h(r.note) + '</span>' : '') + '</li>';
  }

  function render(r) {
    const el = $('#results');
    el.hidden = false;
    const gaps = r.rows.filter((x) => x.coverage < 1);

    let html = '';
    html += '<div class="res-head"><div><h2>' + h(r.role.title) + '</h2><p class="muted">Günde ' + r.opts.hours + ' saat ayırırsan 30 günde yaklaşık ' + r.plan.totalHours + ' saatlik çalışma planı.' + (r.jobUsed ? ' İlan metnindeki beceriler plana dahil edildi.' : '') + '</p></div>' +
      '<div class="actions no-print"><button class="btn ghost" id="copyBtn">Planı kopyala</button><button class="btn ghost" id="printBtn">Yazdır / PDF kaydet</button></div></div>';

    html += '<div class="scores">' +
      ring(r.overall, 'Genel hazırlık', r.level.text, r.level.tone) +
      ring(r.skillScore, 'Beceri uyumu', 'Rol gereksinimlerine göre', '') +
      ring(r.cv.score, 'CV / profil kalitesi', r.cv.words + ' kelime', '') + '</div>';
    if (r.held.length) html += '<p class="found">CV’nde tespit edilen sertifikalar: <b>' + r.held.map(h).join(', ') + '</b></p>';

    /* beceriler */
    html += '<section><h3>1. Beceri uyumu <small class="muted">— hatalı tespit varsa çipe tıkla, sonuç anında güncellenir</small></h3><div class="chips">';
    r.rows.forEach((x) => {
      const cls = x.coverage >= 1 ? 'ok' : x.coverage > 0 ? 'part' : 'miss';
      const st = x.coverage >= 1 ? 'var' : x.coverage > 0 ? 'zayıf' : 'eksik';
      html += '<button class="chip ' + cls + '" data-skill="' + h(x.id) + '" title="Önem: ' + x.weight + '/3' + (x.source ? ' · kaynak: ' + x.source : '') + '">' + h(x.label) + ' <i>' + st + (x.inJob ? ' · ilanda' : '') + (x.source === 'manuel' ? ' · elle' : '') + '</i><b>' + '●'.repeat(x.weight) + '</b></button>';
    });
    html += '</div><p class="muted small">● sayısı = rol için önem derecesi. Yeşil: CV’de güçlü kanıt var · Sarı: bir kez geçiyor, kanıtla (proje/lab) · Kırmızı: CV’de görünmüyor.</p></section>';

    /* kalite */
    html += '<section><h3>2. CV ve LinkedIn kalite kontrolü</h3><ul class="checks">';
    r.cv.checks.slice().sort((a, b) => a.ok - b.ok).forEach((c) => {
      const cls = c.ok >= 1 ? 'ok' : c.ok > 0 ? 'part' : 'miss';
      html += '<li class="' + cls + '"><span class="dot"></span><div><b>' + h(c.label) + '</b>' + (c.detail ? ' <span class="muted">(' + h(c.detail) + ')</span>' : '') + (c.ok < 1 ? '<p>' + h(c.tip) + '</p>' : '') + '</div></li>';
    });
    html += '</ul></section>';

    /* sertifika */
    html += '<section><h3>3. Sertifika yol haritası</h3><ol class="certs">';
    r.certPath.forEach((c) => {
      html += '<li class="' + (c.have ? 'have' : c.next ? 'next' : '') + '"><div><b>' + h(c.name) + '</b> ' + (c.have ? '<span class="tag free">CV’nde var</span>' : c.next ? '<span class="tag own">Sıradaki hedef</span>' : '') + '<p>' + h(c.note) + '</p></div><div class="meta"><span>' + h(c.when) + '</span><span>' + h(c.cost) + '</span></div></li>';
    });
    html += '</ol><p class="muted small">Süreler çalışma temposuna göre değişir; sınav ücretleri ve kampanyalar değişebilir, resmî sayfadan doğrulayın.</p></section>';

    /* plan */
    html += '<section><h3>4. 30 günlük eksik kapatma planı</h3><div class="weeks">';
    r.plan.weeks.forEach((w) => {
      html += '<article class="week"><header><span class="wn">Hafta ' + w.n + '</span><b>' + h(w.title) + '</b><small>~' + Math.round(w.used + (w.project ? w.project.hours : 0)) + ' saat</small></header>';
      w.modules.forEach((m) => {
        html += '<details open><summary>' + h(m.title) + ' <small>~' + m.hours + ' saat</small></summary><ul class="tasks">' + m.tasks.map((t) => '<li>' + h(t) + '</li>').join('') + '</ul>' +
          '<ul class="res mini">' + m.resources.map(resLink).join('') + '</ul></details>';
      });
      if (w.project) html += '<details open><summary>' + h(w.project.title) + ' <small>~' + w.project.hours + ' saat</small></summary><p class="proj">' + h(w.project.text) + '</p></details>';
      if (w.tasks) html += '<ul class="tasks">' + w.tasks.map((t) => '<li>' + h(t) + '</li>').join('') + '</ul>';
      if (!w.modules.length && !w.project && !w.tasks) html += '<p class="muted">Bu hafta için modül yok.</p>';
      html += '<footer>' + h(w.deliverable) + '</footer></article>';
    });
    html += '</div>';
    if (r.plan.overflow.length) html += '<p class="overflow"><b>30 güne sığmayan, sonraki adımlar:</b> ' + r.plan.overflow.map((m) => h(m.title) + ' (~' + m.hours + ' sa)').join(' · ') + '</p>';
    html += '</section>';

    /* kaynaklar */
    html += '<section><h3>5. Önerilen kaynaklar</h3><div class="cols"><div><h4>Cemal Taner içerikleri</h4><p class="muted small">Bu sitenin yazarının kitap, kurs ve ücretsiz araçları. Ücretli olanlar zorunlu değildir; aşağıdaki ücretsiz kaynaklarla da ilerleyebilirsin.</p><ul class="res">' + (r.resources.own.map(resLink).join('') || '<li class="muted">—</li>') + '</ul></div>' +
      '<div><h4>Ücretsiz İngilizce kaynaklar</h4><p class="muted small">Jeremy’s IT Lab ve diğer güvenilir, ücretsiz İngilizce eğitimler. Teknik İngilizce, zaten mülakat becerinin parçası.</p><ul class="res">' + r.resources.free.map(resLink).join('') + '</ul></div></div></section>';

    /* linkedin */
    html += '<section><h3>6. LinkedIn önerileri</h3><div class="li"><div><b>Başlık (headline) önerisi</b><p class="quote">' + h(r.headline) + '</p><p class="muted small">Anahtar kelimeler: ' + h(r.role.li) + '</p></div>' +
      '<ul class="tasks"><li>“Hakkında” bölümünü 3 paragraf yap: kim olduğun ve hedefin → en güçlü 3 kanıt (lab, sertifika, proje) → ne tür fırsat aradığın.</li>' +
      '<li>“Öne Çıkanlar” bölümüne GitHub deposunu, en iyi writeup’ını ve sertifikalarını ekle.</li>' +
      '<li>Haftada 1 kısa paylaşım yap: öğrendiğin bir lab veya çözdüğün bir sorun (3–5 cümle + ekran görüntüsü).</li>' +
      '<li>“Open to Work” ayarını yalnızca işe alımcılara görünür aç; hedef rol başlıklarını 3 farklı yazımla ekle.</li>' +
      '<li>Hedef şirketlerde çalışan 5 kişiyle bağlantı kur; kısa ve kişisel not yaz.</li></ul></div></section>';

    /* mülakat */
    html += '<section><h3>7. Mülakat çalışma soruları</h3><ol class="tasks">' + r.role.interview.map((q) => '<li>' + h(q) + '</li>').join('') + '</ol></section>';

    html += '<p class="disc">Bu analiz anahtar kelime ve kural tabanlı yarı otomatik bir değerlendirmedir; işe alım kararı veya kesin yeterlilik ölçümü değildir. Sonuçlar bir başlangıç noktasıdır.</p>';
    el.innerHTML = html;

    el.querySelectorAll('.chip').forEach((b) => b.addEventListener('click', () => {
      const id = b.dataset.skill;
      const row = state.last.rows.find((x) => x.id === id);
      const want = !(row.coverage > 0);
      if (want === row.autoFound) delete state.overrides[id]; else state.overrides[id] = want;
      const y = window.scrollY; run(false); window.scrollTo(0, y);
    }));
    $('#copyBtn').addEventListener('click', async () => {
      const t = CVA.toMarkdown(state.last);
      try { await navigator.clipboard.writeText(t); } catch (e) { const ta = document.createElement('textarea'); ta.value = t; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); }
      $('#copyBtn').textContent = 'Kopyalandı ✓'; setTimeout(() => { const b = $('#copyBtn'); if (b) b.textContent = 'Planı kopyala'; }, 1800);
    });
    $('#printBtn').addEventListener('click', () => window.print());
  }
})();
