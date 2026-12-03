/* SARPRAS Admin — front-end demo with localStorage persistence. */
(() => {
  'use strict';

  const STORAGE = { assets: 'sarpras.assets.v1', loans: 'sarpras.loans.v1', maintenance: 'sarpras.maintenance.v1' };
  const inPages = window.location.pathname.includes('/pages/');
  const base = inPages ? '../' : '';
  const page = document.body.dataset.page || 'dashboard';
  // Demo-only front-end gate; this is not server-side authentication.
  if (page !== 'login' && localStorage.getItem('sarpras.auth.v1') !== 'signed-in') {
    window.location.replace(`${base}login.html`);
    return;
  }
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const today = new Date();
  const isoDate = (date) => {
    const d = new Date(date); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  };
  const plusDays = (days) => { const d = new Date(); d.setDate(d.getDate()+days); return isoDate(d); };
  const fmtDate = (value) => {
    if (!value) return '—';
    const d = new Date(`${value}T00:00:00`);
    if (Number.isNaN(d.getTime())) return value;
    return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
  };
  const money = (value) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(Number(value || 0));
  const esc = (value) => String(value ?? '').replace(/[&<>"']/g, ch => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[ch]));
  const icon = (name, extra = '') => `<span class="material-symbols-outlined ${extra}">${name}</span>`;
  const actionButton = (action, iconName, label, klass = '') => `<button class="row-action ${klass}" type="button" data-action="${action}" aria-label="${esc(label)}" title="${esc(label)}">${icon(iconName)}</button>`;
  const categories = ['Perangkat IT', 'Elektronik', 'Furnitur', 'Fasilitas Gedung', 'Kendaraan', 'Peralatan Umum'];
  const conditions = ['Baik', 'Rusak Ringan', 'Rusak Berat'];
  const assetStatuses = ['Tersedia', 'Dipinjam', 'Perbaikan'];

  const seedAssets = [
    { id:'AST-001', name:'Laptop Dell Inspiron 15', category:'Perangkat IT', location:'Ruang IT', condition:'Baik', status:'Tersedia', year:2025, responsible:'Sari Amalia', value:12500000, description:'Laptop untuk kebutuhan administrasi dan pengembangan sistem.' },
    { id:'AST-002', name:'Printer Epson EcoTank L3210', category:'Elektronik', location:'Ruang Admin', condition:'Baik', status:'Tersedia', year:2024, responsible:'Dewi Lestari', value:2800000, description:'Printer ink tank multifungsi untuk operasional administrasi.' },
    { id:'AST-003', name:'Meja Kerja Kayu Ergonomis', category:'Furnitur', location:'Ruang Staff', condition:'Baik', status:'Dipinjam', year:2023, responsible:'Bambang Haryono', value:1750000, description:'Meja kerja kayu dengan ukuran 140 × 70 cm.' },
    { id:'AST-004', name:'Kursi Kantor Mesh Swivel', category:'Furnitur', location:'Ruang Staff', condition:'Rusak Ringan', status:'Perbaikan', year:2022, responsible:'Bambang Haryono', value:950000, description:'Kursi ergonomis dengan hidrolik yang perlu diperiksa.' },
    { id:'AST-005', name:'Proyektor Epson EB-X49', category:'Elektronik', location:'Ruang Rapat Utama', condition:'Baik', status:'Tersedia', year:2024, responsible:'Riko Nugraha', value:7800000, description:'Proyektor untuk rapat dan presentasi.' },
    { id:'AST-006', name:'Lemari Arsip Besi 4 Laci', category:'Furnitur', location:'Ruang Arsip', condition:'Baik', status:'Tersedia', year:2021, responsible:'Dewi Lestari', value:2300000, description:'Lemari arsip dokumen fisik, empat laci dengan kunci.' },
    { id:'AST-007', name:'AC Split Daikin 2 PK', category:'Fasilitas Gedung', location:'Ruang Server', condition:'Rusak Ringan', status:'Perbaikan', year:2023, responsible:'Tim Infrastruktur', value:9200000, description:'Unit AC ruang server; membutuhkan servis berkala.' },
    { id:'AST-008', name:'Toyota Avanza Operasional', category:'Kendaraan', location:'Pool Kendaraan', condition:'Baik', status:'Dipinjam', year:2022, responsible:'Eko Prasetyo', value:215000000, description:'Kendaraan operasional kantor.' },
    { id:'AST-009', name:'UPS Server Rack 02', category:'Perangkat IT', location:'Ruang Server', condition:'Baik', status:'Tersedia', year:2025, responsible:'Tim Infrastruktur', value:6400000, description:'UPS untuk menjaga ketersediaan daya perangkat server.' },
    { id:'AST-010', name:'CCTV Area Parkir', category:'Fasilitas Gedung', location:'Area Parkir', condition:'Baik', status:'Tersedia', year:2024, responsible:'Tim Infrastruktur', value:4200000, description:'Perangkat pemantau area parkir gedung.' }
  ];
  const seedLoans = [
    { id:'PJM-026', assetId:'AST-003', borrower:'Andi Pratama', department:'Keuangan', checkout:plusDays(-2), due:plusDays(5), status:'Dipinjam' },
    { id:'PJM-025', assetId:'AST-008', borrower:'Eko Prasetyo', department:'Operasional', checkout:plusDays(-8), due:plusDays(-1), status:'Dipinjam' },
    { id:'PJM-024', assetId:'AST-001', borrower:'Sari Amalia', department:'Produk & UI/UX', checkout:plusDays(-15), due:plusDays(-8), status:'Dikembalikan' },
    { id:'PJM-023', assetId:'AST-005', borrower:'Nadia Putri', department:'Marketing', checkout:plusDays(-20), due:plusDays(-13), status:'Dikembalikan' }
  ];
  const seedMaintenance = [
    { id:'MNT-013', assetId:'AST-007', date:plusDays(2), type:'Servis AC & isi refrigeran', priority:'Tinggi', technician:'Tim Infrastruktur', status:'Terjadwal' },
    { id:'MNT-012', assetId:'AST-004', date:plusDays(1), type:'Pemeriksaan hidrolik kursi', priority:'Sedang', technician:'Bengkel Mitra', status:'Dalam Proses' },
    { id:'MNT-011', assetId:'AST-009', date:plusDays(5), type:'Pemeriksaan baterai UPS', priority:'Sedang', technician:'Riko Nugraha', status:'Terjadwal' },
    { id:'MNT-010', assetId:'AST-002', date:plusDays(-6), type:'Pembersihan print head', priority:'Rendah', technician:'Dewi Lestari', status:'Selesai' }
  ];

  function readData(key, fallback) {
    try { const stored = localStorage.getItem(key); return stored ? JSON.parse(stored) : structuredClone(fallback); }
    catch { return structuredClone(fallback); }
  }
  let assets = readData(STORAGE.assets, seedAssets);
  let loans = readData(STORAGE.loans, seedLoans);
  let maintenance = readData(STORAGE.maintenance, seedMaintenance);
  function saveData() {
    localStorage.setItem(STORAGE.assets, JSON.stringify(assets));
    localStorage.setItem(STORAGE.loans, JSON.stringify(loans));
    localStorage.setItem(STORAGE.maintenance, JSON.stringify(maintenance));
  }
  function assetById(id) { return assets.find(item => item.id === id); }
  function assetIcon(category) {
    return ({ 'Perangkat IT':'laptop_mac', 'Elektronik':'print', 'Furnitur':'chair', 'Fasilitas Gedung':'domain', 'Kendaraan':'directions_car', 'Peralatan Umum':'handyman' })[category] || 'inventory_2';
  }
  function assetStatusClass(status) {
    return ({ 'Tersedia':'green', 'Dipinjam':'blue', 'Perbaikan':'amber', 'Dikembalikan':'green', 'Terlambat':'red', 'Terjadwal':'blue', 'Dalam Proses':'amber', 'Selesai':'green' })[status] || 'gray';
  }
  function pill(status) { return `<span class="pill ${assetStatusClass(status)}">${esc(status)}</span>`; }
  function conditionPill(condition) { const cls = condition === 'Baik' ? 'green' : condition === 'Rusak Berat' ? 'red' : 'amber'; return `<span class="pill ${cls}">${esc(condition)}</span>`; }
  function loanEffectiveStatus(loan) {
    if (loan.status === 'Dipinjam' && loan.due && loan.due < isoDate(today)) return 'Terlambat';
    return loan.status;
  }
  function getStats() {
    return {
      total: assets.length,
      available: assets.filter(a => a.status === 'Tersedia').length,
      borrowed: assets.filter(a => a.status === 'Dipinjam').length,
      maintenance: assets.filter(a => a.status === 'Perbaikan').length,
      activeLoans: loans.filter(l => l.status === 'Dipinjam').length,
      overdue: loans.filter(l => loanEffectiveStatus(l) === 'Terlambat').length,
      value: assets.reduce((sum, a) => sum + Number(a.value || 0), 0)
    };
  }
  function linkFor(pageFile, query = '') { return `${base}pages/${pageFile}${query}`; }
  function breadcrumb(label) { return `<div class="breadcrumbs">${icon('domain')}<span>Sarpras</span>${icon('chevron_right')}<strong>${esc(label)}</strong></div>`; }

  const navItems = [
    ['dashboard','dashboard','Dashboard','index.html'],
    ['data-master','inventory_2','Data Aset','pages/data-master.html'],
    ['categories','category','Kategori Aset','pages/data-master.html?focus=category'],
    ['locations','pin_drop','Lokasi','pages/data-master.html?focus=location'],
    ['peminjaman','assignment_return','Peminjaman','pages/peminjaman.html'],
    ['pemeliharaan','build_circle','Pemeliharaan','pages/pemeliharaan.html'],
    ['laporan','description','Laporan','pages/laporan.html'],
    ['pengaturan','settings','Pengaturan','pages/pengaturan.html']
  ];
  const activeNavKey = page === 'form' || page === 'detail-aset' ? 'data-master' : page;
  function shell(label, content) {
    const nav = navItems.map(([key, ico, text, file]) => {
      const href = `${base}${file}`;
      const active = key === activeNavKey || (['categories','locations'].includes(key) && page === 'data-master' && new URLSearchParams(location.search).get('focus') === (key === 'categories' ? 'category':'location'));
      return `<a class="nav-link ${active ? 'active' : ''}" href="${href}" ${active ? 'aria-current="page"' : ''}>${icon(ico)}<span>${text}</span></a>`;
    }).join('');
    return `<div class="mobile-overlay" data-action="close-sidebar"></div>
      <aside class="sidebar" id="sidebar">
        <div><a class="brand" href="${base}index.html"><span class="brand-icon">${icon('domain')}</span><span><span class="brand-name">SARPRAS</span><span class="brand-caption">Asset Management</span></span></a>
          <div class="nav-label">Menu Utama</div><nav class="nav-menu" aria-label="Menu utama">${nav}</nav>
        </div>
        <div class="nav-foot"><span><i class="online-dot"></i>Sistem Aktif</span><span>v1.0.0</span></div>
      </aside>
      <div class="app-main"><header class="topbar"><button type="button" class="icon-button mobile-menu" data-action="toggle-sidebar" aria-label="Buka menu">${icon('menu')}</button>
        ${breadcrumb(label)}
        <div class="top-actions"><label class="searchbox" aria-label="Cari aset">${icon('search')}<input id="global-search" placeholder="Cari kode aset, ruang, staf…" autocomplete="off"></label>
          <button type="button" class="icon-button primary" data-action="new-asset" aria-label="Tambah aset">${icon('add')}</button>
          <button type="button" class="icon-button" data-action="notifications" aria-label="Notifikasi">${icon('notifications')}<span class="notification-dot"></span></button>
          <div class="profile-chip"><span class="avatar">${icon('person')}</span><div class="profile-text"><strong>Admin Utama</strong><span>Superadmin</span></div>${icon('expand_more')}<button type="button" class="logout-button" data-action="logout" title="Keluar" aria-label="Keluar">${icon('logout')}<span>Keluar</span></button></div>
        </div>
      </header><main class="page-content">${content}</main></div><div class="toast-stack" id="toast-stack" aria-live="polite"></div>`;
  }

  function heading(eyebrow, title, subtitle, actions = '') {
    return `<div class="page-heading"><div><div class="eyebrow">${esc(eyebrow)}</div><h1>${title}</h1><p>${subtitle}</p></div>${actions ? `<div class="heading-actions">${actions}</div>` : ''}</div>`;
  }
  function btn(label, action, ico = '', primary = false, extra = '') {
    return `<button type="button" class="btn ${primary ? 'btn-primary' : ''} ${extra}" data-action="${action}">${ico ? icon(ico) : ''}${label}</button>`;
  }
  function metric(label, value, unit, ico, tone, delta, foot) {
    return `<article class="metric-card"><div class="metric-top"><div><div class="metric-label">${label}</div><div class="metric-number">${value} <small>${unit || ''}</small></div></div><span class="metric-icon ${tone || ''}">${icon(ico)}</span></div><div class="metric-footer"><span class="delta">${icon('trending_up')} ${delta}</span><span>${foot}</span></div></article>`;
  }
  function activityTable(limit = 5) {
    const activity = [
      { id:'AST-001', title:'Laptop Dell Inspiron 15', text:'Data aset terverifikasi', event:'Pemeriksaan aset', date:'Hari ini, 09:42', status:'Selesai' },
      ...loans.slice(0, 3).map(l => ({ id:l.assetId, title:assetById(l.assetId)?.name || l.assetId, text:l.borrower, event:l.status === 'Dikembalikan' ? 'Pengembalian' : 'Peminjaman', date:fmtDate(l.checkout), status:loanEffectiveStatus(l) })),
      ...maintenance.slice(0, 2).map(m => ({ id:m.assetId, title:assetById(m.assetId)?.name || m.assetId, text:m.type, event:'Pemeliharaan', date:fmtDate(m.date), status:m.status }))
    ].slice(0, limit);
    return `<div class="table-scroll"><table><thead><tr><th>Aset</th><th>Aktivitas</th><th>Tanggal</th><th>Status</th><th>Aksi</th></tr></thead><tbody>${activity.map(row => `<tr><td><div class="asset-main"><span class="asset-glyph">${icon(assetIcon(assetById(row.id)?.category))}</span><span><strong>${esc(row.title)}</strong><small>${esc(row.id)} · ${esc(row.text)}</small></span></div></td><td>${esc(row.event)}</td><td>${esc(row.date)}</td><td>${pill(row.status)}</td><td>${actionButton('view-asset','visibility','Lihat aset','')}</td></tr>`).join('')}</tbody></table></div>`;
  }
  function categoryBars() {
    const grouped = categories.map((cat, i) => ({ name:cat, count:assets.filter(a=>a.category===cat).length, color:['#2563eb','#0d9488','#596b86','#07845a','#7c83a0','#bd7a12'][i] })).filter(row=>row.count>0).sort((a,b)=>b.count-a.count);
    const total = Math.max(assets.length, 1);
    return grouped.map(row => `<div class="category-row"><div class="category-name"><i class="category-dot" style="background:${row.color}"></i>${esc(row.name)}</div><div class="category-value">${row.count} Unit <span class="category-percent">(${Math.round(row.count/total*100)}%)</span></div><div class="progress"><span style="width:${row.count/Math.max(...grouped.map(x=>x.count),1)*100}%;background:${row.color}"></span></div></div>`).join('');
  }
  function scheduleList(limit=4) {
    const tasks = maintenance.filter(m => m.status !== 'Selesai').sort((a,b)=>a.date.localeCompare(b.date)).slice(0,limit);
    if (!tasks.length) return `<div class="table-empty">Tidak ada pemeliharaan aktif. Semua jadwal beres.</div>`;
    return tasks.map(m => `<div class="schedule-item"><span class="schedule-symbol">${icon('build_circle')}</span><div class="schedule-content"><strong>${esc(assetById(m.assetId)?.name || m.assetId)}</strong><span>${esc(m.type)}</span><div class="schedule-meta"><span>${icon('calendar_month')} ${fmtDate(m.date)}</span>${pill(m.priority === 'Tinggi' ? 'Terlambat' : m.status)}</div></div></div>`).join('');
  }
  function renderDashboard() {
    const s = getStats();
    const actions = `${btn('Ekspor rekap','export-report','download')}${btn('Tambah Aset Baru','new-asset','add_circle',true)}`;
    return `${heading('Sistem Inventaris Terpadu','Dashboard Ringkasan Sarana &amp; Prasarana','Pantau ketersediaan, pergerakan, dan kondisi aset fasilitas perusahaan dari satu tempat.',actions)}
      <section class="grid stats-grid">${metric('Total Aset',s.total,'Unit','inventory_2','',`+${Math.max(1,Math.round(s.total*.03))} terdata`,'Seluruh sarana')}${metric('Aset Tersedia',s.available,'Unit','check_circle','green',`${s.total ? Math.round(s.available/s.total*100) : 0}% dari total`,'Siap dialokasikan')}${metric('Aset Dipinjam',s.borrowed,'Unit','assignment_ind','',`${s.activeLoans} transaksi aktif`,'Dalam pemakaian')}${metric('Perbaikan',s.maintenance,'Unit','build_circle','red',`${maintenance.filter(m=>m.status!=='Selesai').length} tiket aktif`,'Perlu pemantauan')}</section>
      <section class="grid dashboard-grid"><article class="panel"><div class="panel-header"><div><h2 class="panel-title">Distribusi Aset per Kategori</h2><p class="panel-subtitle">Komposisi sarana berdasarkan kategori inventaris</p></div>${icon('bar_chart')}</div><div class="category-list">${categoryBars()}</div><div class="audit-note" style="margin-top:22px">${icon('verified_user')}<div><strong>Ringkasan inventaris lokal</strong>Data contoh ini dapat diedit dan tersimpan di browser yang digunakan.</div></div></article>
      <article class="panel"><div class="panel-header"><div><h2 class="panel-title">Pemeliharaan Terdekat</h2><p class="panel-subtitle">Jadwal perawatan sarana</p></div><a class="btn btn-small" href="${linkFor('pemeliharaan.html')}">Lihat Semua ${icon('arrow_forward')}</a></div><div class="schedule-list">${scheduleList()}</div><div style="margin-top:16px">${btn('Buat Tiket Perawatan','new-maintenance','add_circle',false,'btn-quiet')}</div></article></section>
      <section class="panel table-panel"><div class="table-toolbar"><div><h2 class="panel-title">Aktivitas &amp; Pergerakan Aset</h2><p class="panel-subtitle">Catatan peminjaman, pengembalian, dan kondisi terakhir</p></div><div class="table-controls">${btn('Lihat semua aset','open-assets','inventory_2')}</div></div>${activityTable(5)}<div class="table-footer"><span>Menampilkan ringkasan aktivitas terbaru</span><a class="code-text" href="${linkFor('laporan.html')}">Buka laporan ${icon('arrow_forward')}</a></div></section>`;
  }

  function renderAssetTable(items) {
    if (!items.length) return `<div class="table-empty">${icon('search_off')}<p>Tidak ada aset yang cocok dengan filter.</p></div>`;
    return `<div class="table-scroll"><table><thead><tr><th>ID Aset</th><th>Nama Aset</th><th>Kategori</th><th>Lokasi</th><th>Kondisi</th><th>Tahun</th><th>Status</th><th>Aksi</th></tr></thead><tbody>${items.map(a => `<tr><td><span class="code-text">${esc(a.id)}</span></td><td><div class="asset-main"><span class="asset-glyph">${icon(assetIcon(a.category))}</span><span><strong>${esc(a.name)}</strong><small>${esc(a.responsible || 'Belum ditetapkan')}</small></span></div></td><td>${esc(a.category)}</td><td>${icon('location_on')} ${esc(a.location)}</td><td>${conditionPill(a.condition)}</td><td>${esc(a.year)}</td><td>${pill(a.status)}</td><td><div class="actions-cell">${actionButton('view-asset','visibility','Lihat detail')}${actionButton('edit-asset','edit','Edit aset')}${actionButton('delete-asset','delete','Hapus aset','danger')}</div></td></tr>`).join('')}</tbody></table></div>`;
  }
  function renderDataMaster() {
    const params = new URLSearchParams(location.search);
    const query = params.get('q') || '';
    const focus = params.get('focus');
    const title = focus === 'category' ? 'Kategori Aset' : focus === 'location' ? 'Lokasi Aset' : 'Data Aset';
    const subtitle = focus === 'category' ? 'Tinjau komposisi kategori dan kelola data aset berdasarkan jenisnya.' : focus === 'location' ? 'Pantau persebaran sarana dan prasarana berdasarkan lokasi penempatan.' : 'Kelola, pantau, dan perbarui seluruh data sarana-prasarana yang terdaftar.';
    const s=getStats();
    const actions = `${btn('Ekspor CSV','export-assets','download')}${btn('Cetak','print-page','print')}${btn('Tambah Aset','new-asset','add_circle',true)}`;
    const list = [...assets].sort((a,b)=>a.id.localeCompare(b.id));
    const locations = [...new Set(assets.map(a=>a.location).filter(Boolean))].sort();
    return `${heading('Master Inventaris',title,subtitle,actions)}
      <section class="grid stats-grid"><div class="metric-card"><div class="metric-top"><div><div class="metric-label">Total Terdata</div><div class="metric-number">${s.total} <small>Unit</small></div></div><span class="metric-icon">${icon('inventory_2')}</span></div><div class="metric-footer"><span>${categories.length} kategori terdefinisi</span></div></div><div class="metric-card"><div class="metric-top"><div><div class="metric-label">Siap Pakai</div><div class="metric-number">${s.available} <small>Unit</small></div></div><span class="metric-icon green">${icon('check_circle')}</span></div><div class="metric-footer"><span>${s.total?Math.round(s.available/s.total*100):0}% dari aset</span></div></div><div class="metric-card"><div class="metric-top"><div><div class="metric-label">Dalam Peminjaman</div><div class="metric-number">${s.borrowed} <small>Unit</small></div></div><span class="metric-icon">${icon('assignment_return')}</span></div><div class="metric-footer"><span>${s.activeLoans} transaksi aktif</span></div></div><div class="metric-card"><div class="metric-top"><div><div class="metric-label">Pemeliharaan</div><div class="metric-number">${s.maintenance} <small>Unit</small></div></div><span class="metric-icon amber">${icon('build_circle')}</span></div><div class="metric-footer"><span>Butuh tindak lanjut</span></div></div></section>
      <section class="panel filter-panel"><label class="searchbox">${icon('search')}<input id="asset-search" type="search" placeholder="Cari ID, nama aset, penanggung jawab…" value="${esc(query)}"></label><select id="filter-category" class="field-control" aria-label="Filter kategori"><option value="">Semua Kategori</option>${categories.map(c=>`<option>${esc(c)}</option>`).join('')}</select><select id="filter-condition" class="field-control" aria-label="Filter kondisi"><option value="">Semua Kondisi</option>${conditions.map(c=>`<option>${esc(c)}</option>`).join('')}</select><select id="filter-status" class="field-control" aria-label="Filter status"><option value="">Semua Status</option>${assetStatuses.map(c=>`<option>${esc(c)}</option>`).join('')}</select><span class="filter-spacer"></span><button type="button" class="btn btn-small btn-quiet" data-action="clear-filters">${icon('filter_alt_off')} Reset</button></section>
      <section class="panel table-panel"><div class="table-toolbar"><div><h2 class="panel-title">Master Inventaris</h2><p class="panel-subtitle"><span id="asset-count">${list.length}</span> aset dalam daftar inventaris</p></div><span class="pill blue">Data tersimpan lokal</span></div><div id="asset-table">${renderAssetTable(list)}</div><div class="table-footer"><span id="asset-footer">Menampilkan ${list.length} dari ${assets.length} data aset</span><span>Tips: gunakan ikon mata untuk melihat detail</span></div></section>
      <div class="audit-note">${icon('verified_user')}<div><strong>Validasi inventaris</strong>Catat perubahan kondisi aset setelah pengecekan fisik untuk menjaga konsistensi laporan.</div></div>`;
  }

  function renderForm() {
    const id = new URLSearchParams(location.search).get('id');
    const asset = id ? assetById(id) : null;
    const values = asset || { name:'', category:categories[0], location:'', condition:'Baik', status:'Tersedia', year:new Date().getFullYear(), responsible:'', value:'', description:'' };
    const opts=(items,selected)=>items.map(v=>`<option value="${esc(v)}" ${v===selected?'selected':''}>${esc(v)}</option>`).join('');
    return `${heading('Master Inventaris',asset?'Edit Data Aset':'Tambah Aset Baru',asset?'Perbarui informasi sarana-prasarana yang dipilih.':'Lengkapi informasi aset untuk menambahkannya ke inventaris.',`${btn('Kembali','open-assets','arrow_back')}`)}
      <form id="asset-form" class="panel"><input type="hidden" name="id" value="${esc(asset?.id || '')}"><div class="panel-header"><div><h2 class="panel-title">Informasi Aset</h2><p class="panel-subtitle">Kolom bertanda * wajib diisi.</p></div>${asset ? `<span class="pill blue">${esc(asset.id)}</span>` : `<span class="pill gray">ID dibuat otomatis</span>`}</div>
      <div class="form-grid"><div class="form-field"><label for="asset-name">Nama Aset *</label><input id="asset-name" name="name" required maxlength="100" placeholder="Contoh: Laptop Lenovo ThinkPad" value="${esc(values.name)}"></div><div class="form-field"><label for="asset-category">Kategori *</label><select id="asset-category" name="category" required>${opts(categories,values.category)}</select></div><div class="form-field"><label for="asset-location">Lokasi Penempatan *</label><input id="asset-location" name="location" required maxlength="80" placeholder="Contoh: Ruang Admin" value="${esc(values.location)}"></div><div class="form-field"><label for="asset-responsible">Penanggung Jawab</label><input id="asset-responsible" name="responsible" maxlength="80" placeholder="Nama staf / unit" value="${esc(values.responsible)}"></div><div class="form-field"><label for="asset-condition">Kondisi Fisik *</label><select id="asset-condition" name="condition" required>${opts(conditions,values.condition)}</select></div><div class="form-field"><label for="asset-status">Status Pemakaian *</label><select id="asset-status" name="status" required>${opts(assetStatuses,values.status)}</select><span class="hint">Pilih Perbaikan jika aset sedang ditangani teknisi.</span></div><div class="form-field"><label for="asset-year">Tahun Pengadaan *</label><input id="asset-year" name="year" type="number" min="1990" max="${new Date().getFullYear()+1}" required value="${esc(values.year)}"></div><div class="form-field"><label for="asset-value">Nilai Aset (Rp)</label><input id="asset-value" name="value" type="number" min="0" step="1000" placeholder="0" value="${esc(values.value)}"></div><div class="form-field full"><label for="asset-description">Deskripsi / Catatan</label><textarea id="asset-description" name="description" maxlength="600" placeholder="Tambahkan spesifikasi, nomor seri, atau catatan inventaris…">${esc(values.description)}</textarea></div></div>
      <div class="form-actions"><button type="button" class="btn" data-action="open-assets">Batal</button><button type="submit" class="btn btn-primary">${icon('save')} ${asset?'Simpan Perubahan':'Simpan Aset'}</button></div></form>`;
  }

  function renderDetail() {
    const id = new URLSearchParams(location.search).get('id') || assets[0]?.id;
    const a = assetById(id);
    if (!a) return `${heading('Master Inventaris','Aset tidak ditemukan','Data aset yang diminta tidak tersedia atau mungkin telah dihapus.',btn('Kembali ke Data Aset','open-assets','arrow_back'))}<section class="panel table-empty">Periksa kembali ID aset yang dibuka.</section>`;
    const relatedLoans=loans.filter(l=>l.assetId===a.id).slice(0,5);
    const relatedMaint=maintenance.filter(m=>m.assetId===a.id).slice(0,5);
    return `${heading('Master Inventaris','Detail Aset','Ringkasan spesifikasi, status, serta riwayat aktivitas sarana-prasarana.',`${btn('Kembali','open-assets','arrow_back')}${btn('Edit Aset','edit-asset','edit',true)}`)}
      <section class="panel"><div class="detail-top"><div class="detail-icon">${icon(assetIcon(a.category))}</div><div class="detail-title"><h2>${esc(a.name)}</h2><p><span class="code-text">${esc(a.id)}</span> &nbsp;·&nbsp; ${esc(a.category)} &nbsp;·&nbsp; ${pill(a.status)}</p></div></div><div class="grid detail-grid"><div class="detail-stat"><span>Kondisi Fisik</span><strong>${esc(a.condition)}</strong></div><div class="detail-stat"><span>Penempatan</span><strong>${esc(a.location)}</strong></div><div class="detail-stat"><span>Nilai Aset</span><strong>${money(a.value)}</strong></div></div></section>
      <section class="grid dashboard-grid" style="margin-top:20px"><article class="panel"><div class="panel-header"><div><h2 class="panel-title">Informasi Inventaris</h2><p class="panel-subtitle">Identitas dan kepemilikan aset</p></div>${icon('info')}</div><div class="grid detail-info-grid"><div class="info-item"><span>Nama Aset</span><strong>${esc(a.name)}</strong></div><div class="info-item"><span>Kategori</span><strong>${esc(a.category)}</strong></div><div class="info-item"><span>Lokasi</span><strong>${esc(a.location)}</strong></div><div class="info-item"><span>Tahun Pengadaan</span><strong>${esc(a.year)}</strong></div><div class="info-item"><span>Penanggung Jawab</span><strong>${esc(a.responsible || 'Belum ditetapkan')}</strong></div><div class="info-item"><span>Status</span><strong>${pill(a.status)}</strong></div><div class="info-item" style="grid-column:1/-1"><span>Catatan</span><strong>${esc(a.description || 'Tidak ada catatan.')}</strong></div></div></article>
      <article class="panel"><div class="panel-header"><div><h2 class="panel-title">Aksi Cepat</h2><p class="panel-subtitle">Kelola siklus hidup aset ini</p></div>${icon('bolt')}</div><div class="schedule-list">${a.status==='Tersedia'?`<div class="schedule-item"><span class="schedule-symbol">${icon('assignment_return')}</span><div class="schedule-content"><strong>Ajukan peminjaman</strong><span>Aset ini tersedia untuk dipinjam.</span></div></div>`:`<div class="schedule-item"><span class="schedule-symbol">${icon('info')}</span><div class="schedule-content"><strong>Status: ${esc(a.status)}</strong><span>Periksa transaksi terkait untuk tindak lanjut.</span></div></div>`}<div class="schedule-item"><span class="schedule-symbol">${icon('build_circle')}</span><div class="schedule-content"><strong>Perawatan aset</strong><span>Catat jadwal servis dan pemeriksaan rutin.</span></div></div></div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:16px">${a.status==='Tersedia'?btn('Pinjam Aset','new-loan','assignment_return',true):''}${btn('Buat Tiket','new-maintenance','build_circle')}${btn('Hapus','delete-asset','delete',false,'btn-danger')}</div></article></section>
      <section class="grid dashboard-grid"><article class="panel table-panel"><div class="table-toolbar"><div><h2 class="panel-title">Riwayat Peminjaman</h2><p class="panel-subtitle">Transaksi yang terkait dengan aset</p></div></div>${relatedLoans.length?`<div class="table-scroll"><table><thead><tr><th>ID</th><th>Peminjam</th><th>Tenggat</th><th>Status</th></tr></thead><tbody>${relatedLoans.map(l=>`<tr><td class="code-text">${esc(l.id)}</td><td>${esc(l.borrower)}</td><td>${fmtDate(l.due)}</td><td>${pill(loanEffectiveStatus(l))}</td></tr>`).join('')}</tbody></table></div>`:`<div class="table-empty">Belum ada riwayat peminjaman.</div>`}</article><article class="panel table-panel"><div class="table-toolbar"><div><h2 class="panel-title">Riwayat Pemeliharaan</h2><p class="panel-subtitle">Jadwal perawatan aset</p></div></div>${relatedMaint.length?`<div class="table-scroll"><table><thead><tr><th>Tanggal</th><th>Perawatan</th><th>Status</th></tr></thead><tbody>${relatedMaint.map(m=>`<tr><td>${fmtDate(m.date)}</td><td>${esc(m.type)}</td><td>${pill(m.status)}</td></tr>`).join('')}</tbody></table></div>`:`<div class="table-empty">Belum ada riwayat pemeliharaan.</div>`}</article></section>`;
  }

  function renderLoans() {
    const active=loans.filter(l=>l.status==='Dipinjam').length;
    const overdue=loans.filter(l=>loanEffectiveStatus(l)==='Terlambat').length;
    const returned=loans.filter(l=>l.status==='Dikembalikan').length;
    const actions=`${btn('Ekspor CSV','export-loans','download')}${btn('Peminjaman Baru','new-loan','add_circle',true)}`;
    const rows=loans.slice().sort((a,b)=>b.checkout.localeCompare(a.checkout));
    return `${heading('Sirkulasi Aset','Peminjaman','Kelola transaksi peminjaman, tenggat pengembalian, dan riwayat sirkulasi aset.',actions)}
      <section class="grid stats-grid"><div class="metric-card"><div class="metric-top"><div><div class="metric-label">Transaksi Aktif</div><div class="metric-number">${active}</div></div><span class="metric-icon">${icon('assignment_ind')}</span></div><div class="metric-footer"><span>Aset sedang digunakan</span></div></div><div class="metric-card"><div class="metric-top"><div><div class="metric-label">Terlambat</div><div class="metric-number">${overdue}</div></div><span class="metric-icon red">${icon('schedule')}</span></div><div class="metric-footer"><span>Perlu ditindaklanjuti</span></div></div><div class="metric-card"><div class="metric-top"><div><div class="metric-label">Dikembalikan</div><div class="metric-number">${returned}</div></div><span class="metric-icon green">${icon('assignment_turned_in')}</span></div><div class="metric-footer"><span>Transaksi selesai</span></div></div><div class="metric-card"><div class="metric-top"><div><div class="metric-label">Aset Tersedia</div><div class="metric-number">${assets.filter(a=>a.status==='Tersedia').length}</div></div><span class="metric-icon green">${icon('inventory_2')}</span></div><div class="metric-footer"><span>Siap dipinjam</span></div></div></section>
      <section class="panel filter-panel"><label class="searchbox">${icon('search')}<input id="loan-search" type="search" placeholder="Cari ID, aset, atau peminjam…"></label><select class="field-control" id="loan-filter"><option value="">Semua Status</option><option>Dipinjam</option><option>Terlambat</option><option>Dikembalikan</option></select><span class="filter-spacer"></span><button type="button" class="btn btn-small btn-quiet" data-action="clear-loan-filter">${icon('filter_alt_off')} Reset</button></section>
      <section class="panel table-panel"><div class="table-toolbar"><div><h2 class="panel-title">Daftar Transaksi Peminjaman</h2><p class="panel-subtitle">${rows.length} transaksi tercatat</p></div><span class="pill blue">Sirkulasi aset</span></div><div id="loan-table">${renderLoanRows(rows)}</div></section><div class="audit-note">${icon('info')}<div><strong>Pengingat pengembalian</strong>Pengembalian akan mengubah status transaksi dan mengembalikan status aset menjadi tersedia.</div></div>`;
  }
  function renderLoanRows(rows) {
    if (!rows.length) return `<div class="table-empty">Tidak ada transaksi sesuai pencarian.</div>`;
    return `<div class="table-scroll"><table><thead><tr><th>ID Transaksi</th><th>Aset</th><th>Peminjam</th><th>Tanggal Pinjam</th><th>Tenggat</th><th>Status</th><th>Aksi</th></tr></thead><tbody>${rows.map(l=>{ const a=assetById(l.assetId); const status=loanEffectiveStatus(l); return `<tr><td class="code-text">${esc(l.id)}</td><td><div class="asset-main"><span class="asset-glyph">${icon(assetIcon(a?.category))}</span><span><strong>${esc(a?.name||l.assetId)}</strong><small>${esc(l.assetId)}</small></span></div></td><td><strong>${esc(l.borrower)}</strong><small style="display:block;color:var(--muted-2)">${esc(l.department)}</small></td><td>${fmtDate(l.checkout)}</td><td>${fmtDate(l.due)}</td><td>${pill(status)}</td><td><div class="actions-cell">${actionButton('view-loan-asset','visibility','Detail aset')}${l.status!=='Dikembalikan'?actionButton('return-loan','assignment_turned_in','Proses pengembalian'):''}</div></td></tr>`; }).join('')}</tbody></table></div>`;
  }

  function renderMaintenance() {
    const open=maintenance.filter(m=>m.status!=='Selesai').length;
    const urgent=maintenance.filter(m=>m.status!=='Selesai'&&m.priority==='Tinggi').length;
    const done=maintenance.filter(m=>m.status==='Selesai').length;
    const actions=`${btn('Ekspor CSV','export-maintenance','download')}${btn('Buat Tiket Perawatan','new-maintenance','add_circle',true)}`;
    const rows=maintenance.slice().sort((a,b)=>a.date.localeCompare(b.date));
    return `${heading('Perawatan Sarana','Pemeliharaan','Jadwalkan perawatan preventif, pantau perbaikan, dan catat pekerjaan teknisi.',actions)}
      <section class="grid stats-grid"><div class="metric-card"><div class="metric-top"><div><div class="metric-label">Tiket Aktif</div><div class="metric-number">${open}</div></div><span class="metric-icon">${icon('build_circle')}</span></div><div class="metric-footer"><span>Terjadwal dan dikerjakan</span></div></div><div class="metric-card"><div class="metric-top"><div><div class="metric-label">Prioritas Tinggi</div><div class="metric-number">${urgent}</div></div><span class="metric-icon red">${icon('priority_high')}</span></div><div class="metric-footer"><span>Butuh perhatian</span></div></div><div class="metric-card"><div class="metric-top"><div><div class="metric-label">Selesai</div><div class="metric-number">${done}</div></div><span class="metric-icon green">${icon('task_alt')}</span></div><div class="metric-footer"><span>Pekerjaan tuntas</span></div></div><div class="metric-card"><div class="metric-top"><div><div class="metric-label">Aset Perbaikan</div><div class="metric-number">${assets.filter(a=>a.status==='Perbaikan').length}</div></div><span class="metric-icon amber">${icon('handyman')}</span></div><div class="metric-footer"><span>Dalam pemantauan</span></div></div></section>
      <section class="panel filter-panel"><label class="searchbox">${icon('search')}<input id="maint-search" type="search" placeholder="Cari aset, teknisi, atau pekerjaan…"></label><select class="field-control" id="maint-filter"><option value="">Semua Status</option><option>Terjadwal</option><option>Dalam Proses</option><option>Selesai</option></select><select class="field-control" id="priority-filter"><option value="">Semua Prioritas</option><option>Rendah</option><option>Sedang</option><option>Tinggi</option></select><span class="filter-spacer"></span><button type="button" class="btn btn-small btn-quiet" data-action="clear-maint-filter">${icon('filter_alt_off')} Reset</button></section>
      <section class="panel table-panel"><div class="table-toolbar"><div><h2 class="panel-title">Daftar Pemeliharaan</h2><p class="panel-subtitle">Pantau jadwal dan penyelesaian perawatan</p></div><span class="pill blue">${rows.length} tiket</span></div><div id="maint-table">${renderMaintenanceRows(rows)}</div></section><div class="audit-note">${icon('event_available')}<div><strong>Perawatan preventif</strong>Jadwalkan pemeriksaan berkala untuk mengurangi downtime dan memperpanjang usia pakai aset.</div></div>`;
  }
  function renderMaintenanceRows(rows) {
    if(!rows.length)return `<div class="table-empty">Tidak ada tiket yang cocok.</div>`;
    return `<div class="table-scroll"><table><thead><tr><th>ID Tiket</th><th>Aset</th><th>Jadwal</th><th>Deskripsi Perawatan</th><th>Prioritas</th><th>Teknisi</th><th>Status</th><th>Aksi</th></tr></thead><tbody>${rows.map(m=>{const a=assetById(m.assetId);return `<tr><td class="code-text">${esc(m.id)}</td><td><div class="asset-main"><span class="asset-glyph">${icon(assetIcon(a?.category))}</span><span><strong>${esc(a?.name||m.assetId)}</strong><small>${esc(m.assetId)}</small></span></div></td><td>${fmtDate(m.date)}</td><td>${esc(m.type)}</td><td>${`<span class="pill ${m.priority==='Tinggi'?'red':m.priority==='Sedang'?'amber':'green'}">${esc(m.priority)}</span>`}</td><td>${esc(m.technician)}</td><td>${pill(m.status)}</td><td><div class="actions-cell">${actionButton('view-maint-asset','visibility','Detail aset')}${m.status!=='Selesai'?actionButton('complete-maint','task_alt','Tandai selesai'):''}</div></td></tr>`;}).join('')}</tbody></table></div>`;
  }

  function reportBars() {
    const monthLabels=['Mei','Jun','Jul','Agu','Sep','Okt'];
    const numbers=[Math.max(1,assets.length-3),Math.max(2,assets.length-2),Math.max(3,assets.length-1),assets.length,Math.max(2,assets.length-2),assets.length];
    const maximum=Math.max(...numbers,1);
    return `<div class="bar-chart">${monthLabels.map((m,i)=>`<div class="bar-column"><span class="bar-value">${numbers[i]}</span><div class="bar" style="height:${Math.max(9,numbers[i]/maximum*150)}px"></div><span class="bar-label">${m}</span></div>`).join('')}</div>`;
  }
  function renderReports() {
    const s=getStats(); const catCounts=categories.map(c=>({name:c,count:assets.filter(a=>a.category===c).length})).filter(x=>x.count);
    return `${heading('Analitik & Rekap','Laporan Inventaris','Lihat rangkuman kondisi aset dan aktivitas operasional. Data dapat diekspor menjadi CSV atau dicetak.',`${btn('Ekspor Data','export-report','download',true)}${btn('Cetak Laporan','print-page','print')}`)}
      <section class="grid stats-grid"><div class="metric-card"><div class="metric-top"><div><div class="metric-label">Total Aset</div><div class="metric-number">${s.total}</div></div><span class="metric-icon">${icon('inventory_2')}</span></div><div class="metric-footer"><span>Aset terdaftar</span></div></div><div class="metric-card"><div class="metric-top"><div><div class="metric-label">Nilai Perolehan</div><div class="metric-number" style="font-size:22px">${money(s.value)}</div></div><span class="metric-icon">${icon('payments')}</span></div><div class="metric-footer"><span>Estimasi akumulasi nilai aset</span></div></div><div class="metric-card"><div class="metric-top"><div><div class="metric-label">Tingkat Ketersediaan</div><div class="metric-number">${s.total?Math.round(s.available/s.total*100):0}<small>%</small></div></div><span class="metric-icon green">${icon('check_circle')}</span></div><div class="metric-footer"><span>Aset siap digunakan</span></div></div><div class="metric-card"><div class="metric-top"><div><div class="metric-label">Tiket Terbuka</div><div class="metric-number">${maintenance.filter(m=>m.status!=='Selesai').length}</div></div><span class="metric-icon amber">${icon('build_circle')}</span></div><div class="metric-footer"><span>Perawatan aktif</span></div></div></section>
      <section class="grid report-grid"><article class="panel"><div class="panel-header"><div><h2 class="panel-title">Pertumbuhan Inventaris</h2><p class="panel-subtitle">Jumlah aset terdata per bulan (ilustrasi data demo)</p></div>${icon('bar_chart')}</div>${reportBars()}</article><article class="panel"><div class="panel-header"><div><h2 class="panel-title">Komposisi Kondisi Aset</h2><p class="panel-subtitle">Berdasarkan hasil pendataan terakhir</p></div>${icon('donut_large')}</div><div class="legend-list">${[['Baik',assets.filter(a=>a.condition==='Baik').length,'green'],['Rusak Ringan',assets.filter(a=>a.condition==='Rusak Ringan').length,'amber'],['Rusak Berat',assets.filter(a=>a.condition==='Rusak Berat').length,'red']].map(([n,c,cl])=>`<div class="legend-row"><span class="legend-label"><i class="category-dot" style="background:${cl==='green'?'#07845a':cl==='amber'?'#bd7a12':'#ba1a1a'}"></i>${n}</span><strong>${c} <span class="category-percent">Unit</span></strong></div><div class="progress"><span style="width:${s.total?c/s.total*100:0}%;background:${cl==='green'?'#07845a':cl==='amber'?'#bd7a12':'#ba1a1a'}"></span></div>`).join('')}</div><div class="notice" style="margin-top:18px">Angka merupakan data contoh yang dapat diubah melalui menu Data Aset. Grafik pertumbuhan bersifat ilustratif, bukan histori produksi.</div></article></section>
      <section class="panel table-panel" style="margin-top:20px"><div class="table-toolbar"><div><h2 class="panel-title">Ringkasan per Kategori</h2><p class="panel-subtitle">Jumlah aset, estimasi nilai, dan kondisi rata-rata per kategori</p></div>${btn('Unduh CSV','export-assets','download')}</div><div class="table-scroll"><table><thead><tr><th>Kategori</th><th>Jumlah Aset</th><th>Tersedia</th><th>Dipinjam</th><th>Perbaikan</th><th>Nilai Perolehan</th></tr></thead><tbody>${catCounts.map(c=>{const list=assets.filter(a=>a.category===c.name);return `<tr><td><div class="category-name">${icon(assetIcon(c.name))}${esc(c.name)}</div></td><td><strong>${list.length}</strong></td><td>${list.filter(a=>a.status==='Tersedia').length}</td><td>${list.filter(a=>a.status==='Dipinjam').length}</td><td>${list.filter(a=>a.status==='Perbaikan').length}</td><td>${money(list.reduce((sum,a)=>sum+Number(a.value||0),0))}</td></tr>`;}).join('')}</tbody></table></div></section>
      <div class="audit-note">${icon('info')}<div><strong>Catatan laporan</strong>Untuk kebutuhan akademik, grafik pertumbuhan memakai nilai ilustratif. Ringkasan jumlah aset dihitung langsung dari data yang tersimpan di browser.</div></div>`;
  }

  function renderSettings() {
    return `${heading('Administrasi Sistem','Pengaturan','Informasi konfigurasi aplikasi demo dan pengelolaan data lokal.')}
      <section class="grid dashboard-grid"><article class="panel"><div class="panel-header"><div><h2 class="panel-title">Profil Administrator</h2><p class="panel-subtitle">Identitas pada antarmuka demo ini</p></div>${icon('manage_accounts')}</div><div class="form-grid"><div class="form-field"><label>Nama Tampilan</label><input value="Admin Utama" readonly></div><div class="form-field"><label>Peran</label><input value="Superadmin" readonly></div><div class="form-field"><label>Nama Aplikasi</label><input value="SARPRAS — Asset Management" readonly></div><div class="form-field"><label>Penyimpanan</label><input value="Browser localStorage" readonly></div></div><div class="notice" style="margin-top:18px">Ini adalah prototipe front-end. Login demo hanya menggunakan localStorage browser, belum terhubung ke autentikasi aman atau database server.</div></article>
      <article class="panel"><div class="panel-header"><div><h2 class="panel-title">Data Demo</h2><p class="panel-subtitle">Kelola data uji lokal</p></div>${icon('database')}</div><div class="settings-row"><div><strong>Ekspor semua data</strong><p>Unduh data aset, peminjaman, dan pemeliharaan.</p></div><button type="button" class="btn btn-small" data-action="export-report">${icon('download')} Ekspor</button></div><div class="settings-row"><div><strong>Reset ke data contoh</strong><p>Menghapus perubahan pada browser ini dan memuat data awal.</p></div><button type="button" class="btn btn-small btn-danger" data-action="reset-data">${icon('restart_alt')} Reset</button></div></article></section>
      <section class="panel" style="margin-top:20px"><div class="panel-header"><div><h2 class="panel-title">Tentang Desain</h2><p class="panel-subtitle">Implementasi layout berdasarkan referensi Stitch</p></div>${icon('palette')}</div><div class="grid detail-grid"><div class="detail-stat"><span>Palet utama</span><strong>#2563EB · #F6F9FF</strong></div><div class="detail-stat"><span>Tipografi</span><strong>Plus Jakarta Sans</strong></div><div class="detail-stat"><span>Gaya komponen</span><strong>Neumorphic UI</strong></div></div><p class="panel-subtitle" style="margin-top:18px">Gunakan docs/PERANCANGAN.md untuk dokumentasi menu, ERD, user flow, dan referensi screenshot desain.</p></section>`;
  }

  function renderPage() {
    let label='Dashboard'; let content='';
    switch(page) {
      case 'dashboard': label='Operasional Sistem'; content=renderDashboard(); break;
      case 'data-master': label='Data Aset'; content=renderDataMaster(); break;
      case 'detail-aset': label='Detail Aset'; content=renderDetail(); break;
      case 'form': label='Form Aset'; content=renderForm(); break;
      case 'peminjaman': label='Peminjaman'; content=renderLoans(); break;
      case 'pemeliharaan': label='Pemeliharaan'; content=renderMaintenance(); break;
      case 'laporan': label='Laporan'; content=renderReports(); break;
      case 'pengaturan': label='Pengaturan'; content=renderSettings(); break;
      default: label='Operasional Sistem'; content=renderDashboard();
    }
    $('#app').innerHTML=shell(label,content);
    bindPageEvents();
  }

  function toast(message, type='success') {
    const stack=$('#toast-stack'); if(!stack) return;
    const el=document.createElement('div'); el.className=`toast ${type}`; el.textContent=message; stack.appendChild(el);
    window.setTimeout(()=>el.remove(),3600);
  }
  function nextId(list,prefix) {
    const nums=list.map(row=>parseInt(String(row.id).split('-').pop(),10)).filter(Number.isFinite);
    return `${prefix}-${String(Math.max(0,...nums)+1).padStart(3,'0')}`;
  }
  function openModal(title,subtitle,body,footer='',size='') {
    $$('.modal-backdrop').forEach(el=>el.remove());
    const backdrop=document.createElement('div'); backdrop.className='modal-backdrop'; backdrop.innerHTML=`<section class="modal ${size}" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="modal-header"><div><h2>${title}</h2><p>${subtitle}</p></div><button type="button" class="icon-button modal-close" data-action="close-modal" aria-label="Tutup">${icon('close')}</button></div>${body}${footer?`<div class="modal-footer">${footer}</div>`:''}</section>`;
    backdrop.addEventListener('click',e=>{if(e.target===backdrop)backdrop.remove();});
    document.body.appendChild(backdrop);
    const first=$('input:not([type=hidden]),select,textarea,button',backdrop); if(first) first.focus();
  }
  function closeModal() { $$('.modal-backdrop').forEach(el=>el.remove()); }
  function confirmAction(title,message,confirmLabel,onConfirm,danger=true) {
    openModal(title,message,`<p style="font-size:12px;color:var(--muted);margin:0 0 6px">${message}</p>`,`<button class="btn" type="button" data-action="close-modal">Batal</button><button class="btn ${danger?'btn-danger':'btn-primary'}" type="button" id="confirm-modal-action">${confirmLabel}</button>`);
    $('#confirm-modal-action')?.addEventListener('click',()=>{closeModal();onConfirm();});
  }

  function showAssetFormModal() {
    const options=assets.filter(a=>a.status==='Tersedia');
    if(!options.length){toast('Tidak ada aset berstatus tersedia untuk dipinjam.','error');return;}
    openModal('Peminjaman Baru','Isi data peminjam dan tenggat pengembalian.',`<form id="loan-modal-form"><div class="form-grid"><div class="form-field full"><label for="loan-asset">Aset *</label><select id="loan-asset" name="assetId" required>${options.map(a=>`<option value="${esc(a.id)}">${esc(a.id)} — ${esc(a.name)}</option>`).join('')}</select></div><div class="form-field"><label for="loan-borrower">Nama Peminjam *</label><input id="loan-borrower" name="borrower" required maxlength="80" placeholder="Nama lengkap"></div><div class="form-field"><label for="loan-dept">Unit / Departemen *</label><input id="loan-dept" name="department" required maxlength="80" placeholder="Contoh: Operasional"></div><div class="form-field"><label for="loan-checkout">Tanggal Pinjam *</label><input id="loan-checkout" name="checkout" type="date" required value="${isoDate(today)}"></div><div class="form-field"><label for="loan-due">Tenggat Kembali *</label><input id="loan-due" name="due" type="date" required value="${plusDays(7)}" min="${isoDate(today)}"></div></div></form>`,`<button type="button" class="btn" data-action="close-modal">Batal</button><button type="submit" form="loan-modal-form" class="btn btn-primary">${icon('save')} Simpan Peminjaman</button>`);
    $('#loan-modal-form')?.addEventListener('submit',e=>{
      e.preventDefault();const fd=new FormData(e.currentTarget);const asset=assetById(fd.get('assetId'));
      if(!asset||asset.status!=='Tersedia'){toast('Aset sudah tidak tersedia. Muat ulang daftar dan coba lagi.','error');return;}
      if(fd.get('due')<fd.get('checkout')){toast('Tenggat kembali tidak boleh sebelum tanggal pinjam.','error');return;}
      loans.unshift({id:nextId(loans,'PJM'),assetId:fd.get('assetId'),borrower:fd.get('borrower').trim(),department:fd.get('department').trim(),checkout:fd.get('checkout'),due:fd.get('due'),status:'Dipinjam'});
      asset.status='Dipinjam';saveData();closeModal();renderPage();toast('Transaksi peminjaman berhasil disimpan.');
    });
  }
  function showMaintenanceModal() {
    const options=assets.filter(a=>a.status!=='Dipinjam');
    if(!options.length){toast('Tidak ada aset yang bisa dijadwalkan saat ini.','error');return;}
    openModal('Tiket Pemeliharaan Baru','Catat kebutuhan perawatan atau perbaikan.',`<form id="maint-modal-form"><div class="form-grid"><div class="form-field full"><label for="maint-asset">Aset *</label><select id="maint-asset" name="assetId" required>${options.map(a=>`<option value="${esc(a.id)}">${esc(a.id)} — ${esc(a.name)}</option>`).join('')}</select></div><div class="form-field full"><label for="maint-type">Pekerjaan / Keluhan *</label><input id="maint-type" name="type" required maxlength="120" placeholder="Contoh: Pemeriksaan berkala"></div><div class="form-field"><label for="maint-date">Tanggal Jadwal *</label><input id="maint-date" name="date" type="date" required value="${plusDays(2)}"></div><div class="form-field"><label for="maint-priority">Prioritas *</label><select id="maint-priority" name="priority"><option>Rendah</option><option selected>Sedang</option><option>Tinggi</option></select></div><div class="form-field full"><label for="maint-tech">Teknisi / Penanggung Jawab *</label><input id="maint-tech" name="technician" required maxlength="80" placeholder="Nama teknisi atau vendor"></div></div></form>`,`<button type="button" class="btn" data-action="close-modal">Batal</button><button type="submit" form="maint-modal-form" class="btn btn-primary">${icon('save')} Buat Tiket</button>`);
    $('#maint-modal-form')?.addEventListener('submit',e=>{
      e.preventDefault();const fd=new FormData(e.currentTarget);const a=assetById(fd.get('assetId'));
      maintenance.unshift({id:nextId(maintenance,'MNT'),assetId:fd.get('assetId'),date:fd.get('date'),type:fd.get('type').trim(),priority:fd.get('priority'),technician:fd.get('technician').trim(),status:'Terjadwal'});
      if(a){a.status='Perbaikan';if(a.condition==='Baik')a.condition='Rusak Ringan';}
      saveData();closeModal();renderPage();toast('Tiket pemeliharaan berhasil dibuat.');
    });
  }
  function deleteAsset(id) {
    const linked=loans.some(l=>l.assetId===id&&l.status==='Dipinjam');
    if(linked){toast('Aset masih memiliki peminjaman aktif. Proses pengembalian terlebih dahulu.','error');return;}
    confirmAction('Hapus data aset?',`Aset ${id} akan dihapus dari inventaris. Tindakan ini tidak dapat dibatalkan.`, 'Hapus Aset',()=>{
      assets=assets.filter(a=>a.id!==id);maintenance=maintenance.filter(m=>m.assetId!==id);saveData();
      if(page==='detail-aset'||page==='form')window.location.href=linkFor('data-master.html');else{renderPage();toast('Data aset berhasil dihapus.');}
    });
  }
  function csvEscape(value) { const s=String(value??''); return `"${s.replace(/"/g,'""')}"`; }
  function downloadCSV(filename,rows) {
    if(!rows.length){toast('Tidak ada data untuk diekspor.','error');return;}
    const columns=[...new Set(rows.flatMap(row=>Object.keys(row)))];const csv=[columns.map(csvEscape).join(','),...rows.map(row=>columns.map(key=>csvEscape(row[key])).join(','))].join('\r\n');
    const blob=new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8;'});const url=URL.createObjectURL(blob);const link=document.createElement('a');link.href=url;link.download=filename;document.body.appendChild(link);link.click();link.remove();window.setTimeout(()=>URL.revokeObjectURL(url),1000);toast(`File ${filename} berhasil disiapkan.`);
  }
  function exportReport() {
    const rows=[...assets.map(a=>({jenis:'Aset',id:a.id,nama:a.name,kategori:a.category,lokasi:a.location,status:a.status,kondisi:a.condition,nilai:a.value})),...loans.map(l=>({jenis:'Peminjaman',id:l.id,aset:l.assetId,nama:l.borrower,unit:l.department,tanggal:l.checkout,tenggat:l.due,status:loanEffectiveStatus(l)})),...maintenance.map(m=>({jenis:'Pemeliharaan',id:m.id,aset:m.assetId,pekerjaan:m.type,tanggal:m.date,prioritas:m.priority,teknisi:m.technician,status:m.status}))];
    downloadCSV('laporan-sarpras.csv',rows);
  }
  function routeTo(file, query='') { window.location.href=linkFor(file,query); }
  function bindPageEvents() {
    const globalSearch=$('#global-search');
    if(globalSearch){globalSearch.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.currentTarget.value.trim())routeTo('data-master.html',`?q=${encodeURIComponent(e.currentTarget.value.trim())}`);});}
    if(page==='data-master') bindAssetFilters();
    if(page==='peminjaman') bindLoanFilters();
    if(page==='pemeliharaan') bindMaintenanceFilters();
    if(page==='form') $('#asset-form')?.addEventListener('submit',handleAssetSubmit);
  }
  function bindAssetFilters() {
    const search=$('#asset-search'),cat=$('#filter-category'),cond=$('#filter-condition'),status=$('#filter-status');
    const initial=new URLSearchParams(location.search); const focus=initial.get('focus');
    if(focus==='category') cat.value='';
    if(focus==='location') $('#asset-search').placeholder='Cari lokasi penempatan…';
    const filter=()=>{
      const q=(search?.value||'').trim().toLocaleLowerCase('id-ID');
      const filtered=assets.filter(a=>{
        const queryFields=focus==='location'?[a.location,a.name,a.id]:[a.id,a.name,a.category,a.location,a.responsible];
        return queryFields.some(v=>String(v||'').toLocaleLowerCase('id-ID').includes(q))&&(!cat.value||a.category===cat.value)&&(!cond.value||a.condition===cond.value)&&(!status.value||a.status===status.value);
      });
      const table=$('#asset-table');if(table)table.innerHTML=renderAssetTable(filtered);
      if($('#asset-count'))$('#asset-count').textContent=filtered.length;
      if($('#asset-footer'))$('#asset-footer').textContent=`Menampilkan ${filtered.length} dari ${assets.length} data aset`;
    };
    [search,cat,cond,status].forEach(el=>el?.addEventListener(el===search?'input':'change',filter));
    if(initial.get('q')){search.value=initial.get('q');}
    filter();
  }
  function bindLoanFilters() {
    const search=$('#loan-search'),status=$('#loan-filter');
    const filter=()=>{const q=(search?.value||'').toLocaleLowerCase('id-ID');const rows=loans.filter(l=>{const a=assetById(l.assetId);const fields=[l.id,l.borrower,l.department,l.assetId,a?.name];return fields.some(v=>String(v||'').toLocaleLowerCase('id-ID').includes(q))&&(!status.value||loanEffectiveStatus(l)===status.value);});$('#loan-table').innerHTML=renderLoanRows(rows);};
    [search,status].forEach(el=>el?.addEventListener(el===search?'input':'change',filter));
  }
  function bindMaintenanceFilters() {
    const search=$('#maint-search'),status=$('#maint-filter'),priority=$('#priority-filter');
    const filter=()=>{const q=(search?.value||'').toLocaleLowerCase('id-ID');const rows=maintenance.filter(m=>{const a=assetById(m.assetId);return [m.id,m.type,m.technician,m.assetId,a?.name].some(v=>String(v||'').toLocaleLowerCase('id-ID').includes(q))&&(!status.value||m.status===status.value)&&(!priority.value||m.priority===priority.value);});$('#maint-table').innerHTML=renderMaintenanceRows(rows);};
    [search,status,priority].forEach(el=>el?.addEventListener(el===search?'input':'change',filter));
  }
  function handleAssetSubmit(e) {
    e.preventDefault();const form=e.currentTarget;if(!form.reportValidity())return;
    const fd=new FormData(form);const id=fd.get('id');const a={id:id||nextId(assets,'AST'),name:fd.get('name').trim(),category:fd.get('category'),location:fd.get('location').trim(),condition:fd.get('condition'),status:fd.get('status'),year:Number(fd.get('year')),responsible:fd.get('responsible').trim(),value:Number(fd.get('value')||0),description:fd.get('description').trim()};
    if(a.status==='Dipinjam'&&!loans.some(l=>l.assetId===a.id&&l.status==='Dipinjam')&&(!id||assetById(id)?.status!=='Dipinjam')){toast('Gunakan menu Peminjaman untuk mengubah status menjadi Dipinjam agar transaksi tercatat.','error');return;}
    if(id){const index=assets.findIndex(item=>item.id===id);if(index<0){toast('Aset yang akan diubah tidak ditemukan.','error');return;}assets[index]=a;saveData();toast('Perubahan data aset berhasil disimpan.');window.location.href=linkFor('detail-aset.html',`?id=${encodeURIComponent(a.id)}`);}
    else {if(assets.some(item=>item.name.toLocaleLowerCase()===a.name.toLocaleLowerCase()&&item.location.toLocaleLowerCase()===a.location.toLocaleLowerCase())){toast('Nama aset ini sudah ada di lokasi yang sama.','error');return;}assets.unshift(a);saveData();toast('Aset baru berhasil ditambahkan.');window.location.href=linkFor('detail-aset.html',`?id=${encodeURIComponent(a.id)}`);}
  }

  document.addEventListener('click',e=>{
    const el=e.target.closest('[data-action]');if(!el)return;
    const action=el.dataset.action;
    switch(action){
      case 'logout': localStorage.removeItem('sarpras.auth.v1'); window.location.href = `${base}login.html`; break;
      case 'toggle-sidebar': $('#sidebar')?.classList.toggle('open');$('.mobile-overlay')?.classList.toggle('show');break;
      case 'close-sidebar': $('#sidebar')?.classList.remove('open');$('.mobile-overlay')?.classList.remove('show');break;
      case 'new-asset': routeTo('form.html');break;
      case 'edit-asset': {const id=new URLSearchParams(location.search).get('id')||el.closest('tr')?.querySelector('.code-text')?.textContent?.trim();if(id)routeTo('form.html',`?id=${encodeURIComponent(id)}`);break;}
      case 'view-asset': {let id=new URLSearchParams(location.search).get('id');const tr=el.closest('tr');if(tr)id=tr.querySelector('.code-text')?.textContent?.trim()||id;const activityRow=el.closest('tr');if(!id&&activityRow)id=activityRow.querySelector('.asset-main small')?.textContent?.split(' · ')[0];if(id)routeTo('detail-aset.html',`?id=${encodeURIComponent(id)}`);break;}
      case 'delete-asset': {let id=new URLSearchParams(location.search).get('id');const tr=el.closest('tr');if(tr)id=tr.querySelector('.code-text')?.textContent?.trim()||id;if(id)deleteAsset(id);break;}
      case 'open-assets': routeTo('data-master.html');break;
      case 'new-loan': showAssetFormModal();break;
      case 'new-maintenance': showMaintenanceModal();break;
      case 'close-modal': closeModal();break;
      case 'return-loan': {const tr=el.closest('tr');const id=tr?.querySelector('.code-text')?.textContent?.trim();const loan=loans.find(l=>l.id===id);if(!loan)return;confirmAction('Konfirmasi pengembalian',`Tandai transaksi ${loan.id} sebagai sudah dikembalikan?`,'Proses Pengembalian',()=>{loan.status='Dikembalikan';const asset=assetById(loan.assetId);if(asset&&asset.status==='Dipinjam')asset.status='Tersedia';saveData();renderPage();toast('Pengembalian berhasil dicatat.');},false);break;}
      case 'view-loan-asset': {const tr=el.closest('tr');const id=tr?.querySelector('.asset-main small')?.textContent?.trim();if(id)routeTo('detail-aset.html',`?id=${encodeURIComponent(id)}`);break;}
      case 'complete-maint': {const tr=el.closest('tr');const id=tr?.querySelector('.code-text')?.textContent?.trim();const item=maintenance.find(m=>m.id===id);if(!item)return;confirmAction('Selesaikan pemeliharaan?',`Tiket ${item.id} akan ditandai selesai.`,'Tandai Selesai',()=>{item.status='Selesai';const asset=assetById(item.assetId);if(asset){asset.status='Tersedia';asset.condition='Baik';}saveData();renderPage();toast('Tiket pemeliharaan telah diselesaikan.');},false);break;}
      case 'view-maint-asset': {const tr=el.closest('tr');const id=tr?.querySelector('.asset-main small')?.textContent?.trim();if(id)routeTo('detail-aset.html',`?id=${encodeURIComponent(id)}`);break;}
      case 'export-assets': downloadCSV('data-aset-sarpras.csv',assets);break;
      case 'export-loans': downloadCSV('data-peminjaman-sarpras.csv',loans.map(l=>({...l,status:loanEffectiveStatus(l)})));break;
      case 'export-maintenance': downloadCSV('data-pemeliharaan-sarpras.csv',maintenance);break;
      case 'export-report': exportReport();break;
      case 'print-page': window.print();break;
      case 'clear-filters': {const ids=['asset-search','filter-category','filter-condition','filter-status'];ids.forEach(id=>{const field=$(`#${id}`);if(field)field.value='';});$('#asset-search')?.dispatchEvent(new Event('input'));break;}
      case 'clear-loan-filter': {if($('#loan-search'))$('#loan-search').value='';if($('#loan-filter'))$('#loan-filter').value='';$('#loan-search')?.dispatchEvent(new Event('input'));break;}
      case 'clear-maint-filter': {['maint-search','maint-filter','priority-filter'].forEach(id=>{const field=$(`#${id}`);if(field)field.value='';});$('#maint-search')?.dispatchEvent(new Event('input'));break;}
      case 'notifications': toast(`${loans.filter(l=>loanEffectiveStatus(l)==='Terlambat').length} peminjaman terlambat · ${maintenance.filter(m=>m.status!=='Selesai').length} tiket perawatan aktif.`);break;
      case 'reset-data': confirmAction('Reset data demo?', 'Semua perubahan lokal akan dihapus dan data contoh akan dimuat ulang.', 'Reset Data',()=>{assets=structuredClone(seedAssets);loans=structuredClone(seedLoans);maintenance=structuredClone(seedMaintenance);saveData();renderPage();toast('Data demo berhasil dipulihkan.');});break;
    }
  });

  // Allow Enter / Escape in dialogs for fast keyboard use.
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal();});
  if(!localStorage.getItem(STORAGE.assets)||!localStorage.getItem(STORAGE.loans)||!localStorage.getItem(STORAGE.maintenance)) saveData();
  renderPage();
})();
