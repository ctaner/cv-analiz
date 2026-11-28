const CVA = require('./engine.js');
const assert = require('assert');

const cvNet = `Ahmet Yılmaz
ahmet@example.com | linkedin.com/in/ahmety | github.com/ahmety
Özet
Ağ yönetimi alanında kariyer hedefleyen bilgisayar mühendisliği mezunu. Packet Tracer ile VLAN, OSPF ve ACL projeleri geliştirdim.
Eğitim
Muğla Sıtkı Koçman Üniversitesi, Bilgisayar Mühendisliği, 2020-2024
Sertifikalar
Cisco CCNA 2024; İngilizce B2
Projeler
- Packet Tracer ile 3 şubeli ağ tasarladım: 12 VLAN, OSPF, NAT, HSRP.
- Wireshark ile DNS ve TCP sorunlarını analiz ettim, 5 rapor yazdım.
- Python ile 20 cihazdan yedek alan script geliştirdim.
Staj
2023 Yaz - Belediye bilgi işlem: 80 kullanıcıya teknik destek verdim, yazıcı ve donanım sorunlarını giderdim.
Yetenekler: TCP/IP, subnetting, Cisco IOS, Linux, Windows Server, Active Directory, Zabbix, SNMP`;

const r1 = CVA.analyze({ text: cvNet, roleId: 'network', level: 'orta', hours: 2 });
console.log('NETWORK', r1.overall, r1.skillScore, r1.cv.score, r1.level.text, r1.held);
assert(r1.held.includes('Cisco CCNA'));
assert(r1.skillScore > 50, 'ağ rolü yüksek olmalı');
assert(r1.rows.find(x => x.id === 'cisco').coverage === 1);
assert(r1.plan.weeks.length === 4);

const r2 = CVA.analyze({ text: cvNet, roleId: 'soc', level: 'sifir', hours: 1 });
console.log('SOC', r2.overall, r2.skillScore, r2.cv.score);
assert(r2.skillScore < r1.skillScore, 'SOC için daha düşük uyum');
console.log('SOC hafta modülleri:', r2.plan.weeks.map(w => w.modules.map(m => m.id + ':' + m.hours).join(',')), 'overflow', r2.plan.overflow.map(m => m.id));

const r3 = CVA.analyze({ text: 'merhaba', roleId: 'pentest', level: 'sifir', hours: 3 });
console.log('BOŞ', r3.overall, r3.skillScore, r3.cv.score);
assert(r3.overall < 20);

// override
const r4 = CVA.analyze({ text: cvNet, roleId: 'soc', overrides: { siem: true, soc_ops: false } });
assert(r4.rows.find(x => x.id === 'siem').coverage === 1);

// ilan
const r5 = CVA.analyze({ text: cvNet, roleId: 'network', jobText: 'Aranan: FortiGate, VPN, SIEM Splunk bilgisi, Linux, 2 yıl deneyim, ISO 27001 farkındalığı' });
assert(r5.jobUsed && r5.rows.find(x => x.id === 'siem'));

// Türkçe büyük harf
assert(CVA.fold('İSTANBUL ISPARTA') === 'istanbul isparta');
// kısa anahtar kelime sınırı: "ise" benzeri yanlış eşleşme olmasın
const r6 = CVA.analyze({ text: 'Bu iş için uygun değilim ve snmpler yok', roleId: 'network' });
assert(r6.rows.find(x => x.id === 'monitoring').coverage === 0.75, 'snmpler (ek) eşleşmeli: ' + r6.rows.find(x => x.id === 'monitoring').count);

const md = CVA.toMarkdown(r1);
assert(md.includes('30 günlük plan'));
console.log(md.split('\n').slice(0, 40).join('\n'));
console.log('\nTÜM TESTLER GEÇTİ');
