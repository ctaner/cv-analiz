/* =====================================================================
   VERİ DOSYASI — kaynaklar, beceriler, roller, sertifikalar
   Buradaki URL'leri ve metinleri kolayca güncelleyebilirsiniz.
   status:'yakinda' olan kayıtlar link vermeden "Yakında" etiketiyle gösterilir.
   ===================================================================== */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CVDATA = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const SITE = 'https://www.cemaltaner.com.tr';
  const GPLAY = 'https://play.google.com/store/search?q=Cemal%20Taner&c=books';

  /* ---------- KAYNAKLAR ---------- */
  // kind: own (Cemal Taner içeriği) | free (ücretsiz İngilizce kaynak)
  const RES = {
    /* --- Cemal Taner: kitaplar --- */
    b_ccna:     { kind: 'own', type: 'Kitap', t: 'Ağ Yöneticiliği ve CCNA v2.0 (Ağ Yöneticiliğinin Temelleri)', u: SITE, note: 'CCNA 200-301 odaklı, Türkçe' },
    b_sifirdan: { kind: 'own', type: 'E-kitap', t: 'Sıfırdan Ağ Yönetimine Giriş', u: GPLAY, note: 'Ağ temelleri, ~123 sayfa' },
    b_tcpip:    { kind: 'own', type: 'E-kitap', t: 'TCP/IP Rehberi', u: GPLAY, note: '569 sayfa, bol şekil ve tablo' },
    b_vlan:     { kind: 'own', type: 'E-kitap', t: 'Çok Üreticili VLAN Referansı (Cisco, Aruba, Huawei, Juniper, Alcatel)', u: GPLAY, note: '124 sayfa' },
    b_wireshark:{ kind: 'own', type: 'E-kitap', t: 'Wireshark ile 50 Gerçek Dünya Senaryosu', u: GPLAY, note: 'Hazır pcap dosyalarıyla, 109 sayfa' },
    b_kali:     { kind: 'own', type: 'E-kitap', t: 'Kali Linux ile Sızma Testi', u: GPLAY, note: '160 sayfa' },
    b_etik:     { kind: 'own', type: 'E-kitap', t: 'Etik Hackerlığa Giriş', u: GPLAY, note: 'Sızma testine giriş, ~138 sayfa' },
    b_ansible:  { kind: 'own', type: 'E-kitap', t: 'Ansible ile Ağ Otomasyonu (Cisco, Huawei, Aruba, Juniper)', u: GPLAY, note: '178 sayfa' },
    b_aiccna:   { kind: 'own', type: 'E-kitap', t: 'AI for CCNA', u: GPLAY, note: 'Yapay zekâ ile CCNA çalışma rehberi' },
    b_helpdesk: { kind: 'own', type: 'E-kitap', t: 'IT Help Desk Uzmanlığı – Görsel Başlangıç Rehberi', u: GPLAY, note: '253 sayfa, CompTIA A+ / IT Essentials temelli' },
    b_fortigate:{ kind: 'own', type: 'Dijital ürün', t: 'FortiGate Kurulum ve Sıkılaştırma Rehberi (PDF + konfigürasyon şablonları)', u: SITE, note: 'Uygulamalı, şablonlarla' },

    /* --- Cemal Taner: eğitimler --- */
    u_wireshark:{ kind: 'own', type: 'Udemy kursu', t: 'Wireshark İle Ağ Analizi', u: 'https://www.udemy.com/course/wireshark-ile-ag-analizi', note: 'Türkçe video kurs' },
    u_ipv6:     { kind: 'own', type: 'Udemy kursu', t: 'IPv6 Eğitimi', u: '', status: 'yakinda', note: 'Hazırlanıyor' },
    u_iso27001: { kind: 'own', type: 'Udemy kursu', t: 'ISO 27001:2022 BGYS Temel Bilgilendirme Eğitimi', u: '', status: 'yakinda', note: 'Hazırlanıyor' },
    e_ccna:     { kind: 'own', type: 'Canlı eğitim', t: 'Canlı Online CCNA Eğitimi (52 saat)', u: SITE + '/urun/ccna-egitimi/', note: 'Cisco Networking Academy eğitmeninden' },
    e_iso:      { kind: 'own', type: 'Canlı eğitim', t: 'ISO 27001 İç Denetçi Eğitimi (hafta sonu, online)', u: SITE, note: 'Uygulamalı iç denetçi eğitimi' },
    e_fortigate:{ kind: 'own', type: 'Atölye', t: 'FortiGate Firewall Yönetimi ve Güvenliği Atölyesi', u: SITE, note: '2 günlük hafta sonu atölyesi' },
    yt_cemal:   { kind: 'own', type: 'Ücretsiz YouTube', t: 'Cemal Taner YouTube kanalı (Ubuntu Sunucu Rehberi vb.)', u: 'https://www.youtube.com/@cemaltanercomtr', note: 'Ücretsiz, Türkçe' },
    s_hijyen:   { kind: 'own', type: 'Ücretsiz sınav + sertifika', t: 'Temel Siber Hijyen Eğitimi', u: 'https://ctaner.github.io/temel-siber-hijyen-egitimi/', note: 'Ücretsiz; LinkedIn’de paylaşılabilir sertifika' },
    s_farkindalik:{ kind: 'own', type: 'Ücretsiz sınav + sertifika', t: 'Bilgi Güvenliği Farkındalık Eğitimi', u: 'https://ctaner.github.io/bilgi-guvenligi-farkindalik/', note: 'Ücretsiz; LinkedIn’de paylaşılabilir sertifika' },

    /* --- Ücretsiz İngilizce kaynaklar --- */
    f_jeremy:   { kind: 'free', type: 'YouTube + Anki + lab', t: "Jeremy's IT Lab – CCNA 200-301 Free Course", u: 'https://www.youtube.com/@JeremysITLab', note: 'Tam CCNA kursu, Packet Tracer lab’ları ve Anki kartları (jeremysitlab.com)' },
    f_messer:   { kind: 'free', type: 'Video kurs', t: 'Professor Messer – CompTIA A+, Network+, Security+ (ücretsiz)', u: 'https://www.professormesser.com/', note: 'Sınav hedeflerine birebir uyumlu' },
    f_netacad:  { kind: 'free', type: 'Kurs', t: 'Cisco Skills for All / Networking Academy – ücretsiz kurslar', u: 'https://skillsforall.com/', note: 'Networking Basics, Cybersecurity, Linux, Python vb.' },
    f_thm:      { kind: 'free', type: 'Lab platformu', t: 'TryHackMe (ücretsiz katman + Pre Security yolu)', u: 'https://tryhackme.com/', note: 'Tarayıcıda uygulamalı lab; bazı odalar ücretlidir' },
    f_htb:      { kind: 'free', type: 'Lab platformu', t: 'Hack The Box Academy (ücretsiz modüller)', u: 'https://academy.hackthebox.com/', note: 'Başlangıç modülleri ücretsiz' },
    f_portswigger:{ kind: 'free', type: 'Lab platformu', t: 'PortSwigger Web Security Academy', u: 'https://portswigger.net/web-security', note: 'Web güvenliği için en iyi ücretsiz kaynak' },
    f_bandit:   { kind: 'free', type: 'Oyunlaştırılmış lab', t: 'OverTheWire – Bandit (Linux komut satırı)', u: 'https://overthewire.org/wargames/bandit/', note: 'Linux CLI’yi oyunla öğretir' },
    f_linuxjourney:{ kind: 'free', type: 'Rehber', t: 'Linux Journey', u: 'https://linuxjourney.com/', note: 'Sıfırdan Linux' },
    f_letsdefend:{ kind: 'free', type: 'SOC lab', t: 'LetsDefend (ücretsiz katman)', u: 'https://letsdefend.io/', note: 'Gerçekçi SOC alarm triyajı' },
    f_cyberdef: { kind: 'free', type: 'Blue team lab', t: 'CyberDefenders (ücretsiz lab’lar)', u: 'https://cyberdefenders.org/', note: 'Log, ağ ve disk analizi' },
    f_splunk:   { kind: 'free', type: 'Kurs', t: 'Splunk ücretsiz eğitimleri (Fundamentals 1)', u: 'https://www.splunk.com/en_us/training/free-courses/overview.html', note: 'SIEM becerisi için' },
    f_wazuh:    { kind: 'free', type: 'Dokümantasyon', t: 'Wazuh Documentation (açık kaynak SIEM/XDR)', u: 'https://documentation.wazuh.com/', note: 'Ev laboratuvarına kurulabilir' },
    f_mitre:    { kind: 'free', type: 'Referans', t: 'MITRE ATT&CK', u: 'https://attack.mitre.org/', note: 'Saldırgan taktik/teknik bilgi tabanı' },
    f_nist61:   { kind: 'free', type: 'Referans', t: 'NIST SP 800-61 – Incident Handling Guide', u: 'https://csrc.nist.gov/pubs/sp/800/61/r2/final', note: 'Olay müdahale yaşam döngüsü' },
    f_owasp:    { kind: 'free', type: 'Referans', t: 'OWASP Top 10 ve Juice Shop', u: 'https://owasp.org/www-project-juice-shop/', note: 'Zafiyetli web uygulaması ile pratik' },
    f_nessus:   { kind: 'free', type: 'Araç', t: 'Nessus Essentials (ücretsiz tarayıcı)', u: 'https://www.tenable.com/products/nessus/nessus-essentials', note: '16 IP’ye kadar ücretsiz tarama' },
    f_kali:     { kind: 'free', type: 'Dokümantasyon', t: 'Kali Linux Docs', u: 'https://www.kali.org/docs/', note: 'Araçlar ve kurulum' },
    f_ms:       { kind: 'free', type: 'Kurs', t: 'Microsoft Learn (AZ-900, SC-900, Windows Server)', u: 'https://learn.microsoft.com/training/', note: 'Ücretsiz modüller ve sınav hazırlık yolları' },
    f_aws:      { kind: 'free', type: 'Kurs', t: 'AWS Skill Builder – Cloud Practitioner Essentials', u: 'https://explore.skillbuilder.aws/', note: 'Ücretsiz dijital kurs' },
    f_isc2:     { kind: 'free', type: 'Kurs', t: 'ISC2 Certified in Cybersecurity (CC) – ücretsiz eğitim', u: 'https://www.isc2.org/certifications/cc', note: 'Kampanya/ücret durumunu resmî sayfadan kontrol edin' },
    f_fortinet: { kind: 'free', type: 'Kurs', t: 'Fortinet Training Institute – ücretsiz NSE 1-3 ve self-paced kurslar', u: 'https://training.fortinet.com/', note: 'Resmî Fortinet eğitimi' },
    f_nistcsf:  { kind: 'free', type: 'Referans', t: 'NIST Cybersecurity Framework 2.0', u: 'https://www.nist.gov/cyberframework', note: 'Risk ve uyum çerçevesi' },
    f_cis:      { kind: 'free', type: 'Referans', t: 'CIS Controls ve CIS Benchmarks', u: 'https://www.cisecurity.org/controls', note: 'Sıkılaştırma ve kontrol listeleri' },
    f_advisera: { kind: 'free', type: 'Makale/Webinar', t: 'Advisera 27001 Academy (ücretsiz içerik)', u: 'https://advisera.com/27001academy/', note: 'ISO 27001 maddeleri, risk, SoA' },
    f_python:   { kind: 'free', type: 'Kitap (online)', t: 'Automate the Boring Stuff with Python', u: 'https://automatetheboringstuff.com/', note: 'Python’a pratik giriş' },
    f_greer:    { kind: 'free', type: 'YouTube', t: 'Chris Greer – Wireshark ve paket analizi', u: 'https://www.youtube.com/@ChrisGreer', note: 'Gerçek sorun giderme vakaları' },
    f_zabbix:   { kind: 'free', type: 'Dokümantasyon', t: 'Zabbix Documentation', u: 'https://www.zabbix.com/documentation', note: 'Açık kaynak izleme' }
  };

  /* ---------- BECERİLER ---------- */
  // kw: CV içinde aranacak anahtar kelimeler (Türkçe/İngilizce). Arama sırasında Türkçe karakterler normalize edilir.
  // mod: eksik olduğunda 30 günlük plana girecek çalışma modülü
  const SKILLS = {
    security_fund: {
      label: 'Siber güvenlik temelleri',
      kw: ['siber güvenlik', 'cyber security', 'cybersecurity', 'bilgi güvenliği', 'information security', 'infosec', 'cia triad', 'gizlilik bütünlük', 'malware', 'zararlı yazılım', 'phishing', 'oltalama', 'defense in depth', 'savunma derinliği', 'zero trust', 'ids', 'ips', 'antivirus', 'endpoint security', 'güvenlik farkındalığı', 'security awareness', 'siber saldırı'],
      mod: { title: 'Siber güvenlik temelleri (CIA, saldırı türleri, savunma katmanları)', hours: 8,
        tasks: ['CIA üçlüsünü ve 5 temel saldırı türünü (phishing, malware, DoS, MITM, brute force) kendi cümlelerinle 1 sayfada anlat', 'Temel Siber Hijyen ve Bilgi Güvenliği Farkındalık sınavlarını çöz, sertifikayı LinkedIn’e ekle', 'Bir kurumda 3 katmanlı savunma (çevre, ağ, uç nokta) şeması çiz'],
        res: ['s_hijyen', 's_farkindalik', 'f_isc2', 'f_netacad', 'f_thm'] } },
    tcpip: {
      label: 'TCP/IP, OSI ve subnetting',
      kw: ['tcp/ip', 'tcp ip', 'osi', 'subnet', 'subnetting', 'alt ağ', 'ip adres', 'ipv4', 'ipv6', 'dns', 'dhcp', 'nat', 'arp', 'icmp', 'vlsm', 'ağ temelleri', 'network fundamentals', 'networking'],
      mod: { title: 'TCP/IP, OSI ve subnetting temelleri', hours: 12,
        tasks: ['Her gün 10 subnetting sorusu çöz (/24–/30, ardından VLSM)', 'DNS, DHCP, ARP ve NAT akışlarını Wireshark ile yakalayıp her birine 3 satırlık not yaz', 'OSI katmanlarını gerçek bir “web sitesi açılması” örneğiyle anlat (video veya yazı)'],
        res: ['b_tcpip', 'b_sifirdan', 'f_jeremy', 'f_netacad'] } },
    switching: {
      label: 'Switching: VLAN, trunk, STP',
      kw: ['vlan', 'trunk', 'stp', 'spanning tree', 'rstp', 'etherchannel', 'lacp', '802.1q', 'switching', 'layer 2', 'katman 2', 'port security', 'l3 switch', 'switch'],
      mod: { title: 'Switching: VLAN, trunk, STP, EtherChannel', hours: 10,
        tasks: ['Packet Tracer’da 2 switch + 3 VLAN + trunk + inter-VLAN routing lab’ı kur, .pkt dosyasını sakla', 'STP root bridge seçimini elle değiştirip show komutlarıyla doğrula', 'EtherChannel (LACP) lab’ı yap ve arızalı bir bağlantıyı simüle edip sorun gider'],
        res: ['b_vlan', 'b_ccna', 'e_ccna', 'f_jeremy'] } },
    routing: {
      label: 'Routing: statik, OSPF, temel BGP',
      kw: ['ospf', 'eigrp', 'bgp', 'routing', 'yönlendirme', 'static route', 'statik rota', 'hsrp', 'vrrp', 'router', 'inter-vlan', 'intervlan', 'layer 3', 'katman 3', 'rip'],
      mod: { title: 'Routing: statik rota, OSPF ve HSRP', hours: 12,
        tasks: ['3 router’lı topolojide statik rota ve ardından OSPF (tek alan) kur', 'Default route + NAT/PAT ile “internete çıkış” lab’ı yap', 'HSRP ile yedekli default gateway lab’ı ve fail-over testi'],
        res: ['b_ccna', 'e_ccna', 'f_jeremy'] } },
    cisco: {
      label: 'Cisco IOS ve CCNA kapsamı',
      kw: ['cisco', 'ccna', 'ccnp', 'cisco ios', 'packet tracer', 'cml', 'eve-ng', 'eve ng', 'gns3', 'catalyst', 'meraki', 'netacad'],
      mod: { title: 'Cisco IOS CLI ve CCNA temelleri', hours: 10,
        tasks: ['Packet Tracer kur; show/debug komutlarından 40’lık bir “cheat sheet” çıkar', 'Temel cihaz güvenliği: SSH, enable secret, banner, port security yapılandır', 'CCNA 200-301 sınav hedeflerini indir ve her maddeye kendini 1–5 puanla'],
        res: ['b_ccna', 'b_aiccna', 'e_ccna', 'f_jeremy', 'f_netacad'] } },
    wireless: {
      label: 'Kablosuz ağlar (Wi-Fi)',
      kw: ['wifi', 'wi-fi', 'wlan', 'wireless', 'kablosuz', '802.11', 'access point', 'aruba', 'ubiquiti', 'unifi', 'wlc'],
      mod: { title: 'Kablosuz ağ temelleri (802.11, WPA2/3, kanal planı)', hours: 6,
        tasks: ['2,4/5 GHz kanal planlamasını ve WPA2/WPA3 farkını 1 sayfada özetle', 'Evde WLAN analiz uygulamasıyla çevre taraması yap, ekran görüntüsüyle rapor yaz'],
        res: ['f_jeremy', 'f_netacad'] } },
    firewall: {
      label: 'Firewall / güvenlik duvarı',
      kw: ['firewall', 'fortigate', 'fortinet', 'palo alto', 'pfsense', 'opnsense', 'checkpoint', 'check point', 'güvenlik duvarı', 'ngfw', 'utm', 'asa', 'acl', 'access list', 'waf', 'sophos', 'sonicwall'],
      mod: { title: 'Firewall: politika, NAT, UTM profilleri (FortiGate/pfSense)', hours: 12,
        tasks: ['pfSense veya FortiGate VM kur: LAN/WAN/DMZ, 5 politika, NAT ve loglama', 'Cisco ACL (standard/extended) lab’ı yap; bir kuralı bilerek bozup log’tan bul', 'Bir güvenlik duvarı kural setini “en az yetki” ilkesiyle gözden geçir ve rapora çevir'],
        res: ['b_fortigate', 'e_fortigate', 'f_fortinet'] } },
    vpn: {
      label: 'VPN: IPsec, SSL VPN',
      kw: ['vpn', 'ipsec', 'ssl vpn', 'openvpn', 'wireguard', 'site-to-site', 'site to site', 'gre', 'dmvpn', 'l2tp', 'remote access'],
      mod: { title: 'VPN: IPsec site-to-site ve uzak erişim', hours: 8,
        tasks: ['İki sanal firewall arasında IPsec site-to-site tüneli kur (Faz1/Faz2 parametrelerini not et)', 'WireGuard veya OpenVPN ile uzak erişim sunucusu kur', 'Tünel kapalı kalma senaryosunu (MTU, saat farkı, PSK hatası) test et'],
        res: ['b_fortigate', 'f_jeremy', 'f_fortinet'] } },
    linux: {
      label: 'Linux ve komut satırı',
      kw: ['linux', 'ubuntu', 'debian', 'centos', 'rhel', 'red hat', 'redhat', 'rhcsa', 'bash', 'shell', 'systemd', 'apache', 'nginx', 'komut satırı'],
      mod: { title: 'Linux komut satırı ve sunucu yönetimi', hours: 10,
        tasks: ['OverTheWire Bandit’in ilk 15 seviyesini bitir', 'Ubuntu Server kur: kullanıcı/yetki, SSH anahtarı, ufw, cron, log okuma', 'Bir web sunucusu (nginx) kurup erişim log’larını grep/awk ile analiz et'],
        res: ['yt_cemal', 'f_bandit', 'f_linuxjourney', 'f_netacad'] } },
    windows: {
      label: 'Windows Server ve Active Directory',
      kw: ['windows server', 'active directory', 'group policy', 'gpo', 'powershell', 'ad ds', 'azure ad', 'entra', 'exchange', 'office 365', 'microsoft 365', 'm365', 'o365', 'wsus', 'sccm', 'intune', 'windows 10', 'windows 11', 'domain controller'],
      mod: { title: 'Windows Server, Active Directory ve GPO', hours: 10,
        tasks: ['VM’de Windows Server kur; AD DS + DNS + DHCP rollerini yapılandır', '3 OU, 5 kullanıcı ve 2 GPO (parola politikası, USB kısıtı) oluştur', 'Bir kullanıcı kilitlenmesi ve bir GPO uygulanmama sorununu giderip not al'],
        res: ['f_ms', 'f_messer'] } },
    virtualization: {
      label: 'Sanallaştırma ve ev laboratuvarı',
      kw: ['vmware', 'vsphere', 'esxi', 'proxmox', 'hyper-v', 'hyper v', 'virtualbox', 'kvm', 'sanallaştırma', 'virtualization', 'veeam', 'docker', 'container', 'kubernetes', 'vcenter'],
      mod: { title: 'Sanallaştırma ve ev laboratuvarı kurulumu', hours: 6,
        tasks: ['VirtualBox/Proxmox ile 3 VM’li bir lab kur (Linux, Windows, firewall)', 'Snapshot ve yedekleme akışını dene; lab diyagramını çiz ve GitHub’a koy'],
        res: ['yt_cemal', 'f_messer'] } },
    scripting: {
      label: 'Python / otomasyon',
      kw: ['python', 'ansible', 'bash script', 'otomasyon', 'automation', 'netmiko', 'napalm', 'terraform', 'powershell', 'scripting', 'github', 'git', 'yaml', 'rest api'],
      mod: { title: 'Python ve ağ otomasyonu (Netmiko/Ansible)', hours: 10,
        tasks: ['Python temellerini bitir (değişken, döngü, fonksiyon, dosya okuma)', '10 cihazın “show version” çıktısını toplayan bir script yaz (Netmiko veya Ansible)', 'Script’i GitHub’a README ile yükle; çıktı örneği ekle'],
        res: ['b_ansible', 'f_python', 'f_netacad'] } },
    wireshark: {
      label: 'Paket analizi (Wireshark)',
      kw: ['wireshark', 'packet capture', 'tcpdump', 'pcap', 'paket analiz', 'packet analysis', 'tshark', 'paket yakalama', 'ağ analizi', 'zeek', 'netflow'],
      mod: { title: 'Wireshark ile paket analizi', hours: 8,
        tasks: ['Display filter’ları (ip.addr, tcp.flags, dns, http) öğren; 20 filtrelik liste çıkar', '3 senaryo analiz et: yavaş DNS, TCP retransmission, ARP spoofing', 'Bir pcap analizini “bulgu–kanıt–öneri” formatında 1 sayfalık rapora çevir'],
        res: ['u_wireshark', 'b_wireshark', 'f_greer'] } },
    monitoring: {
      label: 'İzleme: SNMP, Zabbix, syslog',
      kw: ['zabbix', 'nagios', 'prtg', 'snmp', 'grafana', 'prometheus', 'izleme', 'monitoring', 'observability', 'solarwinds', 'librenms', 'syslog', 'icinga', 'nms'],
      mod: { title: 'Ağ izleme: SNMP, syslog, Zabbix', hours: 6,
        tasks: ['Zabbix’i VM’e kur; 2 cihazı SNMP ile izlemeye al', 'CPU > %80 ve interface down için tetikleyici (alarm) tanımla', 'Bir switch’ten syslog toplayıp arama yap'],
        res: ['f_zabbix', 'f_jeremy'] } },
    siem: {
      label: 'SIEM ve log analizi',
      kw: ['siem', 'splunk', 'elk', 'elastic', 'elasticsearch', 'kibana', 'qradar', 'wazuh', 'graylog', 'log analiz', 'log yönetimi', 'log management', 'sentinel', 'arcsight', 'logrhythm', 'logpoint', '5651', 'log toplama'],
      mod: { title: 'SIEM ve log analizi (Splunk/Wazuh)', hours: 12,
        tasks: ['Splunk Free veya Wazuh’u VM’e kur; Linux ve Windows log’u topla', 'Başarısız oturum açma (brute force) için arama + alarm kuralı yaz', 'Bir olayı “ne oldu / ne zaman / kim / etki” başlıklarıyla raporla'],
        res: ['f_splunk', 'f_wazuh', 'f_letsdefend', 'f_cyberdef'] } },
    soc_ops: {
      label: 'SOC süreçleri ve olay müdahale',
      kw: ['soc', 'incident response', 'olay müdahale', 'olay yönetimi', 'threat hunting', 'tehdit avcılığı', 'triage', 'edr', 'xdr', 'crowdstrike', 'defender', 'sentinelone', 'malware analysis', 'zararlı yazılım analizi', 'dfir', 'forensic', 'adli bilişim', 'playbook', 'soar', 'blue team', 'mavi takım', 'alert'],
      mod: { title: 'SOC süreçleri: alarm triyajı ve olay müdahale', hours: 12,
        tasks: ['NIST 800-61 yaşam döngüsünü (hazırlık–tespit–sınırlama–yok etme–kurtarma–ders) özetle', 'LetsDefend/CyberDefenders’ta en az 10 alarm triyajı yap; her biri için 5 satırlık not tut', 'Phishing e-postası için kendi müdahale playbook’unu yaz'],
        res: ['f_letsdefend', 'f_cyberdef', 'f_nist61', 'f_thm'] } },
    threat_intel: {
      label: 'MITRE ATT&CK ve tehdit istihbaratı',
      kw: ['mitre', 'att&ck', 'threat intelligence', 'tehdit istihbarat', 'cti', 'ioc', 'indicator of compromise', 'virustotal', 'misp', 'opencti', 'kill chain', 'diamond model', 'yara rule'],
      mod: { title: 'MITRE ATT&CK ve tehdit istihbaratı', hours: 6,
        tasks: ['ATT&CK’ın 14 taktiğini listele; her biri için 1 teknik ve 1 tespit fikri yaz', 'Bir bilinen kampanyayı (ör. bir fidye yazılımı) ATT&CK’a eşle', 'VirusTotal ile bir şüpheli hash/URL’yi inceleyip IOC listesi çıkar'],
        res: ['f_mitre', 'f_cyberdef'] } },
    pentest: {
      label: 'Sızma testi metodolojisi ve araçları',
      kw: ['penetration test', 'pentest', 'sızma testi', 'sızma', 'kali linux', 'metasploit', 'nmap', 'burp', 'ethical hack', 'etik hack', 'red team', 'kırmızı takım', 'exploit', 'privilege escalation', 'hackthebox', 'hack the box', 'tryhackme', 'ctf', 'enumeration', 'bloodhound', 'mimikatz', 'hydra', 'john the ripper', 'hashcat', 'vapt'],
      mod: { title: 'Sızma testi metodolojisi (keşif → istismar → raporlama)', hours: 14,
        tasks: ['TryHackMe Pre Security / Jr Penetration Tester yolunda ilk 10 odayı bitir', 'Nmap ile keşif, servis sürümü ve script taramasını kendi lab’ında yap', 'Bir makineyi çöz ve “bulgu, kanıt, risk, öneri” formatında rapor yaz'],
        res: ['b_etik', 'b_kali', 'f_thm', 'f_htb', 'f_kali'] } },
    web_sec: {
      label: 'Web güvenliği (OWASP)',
      kw: ['owasp', 'xss', 'sql injection', 'sqli', 'csrf', 'burp suite', 'web güvenliği', 'web security', 'web application security', 'web uygulama güvenliği', 'portswigger', 'juice shop', 'dvwa', 'ssrf', 'api security', 'api güvenliği'],
      mod: { title: 'Web güvenliği: OWASP Top 10', hours: 10,
        tasks: ['OWASP Top 10’u oku; her madde için bir cümlelik “nasıl önlenir” yaz', 'PortSwigger’da SQL injection ve XSS lab’larından en az 6’sını çöz', 'Juice Shop’ta 5 zorluk çöz ve ekran görüntülü writeup yaz'],
        res: ['f_portswigger', 'f_owasp', 'f_htb'] } },
    vuln_mgmt: {
      label: 'Zafiyet yönetimi',
      kw: ['nessus', 'openvas', 'qualys', 'rapid7', 'tenable', 'vulnerability', 'zafiyet', 'cve', 'cvss', 'nvd', 'patch management', 'yama yönetimi', 'güvenlik açığı', 'zafiyet tarama', 'nuclei'],
      mod: { title: 'Zafiyet tarama ve yönetimi (Nessus/OpenVAS)', hours: 6,
        tasks: ['Nessus Essentials’ı kur ve lab ağını tara', 'Bulguları CVSS’e göre önceliklendir; ilk 5 için düzeltme planı yaz', 'Bir CVE’yi seç; etkisi, istismarı ve yamasını 1 sayfada anlat'],
        res: ['f_nessus', 'f_thm'] } },
    crypto_iam: {
      label: 'Kriptografi, PKI ve kimlik/erişim yönetimi',
      kw: ['pki', 'tls', 'ssl', 'şifreleme', 'encryption', 'kriptografi', 'cryptography', 'iam', 'mfa', '2fa', 'kerberos', 'radius', '802.1x', 'tacacs', 'ldap', 'sso', 'saml', 'oauth', 'certificate management', 'privileged access', 'zero trust', 'aes', 'rsa', 'hash', 'kimlik doğrulama', 'authentication', 'nac'],
      mod: { title: 'Kriptografi, PKI ve kimlik/erişim yönetimi', hours: 8,
        tasks: ['Simetrik/asimetrik şifreleme, hash ve dijital imza farkını tek tabloda özetle', 'OpenSSL ile kendi CA’nı ve bir sunucu sertifikasını üret', 'Bir uygulamada MFA aç; RADIUS/802.1X akışını şema ile anlat'],
        res: ['f_messer', 'f_netacad'] } },
    cloud: {
      label: 'Bulut temelleri ve güvenliği',
      kw: ['aws', 'azure', 'gcp', 'google cloud', 'cloud', 'bulut', 'ec2', 'az-900', 'sc-900', 'cloudflare', 'devsecops', 'kubernetes'],
      mod: { title: 'Bulut temelleri ve paylaşılan sorumluluk modeli', hours: 8,
        tasks: ['Microsoft Learn’de AZ-900 veya SC-900 yolunun ilk modüllerini bitir', 'Ücretsiz katmanda bir VM ve bir güvenlik grubu oluştur', 'Paylaşılan sorumluluk modelini kendi cümlelerinle anlat'],
        res: ['f_ms', 'f_aws'] } },
    iso27001: {
      label: 'ISO 27001 / BGYS ve risk yönetimi',
      kw: ['iso 27001', 'iso/iec 27001', 'iso27001', '27001', 'isms', 'bgys', 'bilgi güvenliği yönetim sistemi', 'risk analizi', 'risk değerlendirme', 'risk assessment', 'risk management', 'risk yönetimi', 'statement of applicability', 'soa', 'uygulanabilirlik bildirgesi', 'annex a', 'iso 27002', 'iso 22301', 'iso 9001', 'iso 20000', 'iso 27005'],
      mod: { title: 'ISO 27001:2022 BGYS ve risk yönetimi', hours: 14,
        tasks: ['Madde 4–10 ve Annex A kontrol gruplarını tek sayfalık haritaya dök', 'Hayali bir şirket için 10 varlıklı basit bir risk analizi tablosu hazırla', 'SoA taslağı çıkar: hangi kontrol neden uygulanıyor/uygulanmıyor'],
        res: ['u_iso27001', 'e_iso', 'f_advisera', 'f_nistcsf'] } },
    compliance: {
      label: 'Mevzuat ve uyumluluk (KVKK, NIST, CIS)',
      kw: ['kvkk', 'gdpr', 'nist', 'cis controls', 'cis benchmark', 'pci dss', 'pci-dss', '5651', 'uyumluluk', 'compliance', 'mevzuat', 'hipaa', 'bddk', 'regulation', 'kişisel verilerin korunması', 'veri koruma', 'data protection', 'nis2', 'dora', 'siber dayanıklılık'],
      mod: { title: 'Mevzuat ve uyumluluk: KVKK, NIST CSF, CIS Controls', hours: 8,
        tasks: ['KVKK’nın temel ilkelerini ve VERBİS yükümlülüğünü özetle', 'NIST CSF 2.0’ın 6 fonksiyonunu (Govern, Identify, Protect, Detect, Respond, Recover) örneklerle anlat', 'CIS Controls’tan ilk 6 kontrolü küçük bir ağ için kontrol listesine çevir'],
        res: ['f_nistcsf', 'f_cis', 'f_advisera'] } },
    audit: {
      label: 'Denetim teknikleri (iç/dış denetim)',
      kw: ['audit', 'denetim', 'iç denetçi', 'internal auditor', 'lead auditor', 'baş denetçi', 'denetçi', 'denetim raporu', 'gap analiz', 'gap analysis', 'iso 19011', 'tetkik', 'bulgu', 'uygunsuzluk', 'nonconformity', 'corrective action', 'düzeltici faaliyet'],
      mod: { title: 'Denetim teknikleri: planlama, kanıt, bulgu yazımı', hours: 8,
        tasks: ['ISO 19011’e göre denetim akışını (plan–toplantı–kanıt–bulgu–rapor) çıkar', 'Örnek bir politika için 10 soruluk denetim kontrol listesi yaz', '3 uygunsuzluk bulgusunu “gereklilik–kanıt–bulgu” formatında yaz'],
        res: ['e_iso', 'f_advisera'] } },
    helpdesk: {
      label: 'Help desk ve son kullanıcı desteği',
      kw: ['help desk', 'helpdesk', 'teknik destek', 'technical support', 'servis masası', 'service desk', 'itil', 'ticket', 'destek talep', 'end user', 'son kullanıcı', 'kullanıcı desteği', 'it support', 'bilgi işlem', 'donanım', 'hardware', 'yazıcı', 'printer', 'sorun giderme', 'troubleshooting', 'uzaktan destek', 'anydesk', 'teamviewer', 'remote support', 'comptia a+', 'bilgisayar kurulum'],
      mod: { title: 'Help desk: sorun giderme yöntemi ve destek süreçleri', hours: 8,
        tasks: ['6 adımlı sorun giderme yöntemini (belirt–hipotez–test–çöz–doğrula–belgele) 5 vakada uygula', 'Bir bilgisayarı sıfırdan kur: OS, sürücü, güncelleme, yedek; süreci fotoğraf/ekran görüntüsüyle belgele', 'Örnek 5 destek talebi için kayıt (ticket) metni ve çözüm notu yaz'],
        res: ['b_helpdesk', 'f_messer', 'f_netacad'] } },
    docs_comm: {
      label: 'Dokümantasyon ve raporlama',
      kw: ['dokümantasyon', 'documentation', 'raporlama', 'reporting', 'rapor', 'report', 'sunum', 'presentation', 'visio', 'draw.io', 'diyagram', 'diagram', 'topoloji', 'topology', 'prosedür', 'procedure', 'politika', 'policy', 'sop', 'eğitmen', 'instructor', 'technical writing', 'teknik yazım', 'makale', 'blog'],
      mod: { title: 'Teknik dokümantasyon ve raporlama', hours: 4,
        tasks: ['Bir lab’ın topoloji şemasını draw.io’da çiz ve IP planı tablosunu yaz', 'Bir sorun/olay için 1 sayfalık “özet–etki–neden–çözüm–öneri” raporu yaz', 'Raporu PDF yapıp GitHub README’ye bağla'],
        res: ['yt_cemal'] } },
    english: {
      label: 'Teknik İngilizce',
      kw: ['ingilizce', 'english', 'ielts', 'toefl', 'yds', 'yökdil', 'b1', 'b2', 'c1', 'c2', 'fluent', 'upper intermediate', 'advanced english'],
      mod: { title: 'Teknik İngilizce okuma ve dinleme', hours: 6,
        tasks: ['Her gün 20 dk İngilizce teknik video izle (altyazı İngilizce)', 'Haftada 1 resmî doküman/RFC/üretici kılavuzunun 2 sayfasını oku ve 5 cümle özetle', 'CV’ne “Technical English: okuma/yazma seviyesi” satırı ekle ve İngilizce bir özet paragrafı yaz'],
        res: ['f_jeremy', 'f_messer'] } }
  };

  /* ---------- SERTİFİKA TESPİTİ ---------- */
  // skills: bu sertifika CV'de varsa kapsanmış sayılan beceriler
  const CERTS = {
    ccna:   { name: 'Cisco CCNA', kw: ['ccna'], skills: ['tcpip', 'switching', 'routing', 'cisco'] },
    ccnp:   { name: 'Cisco CCNP', kw: ['ccnp', 'encor'], skills: ['tcpip', 'switching', 'routing', 'cisco', 'wireless'] },
    secplus:{ name: 'CompTIA Security+', kw: ['security+', 'security plus', 'sec+'], skills: ['security_fund', 'crypto_iam'] },
    netplus:{ name: 'CompTIA Network+', kw: ['network+', 'network plus'], skills: ['tcpip', 'switching', 'routing'] },
    aplus:  { name: 'CompTIA A+', kw: ['comptia a+', 'a+ cert', 'a+ sertifika'], skills: ['helpdesk'] },
    itil:   { name: 'ITIL Foundation', kw: ['itil'], skills: ['helpdesk'] },
    ceh:    { name: 'CEH', kw: ['ceh', 'certified ethical hacker'], skills: ['pentest'] },
    ejpt:   { name: 'eJPT', kw: ['ejpt'], skills: ['pentest'] },
    pnpt:   { name: 'PNPT', kw: ['pnpt'], skills: ['pentest', 'web_sec'] },
    oscp:   { name: 'OSCP', kw: ['oscp'], skills: ['pentest', 'web_sec', 'linux', 'windows'] },
    cissp:  { name: 'CISSP', kw: ['cissp'], skills: ['security_fund', 'crypto_iam', 'iso27001', 'compliance'] },
    cisa:   { name: 'CISA', kw: ['cisa'], skills: ['audit', 'compliance'] },
    isola:  { name: 'ISO 27001 Lead Auditor', kw: ['lead auditor', 'baş denetçi', 'iso 27001 lead'], skills: ['iso27001', 'audit'] },
    isoia:  { name: 'ISO 27001 İç Denetçi', kw: ['iç denetçi', 'internal auditor'], skills: ['iso27001', 'audit'] },
    fcp:    { name: 'Fortinet FCP / NSE 4+', kw: ['nse 4', 'nse4', 'nse 6', 'nse 7', 'fortinet certified professional'], skills: ['firewall', 'vpn'] },
    az900:  { name: 'Microsoft AZ-900 / SC-900', kw: ['az-900', 'az900', 'sc-900', 'sc900'], skills: ['cloud'] },
    isc2cc: { name: 'ISC2 CC', kw: ['isc2 cc', 'certified in cybersecurity'], skills: ['security_fund'] },
    cysa:   { name: 'CompTIA CySA+', kw: ['cysa'], skills: ['soc_ops', 'siem', 'threat_intel', 'security_fund'] },
    btl1:   { name: 'Blue Team Level 1', kw: ['btl1', 'blue team level 1'], skills: ['soc_ops', 'threat_intel'] },
    splunkc:{ name: 'Splunk Core Certified User', kw: ['splunk core certified', 'splunk certified'], skills: ['siem'] }
  };

  /* ---------- ROLLER ---------- */
  const ROLES = {
    helpdesk: {
      title: 'IT Destek / Help Desk Uzmanı', short: 'IT Destek',
      desc: 'Giriş seviyesi; kullanıcı desteği, Windows/AD, temel ağ ve dokümantasyon.',
      req: { helpdesk: 3, windows: 3, tcpip: 2, docs_comm: 2, linux: 1, security_fund: 1, virtualization: 1, english: 1, cisco: 1 },
      certs: [
        { id: 'aplus', name: 'CompTIA A+', when: '1–3. ay', cost: 'Ücretli sınav', note: 'Donanım, işletim sistemi ve sorun giderme; ücretsiz Professor Messer ile hazırlanılır.' },
        { id: 'az900', name: 'Microsoft AZ-900 / SC-900', when: '2–3. ay', cost: 'Eğitim ücretsiz, sınav ücretli', note: 'Bulut ve güvenlik temeli; Microsoft Learn yolu ücretsiz.' },
        { id: 'itil', name: 'ITIL 4 Foundation', when: '3–5. ay', cost: 'Ücretli', note: 'Servis yönetimi sürecini bilen aday öne çıkar.' },
        { id: 'ccna', name: 'Cisco CCNA', when: '6–10. ay', cost: 'Ücretli sınav', note: 'Ağ becerisine geçiş için bir sonraki adım.' }
      ],
      project: 'Ev laboratuvarında “mini şirket”: Windows Server AD + DHCP/DNS + 3 istemci + 10 sayfalık kullanıcı destek rehberi. Kurulum adımları ve ekran görüntüleri GitHub README’sinde.',
      res: ['b_helpdesk', 'f_messer', 's_farkindalik'],
      interview: ['Bir kullanıcı “internetim çalışmıyor” dedi; ilk 5 kontrolün ne olur?', 'Bir kullanıcı hesabı kilitlenirse Active Directory’de ne yaparsın?', 'DHCP’nin nasıl çalıştığını (DORA) anlat.', 'Öfkeli bir kullanıcıyla nasıl iletişim kurarsın?'],
      li: 'Windows, Active Directory, teknik destek, ticket yönetimi'
    },
    network: {
      title: 'Ağ Yöneticisi / Ağ Mühendisi', short: 'Ağ Mühendisi',
      desc: 'Switching, routing, kablosuz, VPN, izleme ve otomasyon; CCNA yolu.',
      req: { tcpip: 3, switching: 3, routing: 3, cisco: 3, firewall: 2, vpn: 2, wireshark: 2, monitoring: 2, scripting: 2, docs_comm: 2, wireless: 1, linux: 1, security_fund: 1, virtualization: 1, english: 1 },
      certs: [
        { id: 'ccna', name: 'Cisco CCNA 200-301', when: '3–5. ay', cost: 'Ücretli sınav; hazırlık ücretsiz (Jeremy’s IT Lab)', note: 'Sektörde en çok aranan giriş sertifikası.' },
        { id: 'fcp', name: 'Fortinet NSE 1–3 (ücretsiz) → FCP', when: '1–2. ay (NSE 1–3)', cost: 'NSE 1–3 ücretsiz', note: 'Kurumsal ağlarda güvenlik duvarı bilgisi fark yaratır.' },
        { id: 'netplus', name: 'CompTIA Network+ (isteğe bağlı)', when: '3–4. ay', cost: 'Ücretli sınav', note: 'Satıcıdan bağımsız temel; CCNA varsa şart değil.' },
        { id: 'ccnp', name: 'Cisco CCNP Enterprise (ENCOR)', when: '12+ ay', cost: 'Ücretli', note: 'Orta seviye mühendislik için.' }
      ],
      project: '3 şubeli kurumsal ağ topolojisi: VLAN + inter-VLAN, OSPF, NAT, ACL, HSRP. Packet Tracer/CML dosyası, IP planı, cihaz envanteri ve as-built doküman GitHub’da.',
      res: ['b_ccna', 'e_ccna', 'f_jeremy', 'f_netacad'],
      interview: ['VLAN, trunk ve native VLAN’ı anlat; neden native VLAN değiştirilir?', 'OSPF komşuluğu kurulmuyor; hangi sırayla neye bakarsın?', 'Bir switch döngüsü (broadcast storm) nasıl tespit edilir ve engellenir?', '/26 maskeli bir ağda kaç kullanılabilir host adresi vardır, nasıl hesaplarsın?'],
      li: 'CCNA, Cisco, VLAN, OSPF, ağ yönetimi, Wireshark'
    },
    netsec: {
      title: 'Ağ Güvenliği / Güvenlik Duvarı Mühendisi', short: 'Ağ Güvenliği Mühendisi',
      desc: 'Firewall, VPN, segmentasyon, kimlik doğrulama ve güvenli ağ tasarımı.',
      req: { firewall: 3, vpn: 3, tcpip: 3, switching: 2, routing: 2, crypto_iam: 2, wireshark: 2, security_fund: 2, siem: 1, monitoring: 1, vuln_mgmt: 1, linux: 1, scripting: 1, docs_comm: 1, english: 1, cisco: 1 },
      certs: [
        { id: 'ccna', name: 'Cisco CCNA', when: '2–4. ay', cost: 'Ücretli sınav', note: 'Güvenlik, ağı bilmeden olmaz.' },
        { id: 'fcp', name: 'Fortinet NSE 1–3 → FCP (NSE 4)', when: '1–2. ay / 4–7. ay', cost: 'NSE 1–3 ücretsiz', note: 'FortiGate odaklı roller için en doğrudan sertifika.' },
        { id: 'secplus', name: 'CompTIA Security+', when: '5–8. ay', cost: 'Ücretli sınav', note: 'Güvenlik temelleri; İK filtrelerinde sık aranır.' },
        { id: 'cissp', name: 'CISSP (uzun vade)', when: '24+ ay', cost: 'Ücretli', note: '5 yıllık deneyim şartı vardır.' }
      ],
      project: 'DMZ’li küçük şirket ağı: firewall politikaları, NAT, site-to-site IPsec VPN, loglama ve sıkılaştırma kontrol listesi. Konfigürasyon (hassas bilgiler silinmiş) ve test sonuçları GitHub’da.',
      res: ['b_fortigate', 'e_fortigate', 'f_fortinet', 'f_jeremy'],
      interview: ['Stateful ve stateless filtrelemeyi anlat.', 'IPsec Faz1 ve Faz2 farkı nedir? Tünel kurulmuyorsa nereden başlarsın?', 'DMZ neden kullanılır; hangi trafik akışlarına izin verirsin?', 'Bir firewall kural setini nasıl sadeleştirir ve güvenli hale getirirsin?'],
      li: 'FortiGate, firewall, VPN, ağ güvenliği, IPsec'
    },
    soc: {
      title: 'SOC Analisti (L1/L2)', short: 'SOC Analisti',
      desc: 'Alarm triyajı, SIEM, log analizi, olay müdahale ve tehdit istihbaratı.',
      req: { siem: 3, soc_ops: 3, security_fund: 3, tcpip: 3, threat_intel: 2, wireshark: 2, linux: 2, windows: 2, docs_comm: 2, english: 2, vuln_mgmt: 1, scripting: 1, crypto_iam: 1, cloud: 1 },
      certs: [
        { id: 'isc2cc', name: 'ISC2 Certified in Cybersecurity (CC)', when: '0–30. gün', cost: 'Kampanya/ücret durumunu resmî sayfadan kontrol edin', note: 'Başlangıç için hızlı ve CV’de görünür bir ilk sertifika.' },
        { id: 'secplus', name: 'CompTIA Security+', when: '2–4. ay', cost: 'Ücretli sınav; Professor Messer ücretsiz', note: 'SOC ilanlarında en sık geçen giriş sertifikası.' },
        { id: 'splunkc', name: 'Splunk Core Certified User', when: '3–5. ay', cost: 'Ücretli sınav; eğitim ücretsiz', note: 'SIEM becerisini kanıtlar.' },
        { id: 'btl1', name: 'Blue Team Level 1 (BTL1) veya CompTIA CySA+', when: '6–10. ay', cost: 'Ücretli', note: 'Uygulamalı blue team yetkinliği.' }
      ],
      project: 'Ev SOC laboratuvarı: Wazuh/Splunk kur, Windows + Linux log’u topla, 3 tespit kuralı yaz (brute force, yeni admin hesabı, şüpheli PowerShell) ve her biri için mini olay raporu hazırla.',
      res: ['f_letsdefend', 'f_cyberdef', 'f_splunk', 'f_mitre', 'u_wireshark', 's_hijyen'],
      interview: ['Bir phishing alarmı geldi; adım adım ne yaparsın?', 'Başarısız oturum açma alarmında yanlış pozitifi nasıl ayırt edersin?', 'MITRE ATT&CK’ı SOC’ta nasıl kullanırsın?', 'IOC ve IOA farkı nedir?'],
      li: 'SOC, SIEM, Splunk, olay müdahale, MITRE ATT&CK'
    },
    pentest: {
      title: 'Sızma Testi Uzmanı (Pentester)', short: 'Pentester',
      desc: 'Keşif, istismar, web ve ağ sızma testi, raporlama.',
      req: { pentest: 3, web_sec: 3, linux: 3, tcpip: 3, scripting: 2, vuln_mgmt: 2, windows: 2, docs_comm: 2, english: 2, security_fund: 2, crypto_iam: 1, wireshark: 1, cloud: 1 },
      certs: [
        { id: 'isc2cc', name: 'ISC2 CC / Security+ (temel)', when: '1–3. ay', cost: 'Değişken', note: 'Temelleri gösterir; sızma testi için asıl kanıt lab ve writeup’lardır.' },
        { id: 'ejpt', name: 'eJPT (INE/eLearnSecurity)', when: '3–6. ay', cost: 'Ücretli', note: 'Uygulamalı, giriş seviyesi sızma testi sınavı.' },
        { id: 'pnpt', name: 'PNPT (TCM Security)', when: '8–12. ay', cost: 'Ücretli', note: 'Gerçekçi, rapor ve mülakat içeren uygulamalı sınav.' },
        { id: 'oscp', name: 'OSCP', when: '12–18. ay', cost: 'Ücretli', note: 'Sektörde en tanınan uygulamalı sertifika.' }
      ],
      project: '10 makinelik public writeup portföyü: TryHackMe/HTB’de çözdüğün 10 makine için “keşif–istismar–yetki yükseltme–öneri” formatında yazı; ayrıca örnek bir sızma testi raporu (anonim).',
      res: ['b_etik', 'b_kali', 'f_thm', 'f_htb', 'f_portswigger', 'f_bandit'],
      interview: ['Bir hedefe nmap ile nasıl keşif yaparsın; hangi parametreleri kullanırsın?', 'SQL injection nasıl çalışır ve nasıl önlenir?', 'Linux’ta yetki yükseltme için hangi noktalara bakarsın?', 'Bulgu raporunda kritik bir zafiyeti yöneticiye nasıl anlatırsın?'],
      li: 'Sızma testi, Kali Linux, OWASP, TryHackMe, Burp Suite'
    },
    grc: {
      title: 'Bilgi Güvenliği / GRC Uzmanı', short: 'Bilgi Güvenliği (GRC) Uzmanı',
      desc: 'ISO 27001, risk yönetimi, politika, mevzuat ve denetim.',
      req: { iso27001: 3, compliance: 3, security_fund: 3, docs_comm: 3, audit: 2, crypto_iam: 1, vuln_mgmt: 1, cloud: 1, english: 1, tcpip: 1 },
      certs: [
        { id: 'isc2cc', name: 'ISC2 CC (temel)', when: '0–30. gün', cost: 'Kampanya/ücret durumunu resmî sayfadan kontrol edin', note: 'Temel güvenlik kavramlarını belgeler.' },
        { id: 'isoia', name: 'ISO 27001 İç Denetçi', when: '1–3. ay', cost: 'Ücretli', note: 'GRC ilanlarında en doğrudan aranan sertifikalardan biri.' },
        { id: 'isola', name: 'ISO 27001 Lead Auditor (Exemplar Global/PECB onaylı)', when: '4–8. ay', cost: 'Ücretli', note: 'Denetçi ve danışman yolu için.' },
        { id: 'cisa', name: 'CISA', when: '12+ ay', cost: 'Ücretli', note: 'Deneyim şartı vardır.' },
        { id: 'cissp', name: 'CISSP', when: '24+ ay', cost: 'Ücretli', note: 'Yönetim ağırlıklı kariyer için.' }
      ],
      project: 'Hayali bir KOBİ için mini BGYS paketi: bilgi güvenliği politikası, risk analizi tablosu (10 varlık), SoA taslağı ve 1 iç denetim raporu. Hassas veri içermeyen örnek olarak GitHub’da.',
      res: ['u_iso27001', 'e_iso', 'f_advisera', 'f_nistcsf', 'f_cis', 's_farkindalik'],
      interview: ['Risk analizi adımlarını bir örnekle anlat.', 'SoA nedir ve neden önemlidir?', 'Bir uygunsuzluk bulgusunu nasıl yazarsın?', 'KVKK ile ISO 27001 arasındaki ilişkiyi anlat.'],
      li: 'ISO 27001, BGYS, risk yönetimi, KVKK, iç denetim'
    },
    generic: {
      title: 'Siber Güvenliğe Giriş (rol belirsiz)', short: 'Siber Güvenlik Adayı',
      desc: 'Hangi role gideceğinden emin değilsen: temelleri kur, sonra uzmanlaş.',
      req: { security_fund: 3, tcpip: 3, linux: 2, windows: 2, english: 2, crypto_iam: 1, siem: 1, pentest: 1, iso27001: 1, docs_comm: 1, scripting: 1, cloud: 1 },
      certs: [
        { id: 'isc2cc', name: 'ISC2 CC veya Cisco Skills for All siber güvenlik kursları', when: '0–30. gün', cost: 'Ücretsiz/kampanyalı', note: 'İlk sertifikanı hızlıca al; motivasyon verir.' },
        { id: 'secplus', name: 'CompTIA Security+', when: '3–6. ay', cost: 'Ücretli sınav; Professor Messer ücretsiz', note: 'Geniş kabul gören temel sertifika.' },
        { id: 'ccna', name: 'Cisco CCNA veya CompTIA Network+', when: '6–9. ay', cost: 'Ücretli sınav', note: 'Ağı bilmek tüm güvenlik rollerinin ortak zemini.' }
      ],
      project: 'Ev laboratuvarı: 1 Kali + 1 Ubuntu + 1 Windows VM; nmap taraması, bir zafiyetli uygulama, log toplama ve her adımın 1 sayfalık raporu. Böylece SOC, pentest ve GRC yönlerini tadıp seçersin.',
      res: ['s_hijyen', 's_farkindalik', 'f_thm', 'f_netacad', 'f_messer', 'b_sifirdan'],
      interview: ['Neden siber güvenlik? Hangi alanı denemek istiyorsun?', 'CIA üçlüsünü örnekle anlat.', 'Bir phishing e-postasını nasıl fark edersin?', 'Evde kurduğun bir lab’ı anlat.'],
      li: 'Siber güvenlik, ağ, Linux, TryHackMe'
    }
  };

  return { SITE, RES, SKILLS, CERTS, ROLES };
});
