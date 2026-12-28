// KHO NHÂN VẬT: thêm kiểu tóc, trang phục, nét mặt và danh sách vai. Nạp sau nhan_vat.js
const KHO = [
  ['HIỆN ĐẠI · NAM', [
    ['tong_tai', 'Tổng tài', { ao: '#23283a', quan: '#1b1f2d', toc: 'nguoc', do: 'vest', cavat: '#7a1622' }, 'lanh'],
    ['thieu_gia', 'Thiếu gia ăn chơi', { ao: '#f3efe6', quan: '#e4ddcf', toc: 'roi', mau: '#c98a3a', do: 'vestmo', so: '#c3283a', giay: '#6b3d22' }, 'vua'],
    ['chang_re', 'Chàng rể bị khinh', { ao: '#8fa3b8', quan: '#4a5160', toc: 'nam', mau: '#2a2320', do: 'tapde', td: '#d9b36a' }, 'thuong'],
    ['tro_ly', 'Trợ lý', { ao: '#7d8798', quan: '#4a5160', toc: 'nam', do: 'vest', cavat: '#2f62b0', kinh: 1 }, 'n'],
    ['ve_si', 'Vệ sĩ', { ao: '#17171c', quan: '#111116', toc: 'cua', do: 'vest', cavat: '#17171c', kinhden: 1, tai: 1, to: 1.14 }, 'lanh'],
    ['quan_gia', 'Quản gia', { ao: '#2b2b33', quan: '#1c1c22', toc: 'nguoc', mau: '#a9a59d', do: 'vestno', gang: '#fff', ria: '#a9a59d' }, 'n'],
    ['lao_gia', 'Lão gia chủ tịch', { da: '#f6dfc6', ao: '#6b1d25', quan: '#2b2430', toc: 'hoi', do: 'tau', rau: 1, gay: 1 }, 'gian'],
    ['bac_si', 'Bác sĩ', { ao: '#fbfbf8', quan: '#4a5a6c', toc: 'nam', do: 'blouse', kinh: 1 }, 'n'],
    ['dai_ca', 'Đại ca xã hội', { ...AI.chuno, bung: 1.32 }, 'gian'],
  ]],
  ['DU HỌC', [
    ['dhs_nam', 'Du học sinh nam', { ao: '#e07b39', quan: '#3f5680', toc: 'roi', mau: '#231d1b', do: 'hoodie', balo: '#2f6f73', giay: '#f4f4f0' }, 'n'],
    ['dhs_nu', 'Du học sinh nữ', { nu: 1, ao: '#f2c14e', quan: '#4f6fa3', toc: 'duoi', do: 'hoodie', balo: '#c65b6b', giay: '#f4f4f0' }, 'n'],
    ['dhs_nam_nha', 'Du học sinh nam ở phòng', { ao: '#e07b39', quan: '#3f5680', toc: 'roi', mau: '#231d1b', do: 'hoodie', giay: '#f4f4f0' }, 'n'],
    ['dhs_nu_nha', 'Du học sinh nữ ở phòng', { nu: 1, ao: '#f2c14e', quan: '#4f6fa3', toc: 'duoi', do: 'hoodie', giay: '#f4f4f0' }, 'n'],
    ['ban_cung_phong', 'Bạn cùng phòng', { ao: '#5b8f6a', quan: '#4a4a55', toc: 'cua', do: 'hoodie', giay: '#f4f4f0' }, 'cuoi'],
    ['tu_van_vien', 'Anh tư vấn', { ao: '#24458c', quan: '#1f2b44', toc: 'nguoc', do: 'vest', cavat: '#c8202c' }, 'cuoi'],
    ['chu_quan', 'Chủ quán Đài Loan', { ao: '#f3efe6', quan: '#3a3a42', toc: 'nguoc', mau: '#4b4643', do: 'tapde', td: '#c0392b', bung: 1.18, da: '#f8e3cb' }, 'gian'],
    ['bo_que', 'Bố quê', { da: '#efcfa8', ao: '#8b9a7a', quan: '#4a4338', toc: 'nam', mau: '#8d8780', do: 'nut', giay: '#7a4a2a' }, 'thuong'],
  ]],
  ['HIỆN ĐẠI · NỮ', [
    ['nu_ngheo', 'Nữ chính nghèo', { nu: 1, ao: '#a9c3d8', quan: '#4f6fa3', toc: 'duoi', do: 'nut', giay: '#f4f4f0' }, 'thuong'],
    ['nu_lot_xac', 'Nữ chính lột xác', { nu: 1, son: '#c8202c', ao: '#b3162a', vay: '#b3162a', toc: 'xoan', mau: '#2a1a18', do: 'dam', tay0: 1, khuyen: '#ffd24a', giay: '#b3162a' }, 'vua'],
    ['tra_xanh', 'Nữ phụ trà xanh', { nu: 1, son: '#e0607a', ao: '#f7c1d3', vay: '#f7c1d3', toc: 'dai', mau: '#5a3826', do: 'dam', no: '#fff', giay: '#fff' }, 'khoc'],
    ['nu_tong_tai', 'Nữ tổng tài', { nu: 1, son: '#b3162a', ao: '#f4f1ea', quan: '#f0ece2', toc: 'bob', do: 'vestmo', so: '#22222a', giay: '#17171c', khuyen: '#dfe6ee' }, 'lanh'],
    ['me_chong', 'Mẹ chồng phu nhân', { nu: 1, son: '#a3122a', da: '#fbe9d6', ao: '#3b2a55', vay: '#3b2a55', toc: 'bui', mau: '#2b2226', do: 'long', ngoc: 1, khuyen: '#f1eee8', giay: '#1c1c22' }, 'gian'],
    ['co_dau', 'Cô dâu', { nu: 1, son: '#d3405a', ao: '#ffffff', vay: '#ffffff', toc: 'dai', do: 'dam', tay0: 1, voan: 1, xoe: 1, ngoc: 1 }, 'cuoi'],
    ['bao_mau', 'Bảo mẫu', { nu: 1, ao: '#5f7fa8', vay: '#5f7fa8', toc: 'bui', do: 'tapde', td: '#fff', giay: '#222' }, 'n'],
    ['y_ta', 'Y tá', { nu: 1, ao: '#cfe8f2', quan: '#cfe8f2', toc: 'bob', mau: '#3b2a24', do: 'nut', muyta: 1, giay: '#fff' }, 'ngo'],
    ['me_que', 'Mẹ quê', { ...AI.me }, 'cuoi'],
  ]],
  ['TRẺ EM · CAO THỦ', [
    ['be_trai', 'Bé trai thiên tài', { be: .72, ao: '#2f4a7a', quan: '#8a6a45', toc: 'nam', do: 'vest', cavat: '#c8202c' }, 'vua'],
    ['be_gai', 'Bé gái', { be: .7, nu: 1, ao: '#f6c84a', vay: '#f6c84a', toc: 'haibim', do: 'dam', xoe: 1, giay: '#e0607a' }, 'yeu'],
    ['than_y', 'Thần y xuống núi', { ao: '#f3f0e4', vay: '#f3f0e4', vien: '#3f7a5c', toc: 'bui_nam', do: 'bao', gio: 1, giay: '#3b332f' }, 'vua'],
    ['su_phu', 'Sư phụ', { da: '#f6dfc6', ao: '#8fa7b8', vay: '#8fa7b8', vien: '#f4f1ea', toc: 'bui_nam', mau: '#e9e5dd', do: 'bao', rau: 1, giay: '#3b332f' }, 'cuoi'],
    ['chien_than', 'Chiến thần', { ao: '#3d4a37', quan: '#2f3a2b', toc: 'cua', do: 'linh', choang: '#1d231b', seo: 1, giay: '#17130f', to: 1.1 }, 'lanh'],
    ['sat_thu', 'Sát thủ', { ao: '#1c1c22', quan: '#17171c', toc: 'trum', do: 'dai', khau: 1, giay: '#111' }, 'gian'],
    ['bao_ve', 'Bảo vệ', { ao: '#7fa8cf', quan: '#26365a', toc: 'mu', do: 'nut', bung: 1.15 }, 'ngo'],
    ['co_hang_xom', 'Cô hàng xóm', { ...AI.colanh }, 'ngo'],
    ['ong_hang_xom', 'Ông hàng xóm', { ...AI.ongtu }, 'ngo'],
  ]],
  ['CỔ TRANG · XUYÊN KHÔNG', [
    ['hoang_de', 'Hoàng đế', { ao: '#e8b42e', vay: '#e8b42e', vien: '#a8201e', toc: 'vua', do: 'bao', theu: '#a8201e', ria: '#1d1816', rau2: 1 }, 'lanh'],
    ['hoang_hau', 'Hoàng hậu', { nu: 1, son: '#b3162a', ao: '#b01f2e', vay: '#b01f2e', vien: '#e8b42e', toc: 'phuong', do: 'bao', theu: '#e8b42e' }, 'vua'],
    ['vuong_gia', 'Vương gia lạnh lùng', { ao: '#262b4a', vay: '#262b4a', vien: '#9fb2d8', toc: 'dai_nam', do: 'bao' }, 'lanh'],
    ['tieu_thu', 'Tiểu thư xuyên không', { nu: 1, son: '#e0607a', ao: '#bfe0d2', vay: '#eaf5ee', vien: '#6fb39a', toc: 'co_nu', do: 'bao' }, 'soc'],
    ['quy_phi', 'Quý phi độc ác', { nu: 1, son: '#8a1030', ao: '#7a3a8c', vay: '#7a3a8c', vien: '#f0c0e0', toc: 'phuong', do: 'bao', bac: 1 }, 'gian'],
    ['cung_nu', 'Cung nữ', { nu: 1, ao: '#f0a9a0', vay: '#f7d9cf', vien: '#c65a5a', toc: 'haibui', do: 'bao' }, 'thuong'],
    ['thai_giam', 'Thái giám', { ao: '#3c5f6e', vay: '#3c5f6e', vien: '#1c2a32', toc: 'mu_quan', do: 'bao' }, 'cuoi'],
    ['tuong_quan', 'Tướng quân', { ao: '#8d99a8', vay: '#8f2a2a', vien: '#c9d2dc', toc: 'mu_tru', do: 'giap', choang: '#a8201e', to: 1.1 }, 'gian'],
    ['thai_tu', 'Thái tử', { ao: '#f1ead6', vay: '#f1ead6', vien: '#c79a2e', toc: 'bui_nam', do: 'bao', theu: '#c79a2e' }, 'vua'],
  ]],
];
KHO.forEach(([, L]) => L.forEach(([ma, ten, c, e]) => { AI[ma] = { da: '#fdf3e6', giay: '#17171c', ...c, ten, e }; if (AI[ma].tay === undefined) AI[ma].tay = c.tay0 ? 0 : c.do === 'tapde' ? c.ao : c.ao; }));

const _ts = tocSau, _tt = tocTruoc, _mat = mat, _ng = nguoi;
const M = (c, d) => c.mau || d;
tocSau = function (g, k, c = {}) {
  _ts(g, k); const m = M(c, '#211a18');
  if (c.voan) duong(g, 'M-120 -90C-190 40 -200 250 -170 330L170 330C200 250 190 40 120 -90Z', 'rgba(255,255,255,.78)', 6);
  if (k === 'dai' || k === 'co_nu' || k === 'dai_nam') duong(g, 'M-126 -40C-160 70 -150 170 -126 222L126 222C150 170 160 70 126 -40Z', m, 7);
  if (k === 'xoan') duong(g, 'M-122 -40C-176 0 -150 40 -168 80C-184 120 -146 140 -160 180C-150 214 -110 206 -92 190L92 190C110 206 150 214 160 180C146 140 184 120 168 80C150 40 176 0 122 -40Z', m, 7);
  if (k === 'duoi') duong(g, 'M-90 -100C-190 -130 -214 -20 -186 70C-172 30 -150 0 -112 -30Z', m, 7);
  if (k === 'bob' ) duong(g, 'M-124 -40C-152 40 -146 90 -122 112L122 112C146 90 152 40 124 -40Z', m, 7);
  if (k === 'haibim') [-1, 1].forEach(s => { duong(g, `M${s * 112} -20C${s * 176} 10 ${s * 170} 80 ${s * 150} 130C${s * 128} 110 ${s * 116} 60 ${s * 104} 20Z`, m, 7); elip(g, s * 134, 0, 13, 13, '#e0607a', 5); });
  if (k === 'haibui') [-1, 1].forEach(s => elip(g, s * 84, -132, 38, 38, m, 7));
  if (k === 'phuong') { duong(g, 'M-126 -40C-150 40 -140 90 -112 110L112 110C140 90 150 40 126 -40Z', m, 7); elip(g, 0, -150, 74, 56, m, 7); }
  if (k === 'trum') duong(g, 'M-150 110C-184 -110 -80 -176 0 -186C80 -176 184 -110 150 110Z', '#2a2a32', 8);
};
const maiNu = (g, m) => { duong(g, 'M-130 14C-150 -104 -80 -150 0 -146C82 -148 150 -104 130 14C120 -26 92 -60 34 -100C4 -64 -78 -52 -106 -34C-118 -18 -122 0 -130 14Z', m, 6); co(g, -76, -92, -36, -122, 16, -122, 6, 'rgba(255,255,255,.28)'); };
tocTruoc = function (g, k, c = {}) {
  const m = M(c, '#211a18'); if (['vuot', 'bui', 'hoi', 'troc', 'non'].includes(k)) { _tt(g, k); }
  if (k === 'nam') { if (c.mau) { duong(g, 'M-130 6C-150 -110 -80 -152 4 -148C92 -148 146 -100 128 6C118 -10 112 -34 108 -52L-100 -50C-112 -32 -118 -12 -130 6Z', m, 6); co(g, -60, -48, -40, -80, -16, -100, 6, '#6d5f57'); co(g, 30, -50, 48, -78, 66, -92, 6, '#6d5f57'); } else _tt(g, k); }
  if (k === 'nguoc') { duong(g, 'M-128 -6C-146 -120 -70 -164 10 -160C92 -160 146 -110 128 -6C118 -44 100 -84 70 -98C20 -84 -50 -84 -86 -92C-104 -72 -118 -40 -128 -6Z', m, 6);[-70, -30, 12, 52].forEach(x => co(g, x, -92, x - 8, -126, x + 14, -150, 5, 'rgba(255,255,255,.3)')); }
  if (k === 'roi') { duong(g, 'M-130 0C-160 -100 -96 -150 -60 -146C-50 -176 -10 -180 4 -158C34 -182 74 -168 74 -146C130 -140 150 -70 128 -4C112 -20 110 -44 98 -60C86 -46 70 -46 58 -72C44 -48 14 -44 -4 -74C-20 -44 -50 -40 -62 -66C-80 -40 -104 -42 -110 -20Z', m, 6); co(g, -60, -110, -30, -134, 0, -128, 6, 'rgba(255,255,255,.4)'); }
  if (k === 'cua') { duong(g, 'M-124 -26C-126 -108 -66 -138 0 -138C70 -138 126 -108 122 -26C112 -70 80 -96 0 -98C-80 -96 -112 -70 -124 -26Z', '#2b2624', 6); }
  if (['dai', 'xoan', 'duoi', 'haibim', 'haibui', 'co_nu', 'phuong'].includes(k)) maiNu(g, m);
  if (k === 'bob') { duong(g, 'M-132 60C-156 -100 -84 -150 0 -146C84 -150 156 -100 132 60C116 40 112 0 104 -46L-100 -46C-112 0 -116 40 -132 60Z', m, 6);[-54, -10, 40].forEach(x => co(g, x, -46, x + 4, -74, x + 14, -96, 5, 'rgba(255,255,255,.25)')); }
  if (k === 'bui_nam' || k === 'dai_nam') { elip(g, 0, -164, 34, 34, m, 7); duong(g, 'M-128 0C-146 -110 -70 -150 0 -146C76 -150 146 -110 128 0C116 -40 96 -84 40 -96L0 -84L-40 -96C-96 -84 -116 -40 -128 0Z', m, 6); duong(g, 'M-26 -150h52v-20h-52z', c.vien || '#c79a2e', 5); if (k === 'dai_nam') [-1, 1].forEach(s => duong(g, `M${s * 118} -40C${s * 138} 30 ${s * 132} 90 ${s * 124} 140C${s * 108} 100 ${s * 110} 30 ${s * 104} -40Z`, m, 6)); }
  if (k === 'co_nu') { elip(g, -40, -158, 32, 26, m, 7, -.3); elip(g, 40, -158, 32, 26, m, 7, .3); [[-62, -118], [62, -118]].forEach(([x, y]) => { for (let i = 0; i < 5; i++) elip(g, x + Math.cos(i * 1.257) * 11, y + Math.sin(i * 1.257) * 11, 8, 8, '#f7a8b8', 3); elip(g, x, y, 6, 6, '#ffd93b'); }); }
  if (k === 'haibui') [-1, 1].forEach(s => elip(g, s * 84, -108, 10, 10, '#c65a5a', 4));
  if (k === 'phuong') { const v = c.bac ? '#dfe3ee' : '#ffcf33', r = c.bac ? '#b06ad0' : '#d3222f'; duong(g, 'M-96 -116L-112 -176L-62 -150L-34 -206L0 -160L34 -206L62 -150L112 -176L96 -116Q0 -142 -96 -116Z', v, 6); [-62, 0, 62].forEach(x => elip(g, x, -142, 9, 9, r, 4)); [-1, 1].forEach(s => { g.lineWidth = 4; g.strokeStyle = v; g.beginPath(); g.moveTo(s * 104, -120); g.lineTo(s * 142, -40); g.stroke(); elip(g, s * 142, -34, 8, 11, r, 4); }); }
  if (k === 'vua') { duong(g, 'M-128 -4C-140 -80 -110 -120 -90 -126L90 -126C110 -120 140 -80 128 -4C114 -50 100 -86 80 -92L-80 -92C-100 -86 -114 -50 -128 -4Z', m, 6); duong(g, 'M-84 -108L-70 -176L70 -176L84 -108Z', '#ffcf33', 7); elip(g, 0, -140, 14, 14, '#d3222f', 5); duong(g, 'M-150 -196L150 -196L138 -172L-138 -172Z', '#17130f', 6); for (let i = 0; i < 7; i++) { const x = -126 + i * 42; g.lineWidth = 3; g.strokeStyle = '#ffcf33'; g.beginPath(); g.moveTo(x, -172); g.lineTo(x, -128); g.stroke(); for (let j = 0; j < 3; j++) elip(g, x, -162 + j * 16, 5, 5, j % 2 ? '#fff' : '#d3222f', 2); } }
  if (k === 'mu_quan') { duong(g, 'M-128 -44C-120 -80 -90 -96 0 -98C90 -96 120 -80 128 -44L118 -104L-118 -104Z', m, 6); duong(g, 'M-122 -84Q0 -118 122 -84L104 -186Q0 -204 -104 -186Z', '#1c2a32', 7); elip(g, 0, -136, 15, 15, '#4fc0a0', 5); }
  if (k === 'mu_tru') { duong(g, 'M-138 20C-156 -120 -70 -160 0 -160C70 -160 156 -120 138 20L108 6C112 -50 96 -76 60 -80L0 -62L-60 -80C-96 -76 -112 -50 -108 6Z', '#aab4c0', 8); duong(g, 'M-12 -158L0 -200L12 -158Z', '#e8b42e', 6); duong(g, 'M0 -196C40 -250 90 -230 96 -190C70 -206 40 -196 0 -186Z', '#d3222f', 6); elip(g, 0, -106, 14, 18, '#e8b42e', 5); }
  if (k === 'trum') duong(g, 'M-134 60C-160 -96 -80 -158 0 -162C80 -158 160 -96 134 60C120 -40 90 -78 0 -84C-90 -78 -120 -40 -134 60Z', '#2a2a32', 8);
  if (k === 'mu') { duong(g, 'M-124 -20C-124 -60 -112 -78 -100 -84L100 -84C112 -78 124 -60 124 -20L108 -70L-108 -70Z', '#2a2320', 5); duong(g, 'M-122 -74Q-128 -160 0 -166Q128 -160 122 -74Z', '#26365a', 7); duong(g, 'M-116 -78Q20 -104 150 -62Q90 -50 -116 -62Z', '#17203a', 6); elip(g, 8, -124, 17, 17, '#ffcf33', 5); }
  if (c.muyta) { duong(g, 'M-66 -116L-54 -170Q0 -184 54 -170L66 -116Q0 -134 -66 -116Z', '#fff', 6); g.fillStyle = '#d3222f'; g.fillRect(-6, -164, 12, 34); g.fillRect(-17, -153, 34, 12); }
  if (c.voan) { duong(g, 'M-72 -120Q0 -158 72 -120L58 -150L34 -138L0 -168L-34 -138L-58 -150Z', '#eef3f8', 5); [-34, 0, 34].forEach(x => elip(g, x, -138, 5, 5, '#8fd0f5', 2)); }
  if(c.muNghe)muNghe(g,c);
};
function matCachDieu(g,e,m,c,t){
  const cute=c.style==='kawaii',ghost=c.style==='ghost',sad=['khoc','thuong'].includes(e);
  const wide=e==='soc',angry=e==='gian',smile=e==='cuoi',blink=t%3.1<.11&&!wide;
  g.save();g.translate(18,4);
  for(const side of [-1,1]){
    g.save();g.translate(side*46,-12);g.scale(side,1);
    const z=(wide?1.13:1)*c.matTo;
    if(cute)elip(g,20,42,21,10,'#ef8c8e');
    if(ghost){
      elip(g,0,7,32,35,'#8d9990');
      for(const x of [-15,0,13])co(g,x,14,x-3,39,x+6,52+9*Math.cos(x),3,'#566564');
    }
    if(blink||smile)co(g,-23,5,0,smile?-25:9,23,5,8);
    else{
      g.save();g.scale(z,z*(e==='lanh'?.69:1));
      if(cute||ghost){
        elip(g,0,0,cute?19:28,cute?27:30,ghost?'#171729':'#39242c');
        if(ghost)elip(g,-2,3,wide?9:5,wide?10:6,'#e34945');
        else {elip(g,-6,-10,7,9,'#fff');elip(g,6,11,3,4,'#ffdfd0')}
      }else{
        duong(g,'M-27 4Q-23 -38 28 -23Q29 25 0 28Q-24 25 -27 4Z','#fff',4);
        elip(g,0,1,18,25,'#222037');elip(g,0,8,14,16,'#417996');
        elip(g,-1,-1,10,16,'#17132b');elip(g,-7,-10,7,8,'#fff');elip(g,8,12,4,4,'#dcfbff');
        duong(g,'M-29 7Q-26 -36 23 -28L40 -35L27 -20Q-14 -30 -29 7Z','#241927');
      }
      g.restore();
      if(e==='khoc')duong(g,'M6 24Q-1 46 6 55Q22 54 13 25Z','#84ceec',2);
    }
    const a=angry?14:sad?-12:0;
    co(g,-19,-43+a,0,wide?-72:-51,22,-43-a,angry?9:5,c.mau);
    g.restore()
  }
  const open=Math.max(m,wide?.8:0),y=cute?45:55;
  if(open>.08){
    elip(g,0,y,wide?16:22,5+21*open,'#571c2a',5);
    if(open>.4)elip(g,0,y+10*open,10,6*open,'#f28797');
  }else if(cute&&!sad&&!angry)duong(g,'M-18 43Q-9 57 0 43Q9 57 18 43',null,5);
  else co(g,-18,y,0,y+(sad||angry?-16:smile?23:5),18,y,5);
  if(c.kinh||c.kinhden){
    for(const x of [-46,46])elip(g,x,-12,35,33,c.kinhden?'#252537':null,5);
    co(g,-11,-14,0,-20,11,-14,5)
  }
  g.restore()
}
mat = function (g, e, m, c, t) {
  const L = { x: -26, y: -12 }, R = { x: 62, y: -12 };
  if(['kawaii','anime','ghost'].includes(c.style))matCachDieu(g,e,m,c,t);
  else if (e === 'lanh' && !c.kinhden) { // lạnh lùng
    g.save(); g.translate(20, 6); for (const p of [{ x: -46, y: -16 }, { x: 42, y: -16 }]) { g.save(); g.beginPath(); g.rect(p.x - 40, p.y - 8, 80, 40); g.clip(); elip(g, p.x, p.y, 27, 19, '#fff', 6); elip(g, p.x + 2, p.y + 2, 11, 12, DEN); elip(g, p.x - 2, p.y - 2, 3.5, 3.5, '#fff'); g.restore(); co(g, p.x - 32, p.y - 5, p.x, p.y - 14, p.x + 32, p.y - 5, 10); } co(g, -82, -56, -50, -58, -16, -38, 16); co(g, 80, -56, 48, -58, 14, -38, 16); co(g, 4, 2, 20, 26, 2, 30, 7); if (m < .12) co(g, -18, 62, 6, 58, 30, 62, 9); g.restore(); if (m >= .12) _mieng(g, m); 
  } else if (e === 'khoc' || e === 'yeu' ) {
    g.save(); g.translate(20, 6); const y = e === 'yeu'; for (const x of [-46, 42]) { elip(g, x, -18, 27, 30, '#fff', 6); elip(g, x + 2, -14, 18, 21, DEN); elip(g, x - 5, -23, 7, 8, '#fff'); elip(g, x + 8, -6, 4, 4, '#fff'); if (!y) { duong(g, `M${x - 14} 14C${x - 18} 50 ${x - 14} 84 ${x - 12} 100L${x + 10} 100C${x + 12} 80 ${x + 14} 44 ${x + 12} 14Z`, '#8fd0f5', 4); } } if (y) { co(g, -76, -62, -48, -76, -20, -64, 9); co(g, 18, -64, 44, -76, 72, -62, 9); } else { co(g, -80, -46, -50, -72, -20, -74, 11); co(g, 18, -74, 46, -72, 76, -46, 11); } co(g, 4, 4, 18, 24, 2, 28, 6); if (m < .12) y ? co(g, -16, 54, 6, 74, 28, 54, 8) : co(g, -20, 68, 6, 46, 32, 68, 9); g.globalAlpha = .45; elip(g, -76, 26, 20, 12, '#f08a7c'); elip(g, 74, 26, 20, 12, '#f08a7c'); g.globalAlpha = 1; g.restore(); if (m >= .12) _mieng(g, m);
  } else _mat(g, e, m, c, t);
  if (c.nu && !['cuoi'].includes(e)) { for (const [x, s] of [[-26, -1], [62, 1]]) { co(g, x + s * 24, -18, x + s * 34, -24, x + s * 44, -38, 8); co(g, x + s * 26, -10, x + s * 38, -12, x + s * 46, -22, 7); } }
  if (c.son && m < .12 && ['lanh', 'n', 'vua', 'thuong'].includes(e)) { const v = e === 'vua' ? 4 : 0; duong(g, `M8 ${68 - v}Q18 ${60 - v} 26 ${65 - v}Q34 ${60 - v} 44 ${66 - v * 2}Q26 ${82 - v} 8 ${68 - v}Z`, c.son, 3); }
  if (c.khau) { duong(g, 'M-104 22Q20 6 122 20L100 84Q20 128 -76 92Z', '#2a2a32', 7); co(g, -60, 46, 20, 34, 96, 44, 5, '#4a4a55'); }
  if (c.ria) duong(g, 'M-22 50C-4 34 14 38 24 44C34 38 52 34 70 50C52 54 38 52 24 50C10 52 -4 54 -22 50Z', c.ria, 4);
  if (c.seo) { co(g, 74, -62, 66, -30, 84, 30, 9, '#c2604f'); co(g, 64, -10, 74, -14, 86, -16, 5, '#c2604f'); }
};
function _mieng(g, m) { g.save(); g.translate(20, 6); const b = 6 + 28 * m; g.beginPath(); g.ellipse(6, 62, 27, b, 0, 0, TAU); g.fillStyle = '#5d1420'; g.fill(); g.save(); g.clip(); elip(g, 8, 62 + b * .95, 20, b * .6, '#e0616b'); g.fillStyle = '#fff'; g.fillRect(-21, 62 - b, 54, Math.min(9, b * .45)); g.restore(); g.beginPath(); g.ellipse(6, 62, 27, b, 0, 0, TAU); g.lineWidth = 6; g.strokeStyle = DEN; g.stroke(); g.restore(); }
function aoThem(g, c, bung) { // chạy khi đã cắt theo thân
  const V = c.vien || '#fff', cx = 6;
  if (c.do === 'vestmo') { duong(g, 'M-26 -224L6 -110L40 -224Z', c.so, 5); duong(g, 'M-10 -224L6 -180L24 -224Z', c.da, 4); duong(g, 'M6 -112L6 -70', 0, 5); co(g, -30, -214, -20, -160, 4, -112, 6); co(g, 44, -214, 34, -160, 8, -112, 6); }
  if (c.do === 'vestno') { duong(g, 'M-24 -224L6 -120L36 -224Z', '#fff', 5); duong(g, 'M6 -196L-16 -208L-16 -184ZM6 -196L28 -208L28 -184Z', '#17171c', 4); duong(g, 'M6 -120L6 -70', 0, 5); [-108, -92].forEach(y => elip(g, 16, y, 4, 4, '#e9c25a')); }
  if (c.do === 'tapde') { duong(g, 'M-16 -222L6 -198L28 -222', 0, 5); duong(g, 'M-34 -178L46 -178L56 -60L-46 -60Z', c.td, 6); duong(g, 'M-34 -178L-26 -222M46 -178L36 -222', 0, 7); duong(g, 'M-14 -132h40v30h-40z', 0, 4); }
  if (c.do === 'hoodie') { duong(g, 'M-50 -222Q6 -176 58 -222L50 -204Q6 -158 -42 -204Z', c.ao, 5); duong(g, 'M-6 -186L-8 -150', 0, 5, '#fff'); duong(g, 'M20 -186L22 -150', 0, 5, '#fff'); duong(g, 'M-30 -118L40 -118L52 -84L-42 -84Z', 0, 5); if (c.balo) { duong(g, 'M-46 -224L-52 -110', 0, 17); duong(g, 'M-46 -224L-52 -110', 0, 9, c.balo); duong(g, 'M54 -224L58 -110', 0, 17); duong(g, 'M54 -224L58 -110', 0, 9, c.balo); } }
  if (c.do === 'tau') { duong(g, 'M6 -222L6 -70', 0, 5); [-190, -160, -130, -100].forEach(y => duong(g, `M-10 ${y}h32`, 0, 6, '#e8b42e')); g.globalAlpha = .35; [[-34, -150], [44, -120], [-30, -100]].forEach(([x, y]) => { elip(g, x, y, 15, 15, '#e8b42e'); elip(g, x, y, 8, 8, c.ao); }); g.globalAlpha = 1; }
  if (c.do === 'blouse') { duong(g, 'M-20 -222L6 -150L32 -222Z', '#8fc4d8', 5); duong(g, 'M6 -150L6 -70', 0, 5); duong(g, 'M24 -130h28v26h-28z', 0, 4); duong(g, 'M-22 -214C-30 -150 -6 -140 -4 -124', 0, 6, '#33414f'); elip(g, -4, -118, 9, 9, '#aeb8c2', 4); }
  if (c.do === 'dam') { if (c.tay0) { duong(g, 'M-70 -230L-70 -178Q-30 -196 6 -172Q42 -196 76 -178L76 -230Z', c.da, 6); } else duong(g, 'M-24 -226Q6 -178 36 -226Z', c.da, 5); duong(g, 'M-70 -104Q6 -90 76 -104', 0, 9, 'rgba(0,0,0,.22)'); if (c.no) duong(g, 'M6 -166L-20 -180L-20 -152ZM6 -166L32 -180L32 -152Z', c.no, 5); }
  if (c.do === 'long') { duong(g, 'M-24 -226L6 -160L36 -226Z', c.da, 5); duong(g, 'M-24 -226L6 -160L36 -226', 0, 13, '#ffcf33'); duong(g, 'M6 -158L6 -100', 0, 4); elip(g, -34, -170, 9, 9, '#4fc0a0', 4); duong(g, 'M-70 -96Q6 -84 76 -96', 0, 8, '#ffcf33'); }
  if (c.do === 'linh') { duong(g, 'M-20 -222L6 -186L32 -222', 0, 6); duong(g, 'M6 -186L6 -70', 0, 5); [[-32, -164], [42, -164]].forEach(([x, y]) => duong(g, `M${x - 15} ${y}h30v26h-30z`, 0, 5)); ['#d3222f', '#ffcf33', '#5fa8d8'].forEach((m, i) => { g.fillStyle = m; g.fillRect(29 + i * 9, -182, 8, 10); }); duong(g, 'M-80 -100h170v18h-170z', '#17130f'); duong(g, 'M-6 -102h26v22h-26z', '#e8b42e', 4); }
  if (c.do === 'dai') { duong(g, 'M6 -222L6 -70', 0, 5, '#4a4a55'); duong(g, 'M-60 -212L58 -100', 0, 13, '#4a3a30'); duong(g, 'M-80 -100h170v16h-170z', '#4a3a30', 4); }
  if (c.do === 'bao') { duong(g, 'M-30 -230L10 -120L44 -230Z', '#fffdf6', 5); duong(g, 'M-36 -226L18 -104', 0, 20); duong(g, 'M-36 -226L18 -104', 0, 12, V); duong(g, 'M48 -226L4 -122', 0, 20); duong(g, 'M48 -226L4 -122', 0, 12, V); duong(g, 'M-90 -112h190v30h-190z', V, 5); elip(g, 6, -97, 10, 10, '#4fc0a0', 4); if (c.theu) [-46, 56].forEach(x => { elip(g, x, -150, 15, 15, c.theu, 3); elip(g, x, -150, 8, 8, c.ao, 2); }); }
  if (c.do === 'giap') { for (let y = -196; y < -80; y += 22) for (let x = -72 + ((y / 22) % 2 ? 11 : 0); x < 84; x += 22) duong(g, `M${x} ${y}h20v12q-10 12 -20 0z`, '#a5b0bd', 3); elip(g, 6, -158, 24, 24, '#e8b42e', 6); elip(g, 6, -158, 11, 11, '#a8201e', 4); duong(g, 'M-90 -104h190v22h-190z', '#6b2a1f', 5); }
  if(c.dauNghe)dauNghe(g,c);
  if (c.ngoc) for (let i = 0; i < 9; i++) elip(g, -30 + i * 9, -204 + Math.sin(i / 8 * Math.PI) * 24, 6, 6, '#fff', 3);
}
// Tách lớp nhân vật để hiệu ứng không làm đổi nền hoặc phụ đề.
const lopVai=new Map();
function veKieu(g,ten,p,style){
  const pixel=style==='pixel',size=pixel?104:832,scale=size/832;
  if(!lopVai.has(size)){
    const cv=document.createElement('canvas');cv.width=cv.height=size;
    const ctx=cv.getContext('2d'),tile=document.createElement('canvas');
    tile.width=tile.height=10;elip(tile.getContext('2d'),5,5,2,2,'#17131b');
    lopVai.set(size,{cv,ctx,dots:ctx.createPattern(tile,'repeat')})
  }
  const {cv,ctx,dots}=lopVai.get(size);
  ctx.clearRect(0,0,size,size);
  _ng(ctx,ten,{...p,x:416*scale,y:596*scale,s:scale});
  if(style==='comic'||style==='manga'){
    ctx.save();ctx.globalCompositeOperation='source-atop';ctx.globalAlpha=style==='manga'?.38:.26;
    ctx.fillStyle=dots;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(515,0);ctx.lineTo(284,832);ctx.lineTo(0,832);ctx.fill();ctx.restore()
  }
  g.save();g.translate(p.x,p.y);g.scale(p.s,p.s);
  if(pixel)g.imageSmoothingEnabled=false;
  if(style==='sticker'){
    ctx.save();ctx.globalCompositeOperation='source-in';ctx.fillStyle='white';ctx.fillRect(0,0,size,size);ctx.restore();
    for(let i=0;i<12;i++)g.drawImage(cv,-416+13*Math.cos(i*Math.PI/6),-596+13*Math.sin(i*Math.PI/6));
    ctx.clearRect(0,0,size,size);_ng(ctx,ten,{...p,x:416,y:596,s:1})
  }
  if(style==='manga')g.filter='grayscale(1) contrast(1.55)';
  if(style==='comic')g.filter='saturate(1.8) contrast(1.18) drop-shadow(7px 5px #312036)';
  g.drawImage(cv,-416,-596,832,832);g.restore()
}
nguoi = function (g, ten, p) {
  const c = AI[ten],pose={...p,s:(p.s||1)*(c.be||c.to||1)};
  if(['manga','comic','pixel','sticker'].includes(c.style))return veKieu(g,ten,pose,c.style);
  _ng(g,ten,pose);
};

// Mỗi nghề chỉ thay đồng phục và đạo cụ, dùng chung khung xương.
const NGHE_KT = [
 // mã, tên, nhóm, áo, màu áo, quần, điểm nhấn, mũ, chi tiết
 ['doctor','Bác sĩ','Y tế','blouse','ffffff','49768a','38a8a4','','steth'],
 ['nurse','Điều dưỡng','Y tế','nut','99ddda','f1fff9','24898d','nurse','id'],
 ['surgery','Bác sĩ phẫu thuật','Y tế','nut','248c88','176e71','a0efdc','scrub','mask'],
 ['medic','Cấp cứu','Y tế','linh','f2f6fa','17375c','ef5b35','cap','rescue'],
 ['police','Cảnh sát','An ninh & cứu hộ','linh','49754d','304b36','e9b637','peak','badge'],
 ['guard','Bảo vệ','An ninh & cứu hộ','linh','8fb8dc','243656','f3ca54','peak','shield'],
 ['fire','Lính cứu hỏa','An ninh & cứu hộ','linh','b52e25','333d55','ffdb35','hard','rescue'],
 ['army','Bộ đội','An ninh & cứu hộ','linh','596c3c','35432d','e5b943','army','belt'],
 ['builder','Thợ xây','Kỹ thuật','nut','ef792b','354862','ffda29','hard','safety'],
 ['engineer','Kỹ sư','Kỹ thuật','nut','496d9b','354258','f4f4ee','hard','id'],
 ['mechanic','Thợ máy','Kỹ thuật','tapde','45699b','243858','274570','cap','tools'],
 ['electric','Thợ điện','Kỹ thuật','linh','315387','223350','f99932','hard','bolt'],
 ['farmer','Nông dân','Nông nghiệp & dịch vụ','tau','8d5034','392e30','f2cb7a','non','scarf'],
 ['gardener','Người làm vườn','Nông nghiệp & dịch vụ','tapde','ebc275','536344','40734e','straw','leaf'],
 ['cook','Đầu bếp','Nông nghiệp & dịch vụ','nut','fffaf1','333441','bf2435','chef','chef'],
 ['baker','Thợ bánh','Nông nghiệp & dịch vụ','tapde','fff4de','ac7653','bf7358','chef','bread'],
 ['barista','Pha chế','Nông nghiệp & dịch vụ','tapde','f7e7ca','44302a','613d2c','','coffee'],
 ['waiter','Phục vụ','Nông nghiệp & dịch vụ','vestno','272731','1c202d','f2c450','','tag'],
 ['seller','Thu ngân','Nông nghiệp & dịch vụ','tapde','fbf4de','453937','b83247','cap','tag'],
 ['pilot','Phi công','Giao thông','vest','1b3053','14203b','f4c14c','peak','wings'],
 ['flight','Tiếp viên','Giao thông','dam','ab2846','81253b','f4d489','side','scarf'],
 ['delivery','Giao hàng','Giao thông','hoodie','f58024','2c3d56','f36d1d','bike','parcel'],
 ['driver','Tài xế','Giao thông','nut','b6d9e0','354359','376698','cap','id'],
 ['sailor','Thủy thủ','Giao thông','nut','ffffff','273451','243b74','sail','scarf'],
 ['teacher','Giáo viên','Văn phòng & giáo dục','nut','eed5aa','5a4551','905c42','','books'],
 ['student','Sinh viên','Văn phòng & giáo dục','hoodie','5267a0','263553','e3bb59','','bag'],
 ['office','Nhân viên văn phòng','Văn phòng & giáo dục','nut','e1edf7','394064','32559d','','id'],
 ['boss','Giám đốc','Văn phòng & giáo dục','vest','232739','1c2032','a33442','','pin'],
 ['law','Luật sư','Văn phòng & giáo dục','vest','23252f','1f2128','fdfbf2','','law'],
 ['artist','Họa sĩ','Nghệ thuật & truyền thông','tapde','e4b047','343755','f0e3bd','beret','paint'],
 ['photo','Nhiếp ảnh gia','Nghệ thuật & truyền thông','nut','555969','222932','ea9c41','','camera'],
 ['press','Phóng viên','Nghệ thuật & truyền thông','vest','426988','293952','eaab45','','press']
];
const ngheKT=new Map(NGHE_KT.map(r=>[r[0],r]));
function muNghe(g,c){
 const k=c.muNghe,h=c.vien;
 if(!k)return;
 const path=(d,f,w=6)=>duong(g,d,f,w);
 if(k==='chef'){
  path('M-101 -80L-107 -141C-185 -166 -116 -249 -61 -214C-39 -272 47 -269 65 -213C142 -245 170 -143 104 -139L98 -80Z','#fffdf6');
  path('M-102 -110Q0 -129 101 -110M-55 -124L-65 -179M0 -130V-189M55 -124L65 -179',null,4)
 }else if(k==='hard'||k==='army'||k==='bike'||k==='scrub'){
  const f=k==='army'||k==='scrub'?c.ao:h;
  path('M-139 -66Q-130 -199 0 -196Q130 -199 139 -66Z',f)
  if(k==='hard'){path('M-20 -97L-24 -191Q0 -206 24 -191L20 -97',f);path('M-151 -76Q0 -107 151 -76L156 -57Q0 -68 -156 -57Z',f)}
  if(k==='bike')path('M-143 -62L-131 25L-106 19L-100 -63M143 -62L131 25L106 19L100 -63',f)
  if(k==='army')elip(g,0,-114,19,19,h,4)
  if(k==='scrub')path('M-132 -78Q0 -97 132 -78',null,5)
 }else if(k==='non'){path('M-205 -72L0 -213L205 -72Q0 -38 -205 -72Z',h);path('M-132 -79L0 -205L134 -78M-58 -74L0 -204L58 -74',null,3)}
 else if(k==='straw'){elip(g,0,-77,178,27,'#f6cd78',6);path('M-107 -86L-87 -169Q0 -199 87 -169L107 -86Z','#f6cd78');path('M-100 -111H100L107 -85H-107Z','#a7583a')}
 else if(k==='beret'){path('M-126 -91Q-180 -153 -67 -184Q85 -236 134 -126L102 -86Z','#622f48');path('M-24 -190L-34 -213',null,12)}
 else if(k==='nurse'){path('M-80 -100L-84 -168Q0 -189 84 -168L80 -100Z','#fff');path('M-42 -132H42',null,7)}
 else if(k==='side'){path('M-112 -115L-88 -196L60 -149L35 -104Z',c.ao);path('M-96 -146L40 -112',null,4);elip(g,-54,-145,9,9,h,2)}
 else if(k==='sail'){path('M-112 -75L-135 -153Q0 -208 135 -153L112 -75Z','#fff');path('M-114 -112H114L111 -78H-111Z',h)}
 else{
  const f=k==='peak'?(c.nghe==='guard'?'#233952':c.ao):h;
  path(k==='peak'?'M-112 -76L-148 -146Q0 -216 148 -146L112 -76Z':'M-124 -70Q-106 -180 0 -180Q113 -180 124 -70Z',f)
  path('M-123 -79Q0 -92 110 -78L155 -58Q31 -46 -123 -60Z',k==='peak'?'#252735':f)
  if(k==='peak'){duong(g,'M-110 -89Q0 -99 110 -89',null,6,'#efc650');elip(g,0,-130,20,20,'#f3c652',5);elip(g,0,-130,9,9,'#9e3829')}
 }
}
function dauNghe(g,c){
 const k=c.dauNghe,h=c.vien;
 if(!k)return
 const line=(d,f,w=5)=>duong(g,d,null,w,f),box=(x,y,w,z,f)=>{g.fillStyle=f;g.fillRect(x,y,w,z);g.strokeStyle=DEN;g.lineWidth=3;g.strokeRect(x,y,w,z)};
 if(k==='steth'){line('M-32 -216Q-54 -138 -14 -140Q23 -140 7 -207M-14 -140Q-10 -80 33 -132','#183a4a',7);elip(g,32,-137,11,11,'#cadce1',4)}
 if(k==='id'||k==='press'||k==='law'){line('M-31 -211L4 -142L38 -211',k==='law'?'#eee':h,8);box(-13,-147,36,47,'#fff');box(-5,-139,20,14,h);line('M-6 -114H14','#26334a',4)}
 if(k==='badge'||k==='shield'||k==='wings'){box(-55,-199,27,10,h);box(28,-199,27,10,h);duong(g,'M19 -169H47V-151L33 -140L19 -151Z',h,3);if(k==='wings')line('M11 -171L31 -161L54 -171',h,6)}
 if(k==='rescue'||k==='safety'){line('M-65 -130H65M-65 -106H65',h,12);line('M-32 -210V-134M32 -210V-134',h,10)}
 if(k==='belt'){box(-68,-114,136,20,'#37271f');box(-12,-117,24,26,h)}
 if(k==='scarf'||k==='chef'){duong(g,'M-50 -217L0 -185L50 -217L15 -174L32 -123L0 -146L-7 -177Z',k==='chef'?'#c43239':h,4)}
 if(k==='chef')for(const y of [-159,-132,-105])for(const x of [-24,32])elip(g,x,y,4,4,DEN)
 if(k==='tools'){line('M-18 -114L21 -159M-17 -155L22 -113','#dae5ec',9);elip(g,20,-160,9,9,'#a9c2cc',2)}
 if(k==='bolt')duong(g,'M7 -182L-23 -139H-5L-13 -106L26 -154H8L20 -182Z','#ffe345',3)
 if(k==='leaf')duong(g,'M0 -116Q-33 -136 -22 -158Q7 -158 0 -116Q32 -131 26 -157Q-6 -151 0 -116Z','#aee88a',3)
 if(k==='bread')elip(g,3,-143,29,13,'#f9cd80',3,-.4)
 if(k==='coffee'){elip(g,23,-139,10,9,null,4);duong(g,'M-20 -150H21L15 -123H-14Z','#f4e9d2',3)}
 if(k==='tag'||k==='pin')box(15,-165,32,13,h)
 if(k==='parcel'){box(-18,-158,45,37,'#e0b672');line('M4 -158V-141','#fff1c7',7)}
 if(k==='camera'){line('M-40 -214L-19 -154M37 -214L19 -154',DEN,7);box(-33,-158,72,45,'#41404b');elip(g,3,-136,17,17,'#78b1c7',6);elip(g,0,-139,5,5,'#fff')}
 if(k==='books'||k==='bag'){line('M-50 -213L60 -105',k==='bag'?'#613b2a':h,13);box(12,-138,45,45,k==='bag'?'#a8643b':'#903c49');line('M19 -131H52','#fff1ce',6)}
 if(k==='paint')for(const [x,y,f] of [[-14,-157,'#df4a47'],[19,-145,'#3877d0'],[-4,-122,'#e7aa26']])elip(g,x,y,9,11,f)
}
