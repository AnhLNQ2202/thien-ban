/*
 * Thiên Bàn — assets/js/luan.js (LUAN)
 * Bộ dựng bài luận: LUAN.dungBai(laSo, batTu|null, quiz|null, opts) → Bai (JSON thuần), theo docs/SPEC.md §7.
 *
 * Nguyên tắc:
 *  - Bảy phần, 81 mục; mỗi mục có moc, tomTat, van (HTML <p>…</p>, có thể kèm danh sách) và visual (nếu có).
 *  - Nội dung lấy từ ND.* (nd/*.js); câu nối, câu neo, câu cá nhân hóa do bộ dựng tự ráp từ dữ kiện lá số.
 *  - Hạt giống chọn biến thể = băm(ngày giờ sinh + giới tính + mã mục): cùng lá số luôn ra cùng một bài.
 *  - Neo đúng sao thực có trên lá số; cung vô chính diệu → ND.vcd + mượn chính tinh cung xung chiếu (ghi rõ "mượn").
 *  - Không lặp nguyên văn một đoạn trong cùng bài (tập "đã dùng"); mọi tra cứu đều có dự phòng.
 *  - Escape HTML rồi mới đổi **…** → <strong>; quét sạch token {…} còn sót và các chuỗi cấm.
 * Chạy được cả trên trình duyệt (file://) lẫn Node (require).
 */
(function (g) {
  "use strict";
  var LUAN = g.LUAN = g.LUAN || {};
  LUAN.phienBan = "1.0.0";

  /* =====================================================================
     0. HẰNG SỐ
     ===================================================================== */
  var CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
  var CAN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
  var CUNG_KEYS = ["menh", "phu_mau", "phuc_duc", "dien_trach", "quan_loc", "no_boc", "thien_di", "tat_ach", "tai_bach", "tu_tuc", "phu_the", "huynh_de"];
  var CUNG_TEN = ["Mệnh", "Phụ Mẫu", "Phúc Đức", "Điền Trạch", "Quan Lộc", "Nô Bộc", "Thiên Di", "Tật Ách", "Tài Bạch", "Tử Tức", "Phu Thê", "Huynh Đệ"];
  var CT_THU_TU = ["tu_vi", "thien_co", "thai_duong", "vu_khuc", "thien_dong", "liem_trinh", "thien_phu", "thai_am", "tham_lang", "cu_mon", "thien_tuong", "thien_luong", "that_sat", "pha_quan"];
  var SANG_CHU = { "M": "miếu địa", "V": "vượng địa", "Đ": "đắc địa", "B": "bình hòa", "H": "hãm địa" };
  var HANH = ["Kim", "Mộc", "Thủy", "Hỏa", "Thổ"];

  // Thứ tự ưu tiên khi chọn phụ tinh nổi bật: tứ hóa > lục cát (+ Lộc, Mã) > lục sát > các sao quan trọng > còn lại.
  var UU_TIEN_PHU = ["hoa_loc", "hoa_quyen", "hoa_khoa", "hoa_ky",
    "ta_phu", "huu_bat", "van_xuong", "van_khuc", "thien_khoi", "thien_viet", "loc_ton", "thien_ma",
    "kinh_duong", "da_la", "hoa_tinh", "linh_tinh", "dia_khong", "dia_kiep",
    "dao_hoa", "hong_loan", "thien_hy", "thien_dieu", "thien_hinh", "thien_y", "long_tri", "phuong_cac",
    "tam_thai", "bat_toa", "an_quang", "thien_quy", "thien_khoc", "thien_hu", "co_than", "qua_tu",
    "thien_quan", "thien_phuc", "hoa_cai", "thien_tai", "thien_tho", "van_tinh", "kiep_sat", "thien_khong",
    "giai_than", "thien_giai", "dia_giai", "thien_duc", "nguyet_duc", "quoc_an", "thien_tru"];
  var TU_HOA_SAO = { hoa_loc: "loc", hoa_quyen: "quyen", hoa_khoa: "khoa", hoa_ky: "ky" };
  var LUC_SAT = ["kinh_duong", "da_la", "hoa_tinh", "linh_tinh", "dia_khong", "dia_kiep"];
  var CAT_TINH = ["hoa_loc", "hoa_quyen", "hoa_khoa", "ta_phu", "huu_bat", "van_xuong", "van_khuc", "thien_khoi", "thien_viet",
    "loc_ton", "thien_ma", "long_tri", "phuong_cac", "tam_thai", "bat_toa", "an_quang", "thien_quy"];
  var LINH_VUC = { menh: "menh", quan_loc: "quan", tai_bach: "tai", phu_the: "phu_the", tat_ach: "tat_ach" };

  // Mảng đời của từng cung (cụm ngắn, dùng trong câu ráp).
  var CUNG_MANG = {
    menh: "bản thân và cách bạn phản ứng", phu_mau: "cha mẹ, bề trên và giấy tờ",
    phuc_duc: "phúc phận, đời sống tinh thần và dòng họ", dien_trach: "nhà cửa và của để dành",
    quan_loc: "công việc và đường công danh", no_boc: "bạn bè, đồng nghiệp và người cộng sự",
    thien_di: "việc ra ngoài, đi xa và tiếng tăm", tat_ach: "sức khỏe và sức bền của cơ thể",
    tai_bach: "tiền bạc và cách bạn cầm giữ nó", tu_tuc: "con cái và những gì bạn ươm trồng",
    phu_the: "tình duyên và người bạn đời", huynh_de: "anh chị em và những người ngang hàng thân thiết"
  };

  // Nhóm tính chất của chính tinh thủ Mệnh (dùng cho các đoạn tự ráp).
  var NHOM_SAO = {
    tu_vi: "cam_lai", thien_phu: "cam_lai", thien_tuong: "cam_lai",
    that_sat: "xung_pha", pha_quan: "xung_pha", vu_khuc: "xung_pha",
    thien_co: "muu_tri", thien_luong: "muu_tri", cu_mon: "muu_tri",
    thai_duong: "toa_sang", tham_lang: "toa_sang", liem_trinh: "toa_sang",
    thien_dong: "em_diu", thai_am: "em_diu"
  };

  /* Danh sách 7 phần / 81 mục: [số, mã, tiêu đề, kiểu visual] (SPEC §7). */
  var PHAN = [
    { so: "I", ten: "Bản thể và cốt cách", tenPhu: "(GỐC RỄ)", tu: 1, den: 17, cung: "menh" },
    { so: "II", ten: "Sự nghiệp và vị thế", tenPhu: "(THÂN THẾ)", tu: 18, den: 31, cung: "quan_loc" },
    { so: "III", ten: "Tiền vào, tiền ra", tenPhu: "(TÀI LỘC)", tu: 32, den: 41, cung: "tai_bach" },
    { so: "IV", ten: "Tình duyên và gia đạo", tenPhu: "(NHÂN HÒA)", tu: 42, den: 53, cung: "phu_the" },
    { so: "V", ten: "Sức khỏe và nhịp sống", tenPhu: "(THÂN TÂM)", tu: 54, den: 62, cung: "tat_ach" },
    { so: "VI", ten: "Đại vận và lưu niên", tenPhu: "(THIÊN THỜI)", tu: 63, den: 73, cung: null },
    { so: "VII", ten: "Tổng luận và cải mệnh", tenPhu: "(ĐÚC KẾT)", tu: 74, den: 81, cung: "menh" }
  ];
  var DS_MUC = [
    [1, "tong_the", "Bức tranh tổng thể của lá số", "minilaso"],
    [2, "chinh_tinh_menh", "Chính tinh thủ Mệnh — phản xạ đầu tiên của bạn"],
    [3, "ngoai_hinh", "Dáng người và thần thái"],
    [4, "the_manh", "Thế mạnh cốt lõi"],
    [5, "goc_khuat", "Góc khuất tính cách"],
    [6, "nang_khieu", "Năng khiếu trời cho"],
    [7, "chi_huong", "Điều bạn thật sự muốn"],
    [8, "menh_cuc", "Mệnh và Cục: hai hành gặp nhau", "canbang"],
    [9, "cung_than", "Cung Thân — nơi nửa đời sau dồn sức"],
    [10, "menh_chu", "Mệnh chủ, Thân chủ và cung Lai nhân"],
    [11, "phuc_duc", "Phúc Đức — cái nền không nhìn thấy", "thecung"],
    [12, "trang_sinh", "Vòng Tràng sinh ở cung Mệnh"],
    [13, "tuan_triet", "Tuần, Triệt chặn ở đâu"],
    [14, "can_luong", "Cân lượng xương cốt", "thuoccan"],
    [15, "do_hiem", "Độ hiếm của lá số", "dohiem"],
    [16, "hoa_ky", "Hóa Kỵ — nỗi bận lòng dai dẳng", "tuhoa"],
    [17, "ba_manh_ba_giu", "Ba điểm mạnh, ba điểm cần giữ"],
    [18, "quan_loc", "Cung Quan Lộc của bạn", "thecung"],
    [19, "tam_hop", "Tam hợp Mệnh – Quan – Tài", "tamphuong"],
    [20, "nghe_hop", "Nhóm nghề nuôi được bạn"],
    [21, "nghe_tranh", "Nhóm việc rút sức bạn"],
    [22, "phong_cach", "Phong cách làm việc"],
    [23, "lam_chu", "Làm thuê hay làm chủ"],
    [24, "moi_truong", "Môi trường hợp với bạn"],
    [25, "no_boc", "Cấp trên, đồng nghiệp, người dưới", "thecung"],
    [26, "hoc_van", "Học vấn và đường công danh"],
    [27, "quy_nhan", "Quý nhân trên đường nghề"],
    [28, "thien_di", "Danh tiếng và cách người ngoài nhìn bạn", "thecung"],
    [29, "sai_cho", "Dấu hiệu bạn đang ở sai chỗ"],
    [30, "phat_quan", "Thời điểm nghề lên tay", "duongvan"],
    [31, "viec_nghe", "Ba việc nên làm với công việc từ bây giờ"],
    [32, "tai_bach", "Cung Tài Bạch của bạn", "thecung"],
    [33, "tien_vao", "Tiền đến bằng cửa nào"],
    [34, "tien_ra", "Tiền rời đi bằng cửa nào"],
    [35, "loc", "Lộc Tồn và Hóa Lộc trong lá số"],
    [36, "toc_do", "Tốc độ kiếm và khả năng giữ"],
    [37, "mao_hiem", "Có hợp mạo hiểm không"],
    [38, "dien_trach", "Điền Trạch — cái kho giữ của", "thecung"],
    [39, "an_cu", "Thời điểm thuận để an cư", "matran"],
    [40, "nguong_du", "Ngưỡng đủ của bạn"],
    [41, "viec_tien", "Ba việc nên làm với tiền từ bây giờ"],
    [42, "phu_the", "Cung Phu Thê của bạn", "thecung"],
    [43, "ban_doi", "Chân dung người bạn đời"],
    [44, "trong_tinh", "Bạn trong một mối quan hệ"],
    [45, "dao_hoa", "Đào hoa trong lá số"],
    [46, "vong_lap", "Vòng lặp xung đột hay gặp"],
    [47, "hon_nhan", "Hôn nhân bền nhờ đâu"],
    [48, "duyen_chin", "Bao giờ duyên chín", "matran"],
    [49, "tu_tuc", "Con cái và tổ ấm", "thecung"],
    [50, "phu_mau", "Cha mẹ và bề trên", "thecung"],
    [51, "huynh_de", "Anh chị em", "thecung"],
    [52, "ban_be", "Bạn bè và những người quanh mình"],
    [53, "viec_tinh", "Ba việc nên làm trong chuyện tình cảm"],
    [54, "tat_ach", "Cung Tật Ách của bạn", "thecung"],
    [55, "tang_phu", "Hệ tạng chịu tải trước", "nguhanh"],
    [56, "cam_xuc", "Cảm xúc và thân thể"],
    [57, "an_uong", "Ăn uống theo cơ địa"],
    [58, "van_dong", "Vận động hợp với bạn"],
    [59, "giac_ngu", "Giấc ngủ và nhịp sinh học"],
    [60, "va_cham", "Chỗ dễ va chạm, tai nạn"],
    [61, "hoi_phuc", "Khả năng tự hồi phục"],
    [62, "viec_suc", "Ba việc nên làm cho sức khỏe"],
    [63, "thoi_gian", "Thời gian trong Tử Vi vận hành thế nào"],
    [64, "ban_do_van", "Bản đồ các chặng đại vận", "duongvan"],
    [65, "chang_nay", "Chặng bạn đang đi", "doanvan"],
    [66, "chang_toi", "Chặng tới", "doanvan"],
    [67, "dinh_cao", "Đỉnh cao của đời bạn nằm ở đâu"],
    [68, "nam_nay", "Năm nay", "luunien"],
    [69, "nam_toi", "Năm tới", "luunien"],
    [70, "muoi_hai_thang", "Mười hai tháng năm nay", "nhiet"],
    [71, "tam_nam", "Tám năm tới, năm nào mở năm nào giữ", "luunien8"],
    [72, "viec_lon", "Năm nên cưới, năm nên mua, năm nên đổi việc", "matran"],
    [73, "tam_tai", "Tam tai và xung Thái Tuế"],
    [74, "tu_hoa_mach", "Tứ hóa nối thành một mạch", "tuhoa"],
    [75, "manh_mong", "Lá số mạnh ở đâu, mỏng ở đâu", "cancung"],
    [76, "doi_chieu_bt", "Đối chiếu Bát Tự — hai hệ, một người", "battu"],
    [77, "mau_huong", "Màu, hướng, giờ hợp mệnh"],
    [78, "nguoi_hop", "Đi với ai thì vượng"],
    [79, "giai_han", "Việc nên làm để giải hạn"],
    [80, "khong_quyet", "Điều lá số không quyết thay bạn"],
    [81, "cam_tay", "Một trang cầm tay", "camtay"]
  ];
  LUAN.DS_MUC = DS_MUC.map(function (x) { return { so: x[0], ma: x[1], tieuDe: x[2], visual: x[3] || null }; });
  LUAN.PHAN = PHAN.map(function (p) { return { so: p.so, ten: p.ten, tenPhu: p.tenPhu, tu: p.tu, den: p.den }; });

  /* =====================================================================
     1. TIỆN ÍCH CHUNG
     ===================================================================== */
  function str(x) { return typeof x === "string" ? x : ""; }
  function laSoHuuHan(x) { return typeof x === "number" && isFinite(x); }
  function so(x) {
    if (laSoHuuHan(x)) { return x; }
    if (typeof x === "string" && x.trim() !== "" && isFinite(+x)) { return +x; }
    return null;
  }
  function mang(x) { return Array.isArray(x) ? x : []; }
  function laDT(x) { return !!x && typeof x === "object" && !Array.isArray(x); }
  function lay(o, duong) {
    var a = duong.split("."), x = o;
    for (var i = 0; i < a.length; i++) { if (x == null) { return undefined; } x = x[a[i]]; }
    return x;
  }
  function kep(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function m12(x) { return ((x % 12) + 12) % 12; }

  // FNV-1a 32 bit: băm chuỗi → số nguyên không âm.
  function bam(s) {
    s = String(s);
    var h = 0x811c9dc5;
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = (h + ((h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24))) >>> 0;
    }
    return h >>> 0;
  }

  function noiDs(a) {
    a = a.filter(function (x) { return !!x; });
    if (!a.length) { return ""; }
    if (a.length === 1) { return a[0]; }
    return a.slice(0, -1).join(", ") + " và " + a[a.length - 1];
  }
  function hoaDau(s) {
    s = str(s);
    var m = /^([\s*“"(]*)(\S)/.exec(s);
    if (!m) { return s; }
    var i = m[1].length;
    return s.slice(0, i) + s.charAt(i).toUpperCase() + s.slice(i + 1);
  }
  function thuongDau(s) {
    s = str(s);
    var m = /^([\s*“"(]*)(\S)/.exec(s);
    if (!m) { return s; }
    var i = m[1].length;
    // Không hạ chữ hoa của tên riêng hai tiếng (vd. "Tử Vi") hay chữ viết tắt.
    var tu = s.slice(i).split(/\s+/);
    if (tu.length > 1 && /^[A-ZÀ-Ỹ]/.test(tu[1])) { return s; }
    return s.slice(0, i) + s.charAt(i).toLowerCase() + s.slice(i + 1);
  }
  function soVN(x, le) {
    var n = so(x);
    if (n == null) { return ""; }
    var k = Math.pow(10, le == null ? 1 : le);
    return String(Math.round(n * k) / k).replace(".", ",");
  }
  function khoaDoan(s) {
    return str(s).replace(/<[^>]+>/g, "").replace(/\*\*/g, "").replace(/\s+/g, " ").trim().toLowerCase();
  }
  var CAM = /undefined|\bnull\b|NaN|\[object/;

  // Xử lý token: {ten} {cung} {chi} {sao} {sang} {cuc} {napAm} {hanhMenh} {hanhCuc} {tuoi} {nam} {saoMenh}…
  // tk.dam[k] (nếu có) dùng cho dạng **{k}** để in đậm từng tên sao một.
  function dauCau(all, off) {
    var i = off - 1;
    while (i >= 0 && /[\s*“"(]/.test(all.charAt(i))) {
      if (all.charAt(i) === "\n") { return true; }
      i--;
    }
    return i < 0 || /[.!?:…]/.test(all.charAt(i));
  }
  function thayToken(s, tk) {
    s = str(s);
    if (!s || !tk) { return s; }
    var dam = tk.dam || {};
    s = s.replace(/\*\*\{([A-Za-z0-9_]+)\}\*\*/g, function (m0, k) {
      if (dam[k] != null && dam[k] !== "") { return dam[k]; }
      if (tk[k] != null && tk[k] !== "") { return "**" + tk[k] + "**"; }
      return m0;
    });
    s = s.replace(/\{([A-Za-z0-9_]+)\}/g, function (m0, k, off, all) {
      var v = tk[k];
      if (v == null || v === "" || typeof v === "object") { return m0; }
      v = String(v);
      if (dauCau(all, off)) { v = hoaDau(v); }
      return v;
    });
    return s;
  }
  function lamSach(s) {
    s = str(s);
    s = s.replace(/\*\*\s*\{[A-Za-z0-9_]+\}\s*\*\*/g, "");
    s = s.replace(/\{[A-Za-z0-9_]+\}/g, "");
    s = s.replace(/\r/g, "");
    s = s.replace(/[ \t ]+/g, " ");
    s = s.replace(/ +([,.;:!?)…])/g, "$1");
    s = s.replace(/\( +/g, "(").replace(/\(\s*\)/g, "");
    s = s.replace(/\*\*\s*\*\*/g, "");
    s = s.replace(/,\s*,/g, ",").replace(/\.\s*\./g, ".");
    s = s.replace(/ *\n */g, "\n").replace(/\n{3,}/g, "\n\n");
    return s.trim();
  }

  // HTML an toàn: escape trước, rồi mới đổi **…** → <strong>.
  function escHtml(s) { return str(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function mdDong(s) {
    return escHtml(s).replace(/\*\*([\s\S]+?)\*\*/g, "<strong>$1</strong>").replace(/\*\*/g, "").replace(/\s*\n+\s*/g, " ");
  }
  LUAN.escHtml = escHtml;
  LUAN.md = mdDong;

  /* =====================================================================
     2. SAO VÀ CUNG
     ===================================================================== */
  function bac(sang) {
    if (sang === "H") { return "ham"; }
    if (sang === "B") { return "binh"; }
    return "sang";
  }
  function tenSang(s) { return s ? (s.ten + (s.sang ? " (" + s.sang + ")" : "")) : ""; }
  function damSao(s) { return s ? "**" + tenSang(s) + "**" : ""; }
  function damTen(s) { return s ? "**" + s.ten + "**" : ""; }
  function thuTuCT(k) { var i = CT_THU_TU.indexOf(k); return i < 0 ? 99 : i; }
  function chinhTinhCua(cung) {
    return mang(cung && cung.chinhTinh).filter(laDT).slice().sort(function (a, b) { return thuTuCT(a.key) - thuTuCT(b.key); });
  }
  function phuCua(cung, loai) {
    var t = mang(cung && cung.saoTot).filter(laDT).map(function (s) { return { key: s.key, ten: s.ten, sang: s.sang || null, hanh: s.hanh, tot: true }; });
    var x = mang(cung && cung.saoXau).filter(laDT).map(function (s) { return { key: s.key, ten: s.ten, sang: s.sang || null, hanh: s.hanh, tot: false }; });
    if (loai === "tot") { return t; }
    if (loai === "xau") { return x; }
    return t.concat(x);
  }
  function hangPhu(k) { var i = UU_TIEN_PHU.indexOf(k); return i < 0 ? 500 : i; }
  // Phụ tinh nổi bật: tứ hóa > lục cát > lục sát > còn lại; giữ thứ tự gốc khi cùng hạng.
  function phuNoiBat(cung, loai, n, boHoa) {
    var a = phuCua(cung, loai).map(function (s, i) { s._i = i; return s; });
    if (boHoa) { a = a.filter(function (s) { return !TU_HOA_SAO[s.key]; }); }
    a.sort(function (x, y) { return (hangPhu(x.key) - hangPhu(y.key)) || (x._i - y._i); });
    return a.slice(0, n == null ? 4 : n);
  }

  /* =====================================================================
     3. NGỮ CẢNH DỰNG BÀI
     ===================================================================== */
  function NguCanh(laSo, batTu, quiz, opts) {
    var ctx = this;
    ctx.laSo = laSo;
    ctx.batTu = laDT(batTu) && laDT(batTu.tru) ? batTu : null;
    ctx.quiz = laDT(quiz) ? quiz : {};
    ctx.opts = laDT(opts) ? opts : {};
    ctx.ND = g.ND || {};
    ctx.TV = g.TV || {};
    ctx.TK = laDT(g.TK) ? g.TK : null;
    ctx.CFG = g.CONFIG || {};
    var I = laDT(laSo.input) ? laSo.input : {};
    ctx.namXem = so(ctx.opts.namXem) || so(laSo.namXem) || so(I.namXem) || new Date().getFullYear();
    ctx.namAm = so(lay(laSo, "am.nam")) || so(lay(laSo, "duong.nam")) || ctx.namXem;
    ctx.tuoi = ctx.namXem - ctx.namAm + 1;
    var ten = str(ctx.opts.ten).trim() || str(I.ten).trim();
    ctx.coTen = !!ten && ten.toLowerCase() !== "bạn";
    ctx.ten = ctx.coTen ? ten : "bạn";
    var d = laSo.duong || {};
    ctx.hat = [d.ngay, d.thang, d.nam, laSo.gioChi, I.gio, I.phut, I.gioiTinh || "", I.lich || "", laSo.gioUocLuong ? "u" : ""].join("-");
    ctx.daDung = {};
    ctx.nguon = {};
    ctx.cauDung = {};
    ctx.C = [];
    ctx.K = {};
    mang(laSo.cung).forEach(function (c) { if (laDT(c)) { ctx.C[m12(c.chi)] = c; ctx.K[c.key] = c; } });
    ctx.menh = ctx.K.menh || ctx.C[m12(laSo.menhChi || 0)];
    ctx.than = ctx.C[m12(so(laSo.thanChi) != null ? laSo.thanChi : ctx.menh.chi)] || ctx.menh;
    ctx.hanhMenh = str(lay(laSo, "napAm.hanh")) || "Thổ";
    ctx.hanhCuc = str(lay(laSo, "cuc.hanh")) || ctx.hanhMenh;
    ctx.luuDem = {};
    // Đại vận hiện tại và kế tiếp theo tuổi ở năm xem.
    var dv = mang(laSo.daiVanList).filter(laDT);
    ctx.dvList = dv;
    ctx.dvIdx = -1;
    for (var i = 0; i < dv.length; i++) { if (ctx.tuoi >= dv[i].tuTuoi && ctx.tuoi <= dv[i].denTuoi) { ctx.dvIdx = i; break; } }
    ctx.dvChuaVao = false;
    if (ctx.dvIdx < 0 && dv.length) {
      if (ctx.tuoi < dv[0].tuTuoi) { ctx.dvIdx = 0; ctx.dvChuaVao = true; } else { ctx.dvIdx = dv.length - 1; }
    }
    ctx.dv = ctx.dvIdx >= 0 ? dv[ctx.dvIdx] : null;
    ctx.dvToi = (ctx.dvIdx >= 0 && ctx.dvIdx + 1 < dv.length) ? dv[ctx.dvIdx + 1] : null;
    // Token gốc.
    ctx.tkGoc = {
      ten: ctx.ten,
      cuc: str(lay(laSo, "cuc.ten")),
      napAm: str(lay(laSo, "napAm.ten")),
      hanhMenh: ctx.hanhMenh,
      hanhCuc: ctx.hanhCuc,
      tuoi: String(ctx.tuoi),
      nam: String(ctx.namXem)
    };
    var dam = {};
    [["saoMenh", "menh"], ["saoQuan", "quan_loc"], ["saoTai", "tai_bach"], ["saoPhuThe", "phu_the"], ["saoTat", "tat_ach"]].forEach(function (p) {
      var c = ctx.K[p[1]];
      // Hai chính tinh đồng cung nối bằng "cùng": các câu mẫu thường đã có sẵn chữ "và" ngay sau token.
      ctx.tkGoc[p[0]] = c ? ctx.chuSao(c, false).replace(" và ", " cùng ") : "";
      dam[p[0]] = c ? ctx.chuSao(c, true).replace(" và ", " cùng ") : "";
    });
    ctx.tkGoc.dam = dam;
  }
  var NC = NguCanh.prototype;
  // Từ khóa của chính tinh có lẫn nhãn phân loại (tướng tinh, tài tinh…) và danh từ chỉ người, vật:
  // các từ ấy không dùng được trong câu kiểu “nét …”, nên lọc ra.
  var KHONG_LA_NET = /(^| )tinh$|^(người cha|mẹ và nữ giới|điền trạch|đào hoa|thứ đào hoa|thị phi|kho tàng|thành bại nhanh|danh tiếng)$/;

  NC.cungTai = function (chi) { return this.C[m12(chi)] || null; };
  NC.xungCua = function (cung) { return this.cungTai(cung.chi + 6); };
  NC.tamPhuongChi = function (chi) { return [m12(chi), m12(chi + 4), m12(chi + 8), m12(chi + 6)]; };
  NC.viTri = function (key) {
    var ls = this.laSo;
    if (typeof ls.viTri === "function") {
      try { var v = ls.viTri(key); if (so(v) != null && v >= 0) { return v; } } catch (e) { /* bỏ qua */ }
    }
    for (var c = 0; c < 12; c++) {
      var cu = this.C[c];
      if (!cu) { continue; }
      var co = mang(cu.chinhTinh).concat(mang(cu.saoTot), mang(cu.saoXau)).some(function (s) { return s && s.key === key; });
      if (co || (cu.trangSinh && cu.trangSinh.key === key)) { return c; }
    }
    return -1;
  };
  NC.saoTrenLaSo = function (key) {
    var c = this.viTri(key);
    if (c < 0) { return null; }
    var cu = this.C[c];
    var a = mang(cu.chinhTinh).concat(mang(cu.saoTot), mang(cu.saoXau));
    for (var i = 0; i < a.length; i++) { if (a[i] && a[i].key === key) { return { key: key, ten: a[i].ten, sang: a[i].sang || null, cung: cu }; } }
    return null;
  };
  // Chính tinh dùng để đọc một cung: của chính nó, hoặc mượn từ cung xung chiếu nếu vô chính diệu.
  NC.chinhCua = function (cung) {
    var ds = chinhTinhCua(cung);
    if (ds.length) { return { ds: ds, muon: false, cungMuon: null }; }
    var x = this.xungCua(cung);
    var dx = chinhTinhCua(x);
    if (dx.length) { return { ds: dx, muon: true, cungMuon: x }; }
    return { ds: [], muon: false, cungMuon: null, trong: true };
  };
  // Chuỗi gọi tên sao của một cung: "**Tham Lang (H)**", hoặc "thế vô chính diệu (mượn **X** từ cung Y)".
  NC.chuSao = function (cung, coDam) {
    var ch = this.chinhCua(cung);
    var f = coDam ? damSao : tenSang;
    if (!ch.ds.length) { return "thế vô chính diệu"; }
    var t = noiDs(ch.ds.map(f));
    if (ch.muon) { return "thế vô chính diệu (mượn " + t + " từ cung " + ch.cungMuon.ten + ")"; }
    return t;
  };
  NC.saoNgan = function (cung) {
    var ds = chinhTinhCua(cung);
    return ds.length ? noiDs(ds.map(damSao)) : "vô chính diệu";
  };
  // Dạng đầy đủ có động từ: "có **X**" / "không có chính tinh nên mượn **X** từ cung Y đối diện" / "không có chính tinh".
  NC.coSaoDu = function (cung) {
    var ch = this.chinhCua(cung);
    if (!ch.ds.length) { return "không có chính tinh"; }
    var t = noiDs(ch.ds.map(damSao));
    return ch.muon ? "không có chính tinh nên mượn " + t + " từ cung " + ch.cungMuon.ten + " đối diện" : "có " + t;
  };
  // Dạng có động từ, dùng trong câu ráp: "có **Tham Lang (H)**" / "không có chính tinh".
  NC.coSao = function (cung) {
    var ds = chinhTinhCua(cung);
    return ds.length ? "có " + noiDs(ds.map(damSao)) : "không có chính tinh";
  };
  NC.mang = function (key) { return CUNG_MANG[key] || "mảng đời này"; };
  NC.luu = function (nam) {
    if (Object.prototype.hasOwnProperty.call(this.luuDem, nam)) { return this.luuDem[nam]; }
    var r = null;
    try { if (typeof this.laSo.luu === "function") { r = this.laSo.luu(nam); } } catch (e) { r = null; }
    if (!laDT(r)) { r = null; }
    this.luuDem[nam] = r;
    return r;
  };
  NC.thangHan = function (nam) {
    try { if (typeof this.laSo.thangHan === "function") { var a = this.laSo.thangHan(nam); return mang(a).filter(laDT); } } catch (e) { /* bỏ qua */ }
    return [];
  };
  NC.nhan = function (d) {
    var TV = this.TV;
    if (typeof TV.nhanDiem === "function") { try { var n = TV.nhanDiem(d); if (str(n)) { return n; } } catch (e) { /* dự phòng */ } }
    if (d >= 71) { return "thuận rõ"; }
    if (d >= 57) { return "nghiêng thuận"; }
    if (d >= 50) { return "cân bằng"; }
    if (d >= 36) { return "có lực cản"; }
    return "lực cản lớn";
  };
  NC.ct = function (key) { return lay(this.ND, "chinhTinh." + key) || null; };
  NC.pt = function (key) { return lay(this.ND, "phuTinh." + key) || null; };
  NC.tuKhoa = function (cung, i) {
    var ch = this.chinhCua(cung);
    var tk = [];
    ch.ds.forEach(function (s) {
      var nd = g.ND && g.ND.chinhTinh && g.ND.chinhTinh[s.key];
      mang(nd && nd.tuKhoa).forEach(function (x) { if (str(x) && tk.indexOf(x) < 0 && !KHONG_LA_NET.test(x)) { tk.push(x); } });
    });
    if (!tk.length) { tk = ["linh hoạt", "dễ thích nghi", "nhạy với hoàn cảnh"]; }
    return i == null ? tk : (tk[i % tk.length] || tk[0]);
  };
  NC.nhomMenh = function () {
    var ch = this.chinhCua(this.menh);
    if (!ch.ds.length) { return "linh_hoat"; }
    if (ch.muon) { return "linh_hoat"; }
    return NHOM_SAO[ch.ds[0].key] || "linh_hoat";
  };
  NC.xuLy = function (s, tk) {
    s = str(s);
    if (!s) { return ""; }
    var t = {};
    var k;
    for (k in this.tkGoc) { if (Object.prototype.hasOwnProperty.call(this.tkGoc, k)) { t[k] = this.tkGoc[k]; } }
    if (tk) {
      for (k in tk) {
        if (!Object.prototype.hasOwnProperty.call(tk, k)) { continue; }
        if (k === "dam") { var d = {}, j; for (j in t.dam) { d[j] = t.dam[j]; } for (j in tk.dam) { d[j] = tk.dam[j]; } t.dam = d; }
        else { t[k] = tk[k]; }
      }
    }
    return lamSach(thayToken(s, t));
  };
  // Một câu chưa dùng trong danh sách (để các câu nhãn điểm không lặp lại y nguyên).
  NC.cauMoi = function (ds, khoa) {
    ds = mang(ds).filter(function (x) { return !!str(x); });
    if (!ds.length) { return ""; }
    var h = bam(this.hat + "|" + khoa);
    for (var i = 0; i < ds.length; i++) {
      var c = ds[(h + i) % ds.length];
      if (!this.cauDung[c]) { this.cauDung[c] = 1; return c; }
    }
    return "";
  };

  /* =====================================================================
     4. MỤC: bộ gom đoạn văn
     ===================================================================== */
  function Muc(ctx, so, ma, tieuDe, kieuVisual) {
    this.ctx = ctx;
    this.so = so;
    this.ma = ma;
    this.tieuDe = tieuDe;
    this.kieuVisual = kieuVisual || null;
    this.doan = [];          // mỗi phần tử: chuỗi markdown, hoặc {ds:[…], kieu:"ol"|"ul", tieuDe}
    this.moc = "";
    this.tomTat = "";
    this.visual = null;
    this.cung = null;        // cung chính của mục (dùng cho tomTat)
    this.tkTT = null;        // token riêng cho tomTat
    this.hoiTT = true;       // có thêm câu "hội cùng …" vào tomTat
  }
  var MP = Muc.prototype;
  MP.hat = function (k) { return bam(this.ctx.hat + "|" + this.ma + "|" + (k || "")); };
  MP.chon = function (arr, k) {
    arr = mang(arr).filter(function (x) { return !!str(x); });
    if (!arr.length) { return ""; }
    return arr[this.hat(k) % arr.length];
  };
  // Thêm một (hoặc nhiều, tách bởi dòng trống) đoạn; bỏ đoạn trùng nguyên văn trong cả bài.
  MP.them = function (s, tk, nguon) {
    var ctx = this.ctx;
    if (nguon && ctx.nguon[nguon]) { return false; }
    s = ctx.xuLy(s, tk);
    if (!s) { return false; }
    var co = false, self = this;
    s.split(/\n\s*\n/).forEach(function (p) {
      p = p.trim();
      if (!p || CAM.test(p)) { return; }
      var k = khoaDoan(p);
      if (k.length < 12 || ctx.daDung[k]) { return; }
      ctx.daDung[k] = 1;
      self.doan.push(p);
      co = true;
    });
    if (co && nguon) { ctx.nguon[nguon] = 1; }
    return co;
  };
  // Danh sách (việc nên làm, nhóm nghề…): mỗi dòng cũng không được trùng trong bài.
  MP.themDs = function (ds, kieu, tieuDe, tk) {
    var ctx = this.ctx, a = [];
    mang(ds).forEach(function (x) {
      x = ctx.xuLy(x, tk);
      if (!x || CAM.test(x)) { return; }
      var k = khoaDoan(x);
      if (ctx.daDung[k]) { return; }
      ctx.daDung[k] = 1;
      a.push(x);
    });
    if (!a.length) { return false; }
    var td = tieuDe ? ctx.xuLy(tieuDe, tk) : "";
    this.doan.push({ ds: a, kieu: kieu === "ul" ? "ul" : "ol", tieuDe: td });
    return true;
  };
  MP.mo = function () {
    var a = mang(lay(this.ctx.ND, "moBai." + this.ma)).filter(function (x) { return !!str(x); });
    if (!a.length) { return false; }
    var h = this.hat("mo");
    for (var i = 0; i < a.length; i++) { if (this.them(a[(h + i) % a.length])) { return true; } }
    return false;
  };
  MP.ket = function () {
    var a = mang(lay(this.ctx.ND, "ketMuc." + this.ma)).filter(function (x) { return !!str(x); });
    if (!a.length) { return false; }
    var h = this.hat("ket");
    for (var i = 0; i < a.length; i++) { if (this.them(a[(h + i) % a.length])) { return true; } }
    return false;
  };
  MP.doDai = function () {
    var n = 0;
    this.doan.forEach(function (d) {
      if (typeof d === "string") { n += d.replace(/\*\*/g, "").length; }
      else { n += (d.tieuDe || "").length; d.ds.forEach(function (x) { n += x.replace(/\*\*/g, "").length; }); }
    });
    return n;
  };
  MP.html = function () {
    return this.doan.map(function (d) {
      if (typeof d === "string") { return "<p>" + mdDong(d) + "</p>"; }
      var t = d.kieu === "ul" ? "ul" : "ol";
      return (d.tieuDe ? "<p class=\"lb-ds-td\"><strong>" + mdDong(d.tieuDe.replace(/\*\*/g, "")) + "</strong></p>" : "") +
        "<" + t + " class=\"lb-ds\">" + d.ds.map(function (x) { return "<li>" + mdDong(x) + "</li>"; }).join("") + "</" + t + ">";
    }).join("");
  };

  /* =====================================================================
     5. KHỐI ĐOẠN DÙNG CHUNG
     ===================================================================== */
  // Lấy trường nội dung của chính tinh theo độ sáng (sang/ham; bình hòa dùng sang).
  function ctText(ctx, sao, field) {
    var nd = ctx.ct(sao.key);
    if (!nd) { return ""; }
    var v = nd[field];
    if (typeof v === "string") { return v; }
    if (laDT(v)) { return str(bac(sao.sang) === "ham" ? v.ham : v.sang) || str(v.sang) || str(v.ham); }
    return "";
  }
  function raoBinh(m, sao) {
    if (bac(sao.sang) !== "binh") { return ""; }
    return " " + m.chon([
      "Vì " + damSao(sao) + " đứng ở thế bình hòa, những nét trên hiện ra vừa phải: có đủ, nhưng cần môi trường hợp mới bộc lộ hết.",
      "Lưu ý là " + damSao(sao) + " của bạn ở thế bình hòa, nên đọc các điều trên ở mức nhẹ hơn một bậc.",
      "Sao ở thế bình hòa, không sáng hẳn cũng không tối hẳn, nên các nét này thường lộ dần theo tuổi và theo nơi bạn đứng."
    ], "rao|" + sao.key);
  }
  function noiSaoHai(m, s2) {
    var nd = m.ctx.ct(s2.key);
    var tk = mang(nd && nd.tuKhoa);
    var t1 = str(tk[0]) || "nét riêng", t2 = str(tk[1]) || str(tk[2]) || "chiều sâu";
    var bt = str(nd && nd.bieuTuong);
    return " " + m.chon([
      "Đồng cung còn có " + damSao(s2) + (bt ? ", sao mang hình ảnh " + bt : "") + "; nó pha thêm vào bức tranh này các nét " + t1 + " và " + t2 + ".",
      "Bên cạnh đó, " + damSao(s2) + " cùng ngồi trong cung góp thêm chất " + t1 + ", " + t2 + ", nên hai sao vừa đỡ nhau vừa kéo nhau theo hai hướng.",
      "Cũng đừng quên " + damSao(s2) + " đồng cung: chất " + t1 + " của nó làm phần " + t2 + " trong bạn rõ hơn, nhất là khi hoàn cảnh đòi hỏi."
    ], "hai|" + s2.key);
  }

  var DIEM_THAY = {
    "thuận rõ": ["Sao tốt chiếm thế áp đảo, nên đây là chỗ bạn có thể mạnh dạn dựa vào.",
      "Lực đỡ ở đây dày, giống một khúc sông nước sâu và êm, thuyền đi nhẹ.",
      "Phần trợ lực vượt hẳn phần gây cản, nên công bỏ vào mảng này thường sớm thấy kết quả."],
    "nghiêng thuận": ["Cán cân lệch về phía thuận, đủ để bạn yên tâm bước tới nhưng vẫn nên nhìn đường.",
      "Phần đỡ nhỉnh hơn phần cản, như trời nắng nhẹ còn lác đác vài cụm mây.",
      "Mảng này có chỗ dựa, chỉ cần đừng chủ quan với vài viên đá nhỏ trên đường."],
    "cân bằng": ["Sao tốt và sao xấu kéo ngang nhau, nên cách bạn hành xử sẽ quyết định cán cân nghiêng về đâu.",
      "Hai phía đỡ và cản ngang tay, đây là chỗ lựa chọn của bạn có sức nặng nhất.",
      "Ở thế cân, mảng này không tự tốt lên hay tự xấu đi; nó đi theo những gì bạn chăm cho nó."],
    "có lực cản": ["Phần cản nhỉnh hơn phần đỡ: không phải chỗ xấu, chỉ là chỗ nên đi chậm và chuẩn bị kỹ hơn.",
      "Đường ở đây có vài đoạn lắm đá; đi chậm, nhìn kỹ thì vẫn qua được.",
      "Mảng này đòi bạn bỏ công nhiều hơn người khác một chút, đổi lại những gì giữ được thường chắc."],
    "lực cản lớn": ["Đây là chỗ chịu nhiều sức ép, nên đọc như lời nhắc tìm điểm tựa sớm, không phải lời phán.",
      "Sức ép ở đây dày hơn mức thường; điều cần là gia cố từ sớm và đừng gánh một mình.",
      "Mảng này là chỗ mỏng nhất cần che chắn; biết trước để chuẩn bị là đã nhẹ đi một nửa."]
  };
  function cauDiem(ctx, nhan) {
    var goc = str(lay(ctx.ND, "diemNhan") && ctx.ND.diemNhan[nhan]);
    if (goc && !ctx.cauDung[goc]) { ctx.cauDung[goc] = 1; return goc; }
    return ctx.cauMoi(DIEM_THAY[nhan] || DIEM_THAY["cân bằng"], "diem|" + nhan) || goc;
  }

  // Đoạn neo: cung + chi + can chi + chính tinh (in đậm, có độ sáng) + phụ tinh nổi bật + điểm.
  function neoCung(m, cung, opt) {
    opt = opt || {};
    var ctx = m.ctx;
    var ch = ctx.chinhCua(cung);
    var chu = str(lay(ctx.ND, "cung." + cung.key + ".chu"));
    var tenC = "cung " + cung.ten + (chu && !opt.boChu ? " (" + chu + ")" : "");
    var dau = m.chon([
      "Nhìn vào lá số của bạn, " + tenC + " an tại " + cung.chiTen,
      "Trên lá số của bạn, " + tenC + " đóng ở " + cung.chiTen,
      "Lá số của bạn đặt " + tenC + " tại " + cung.chiTen
    ], "neo|" + cung.key);
    if (cung.canTen) { dau += " (" + cung.canTen + " " + cung.chiTen + (cung.hanhCung ? ", hành cung " + cung.hanhCung : "") + ")"; }
    var ct;
    if (!ch.muon && ch.ds.length) {
      ct = ch.ds.length > 1 ? ", với hai chính tinh " + noiDs(ch.ds.map(damSao)) + " cùng tọa thủ" : ", với chính tinh " + damSao(ch.ds[0]) + " tọa thủ";
    } else if (ch.muon) {
      ct = ". Cung này vô chính diệu, tức không có sao nào trong mười bốn chính tinh tọa thủ, nên ta mượn " + noiDs(ch.ds.map(damSao)) + " từ cung " + ch.cungMuon.ten + " đối diện để đọc";
    } else {
      ct = ". Cung này vô chính diệu, cung đối diện cũng trống chính tinh, nên phải dựa hẳn vào phụ tinh và tam phương";
    }
    var tot = phuNoiBat(cung, "tot", 4), xau = phuNoiBat(cung, "xau", 3);
    var hoi = tot.length ? m.chon(["; hội cùng ", "; đi kèm có ", "; quanh đó có "], "hoi|" + cung.key) + noiDs(tot.map(damSao)) : "";
    var sat = xau.length ? (tot.length ? ", còn bên phía sao xấu có " : "; bên phía sao xấu có ") + noiDs(xau.map(damSao)) : "";
    var c1 = dau + ct + hoi + sat + ".";
    var c2 = " Điểm cung là " + cung.diem + ", thuộc nhóm “" + cung.nhanDiem + "”: " + cauDiem(ctx, cung.nhanDiem);
    var c3 = cung.triet ? " Cung này còn nằm dưới **Triệt** án ngữ." : (cung.tuan ? " Cung này còn bị **Tuần** án ngữ." : "");
    var c4 = (cung.laThan && cung.key !== "menh") ? " Đây cũng là nơi cung Thân đóng, nên mảng đời này càng về sau càng nặng ký." : "";
    return m.them(c1 + c2 + c3 + c4, { cung: cung.ten });
  }

  // Đoạn chính tinh cho một lĩnh vực (field) tại một cung; xử lý cặp sao và vô chính diệu.
  var CAP_FIELD = { menh: "menh", quan: "quan", tai: "tai", phu_the: "phu_the" };
  function doanChinhTinh(m, cung, field, opt) {
    opt = opt || {};
    var ctx = m.ctx, ch = ctx.chinhCua(cung);
    var tk = { cung: cung.ten, chi: cung.chiTen };
    if (!ch.ds.length) {
      m.them(lay(ctx.ND, "vcd." + cung.key), tk, "vcd|" + cung.key);
      m.them(ctx.ND.vcdChung, tk, "vcdChung");
      return false;
    }
    var s1 = ch.ds[0];
    tk.sang = SANG_CHU[s1.sang] || "";
    if (ch.muon) {
      m.them(lay(ctx.ND, "vcd." + cung.key), tk, "vcd|" + cung.key);
      var tm = ctText(ctx, s1, field);
      if (tm) {
        var dauM = "Vì cung " + cung.ten + " mượn " + noiDs(ch.ds.map(damSao)) + " từ cung " + ch.cungMuon.ten + " đối diện, đoạn dưới đây đọc theo sao mượn và nên hiểu ở mức nhẹ hơn một bậc. ";
        m.them(dauM + tm, tk, "ct|" + s1.key + "|" + field);
      }
      return true;
    }
    if (ch.ds.length >= 2) {
      var kc = ch.ds[0].key + "+" + ch.ds[1].key;
      var cap = lay(ctx.ND, "capChinhTinh." + kc);
      if (laDT(cap)) {
        if (!opt.boCapY) { m.them(cap.y, tk, "cap|" + kc + "|y"); }
        var cf = CAP_FIELD[field];
        if (cf && str(cap[cf]) && !ctx.nguon["cap|" + kc + "|" + cf]) {
          m.them("Riêng ở cung " + cung.ten + ", bộ **" + (str(cap.ten) || (ch.ds[0].ten + " " + ch.ds[1].ten)) + "** cho thấy: " + thuongDau(cap[cf]), tk, "cap|" + kc + "|" + cf);
        }
      }
    }
    var t1 = ctText(ctx, s1, field);
    if (!t1) { return false; }
    var duoi = raoBinh(m, s1) + (ch.ds.length > 1 ? noiSaoHai(m, ch.ds[1]) : "");
    return m.them(t1 + duoi, tk, "ct|" + s1.key + "|" + field);
  }

  // Một khía cạnh của chính tinh (ngoại hình, thế mạnh…) đọc từ cung cho trước, thường là Mệnh.
  function doanKhiaCanh(m, cung, field, opt) {
    opt = opt || {};
    var ctx = m.ctx, ch = ctx.chinhCua(cung);
    if (!ch.ds.length) { return false; }
    var s1 = ch.ds[0];
    var t = ctText(ctx, s1, field);
    if (!t) { return false; }
    var dau = "";
    if (ch.muon) {
      dau = "Vì cung " + cung.ten + " vô chính diệu, nét này đọc qua " + noiDs(ch.ds.map(damSao)) + " mượn từ cung " + ch.cungMuon.ten + ", nên chỉ là nét phảng phất, đậm nhạt tùy hoàn cảnh. ";
    }
    var duoi = raoBinh(m, s1) + ((ch.ds.length > 1 && !ch.muon && !opt.boHai) ? noiSaoHai(m, ch.ds[1]) : "");
    return m.them(dau + t + duoi, { cung: cung.ten, chi: cung.chiTen, sang: SANG_CHU[s1.sang] || "" }, "ct|" + s1.key + "|" + field);
  }

  // Tứ hóa năm sinh rơi vào cung.
  function doanTuHoa(m, cung) {
    var ctx = m.ctx, co = false;
    mang(cung.hoa).forEach(function (h) {
      var t = lay(ctx.ND, "tuHoaCung." + h + "." + cung.key);
      if (t && m.them(t, { cung: cung.ten }, "thc|" + h + "|" + cung.key)) { co = true; return; }
      var hk = "hoa_" + h, nd = ctx.pt(hk);
      if (!nd) { return; }
      var f = LINH_VUC[cung.key];
      var dung = f && str(nd[f]) ? f : "chung";
      if (m.them(ganTenSao(nd[dung], str(nd.ten)), { cung: cung.ten }, "pt|" + hk + "|" + (dung === "chung" ? "chung|" + cung.chi : dung))) { co = true; }
    });
    return co;
  }

  function doanTuanTriet(m, cung) {
    var ctx = m.ctx, co = false;
    [["triet", cung.triet], ["tuan", cung.tuan]].forEach(function (p) {
      if (!p[1]) { return; }
      var nd = ctx.ND[p[0]];
      if (!laDT(nd)) { return; }
      var t = cung.key === "menh" && str(nd.menh) ? nd.menh : nd.chung;
      if (m.them(t, { cung: cung.ten }, p[0] + "|" + cung.key)) { co = true; }
    });
    return co;
  }

  // Nhiều đoạn phụ tinh viết gọn kiểu "Ở cung X, sao …" mà không nêu tên: chèn tên sao để đoạn đứng riêng vẫn rõ nghĩa.
  function ganTenSao(t, ten) {
    t = str(t);
    if (!t || !ten || t.indexOf(ten) >= 0) { return t; }
    if (/^Ở cung [^,]+, sao /.test(t)) { return t.replace(/^(Ở cung [^,]+, )sao /, "$1**" + ten + "** "); }
    if (/^Ở cung [^,]+, đây là sao /.test(t)) { return t.replace(/^(Ở cung [^,]+, )đây là sao /, "$1**" + ten + "** là sao "); }
    if (/^Ở cung [^,]+, /.test(t)) { return t.replace(/^Ở cung ([^,]+), /, "Với **" + ten + "** ở cung $1, "); }
    if (/có sao này/.test(t)) { return t.replace(/có sao này/, "có **" + ten + "**"); }
    return "**" + ten + "**: " + thuongDau(t);
  }

  // Đoạn phụ tinh: chọn 2–4 sao nổi bật có mặt, lấy trường theo lĩnh vực (hoặc "chung").
  function doanPhuTinh(m, cung, field, opt) {
    opt = opt || {};
    var ctx = m.ctx;
    var ds = phuNoiBat(cung, opt.loai || "all", 12, opt.boHoa !== false);
    var chon = [], texts = [];
    for (var i = 0; i < ds.length && chon.length < (opt.toiDa || 4); i++) {
      var s = ds[i], nd = ctx.pt(s.key);
      if (!nd) { continue; }
      var f = (field && str(nd[field])) ? field : "chung";
      var src = "pt|" + s.key + "|" + (f === "chung" ? "chung|" + cung.chi : f);
      if (ctx.nguon[src]) {
        if (f !== "chung" && str(nd.chung) && !ctx.nguon["pt|" + s.key + "|chung|" + cung.chi]) { f = "chung"; src = "pt|" + s.key + "|chung|" + cung.chi; }
        else { continue; }
      }
      var t = ctx.xuLy(ganTenSao(nd[f], s.ten), { cung: cung.ten });
      if (!t || ctx.daDung[khoaDoan(t)]) { continue; }
      chon.push(s);
      texts.push({ t: t, src: src });
    }
    if (!chon.length) { return false; }
    var ten = noiDs(chon.map(damSao));
    var lead = chon.length === 1
      ? m.chon(["Trong cung " + cung.ten + " còn có " + ten + ", một phụ tinh đáng để ý.", "Phụ tinh đáng nhắc trong cung " + cung.ten + " là " + ten + "."], "phuLead1|" + cung.key)
      : m.chon([
        "Quanh chính tinh, cung " + cung.ten + " còn có " + ten + ".",
        "Không thể bỏ qua các phụ tinh đi kèm trong cung " + cung.ten + ": " + ten + ".",
        "Phụ tinh trong cung " + cung.ten + " cũng góp tiếng, nổi bật là " + ten + "."
      ], "phuLead|" + cung.key);
    var p1 = lead, p2 = "";
    texts.forEach(function (x, j) {
      if (j === 0 || (p1.length + x.t.length < 720 && !p2)) { p1 += " " + x.t; }
      else { p2 += (p2 ? " " : "") + x.t; }
    });
    var co = m.them(p1, { cung: cung.ten });
    if (p2) { m.them(p2, { cung: cung.ten }); }
    if (co) { texts.forEach(function (x) { ctx.nguon[x.src] = 1; }); }
    return co;
  }

  /* =====================================================================
     6. DỮ LIỆU VISUAL
     ===================================================================== */
  function chuoiSaoDs(a) { return a.map(function (s) { return tenSang(s); }); }
  function ttCua(cung) { return cung.triet ? "Triệt" : (cung.tuan ? "Tuần" : ""); }
  function theCungData(ctx, cung) {
    return {
      key: cung.key, ten: cung.ten, chiTen: cung.chiTen, canChiNgan: str(cung.canChiNgan),
      chinhTinh: chuoiSaoDs(chinhTinhCua(cung)),
      tot: chuoiSaoDs(phuCua(cung, "tot")), xau: chuoiSaoDs(phuCua(cung, "xau")),
      diem: cung.diem, nhan: cung.nhanDiem, tt: ttCua(cung)
    };
  }
  function oCung(ctx, cung) {
    return { key: cung.key, ten: cung.ten, chiTen: cung.chiTen, sao: chuoiSaoDs(chinhTinhCua(cung)), diem: cung.diem, nhan: cung.nhanDiem };
  }
  function tamPhuongData(ctx, cung) {
    return {
      ban: oCung(ctx, cung),
      tamHop: [oCung(ctx, ctx.cungTai(cung.chi + 4)), oCung(ctx, ctx.cungTai(cung.chi + 8))],
      xung: oCung(ctx, ctx.cungTai(cung.chi + 6))
    };
  }
  function tuHoaData(ctx) {
    var t = ctx.laSo.tuHoa || {}, r = {};
    ["loc", "quyen", "khoa", "ky"].forEach(function (h) {
      var x = t[h];
      if (!laDT(x)) { return; }
      var c = ctx.cungTai(x.chi);
      var ten = str(lay(ctx.TV, "SAO." + x.sao + ".ten")) || str(x.sao);
      r[h] = { sao: ten, key: x.sao, cungTen: c ? c.ten : "", cungKey: c ? c.key : "", chi: x.chi };
    });
    return r;
  }
  function duongVanData(ctx) {
    return ctx.dvList.map(function (v, i) {
      var c = ctx.cungTai(v.chi);
      return {
        tuTuoi: v.tuTuoi, denTuoi: v.denTuoi, namTu: v.namTu, namDen: v.namDen,
        cungTen: c ? c.ten : "", sao: c ? chuoiSaoDs(chinhTinhCua(c)) : [],
        diem: so(v.diem) != null ? v.diem : (c ? c.diem : 50), hienTai: i === ctx.dvIdx && !ctx.dvChuaVao
      };
    });
  }
  function doanVanData(ctx, v) {
    if (!v) { return null; }
    var c = ctx.cungTai(v.chi);
    var d = so(v.diem) != null ? v.diem : (c ? c.diem : 50);
    return { tuTuoi: v.tuTuoi, denTuoi: v.denTuoi, namTu: v.namTu, namDen: v.namDen, cungTen: c ? c.ten : "", sao: c ? chuoiSaoDs(chinhTinhCua(c)) : [], diem: d, nhan: ctx.nhan(d) };
  }
  function luuNienData(ctx, nam) {
    var L = ctx.luu(nam);
    if (!L) { return null; }
    var c = ctx.cungTai(L.tieuHanChi);
    var sao = mang(mang(L.sao)[m12(L.tieuHanChi)]).filter(laDT).map(function (s) { return { key: s.key, ten: s.ten, tot: !!s.tot }; });
    return { nam: nam, canChi: str(L.canChi), tuoi: so(L.tuoi) != null ? L.tuoi : nam - ctx.namAm + 1, cungTen: c ? c.ten : "", diem: L.diem, nhan: str(L.nhan) || ctx.nhan(L.diem), sao: sao };
  }
  function canChiNam(ctx, nam) {
    var L = ctx.luu(nam);
    if (L && str(L.canChi)) { return L.canChi; }
    return CAN[((nam - 4) % 10 + 10) % 10] + " " + CHI[m12(nam - 4)];
  }

  /* =====================================================================
     7. CÂU TỰ VIẾT DÙNG CHUNG (moc, câu theo hành, theo nhóm sao)
     ===================================================================== */
  var MOC = {
    tong_the: ["Một lá số không phải bản án mà là tấm bản đồ: biết chỗ dày, chỗ mỏng thì đi đường nào cũng vững hơn."],
    chinh_tinh_menh: ["Cung Mệnh để ngỏ không phải chỗ trống, mà là chỗ bạn tự vẽ mình bằng những gì đứng quanh."],
    ngoai_hinh: ["Người ta thường nhớ dáng đứng và ánh nhìn của bạn trước khi kịp nhớ bạn đã nói gì.",
      "Dáng vẻ là lời giới thiệu đầu tiên; với bạn, lời giới thiệu ấy thường mang chất “{tk}”."],
    the_manh: ["Thế mạnh của bạn không cần tìm ở đâu xa; nó nằm ngay trong cách bạn phản ứng khi chưa kịp nghĩ.",
      "Chỗ bạn mạnh nhất thường là chỗ bạn làm mà không thấy mệt, và với bạn chỗ ấy gắn với chữ “{tk}”."],
    goc_khuat: ["Mặt trái của một thế mạnh không phải khuyết điểm, mà là thế mạnh ấy khi bị dùng quá liều.",
      "Góc khuất của bạn không đáng sợ; nó chỉ cần được gọi đúng tên để thôi điều khiển bạn."],
    nang_khieu: ["Năng khiếu là thứ bạn làm dễ hơn người khác; tài năng là năng khiếu đã được rèn đủ lâu.",
      "Bạn mang sẵn hạt giống của chữ “{tk}”; phần còn lại là chọn đúng mảnh đất để gieo."],
    chi_huong: ["Điều bạn thật sự muốn thường lộ ra lúc bạn mệt nhất, chứ không phải lúc bạn đang cố gây ấn tượng.",
      "Chí hướng không phải một đích đến cố định, mà là chiếc la bàn cứ âm thầm chỉ về một phía."],
    menh_cuc: ["Mệnh là hạt giống, Cục là mảnh đất; đời người lớn lên từ chỗ hai thứ ấy gặp nhau.",
      "Bản mệnh {hanhMenh} đặt trên nền {hanhCuc}: biết đất của mình, bạn biết nên trồng cây gì."],
    cung_than: ["Nửa đầu đời bạn sống theo cung Mệnh; nửa sau, sức lực dồn dần về cung {cung}.",
      "Cung Thân là nơi bạn trở thành, không chỉ là nơi bạn bắt đầu."],
    menh_chu: ["Có những ngôi sao không ngồi trong cung Mệnh mà vẫn đi theo bạn suốt đời như một người bảo hộ.",
      "Mệnh chủ là giọng gốc, Thân chủ là giọng trầm của tuổi chín; cả hai cùng hát một bài."],
    phuc_duc: ["Phúc không đến từ chỗ được cho nhiều, mà từ chỗ biết giữ lòng an giữa những ngày không êm.",
      "Cái nền không nhìn thấy mới là cái nền giữ cả ngôi nhà đứng vững."],
    trang_sinh: ["Mỗi người mang một nhịp sống riêng từ lúc chào đời; nhịp ở cung Mệnh của bạn là nhịp {ts}.",
      "Vòng Tràng sinh không nói bạn mạnh hay yếu, mà nói bạn đang ở mùa nào của một vòng sinh trưởng."],
    tuan_triet: ["Chỗ bị chắn trên lá số không phải chỗ hỏng, mà là chỗ đường đi phải vòng một chút.",
      "Tuần, Triệt như tấm màn che: làm chậm cái hay, nhưng cũng làm dịu cái dở."],
    can_luong: ["Cân lượng không đo giá trị một con người, chỉ gợi sức gánh bạn mang theo từ lúc chào đời.",
      "Một con số dân gian về cốt cách, nên đọc như lời gợi ý hơn là lời phán."],
    do_hiem: ["Không ai giống hẳn ai; biết mình hiếm ở đâu giúp bạn bớt đem mình ra so với số đông.",
      "Chỗ bạn khác số đông thường là chỗ bạn nên dựa vào, chứ không phải chỗ cần giấu đi."],
    hoa_ky: ["Nơi Hóa Kỵ đóng là nơi bạn để tâm nhiều nhất, nên cũng là nơi dễ thành chuyên sâu nhất.",
      "Nỗi bận lòng dai dẳng của bạn có một địa chỉ rõ ràng: cung {cung}."],
    ba_manh_ba_giu: ["Biết ba điều để dựa và ba điều cần canh, bạn đã cầm trong tay một nửa tấm bản đồ.",
      "Đời không cần bạn hoàn hảo; chỉ cần bạn biết chỗ mình vững và chỗ mình dễ trượt."],
    quan_loc: ["Công việc hợp với bạn không phải công việc nhẹ nhất, mà là công việc làm lâu vẫn thấy mình lớn lên."],
    tam_hop: ["Con người, công việc và đồng tiền của bạn đứng trên cùng một tam giác; một góc vững thì hai góc kia bớt chênh.",
      "Không cung nào đứng một mình; Mệnh, Quan và Tài luôn kéo nhau cùng lên hoặc cùng xuống."],
    nghe_hop: ["Nghề nuôi được bạn là nghề dùng đúng chất sẵn có, chứ không bắt bạn thành một người khác.",
      "Bạn không cần một nghề hoàn hảo; bạn cần một nghề mà ngày mệt nhất vẫn thấy đáng."],
    nghe_tranh: ["Có những việc bạn làm được, nhưng làm lâu thì như đi ngược gió suốt cả quãng đường.",
      "Biết việc nào rút sức mình cũng quan trọng như biết việc nào nuôi mình."],
    phong_cach: ["Mỗi người có một nhịp làm việc; làm trái nhịp ấy thì giỏi mấy cũng nhanh cạn.",
      "Bạn làm tốt nhất khi được làm theo cách của mình, không phải khi được giao nhiều nhất."],
    lam_chu: ["Làm thuê hay làm chủ không phải chuyện hơn kém, mà là chuyện bạn chịu được loại áp lực nào lâu hơn.",
      "Câu hỏi không phải là có nên làm chủ, mà là bạn sẵn sàng gánh phần rủi ro nào."],
    moi_truong: ["Cùng một hạt giống, gieo ở đất hợp thì lên cây, gieo ở đất trái thì chỉ lay lắt.",
      "Môi trường hợp không làm bạn giỏi hơn, nhưng giúp cái giỏi của bạn khỏi bị mài mòn."],
    no_boc: ["Người quanh bạn cũng là một phần của lá số: chọn đúng người đi cùng là đã đi được nửa đường.",
      "Bạn không cần nhiều người, bạn cần đúng người đứng ở đúng chỗ."],
    hoc_van: ["Học với bạn không chỉ để lấy bằng, mà để có thêm một lớp khung xương cho những năm sau.",
      "Cách học hợp với bạn quan trọng hơn ngôi trường bạn theo học."],
    quy_nhan: ["Quý nhân hiếm khi đến như phép màu; họ thường là người đã quan sát bạn làm việc đủ lâu.",
      "Người giúp bạn nhiều nhất thường xuất hiện ở nơi bạn đang làm việc tử tế nhất."],
    thien_di: ["Ra ngoài, người ta thấy bạn qua một lớp áo; biết lớp áo ấy là gì giúp bạn chọn nơi để đứng.",
      "Danh tiếng là điều người khác kể về bạn khi bạn vắng mặt, và nó được dệt từ từng việc nhỏ."],
    sai_cho: ["Mệt vì việc nhiều khác với mệt vì việc sai; cái thứ hai không ngủ một giấc là hết.",
      "Cơ thể và cảm xúc thường biết bạn đang ở sai chỗ trước khi lý trí chịu thừa nhận."],
    phat_quan: ["Nghề lên tay không đến đều mỗi năm; nó dồn vào vài chặng, và biết trước giúp bạn không bỏ lỡ.",
      "Có chặng để gieo, có chặng để gặt; đường nghề của bạn cũng vậy."],
    viec_nghe: ["Ba bước nhỏ làm đều tay đáng giá hơn một kế hoạch lớn nằm yên trong ngăn kéo.",
      "Bắt đầu từ việc gần nhất, nhỏ nhất, và làm cho xong."],
    tai_bach: ["Tiền của bạn có một dáng chảy riêng; hiểu dáng ấy rồi mới nói chuyện giữ."],
    tien_vao: ["Tiền thường đến qua cánh cửa bạn mở bằng chính thế mạnh của mình, không phải cửa của người khác.",
      "Biết tiền vào bằng cửa nào, bạn sẽ thôi chạy theo những cửa không dành cho mình."],
    tien_ra: ["Tiền hiếm khi mất qua một lỗ lớn; nó thường rỉ đi qua những khe nhỏ bạn quen không nhìn thấy.",
      "Giữ tiền không phải là siết chặt, mà là biết rõ cửa ra của mình."],
    loc: ["Lộc giống mạch nước ngầm: có sẵn ở một chỗ, nhưng phải đào đúng nơi mới lên.",
      "Chỗ lộc đọng trên lá số là chỗ nên đặt thêm công sức, không phải chỗ để ngồi chờ."],
    toc_do: ["Kiếm nhanh mà giữ hở thì như múc nước bằng giỏ; kiếm chậm mà giữ chắc thì như mưa dầm thấm đất.",
      "Tốc độ kiếm tiền và sức giữ tiền là hai chuyện khác nhau, hiếm ai mạnh cả hai ngay từ đầu."],
    mao_hiem: ["Mạo hiểm hợp với bạn khi bạn hiểu rõ thứ mình đặt cược và chịu được nếu mất nó.",
      "Khẩu vị rủi ro không tốt hay xấu; điều cần là biết nó và đặt giới hạn từ trước."],
    dien_trach: ["Một mái nhà không chỉ để ở, mà còn là cái kho giữ những gì bạn đã làm ra.",
      "Nhà cửa của bạn kể lại cách bạn tích lũy: chậm hay nhanh, kín hay hở."],
    an_cu: ["Mua nhà vào năm thuận nhẹ hơn nhiều so với mua nhà vào lúc nóng lòng.",
      "An cư là chuyện của thời điểm và sức vai, không chỉ là chuyện tiền."],
    nguong_du: ["Đủ không phải một con số, mà là lúc bạn thôi thấy bất an khi nhìn vào tài khoản.",
      "Người biết ngưỡng đủ của mình hiếm khi bị đồng tiền kéo đi."],
    viec_tien: ["Dòng tiền vững lên từ vài thói quen nhỏ lặp lại, không phải từ một quyết định lớn.",
      "Ba việc nhỏ với tiền, làm đều trong một năm, đủ đổi dáng chảy của cả dòng."],
    phu_the: ["Người đi cùng bạn lâu dài không cần hoàn hảo, chỉ cần đứng đúng chỗ bạn còn trống."],
    ban_doi: ["Người bạn đời mà lá số phác ra không phải một khuôn mặt cụ thể, mà là một chất người.",
      "Bạn thường thương những người mang chất “{tkPT}”, dù lúc đầu chưa kịp nhận ra."],
    trong_tinh: ["Cách bạn thương một người thường giống cách bạn mong được thương lại.",
      "Trong tình cảm, điều bạn cần nhất thường là điều bạn ngại nói ra nhất."],
    dao_hoa: ["Sức hút không chỉ là chuyện tình; nó là cách người khác muốn đến gần bạn.",
      "Đào hoa nở ở đâu trên lá số, ở đó bạn dễ được người khác để ý."],
    vong_lap: ["Những trận cãi nhau giống nhau không phải vì xui, mà vì cả hai đang đi lại một lối mòn.",
      "Vòng lặp chỉ dừng khi một người chịu đổi bước trước."],
    hon_nhan: ["Hôn nhân bền không nhờ ít va chạm, mà nhờ biết cách làm lành sau va chạm.",
      "Thứ giữ hai người lâu dài thường là những việc nhỏ lặp lại, không phải lời hứa lớn."],
    duyen_chin: ["Duyên có mùa; đến đúng mùa thì việc khó cũng dễ thành.",
      "Không phải năm nào cũng hợp để quyết chuyện trăm năm, và biết điều đó giúp bạn bớt sốt ruột."],
    tu_tuc: ["Con cái và những gì bạn ươm trồng đều cần cùng một thứ: thời gian và sự kiên nhẫn.",
      "Thứ bạn để lại cho thế hệ sau không chỉ là của cải, mà là cách sống."],
    phu_mau: ["Cha mẹ là lớp đất đầu tiên bạn mọc lên; hiểu lớp đất ấy giúp bạn hiểu rễ của mình.",
      "Bạn mang theo từ cha mẹ cả món quà lẫn bài học; cả hai đều đáng giữ."],
    huynh_de: ["Anh chị em là những người cùng gốc mà khác cành; gần hay xa đều có lý do của nó.",
      "Người ngang hàng với bạn là tấm gương soi rõ nhất, đôi khi cũng gắt nhất."],
    ban_be: ["Bạn bè là gia đình bạn tự chọn; chọn ít mà chắc thường lâu hơn chọn nhiều mà nhạt.",
      "Vòng người quanh bạn nói về bạn nhiều hơn bạn nghĩ."],
    viec_tinh: ["Tình cảm cần được chăm như một khu vườn: tưới đều quan trọng hơn tưới nhiều.",
      "Ba việc nhỏ cho chuyện thương yêu, làm thật lòng, đáng giá hơn mọi lời thề."],
    tat_ach: ["Cơ thể nhớ mọi thứ bạn quên; chăm nó sớm là cách trả nợ nhẹ nhất."],
    tang_phu: ["Mỗi cơ địa có một chỗ chịu tải trước; biết chỗ ấy là biết nơi cần chăm sớm.",
      "Đọc ngũ hành như đọc thời tiết của cơ thể: không để sợ, mà để chuẩn bị."],
    cam_xuc: ["Cảm xúc không nói ra thường tìm đường đi qua thân thể.",
      "Cách bạn phản ứng khi mệt cho biết về bạn nhiều hơn cách bạn cư xử lúc khỏe."],
    an_uong: ["Ăn hợp cơ địa không phải ăn kiêng, mà là ăn sao để cơ thể đỡ phải gồng.",
      "Bữa ăn đều đặn là món quà rẻ nhất bạn có thể tặng cơ thể mình."],
    van_dong: ["Bài tập tốt nhất là bài tập bạn vẫn còn muốn làm sau ba tháng.",
      "Vận động hợp với tính mình thì không cần ép, tự nó thành thói quen."],
    giac_ngu: ["Giấc ngủ là nơi cơ thể sửa lại những gì ban ngày làm hỏng.",
      "Nhịp thức ngủ đều đặn là nền móng mà mọi lời khuyên sức khỏe khác đứng lên."],
    va_cham: ["Phần lớn va chạm đến từ lúc vội, không phải từ lúc xui.",
      "Biết mình dễ sơ ý ở đâu, bạn chỉ cần chậm lại đúng chỗ đó."],
    hoi_phuc: ["Ai cũng có lúc ngã; điều khác nhau là ta mất bao lâu để đứng dậy.",
      "Sức hồi phục không có sẵn mãi; nó được nuôi bằng những ngày bình thường."],
    viec_suc: ["Sức khỏe không cần kế hoạch lớn, chỉ cần vài việc nhỏ không bỏ.",
      "Ba thói quen nhỏ giữ bền đáng hơn mọi đợt quyết tâm đầu năm."],
    thoi_gian: ["Thời gian trong Tử Vi có ba lớp lồng nhau: mùa mười năm, cơn gió mỗi năm và nhịp từng tháng.",
      "Biết mình đang ở mùa nào thì bớt trách mình vì những năm cây chưa ra quả."],
    ban_do_van: ["Đời người chia thành những chặng mười năm; mỗi chặng mang một màu trời khác.",
      "Nhìn cả bản đồ các chặng, bạn sẽ thấy đoạn dốc nào cũng có đoạn bằng đi sau."],
    chang_nay: ["Chặng bạn đang đi có màu riêng; sống thuận màu ấy thì đỡ tốn sức nhất."],
    chang_toi: ["Chặng tới chưa đến, nhưng hành lý cho nó nên xếp từ bây giờ."],
    dinh_cao: ["Đỉnh cao của đời người hiếm khi là một ngày, mà thường là cả một chặng đường dài.",
      "Chặng đẹp nhất của bạn không đến để thưởng, mà đến để bạn dùng những gì đã rèn."],
    nam_nay: ["Mỗi năm là một cơn gió đổi hướng; năm {nam} thổi về cung {cung} của bạn.",
      "Năm nay không quyết định cả đời, nhưng nó quyết định nhịp của mười hai tháng tới."],
    nam_toi: ["Chuẩn bị cho năm tới từ bây giờ nhẹ hơn chạy theo nó khi nó đã đến.",
      "Năm {nam} chưa đến, nhưng cánh cửa của nó đã hé ở cung {cung}."],
    muoi_hai_thang: ["Tháng nắng hợp ra khơi, tháng gió hợp vá lưới; năm nào cũng có cả hai.",
      "Xếp việc theo nhịp tháng là cách đơn giản nhất để đi nhẹ một năm."],
    tam_nam: ["Tám năm tới có năm mở, có năm giữ; biết trước thì không mở nhầm vào năm giữ.",
      "Nhìn tám năm như nhìn một đoạn đường dài: chỗ nào lên dốc, chỗ nào xuống dốc."],
    viec_lon: ["Việc lớn nên làm vào năm thuận, không phải vào năm nóng lòng.",
      "Cưới hỏi, mua nhà, đổi việc đều cần ba thứ: người, tiền và thời điểm."],
    tam_tai: ["Năm cần giữ không phải năm xấu, mà là năm nên đi chậm và giữ chắc tay lái.",
      "Tam tai hay xung Thái Tuế là lời nhắc thận trọng, không phải lời đe dọa."],
    tu_hoa_mach: ["Bốn ngôi hóa nối thành một mạch: chỗ thuận, chỗ cầm lái, chỗ được ghi nhận và chỗ hay vướng.",
      "Đọc tứ hóa như đọc một câu chuyện có mở đầu, cao trào và nút thắt."],
    manh_mong: ["Lá số nào cũng có chỗ dày để dựa và chỗ mỏng cần gia cố; khôn là biết đặt sức đúng chỗ.",
      "Chỗ mạnh để dùng, chỗ mỏng để giữ; đừng đảo ngược hai việc ấy."],
    doi_chieu_bt: ["Hai hệ nhìn một người qua hai ô cửa; chỗ chúng cùng thấy là chỗ đáng tin nhất.",
      "Khi Tử Vi và Bát Tự cùng gật đầu, đó thường là phần cốt lõi của bạn."],
    mau_huong: ["Màu, hướng và giờ hợp mệnh không đổi vận thay bạn, nhưng giúp bạn sống đúng nhịp với mình.",
      "Những lựa chọn nhỏ hằng ngày, nếu thuận hành, cộng lại thành một khoảng dễ thở."],
    nguoi_hop: ["Đi với người hợp thì đường xa cũng thấy gần.",
      "Người hợp với bạn không phải người giống bạn, mà là người bù đúng chỗ bạn thiếu."],
    giai_han: ["Giải hạn không nằm ở lễ lạt, mà ở những việc cụ thể bạn làm trước khi chặng khó đến.",
      "Năm khó dễ chịu hơn nhiều với người đã chuẩn bị sẵn chỗ lùi."],
    khong_quyet: ["Lá số cho bạn địa hình; còn bước đi thế nào vẫn là chuyện của bạn.",
      "Không lá số nào quyết thay được một lựa chọn tử tế."],
    cam_tay: ["Nếu chỉ mang theo một trang, hãy mang trang này.",
      "Gói cả lá số vào vài dòng, để đọc lại những lúc phân vân."]
  };

  var THAN_THAI = {
    "Kim": "Bản mệnh hành Kim thường thêm vào thần thái một nét gọn gàng, dứt khoát: ăn mặc ít rườm rà, giọng nói rõ, dáng đứng thẳng. Người lạ hay thấy bạn khó gần lúc đầu, rồi lại thấy bạn đáng tin khi đã quen.",
    "Mộc": "Bản mệnh hành Mộc thường cho dáng người thanh, tay chân dài, cử chỉ mềm mà có hướng, như cành cây vươn về phía nắng. Thần thái của bạn dễ gợi cảm giác tử tế, ham học, và có chút gì đó vẫn đang lớn lên.",
    "Thủy": "Bản mệnh hành Thủy hay thêm vào thần thái sự uyển chuyển: ánh mắt linh động, nét mặt đổi nhanh theo câu chuyện, cách nói biết lựa lời. Người ta thường thấy bạn dễ nói chuyện, nhưng khó đoán hết bạn đang nghĩ gì.",
    "Hỏa": "Bản mệnh hành Hỏa thường làm thần thái sáng và ấm: nói nhanh, cười to, ánh mắt có lửa, bước vào phòng là phòng như sáng thêm. Mặt trái là lúc mệt, cái nóng ấy dễ lộ thành sốt ruột trên nét mặt.",
    "Thổ": "Bản mệnh hành Thổ thường cho thần thái chắc, chậm và vững: dáng người đầy đặn hoặc vuông vức, cử chỉ không vội, nụ cười hiền. Người khác dễ tìm đến bạn để kể chuyện, vì bạn cho cảm giác của một nền đất yên."
  };
  var MOI_TRUONG_HANH = {
    "Kim": "Về không gian, hành Kim hợp nơi làm việc gọn, sáng, có quy trình rõ và ít vật dụng thừa; một bàn làm việc ngăn nắp giúp đầu óc bạn sắc hơn.",
    "Mộc": "Về không gian, hành Mộc hợp nơi có cây xanh, ánh sáng tự nhiên và cơ hội học thêm; một chỗ làm cho phép bạn lớn lên quan trọng hơn một chỗ trả cao mà đứng yên.",
    "Thủy": "Về không gian, hành Thủy hợp nơi linh hoạt, có trao đổi, có di chuyển; bạn làm tốt khi được đổi chỗ ngồi, đổi dự án, gặp người mới theo nhịp.",
    "Hỏa": "Về không gian, hành Hỏa hợp nơi có nhịp nhanh, có người xem, có kết quả thấy ngay; phòng làm việc quá tĩnh và thiếu sáng dễ làm bạn tụt năng lượng.",
    "Thổ": "Về không gian, hành Thổ hợp nơi ổn định, có nề nếp, có người gắn bó lâu; bạn cần một chỗ ngồi quen và những đồng nghiệp đáng tin hơn là sự đổi mới liên tục."
  };
  var AN_HANH = {
    "Kim": "Theo ngũ hành, người mệnh Kim nên chăm phổi và đường hô hấp: uống đủ nước, ăn thêm các món trắng và mát như củ cải, lê, nấm, hạn chế đồ quá cay, quá khô và khói thuốc.",
    "Mộc": "Theo ngũ hành, người mệnh Mộc nên chăm gan mật: ăn nhiều rau xanh, đồ chua nhẹ vừa phải, ăn tối sớm; bớt rượu bia, đồ chiên rán và những bữa ăn trong lúc đang bực.",
    "Thủy": "Theo ngũ hành, người mệnh Thủy nên chăm thận và bàng quang: uống nước đều, bớt muối, giữ ấm bụng và lưng; các món đậu đen, rong biển, cá hợp với cơ địa này.",
    "Hỏa": "Theo ngũ hành, người mệnh Hỏa nên chăm tim mạch và giấc ngủ: bớt cà phê, đồ cay nóng, ăn thêm rau quả mát, ăn đúng bữa thay vì dồn bữa lúc khuya.",
    "Thổ": "Theo ngũ hành, người mệnh Thổ nên chăm tỳ vị: ăn chín, uống ấm, nhai kỹ, ăn đúng giờ; bớt đồ ngọt, đồ sống lạnh và thói quen vừa ăn vừa làm việc."
  };
  var VAN_DONG_HANH = {
    "Kim": "Với bản mệnh hành Kim, các bài tập có nhịp thở sâu và có kỷ luật như bơi, chạy đều, võ thuật cơ bản giúp phổi khỏe và đầu óc gọn.",
    "Mộc": "Với bản mệnh hành Mộc, những bài kéo giãn như yoga, đạp xe, đi bộ đường dài dưới tán cây giúp gân cơ mềm và gan được nghỉ.",
    "Thủy": "Với bản mệnh hành Thủy, bơi lội, khiêu vũ, thái cực quyền hay những bài có nhịp uyển chuyển giúp giữ ấm thận và giữ lưng dẻo.",
    "Hỏa": "Với bản mệnh hành Hỏa, các môn có đối kháng nhẹ và nhịp nhanh như cầu lông, bóng bàn giúp xả lửa; nhớ thêm những buổi giãn cơ chậm để tim được nghỉ.",
    "Thổ": "Với bản mệnh hành Thổ, đi bộ đều đặn, làm vườn, tập tạ nhẹ giúp tiêu hóa tốt và cơ bắp chắc; điều quan trọng là đều, không cần nặng."
  };
  var SUC_HANH = {
    "Kim": "Mỗi ngày dành mười phút tập thở chậm và sâu; tránh khói thuốc, không khí bụi, đeo khẩu trang khi ra đường vào mùa hanh khô.",
    "Mộc": "Ăn tối trước tám giờ và giữ ít nhất ba buổi vận động kéo giãn mỗi tuần, để gan và gân cơ có thời gian hồi lại.",
    "Thủy": "Uống nước rải đều trong ngày, giữ ấm lưng và chân khi trời lạnh, đừng nhịn tiểu khi ngồi làm việc lâu.",
    "Hỏa": "Hạn chế cà phê sau hai giờ chiều, đo huyết áp định kỳ và tập một bài thở ngắn trước khi ngủ.",
    "Thổ": "Ăn đủ ba bữa, nhai chậm, không vừa ăn vừa làm việc; đi bộ mười lăm phút sau bữa tối."
  };

  var SAI_CHO = {
    cam_lai: ["Bạn được giao nhiều việc nhưng không được quyết việc nào, và cảm giác bị qua mặt lặp lại hằng tuần.",
      "Bạn thường phải sửa lỗi của người khác mà không ai thừa nhận vai trò ấy.",
      "Nơi làm việc thiếu trật tự đến mức kế hoạch nào của bạn cũng bị đảo ngay hôm sau."],
    xung_pha: ["Cả tháng không có việc gì đòi bạn phải ra tay, mọi thứ chỉ là lặp lại và chờ duyệt.",
      "Bạn bắt đầu va chạm vì những chuyện nhỏ, vì sức lực không có chỗ để đổ vào việc lớn.",
      "Mọi đề xuất thay đổi của bạn đều bị gác lại với lý do “chưa phải lúc”."],
    muu_tri: ["Bạn ngừng đặt câu hỏi trong các cuộc họp, vì biết rằng hỏi cũng chẳng thay đổi gì.",
      "Việc hằng ngày không còn chỗ cho suy nghĩ; bạn làm như một cỗ máy và về nhà thấy đầu rỗng.",
      "Lời góp ý của bạn bị coi là bắt bẻ, nên bạn dần im lặng và thấy mình nhỏ lại."],
    toa_sang: ["Bạn làm tốt nhưng không ai nhìn thấy, công sức thường được ghi dưới tên người khác.",
      "Ngày nào cũng giống ngày nào, không người mới, không dự án mới để bạn hào hứng.",
      "Bạn đếm từng giờ đến lúc tan làm và chỉ thấy mình sống thật vào buổi tối."],
    em_diu: ["Không khí nơi làm việc căng như dây đàn, ngày nào bạn cũng về nhà với một cục nghẹn trong ngực.",
      "Bạn bị đẩy vào vai cạnh tranh, giành giật, trong khi sở trường của bạn là chăm chút và kết nối.",
      "Giấc ngủ chập chờn mỗi tối Chủ nhật, chỉ vì nghĩ tới sáng thứ Hai."],
    linh_hoat: ["Bạn đổi việc liên tục mà lần nào cũng thấy hụt hẫng như lần trước.",
      "Bạn làm theo khuôn của người khác quá lâu đến mức quên mất mình thích gì.",
      "Bạn thay đổi để vừa lòng mọi người và mất dần một trục của riêng mình."]
  };
  var VONG_LAP = {
    cam_lai: "Với người quen cầm lái như bạn, vòng lặp hay gặp xoay quanh câu hỏi “ai quyết”: bạn sắp xếp sẵn mọi thứ, người kia thấy mình bị gạt ra ngoài, rồi một trong hai im lặng cho qua. Lần sau, chuyện cũ quay lại dưới một dáng khác. Cách gỡ là chia vùng quyết định rõ từ đầu: việc nào bạn chốt, việc nào người kia chốt, việc nào phải bàn cả hai.",
    xung_pha: "Vòng lặp của bạn thường bắt đầu bằng tốc độ: bạn nói thẳng, làm nhanh, còn người kia cần thời gian để nghĩ. Một bên thấy bị dồn, một bên thấy bị níu. Cãi xong bạn quên nhanh, người kia nhớ lâu. Cách gỡ là tập dừng mười giây trước câu nói nặng nhất, và quay lại làm lành đúng lúc dù mình nghĩ mình đúng.",
    muu_tri: "Vòng lặp của bạn thường nằm ở lý lẽ: bạn phân tích đúng sai, người kia chỉ cần được nghe. Càng giải thích, khoảng cách càng xa; bạn thắng một cuộc tranh luận nhưng thua một buổi tối. Cách gỡ là hỏi trước khi giảng: “Lúc này bạn cần mình nghe, hay cần mình góp ý?”, và chịu khó chọn vế đầu nhiều hơn.",
    toa_sang: "Vòng lặp của bạn hay xoay quanh sự chú ý: bạn cần được thấy, được ưu tiên; khi người kia bận hay mệt, bạn dễ đọc đó là thờ ơ. Ngược lại, khi bạn mải ánh đèn bên ngoài, người ở nhà thấy mình đứng sau. Cách gỡ là gọi tên nhu cầu thẳng thắn thay vì giận dỗi, và giữ một khoảng thời gian chỉ dành cho hai người.",
    em_diu: "Vòng lặp của bạn thường là im lặng: bạn ngại va chạm, nuốt chuyện nhỏ vào trong cho êm, đến khi đầy thì vỡ ra cùng lúc. Người kia ngỡ ngàng vì tưởng mọi thứ vẫn ổn. Cách gỡ là nói sớm khi chuyện còn nhỏ, bằng câu bắt đầu từ “mình thấy” thay vì “bạn lúc nào cũng”.",
    linh_hoat: "Với cung Mệnh để ngỏ, vòng lặp hay gặp là chiều theo: bạn dễ đổi mình cho vừa người kia, đến một lúc thấy mất mình rồi quay ra trách. Cách gỡ là giữ vài ranh giới nhỏ không thương lượng, và nói chúng ra từ sớm."
  };
  var HOC_VAN = {
    cam_lai: "Bạn học tốt nhất khi thấy rõ bức tranh lớn và vị trí của mình trong đó; những khóa học về quản trị, điều hành, tài chính thường vào nhanh hơn kiến thức rời rạc.",
    xung_pha: "Bạn học bằng tay nhiều hơn bằng sách: làm thử, vấp, rồi sửa. Học qua dự án thật, thực tập, chứng chỉ nghề dùng được ngay hợp với bạn hơn những năm lý thuyết dài.",
    muu_tri: "Bạn học bằng câu hỏi: phải hiểu vì sao rồi mới chịu nhớ. Sách chuyên sâu, nghiên cứu, những môn cần phân tích hợp với bạn; bằng cấp cao thường đáng công sức bỏ ra.",
    toa_sang: "Bạn học nhanh khi có bạn cùng học, có người thầy truyền cảm hứng và có chỗ để dùng ngay điều vừa học. Học nhóm, hội thảo, học bằng cách giảng lại cho người khác đều hợp với bạn.",
    em_diu: "Bạn học tốt trong không khí yên ổn, không bị đem ra so sánh; học chậm mà chắc, nhớ lâu. Các ngành gần con người như giáo dục, tâm lý, chăm sóc, nghệ thuật thường hợp.",
    linh_hoat: "Bạn học linh hoạt và nhạy với môi trường: gặp thầy hợp thì tiến rất nhanh. Hãy chọn nơi có người dẫn đường tốt hơn là chọn theo tên trường."
  };
  var BAN_BE = {
    cam_lai: "Trong vòng bạn bè, bạn thường là người đứng ra gom mọi người, đặt chỗ, chia việc. Bạn quý những người đáng tin và giữ lời. Điều cần nhớ là bạn bè không phải cấp dưới: đôi khi để người khác lo một buổi gặp cũng là cách giữ tình bạn lâu.",
    xung_pha: "Bạn kết bạn qua việc làm chung: cùng đi một chuyến xa, cùng gánh một dự án, cùng qua một trận khó. Bạn bè của bạn không nhiều nhưng có người sẵn sàng đứng cạnh lúc cần. Chỗ dễ vỡ là lời nói thẳng quá đà; người bạn tốt nhất cũng cần được nói khéo.",
    muu_tri: "Bạn chọn bạn bằng đầu óc: thích người nói chuyện có chiều sâu, chia sẻ được sách, ý tưởng, những câu hỏi lớn. Vòng bạn của bạn thường nhỏ mà bền. Hãy nhớ rằng bạn bè cũng cần những buổi gặp chẳng để bàn gì, chỉ để có mặt.",
    toa_sang: "Bạn có duyên kết bạn, đi đâu cũng có người quen, buổi tụ tập nào cũng muốn có bạn. Điều cần là phân biệt bạn vui với bạn tin: hai vòng này không trùng nhau, và chỉ vòng sau mới đỡ được bạn lúc khó.",
    em_diu: "Bạn là người bạn dễ chịu, nhớ ngày sinh của người khác, hay hỏi han. Bạn bè tìm đến bạn khi cần một chỗ yên. Chỗ cần giữ là đừng để lòng tốt bị dùng quen; nói “không” đúng lúc cũng là cách giữ bạn.",
    linh_hoat: "Bạn hòa vào nhiều nhóm khác nhau dễ dàng, mỗi nhóm thấy một mặt của bạn. Điều này mở ra nhiều cơ hội, nhưng cũng khiến ít ai thấy trọn con người bạn. Hãy giữ vài người bạn biết bạn từ lâu, như một tấm gương không đổi."
  };
  var VIEC_TINH_NHOM = {
    cam_lai: "Trước mỗi quyết định chung trong nhà, hỏi người kia một câu “bạn muốn thế nào?” trước khi nói kế hoạch của mình.",
    xung_pha: "Khi đang nóng, hẹn nhau nói lại sau một giờ; câu nói nặng nhất thường là câu không nên nói.",
    muu_tri: "Mỗi tuần dành một buổi chỉ nghe, không góp ý, không phân tích, để người kia nói hết điều đang nặng lòng.",
    toa_sang: "Giữ một khoảng thời gian cố định chỉ dành cho hai người: tắt điện thoại, không bạn bè, không công việc.",
    em_diu: "Mỗi tuần nói ra một điều nhỏ khiến bạn phiền lòng, trước khi nó kịp lớn; bắt đầu bằng “mình thấy”.",
    linh_hoat: "Viết ra ba điều bạn thật sự cần trong một mối quan hệ và giữ chúng, kể cả khi người kia chưa quen."
  };
  var SAT_GIU = {
    kinh_duong: "nhanh tay, quyết liệt nhưng dễ nóng và va chạm; trước quyết định lớn hãy để qua một đêm.",
    da_la: "bền bỉ nhưng hay dây dưa, ôm việc cũ; hãy đặt hạn chót và dám buông việc không còn đáng làm.",
    hoa_tinh: "bùng nhanh tắt nhanh, dễ nóng nảy; hãy có một cách xả lửa lành mạnh như vận động.",
    linh_tinh: "hay lo âm ỉ, dễ bực mà không nói; hãy viết nỗi lo ra giấy thay vì giữ trong đầu.",
    dia_khong: "nhiều ý tưởng nhưng dễ hụt hẫng, tiền dễ đi theo kế hoạch viển vông; hãy thử nhỏ trước khi đặt cược lớn.",
    dia_kiep: "dễ gặp những cú hụt bất ngờ về tiền hay công sức; hãy luôn giữ một phần dự phòng không đụng tới.",
    hoa_ky: "hay vướng bận, khó buông chuyện chưa trọn; hãy tách điều mình làm được khỏi điều chỉ có thể chờ."
  };
  var VA_CHAM = {
    kinh_duong: "dễ va chạm với vật sắc, dao kéo, máy móc; làm việc tay chân nên có đồ bảo hộ",
    da_la: "dễ có những tổn thương âm ỉ ở xương khớp, răng; đừng để cái đau nhỏ thành cái đau lâu",
    hoa_tinh: "nhạy với bỏng, sốt, nóng trong; cẩn thận bếp lửa, điện và những lúc vội",
    linh_tinh: "dễ căng thần kinh, đau đầu âm ỉ và những va quẹt lúc đầu óc để ở nơi khác",
    dia_khong: "dễ có sự cố bất ngờ khi đi lại; lái xe chậm, nhất là khi mệt",
    dia_kiep: "dễ gặp tình huống trớ trêu lúc chủ quan; kiểm tra xe cộ, đồ điện trước khi dùng",
    thien_hinh: "dễ dính tới dao kéo, tiểu phẫu hoặc chấn thương khi chơi thể thao; tập đúng kỹ thuật",
    kiep_sat: "những lúc vội vàng, hấp tấp là lúc dễ xảy ra sự cố nhỏ; chậm lại một nhịp"
  };
  var NGHE_CAU = {
    lam_cong: "Vì bạn đang làm công, danh sách trên nên đọc theo hai hướng: vị trí nào trong tổ chức hiện tại gần với các nhóm nghề này nhất, và kỹ năng nào cần bồi thêm để chuyển dần sang đó mà không phải bỏ ngang.",
    lam_chu: "Vì bạn đang tự làm chủ, hãy xem danh sách này như bản đồ những mảng kinh doanh hợp chất mình: mảng nào gần với thứ đang làm thì mở rộng, mảng nào xa thì cân nhắc kỹ trước khi rót vốn.",
    tu_do: "Vì bạn đang làm tự do, các nhóm nghề trên có thể ghép thành một gói dịch vụ riêng; người làm tự do sống được lâu thường là người kết hợp hai, ba nhóm việc gần nhau thành một thế mạnh khó thay.",
    di_hoc: "Vì bạn đang đi học hoặc tạm nghỉ, đây là lúc thuận để thử: một kỳ thực tập, một dự án nhỏ, một buổi trò chuyện với người trong nghề sẽ cho bạn biết nhóm nào thật sự hợp trước khi phải chọn dứt khoát.",
    noi_tro: "Vì bạn đang lo việc nhà hoặc đã nghỉ hưu, danh sách này không nhất thiết là nghề kiếm sống; nó gợi ra những việc có thể làm cho vui, cho người khác, hoặc thành một nguồn thu nhỏ theo nhịp của bạn."
  };
  var TINH_CAU = {
    le_bong: "Bạn đang lẻ bóng, nên chân dung này chỉ để bạn nhận ra kiểu người hợp khi gặp, chứ không phải để đem đo từng người bạn quen.",
    co_doi: "Bạn đang có đôi; thử đặt chân dung này cạnh người ấy, xem chỗ nào khớp, chỗ nào khác, và chỗ khác ấy đang được hai người xử lý ra sao.",
    cuoi_em: "Bạn đã cưới và mọi thứ êm ấm; chân dung này có thể giúp bạn hiểu vì sao hai người hợp nhau, để giữ đúng những điều đang làm tốt.",
    cuoi_truc_trac: "Hôn nhân của bạn đang có trục trặc; chân dung này không để phân ai đúng ai sai, mà để thấy người kia vốn được “đúc” thế nào, từ đó bớt đòi họ thành một người khác.",
    do_vo: "Bạn từng đi qua một lần đổ vỡ; chân dung này giúp bạn nhìn lại xem điều gì ở người cũ thuộc về kiểu người bạn hay chọn, và điều gì bạn muốn khác đi lần sau."
  };
  var NHAN_XET_CAU = {
    cho_dua: "Người quanh bạn hay xem bạn là chỗ dựa; góc khuất ở trên thường lộ ra đúng lúc bạn đã gánh quá phần mình mà chưa ai hỏi bạn có mệt không.",
    kin_tieng: "Người ta bảo bạn kín tiếng; góc khuất này vì thế ít ai thấy, kể cả đôi khi chính bạn. Viết ra một trang ghi chép mỗi tuần là cách nhẹ nhàng để nhìn nó.",
    nghi_sau: "Người ta thấy bạn nghĩ sâu; góc khuất ở đây thường là nghĩ quá thành lo, quay vòng một chuyện đến mức quên rằng mình có thể hỏi thẳng người trong cuộc.",
    de_tinh: "Người ta thấy bạn dễ tính; góc khuất là những lần bạn nhường cho êm chuyện rồi tự mình chịu thiệt mà không nói ra."
  };
  var MET_MOI_CAU = {
    thu_minh: "Bạn hay thu mình khi mệt; khả năng hồi phục của bạn vì vậy dựa nhiều vào một khoảng yên tĩnh thật sự, không màn hình, không việc dở dang.",
    cam_dau_viec: "Bạn hay cắm đầu làm khi mệt; sức hồi phục dễ bị tiêu trước khi kịp đầy. Hãy coi ngày nghỉ là một phần của công việc, không phải phần thưởng.",
    tim_nguoi_noi: "Bạn hay tìm người để nói khi mệt; vòng người tin cậy chính là một phần sức hồi phục của bạn, nên hãy chăm nó như chăm sức khỏe.",
    doi_khong_khi: "Bạn hay đổi không khí khi mệt; một chuyến đi ngắn, một con đường mới để đi bộ thường đủ giúp bạn hồi lại, miễn là đừng dùng nó để trốn việc cần đối mặt."
  };
  var BO_SUNG = [
    "Hãy đọc phần này như một xu hướng, không phải chuyện chắc chắn. Lá số chỉ ra địa hình: chỗ nào đường êm, chỗ nào lắm đá; còn đi nhanh hay chậm, rẽ trái hay phải vẫn là lựa chọn của bạn trong từng ngày.",
    "Không cung nào đọc riêng một mình. Điều viết ở đây nên đặt cạnh tam phương, cạnh chặng đại vận đang đi và hoàn cảnh thật của bạn; chỗ nào thấy chưa khớp, hãy giữ lại như một câu hỏi để quan sát thêm.",
    "Một nét trên lá số giống một hạt giống: có thể nảy mầm mạnh, cũng có thể nằm yên nhiều năm. Môi trường, những người bạn gặp và thói quen bạn giữ mới quyết định hạt ấy có lớn thành cây hay không.",
    "Những gì lá số gợi ra chỉ có giá trị khi được đặt cạnh đời sống thật. Hãy thử quan sát mình trong vài tuần tới với những điều vừa đọc, rồi giữ lại phần thấy đúng và bỏ qua phần thấy chưa đúng."
  ];

  /* =====================================================================
     8. HÀM PHỤ CHO CÁC MỤC
     ===================================================================== */
  function cungTheoDiem(ctx) {
    return CUNG_KEYS.map(function (k) { return ctx.K[k]; }).filter(laDT).sort(function (a, b) {
      return (b.diem - a.diem) || (CUNG_KEYS.indexOf(a.key) - CUNG_KEYS.indexOf(b.key));
    });
  }
  // Sao (theo danh sách key) nằm trong các chi cho trước → [{sao, cung}].
  function saoTrongChi(ctx, keys, chis) {
    var r = [];
    keys.forEach(function (k) {
      var c = ctx.viTri(k);
      if (c < 0 || chis.indexOf(c) < 0) { return; }
      var s = ctx.saoTrenLaSo(k);
      if (s) { r.push({ sao: s, cung: ctx.cungTai(c) }); }
    });
    return r;
  }
  function moTaViTri(ds, coNhan, ctx) {
    return noiDs(ds.map(function (x) {
      var nd = coNhan ? ctx.pt(x.sao.key) : null;
      return damSao(x.sao) + (nd && str(nd.nhan) ? " (" + nd.nhan + ")" : "") + " ở cung " + x.cung.ten;
    }));
  }
  function namTieuHanToi(ctx, chi, tu, so) {
    for (var y = tu; y < tu + (so || 12); y++) {
      var L = ctx.luu(y);
      if (L && m12(L.tieuHanChi) === m12(chi)) { return y; }
    }
    return null;
  }
  function quizDoan(m, nhom) {
    var ctx = m.ctx, v = ctx.quiz[nhom];
    if (!str(v)) { return false; }
    var t = lay(ctx.ND, "quizCaNhan." + nhom + "." + v);
    return t ? m.them(t, null, "qz|" + nhom) : false;
  }
  function moc(m, tk) {
    var a = MOC[m.ma] || [];
    return m.ctx.xuLy(m.chon(a, "moc"), tk);
  }
  function mocCT(m, cung, field) {
    var ch = m.ctx.chinhCua(cung);
    if (!ch.ds.length || ch.muon) { return ""; }   // sao mượn không đủ sức làm luận điểm của cả mục
    return str(lay(m.ctx.ND, "chinhTinh." + ch.ds[0].key + ".moc." + field));
  }

  /* =====================================================================
     9. BỘ DỰNG TỪNG MỤC — PHẦN I: GỐC RỄ
     ===================================================================== */
  var B = {};

  // Khung chung cho các mục đọc một cung (visual "thecung").
  function mucCung(m, key, field, opt) {
    opt = opt || {};
    var ctx = m.ctx, cung = ctx.K[key];
    if (!cung) { return; }
    m.cung = cung;
    var fm = { quan_loc: "quan", tai_bach: "tai", phu_the: "phu_the", tat_ach: "tat_ach" }[key];
    m.moc = (fm && mocCT(m, cung, fm)) || moc(m, { cung: cung.ten });
    m.mo();
    neoCung(m, cung);
    m.them(lay(ctx.ND, "cung." + key + ".gioiThieu"), { cung: cung.ten }, "cung|" + key);
    doanChinhTinh(m, cung, field, opt);
    doanTuHoa(m, cung);
    doanTuanTriet(m, cung);
    if (!opt.boPhu) { doanPhuTinh(m, cung, LINH_VUC[key] || null); }
    if (opt.sau) { opt.sau(m, cung); }
    m.ket();
    m.visual = { type: "thecung", data: theCungData(ctx, cung) };
  }

  B.tong_the = function (m, ctx) {
    var L = ctx.laSo, menh = ctx.menh, than = ctx.than;
    m.cung = menh;
    m.moc = str(ctx.chanDung && ctx.chanDung.neo) || moc(m);
    m.mo();
    var gio = L.gioUocLuong
      ? "chưa rõ giờ sinh nên tạm an theo giờ " + L.gioTen + "; các cung phụ thuộc giờ chỉ nên đọc tham khảo"
      : "sinh giờ " + L.gioTen + (L.gioKhoang ? " (" + L.gioKhoang + ")" : "");
    m.them("Nhìn tổng thể, lá số của " + (ctx.coTen ? ctx.ten : "bạn") + " đặt cung Mệnh tại " + menh.chiTen + " với " + ctx.chuSao(menh, true) +
      ", còn cung Thân cư " + (than.key === "menh" ? "ngay trong cung Mệnh" : "cung " + than.ten + " tại " + than.chiTen) + ". Bản mệnh **" + ctx.tkGoc.napAm + "** thuộc hành " + ctx.hanhMenh +
      ", đặt trên **" + ctx.tkGoc.cuc + "** (" + str(lay(L, "sinhKhac.moTa")) + "). Bạn là " + str(L.amDuong) + ", " + gio + ".");
    var xs = cungTheoDiem(ctx);
    if (xs.length >= 4) {
      var a = xs[0], b = xs[1], y = xs[xs.length - 2], z = xs[xs.length - 1];
      var th = tuHoaData(ctx), tp = [];
      [["loc", "Hóa Lộc"], ["quyen", "Hóa Quyền"], ["khoa", "Hóa Khoa"], ["ky", "Hóa Kỵ"]].forEach(function (h) {
        var x = th[h[0]];
        if (x) { tp.push("**" + h[1] + "** vào **" + x.sao + "** ở cung " + x.cungTen); }
      });
      m.them("Xếp mười hai cung theo điểm, chỗ dày nhất của lá số là cung " + a.ten + " (" + a.diem + ") và cung " + b.ten + " (" + b.diem + "), tức mảng " +
        ctx.mang(a.key) + " cùng mảng " + ctx.mang(b.key) + "; chỗ mỏng nhất là cung " + z.ten + " (" + z.diem + ") và cung " + y.ten + " (" + y.diem + "), nơi nói về " +
        ctx.mang(z.key) + " và " + ctx.mang(y.key) + "." + (tp.length ? " Can năm " + str(L.canChiNam).split(" ")[0] + " gửi " + noiDs(tp) + ": bốn điểm rơi ấy là bốn đầu mối của câu chuyện đời bạn." : ""));
    }
    quizDoan(m, "quan_tam");
    m.ket();
    m.visual = {
      type: "minilaso", data: {
        menh: { chi: menh.chi, chiTen: menh.chiTen, sao: chuoiSaoDs(chinhTinhCua(menh)) },
        than: { chi: than.chi, chiTen: than.chiTen, sao: chuoiSaoDs(chinhTinhCua(than)) },
        cuc: ctx.tkGoc.cuc, napAm: ctx.tkGoc.napAm
      }
    };
  };

  B.chinh_tinh_menh = function (m, ctx) {
    var menh = ctx.menh, ch = ctx.chinhCua(menh);
    m.cung = menh;
    m.moc = mocCT(m, menh, "menh") || moc(m);
    m.mo();
    neoCung(m, menh);
    if (!ch.ds.length || ch.muon) {
      m.them(ctx.ND.vcdChung, null, "vcdChung");
      m.them(lay(ctx.ND, "vcd.menh"), null, "vcd|menh");
      if (ch.muon) {
        var nd = ctx.ct(ch.ds[0].key);
        if (nd && str(nd.nghia)) {
          m.them("Sao được mượn để đọc cung Mệnh của bạn là " + noiDs(ch.ds.map(damSao)) + " từ cung " + ch.cungMuon.ten + ". " + nd.nghia, null, "ct|" + ch.ds[0].key + "|nghia");
        }
      }
    } else {
      var s1 = ch.ds[0];
      m.them(lay(ctx.ND, "chinhTinh." + s1.key + ".nghia"), { sang: SANG_CHU[s1.sang] || "" }, "ct|" + s1.key + "|nghia");
      if (ch.ds.length > 1) {
        var kc = ch.ds[0].key + "+" + ch.ds[1].key, cap = lay(ctx.ND, "capChinhTinh." + kc);
        if (laDT(cap)) {
          m.them(cap.y, null, "cap|" + kc + "|y");
          m.them(cap.menh, null, "cap|" + kc + "|menh");
        }
      }
    }
    doanTuHoa(m, menh);
    doanPhuTinh(m, menh, "menh");
    m.ket();
  };

  B.ngoai_hinh = function (m, ctx) {
    var menh = ctx.menh;
    m.cung = menh;
    m.moc = moc(m, { tk: ctx.tuKhoa(menh, 0) });
    m.mo();
    doanKhiaCanh(m, menh, "ngoai_hinh");
    var tt = THAN_THAI[ctx.hanhMenh];
    var dh = phuCua(menh, "all").filter(function (s) { return ["dao_hoa", "hong_loan", "thien_dieu", "thien_hy"].indexOf(s.key) >= 0; });
    if (dh.length) {
      tt += " Có thêm " + noiDs(dh.map(damSao)) + " ngay trong cung Mệnh, nét duyên của bạn càng dễ thấy: nụ cười, giọng nói hay cách nhìn thường khiến người khác muốn bắt chuyện.";
    }
    m.them(tt);
    m.ket();
  };

  B.the_manh = function (m, ctx) {
    var menh = ctx.menh;
    m.cung = menh;
    m.moc = moc(m, { tk: ctx.tuKhoa(menh, 1) });
    m.mo();
    doanKhiaCanh(m, menh, "menh_uu");
    var cat = saoTrongChi(ctx, CAT_TINH, ctx.tamPhuongChi(menh.chi)).slice(0, 6);
    if (cat.length) {
      m.them("Trong tam phương cung Mệnh (gồm chính cung Mệnh, hai cung tam hợp Quan Lộc, Tài Bạch và cung Thiên Di đối diện), các cát tinh hội về gồm " +
        moTaViTri(cat, true, ctx) + ". Đây là những lực đỡ có sẵn khi bạn dùng thế mạnh của mình; cát tinh càng gần cung Mệnh, lực đỡ càng thấy rõ.");
    } else {
      m.them("Tam phương cung Mệnh không có nhiều cát tinh lớn hội về, nghĩa là thế mạnh của bạn chủ yếu tự thân mà có: ít được nâng sẵn, nhưng cũng ít phụ thuộc vào ai, và những gì làm được thì chắc là của mình.");
    }
    quizDoan(m, "nhan_xet");
    m.ket();
  };

  B.goc_khuat = function (m, ctx) {
    var menh = ctx.menh;
    m.cung = menh;
    m.moc = moc(m);
    m.mo();
    doanKhiaCanh(m, menh, "menh_khuat");
    var sat = saoTrongChi(ctx, LUC_SAT.concat(["hoa_ky", "thien_hinh", "kiep_sat"]), ctx.tamPhuongChi(menh.chi)).slice(0, 5);
    if (sat.length) {
      m.them("Về phía sát tinh, tam phương cung Mệnh có " + moTaViTri(sat, true, ctx) + ". Chúng không làm bạn xấu đi; chúng chỉ khiến góc khuất ấy dễ bị chạm hơn vào những lúc căng thẳng, thiếu ngủ hoặc bị dồn ép.");
    } else {
      m.them("Tam phương cung Mệnh khá sạch sát tinh, nên góc khuất của bạn chủ yếu đến từ chính tính cách, ít bị hoàn cảnh khơi lên. Đó là tin tốt: thứ đến từ bên trong thì cũng sửa được từ bên trong.");
    }
    var nx = NHAN_XET_CAU[ctx.quiz.nhan_xet];
    if (nx) { m.them(nx); }
    m.ket();
  };

  B.nang_khieu = function (m, ctx) {
    var menh = ctx.menh;
    m.cung = menh;
    m.moc = moc(m, { tk: ctx.tuKhoa(menh, 2) });
    m.mo();
    doanKhiaCanh(m, menh, "nang_khieu");
    var vt = saoTrongChi(ctx, ["van_xuong", "van_khuc", "hoa_khoa", "thien_tai", "tam_thai", "bat_toa", "long_tri", "phuong_cac", "van_tinh", "hoa_cai", "an_quang"], ctx.tamPhuongChi(menh.chi)).slice(0, 5);
    if (vt.length) {
      var p = "Quanh cung Mệnh, những sao nuôi năng khiếu gồm " + moTaViTri(vt, true, ctx) + ".";
      var dau = vt[0], nd = ctx.pt(dau.sao.key);
      if (nd && str(nd.nghia) && !ctx.nguon["ptn|" + dau.sao.key]) { p += " " + nd.nghia; ctx.nguon["ptn|" + dau.sao.key] = 1; }
      p += " Năng khiếu có văn tinh đỡ thường thành nghề nhanh hơn, nhất là khi bạn chịu học bài bản.";
      m.them(p);
    } else {
      m.them("Tam phương cung Mệnh không có văn tinh nổi bật, nên năng khiếu của bạn thường lộ qua việc làm hơn là qua bằng cấp: càng làm nhiều, tay nghề càng hiện rõ, và người khác nhận ra bạn qua sản phẩm chứ không qua tấm giấy chứng nhận.");
    }
    m.ket();
  };

  B.chi_huong = function (m, ctx) {
    var menh = ctx.menh, than = ctx.than;
    m.cung = menh;
    m.moc = moc(m);
    m.mo();
    doanKhiaCanh(m, menh, "chi_huong");
    if (than.key === "menh") {
      m.them("Thân cư ngay cung Mệnh, nên điều bạn muốn lúc trẻ và lúc về sau gần như không đổi: càng sống bạn càng giống chính mình, và chí hướng thường đi một đường thẳng hơn người khác.");
    } else {
      m.them("Cung Thân của bạn cư cung " + than.ten + " tại " + than.chiTen + ", nơi có " + ctx.chuSao(than, true) + ". Điều đó gợi ý rằng về sau, điều bạn muốn sẽ nghiêng dần về mảng " + ctx.mang(than.key) +
        ": chí hướng thời trẻ không mất đi, nhưng được dồn vào một chỗ cụ thể hơn.");
    }
    quizDoan(m, "chanh_long");
    m.ket();
  };

  B.menh_cuc = function (m, ctx) {
    var L = ctx.laSo;
    m.cung = ctx.menh;
    m.hoiTT = false;
    m.moc = moc(m);
    m.mo();
    var na = ctx.tkGoc.napAm, hinh = str(lay(ctx.ND, "napAm." + na));
    m.them("Bản mệnh của bạn là **" + na + "**, thuộc hành " + ctx.hanhMenh + ". " + hinh + " " + str(lay(ctx.ND, "hanhMenh." + ctx.hanhMenh + ".tinh")));
    m.them(lay(ctx.ND, "cucHanh." + ctx.hanhCuc), null, "cucHanh");
    var loai = str(lay(L, "sinhKhac.loai"));
    m.them(lay(ctx.ND, "sinhKhac." + loai), null, "sinhKhac");
    m.ket();
    m.visual = { type: "canbang", data: { menh: { hanh: ctx.hanhMenh, ten: na }, cuc: { hanh: ctx.hanhCuc, ten: ctx.tkGoc.cuc }, loai: loai, moTa: str(lay(L, "sinhKhac.moTa")) } };
  };

  B.cung_than = function (m, ctx) {
    var than = ctx.than, ch = ctx.chinhCua(than);
    m.cung = than;
    m.moc = moc(m, { cung: than.ten });
    m.mo();
    var tot = phuNoiBat(than, "tot", 3);
    m.them("Cung Thân của bạn cư " + (than.key === "menh" ? "ngay tại cung Mệnh (" + than.chiTen + ")" : "cung " + than.ten + " tại " + than.chiTen) + ", nơi có " + ctx.chuSao(than, true) +
      (tot.length ? ", đi cùng " + noiDs(tot.map(damSao)) : "") + ". Cung Thân an theo tháng và giờ sinh, và người xưa coi đó là chỗ sức sống dồn về từ khoảng giữa đời trở đi.");
    m.them(lay(ctx.ND, "thanCu." + str(ctx.laSo.thanCu)), null, "thanCu");
    if (ch.ds.length) {
      var t = lay(ctx.ND, "chinhTinh." + ch.ds[0].key + ".than_cu");
      if (t) { m.them((ch.muon ? "Cung Thân vô chính diệu nên mượn " + noiDs(ch.ds.map(damSao)) + " từ cung " + ch.cungMuon.ten + " để đọc. " : "") + t, { cung: than.ten }, "ct|" + ch.ds[0].key + "|than_cu"); }
    }
    m.ket();
  };

  B.menh_chu = function (m, ctx) {
    var L = ctx.laSo;
    m.hoiTT = false;
    m.moc = moc(m);
    m.mo();
    var mc = str(L.menhChu), tc = str(L.thanChu);
    m.them(lay(ctx.ND, "menhChu." + mc), null, "menhChu");
    m.them(lay(ctx.ND, "thanChu." + tc), null, "thanChu");
    var chiNam = CHI[m12(so(L.chiNam) != null ? L.chiNam : 0)];
    var vt = [];
    [mc, tc].forEach(function (ten) {
      var key = null, S = ctx.TV.SAO || {};
      for (var k in S) { if (S[k] && S[k].ten === ten) { key = k; break; } }
      var s = key ? ctx.saoTrenLaSo(key) : null;
      if (s) { vt.push(damSao(s) + " ở cung " + s.cung.ten); }
    });
    var ln = ctx.K[str(L.laiNhan)];
    m.them("Mệnh chủ và Thân chủ tính theo chi năm sinh " + chiNam + ", không phụ thuộc ngày hay giờ, nên người cùng tuổi " + chiNam + " đều chung hai sao này; cái riêng của bạn nằm ở chỗ hai sao ấy đóng ở đâu" +
      (vt.length ? ": " + noiDs(vt) : "") + "." + (ln ? " Cung Lai nhân là cung có can trùng với can năm sinh; với bạn, đó là cung " + ln.ten + " tại " + ln.chiTen + "." : ""));
    if (ln) { m.them(lay(ctx.ND, "laiNhan." + ln.key), null, "laiNhan"); }
    m.ket();
  };

  B.phuc_duc = function (m, ctx) { mucCung(m, "phuc_duc", "phuc_duc"); };

  B.trang_sinh = function (m, ctx) {
    var menh = ctx.menh, than = ctx.than, ts = menh.trangSinh || {};
    m.cung = menh;
    m.hoiTT = false;
    m.moc = moc(m, { ts: str(ts.ten) || "riêng" });
    m.mo();
    var tsT = than.trangSinh || {};
    m.them("Vòng Tràng sinh của lá số khởi theo hành cục " + ctx.hanhCuc + ", đi " + (ctx.laSo.thuan ? "thuận" : "nghịch") + " qua mười hai cung; tại cung Mệnh của bạn là sao **" + str(ts.ten) + "**" +
      (than.key !== "menh" && tsT.ten ? ", còn cung Thân gặp **" + tsT.ten + "**" : "") + ". Mười hai sao của vòng này mô tả một đời sống trọn vẹn, từ lúc nảy mầm, lớn lên, cực thịnh, rồi lui về và chuẩn bị cho một vòng mới.");
    var nd = lay(ctx.ND, "trangSinh." + ts.key);
    if (nd) {
      m.them(nd.nghia, null, "ts|" + ts.key + "|nghia");
      m.them(nd.menh, null, "ts|" + ts.key + "|menh");
    }
    if (than.key !== "menh" && tsT.key) {
      var nt = lay(ctx.ND, "trangSinh." + tsT.key);
      if (nt) { m.them(nt.chung, { cung: than.ten }, "ts|" + tsT.key + "|chung|" + than.chi); }
    }
    m.ket();
  };

  B.tuan_triet = function (m, ctx) {
    var L = ctx.laSo;
    m.hoiTT = false;
    m.moc = moc(m);
    m.mo();
    function ds(a) { return mang(a).map(function (c) { return ctx.cungTai(c); }).filter(laDT); }
    var tu = ds(L.tuan), tr = ds(L.triet);
    function ten(a) { return noiDs(a.map(function (c) { return "cung " + c.ten + " (" + c.chiTen + ")"; })); }
    m.them("Trên lá số của bạn, **Tuần** án ngữ " + (tu.length ? ten(tu) : "hai cung kề nhau") + ", còn **Triệt** chắn " + (tr.length ? ten(tr) : "hai cung khác") +
      ". Chúng không phải sao, mà là hai dấu chắn: cung nào nằm dưới đó thì cái hay đến chậm hơn, còn cái dở cũng bớt gắt.");
    m.them(lay(ctx.ND, "tuan.nghia"), null, "tuan|nghia");
    m.them(lay(ctx.ND, "triet.nghia"), null, "triet|nghia");
    var UU = ["menh", "quan_loc", "tai_bach", "phu_the", "tat_ach", "phuc_duc", "thien_di", "dien_trach", "tu_tuc", "phu_mau", "no_boc", "huynh_de"];
    [["tuan", tu], ["triet", tr]].forEach(function (p) {
      var a = p[1].slice().sort(function (x, y) { return UU.indexOf(x.key) - UU.indexOf(y.key); });
      for (var i = 0; i < a.length; i++) {
        var c = a[i], nd = ctx.ND[p[0]];
        if (!laDT(nd)) { return; }
        var t = c.key === "menh" && str(nd.menh) ? nd.menh : nd.chung;
        if (m.them(t, { cung: c.ten }, p[0] + "|" + c.key)) { return; }
      }
    });
    m.them("Đọc Tuần, Triệt cần nhớ hai điều: chúng làm chậm cả cái hay lẫn cái dở, và sức chắn thường nhạt dần theo tuổi. Với những cung bị chắn, hãy kiên nhẫn hơn ở chặng đầu và đừng vội kết luận một mảng đời là “không có duyên” chỉ vì nó đến muộn.");
    m.ket();
  };

  B.can_luong = function (m, ctx) {
    var L = ctx.laSo, cl = L.canLuong || {};
    m.hoiTT = false;
    m.moc = moc(m);
    m.mo();
    var tong = so(cl.tong);
    var pct = tong != null ? so(lay(ctx.TK, "canLuong." + tong)) : null;
    var am = L.am || {};
    m.them("Cân lượng của bạn là **" + str(cl.moTa) + "**, cộng từ bốn phần: năm " + str(L.canChiNam) + ", tháng " + am.thang + " âm lịch, ngày " + am.ngay + " và giờ " + str(L.gioTen) + "." +
      (pct != null ? " Trong một vòng sáu mươi năm, khoảng " + soVN(pct) + "% số lá số có cùng cân lượng này." : "") +
      " Thước cân đi từ 2 lượng 1 chỉ đến 7 lượng 1 chỉ; số càng lớn, dân gian càng cho là cốt cách “nặng”, nhưng đó chỉ là một nét gợi ý, không phải thước đo giá trị con người.");
    var nd = null;
    mang(ctx.ND.canLuong).forEach(function (x) { if (laDT(x) && x.tong === tong) { nd = x; } });
    if (nd) { m.them("Nhóm cân này có thể gọi gọn là “" + str(nd.nhan) + "”. " + str(nd.y), null, "canLuong"); }
    m.ket();
    m.visual = { type: "thuoccan", data: { tong: tong, moTa: str(cl.moTa), pct: pct, min: 21, max: 71 } };
  };

  B.do_hiem = function (m, ctx) {
    m.hoiTT = false;
    m.cung = ctx.menh;
    m.moc = moc(m);
    m.mo();
    var dh = ctx.doHiem || [], TK = ctx.TK;
    if (TK && so(TK.tong) != null) {
      m.them("Thống kê dưới đây quét mọi ngày giờ sinh trong một vòng sáu mươi năm" + (mang(TK.nam).length === 2 ? " (" + TK.nam[0] + "–" + TK.nam[1] + ")" : "") +
        ", tổng cộng " + String(TK.tong).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + " lá số, rồi đếm xem mỗi nét của bạn xuất hiện bao nhiêu lần. Con số càng nhỏ, nét ấy càng ít gặp.");
    } else {
      m.them("Bộ số liệu thống kê chưa được nạp, nên phần này chỉ nêu các nét để bạn tự so sánh; khi có số liệu, mỗi nét sẽ kèm tỷ lệ người mang cùng đặc điểm.");
    }
    var co = dh.filter(function (x) { return so(x.pct) != null; });
    if (dh.length) {
      m.them(dh.map(function (x) { return x.gt + (so(x.pct) != null ? ": khoảng " + soVN(x.pct) + "%" : "") + ". " + x.giai; }).join(" "));
    }
    if (co.length) {
      var hiem = co.slice().sort(function (a, b) { return a.pct - b.pct; })[0];
      m.them("Nét hiếm nhất của bạn là " + thuongDau(hiem.gt) + ". Hiếm không có nghĩa là tốt hơn hay xấu hơn; nó chỉ nhắc rằng những lời khuyên chung chung dành cho số đông có khi không vừa với bạn, và bạn nên tin hơn vào quan sát của chính mình.");
    }
    m.ket();
    m.visual = { type: "dohiem", data: dh };
  };

  B.hoa_ky = function (m, ctx) {
    var ky = lay(ctx.laSo, "tuHoa.ky");
    var cung = laDT(ky) ? ctx.cungTai(ky.chi) : null;
    if (!cung) { m.mo(); m.ket(); return; }
    m.cung = cung;
    m.tkTT = { cung: cung.ten };
    m.moc = moc(m, { cung: cung.ten });
    m.mo();
    var s = ctx.saoTrenLaSo(ky.sao) || { ten: str(lay(ctx.TV, "SAO." + ky.sao + ".ten")) || "", sang: null };
    m.them("Năm sinh " + str(ctx.laSo.canChiNam) + " hóa **Hóa Kỵ** vào sao " + damSao(s) + ", đóng tại cung " + cung.ten + " (" + cung.chiTen + "), cung về " + ctx.mang(cung.key) +
      ". Cung này " + ctx.coSao(cung) + ", đạt " + cung.diem + " điểm, nên nỗi bận lòng ở đây " + (cung.diem >= 57 ? "có chỗ dựa để gỡ" : cung.diem >= 50 ? "đi kèm cả lực đỡ lẫn lực cản" : "dễ dày lên nếu để lâu") + ".");
    m.them(lay(ctx.ND, "tuHoaNghia.ky"), null, "thn|ky");
    m.them(lay(ctx.ND, "tuHoaCung.ky." + cung.key), { cung: cung.ten }, "thc|ky|" + cung.key);
    var y = namTieuHanToi(ctx, cung.chi, ctx.namXem, 12);
    m.them("Với Hóa Kỵ, né tránh thường làm nút thắt chặt thêm. Cách gỡ là đi thẳng vào mảng " + ctx.mang(cung.key) + ": làm chậm, làm rõ, ghi lại những gì đã thỏa thuận, và tách nỗi lo có thật khỏi nỗi lo tưởng tượng." +
      (y ? " Năm tiểu hạn đi qua cung " + cung.ten + " gần nhất là năm " + y + "; năm ấy nên giữ chắc tay hơn thường lệ." : ""));
    m.ket();
    m.visual = { type: "tuhoa", data: tuHoaData(ctx) };
  };

  B.ba_manh_ba_giu = function (m, ctx) {
    var menh = ctx.menh, ch = ctx.chinhCua(menh);
    m.hoiTT = false;
    m.moc = moc(m);
    m.mo();
    var xs = cungTheoDiem(ctx), th = tuHoaData(ctx);
    var manh = [], giu = [];
    if (ch.ds.length && !ch.muon) {
      manh.push(noiDs(ch.ds.map(damSao)) + " thủ Mệnh cho bạn nét " + ctx.tuKhoa(menh, 0) + " và " + ctx.tuKhoa(menh, 1) + ": đây là phản xạ tự nhiên, dùng được ở hầu hết mọi việc.");
    } else {
      manh.push("Cung Mệnh để ngỏ cho bạn khả năng thích nghi nhanh, đổi vai linh hoạt theo hoàn cảnh, học được từ bất cứ ai đứng cạnh mình.");
    }
    var top = xs.filter(function (c) { return c.key !== "menh"; })[0];
    if (top) { manh.push("Cung " + top.ten + " đạt " + top.diem + " điểm, chỗ dày nhất của lá số: mảng " + ctx.mang(top.key) + " là nơi nên đặt thêm sức, vì công bỏ vào đây dễ thấy kết quả."); }
    var hl = th.loc && th.loc.cungKey !== (top && top.key) ? th.loc : (th.khoa || th.quyen);
    if (hl) {
      var tenH = hl === th.loc ? "Hóa Lộc" : (hl === th.khoa ? "Hóa Khoa" : "Hóa Quyền");
      manh.push("**" + tenH + "** đóng ở cung " + hl.cungTen + ": mảng " + ctx.mang(hl.cungKey) + " thường trôi chảy hơn, ít phải gồng.");
    }
    var bot = xs[xs.length - 1];
    if (bot) { giu.push("Cung " + bot.ten + " chỉ " + bot.diem + " điểm: mảng " + ctx.mang(bot.key) + " là chỗ nên đi chậm, chuẩn bị kỹ và tìm người đỡ từ sớm."); }
    if (th.ky) { giu.push("**Hóa Kỵ** ở cung " + th.ky.cungTen + ": dễ bận lòng về " + ctx.mang(th.ky.cungKey) + "; gỡ từ đầu mối, đừng để nỗi lo dắt mình đi."); }
    var sat = saoTrongChi(ctx, LUC_SAT, [menh.chi])[0] || saoTrongChi(ctx, LUC_SAT, ctx.tamPhuongChi(menh.chi))[0];
    if (sat) {
      giu.push(damSao(sat.sao) + (sat.cung.key === "menh" ? " ngay trong cung Mệnh" : " ở cung " + sat.cung.ten + " chiếu về Mệnh") + ": " + SAT_GIU[sat.sao.key]);
    } else {
      giu.push("Mặt trái của chính nét “" + ctx.tuKhoa(menh, 2) + "”: dễ đi quá đà khi mệt hoặc khi bị dồn; hãy đặt giới hạn cho mình từ trước.");
    }
    m.themDs(manh, "ol", "Ba điểm để dựa vào");
    m.themDs(giu, "ol", "Ba điểm cần canh chừng");
    m.ket();
  };

  /* =====================================================================
     10. BỘ DỰNG TỪNG MỤC — PHẦN II: THÂN THẾ
     ===================================================================== */
  var MUOI_HAI = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
  // Mức điểm dùng để chọn biến thể câu: cao (≥ 57), vừa (50), thấp (≤ 43).
  function mucDiem(d) { return d >= 57 ? "cao" : (d >= 50 ? "vua" : "thap"); }
  // Trộn xen kẽ hai danh sách, bỏ trùng, lấy n phần tử.
  function tronDs(a, b, n) {
    var r = [], i = 0;
    while (r.length < n && (i < a.length || i < b.length)) {
      if (i < a.length && r.indexOf(a[i]) < 0) { r.push(a[i]); }
      if (r.length < n && i < b.length && r.indexOf(b[i]) < 0) { r.push(b[i]); }
      i++;
    }
    return r;
  }
  // Danh sách (nghề hợp, nghề tránh, tạng…) của chính tinh đọc cho một cung.
  function dsCT(ctx, cung, field, n) {
    var ch = ctx.chinhCua(cung);
    if (!ch.ds.length) { return []; }
    function l(s) { return mang(lay(ctx.ND, "chinhTinh." + s.key + "." + field)).filter(function (x) { return !!str(x); }); }
    return tronDs(l(ch.ds[0]), ch.ds.length > 1 ? l(ch.ds[1]) : [], n);
  }
  var CUNG_NGUOI = {
    menh: "chính cách cư xử của bạn: bạn có duyên được giúp ngay từ lần gặp đầu",
    phu_mau: "cha mẹ, thầy cô và những người lớn tuổi hơn",
    phuc_duc: "người trong họ hàng, bậc trưởng thượng và những người cùng niềm tin",
    dien_trach: "người trong nhà, hàng xóm và nơi bạn ở",
    quan_loc: "người trong nghề và cấp trên trực tiếp",
    no_boc: "bạn bè, đồng nghiệp và người cộng tác",
    thien_di: "người gặp ở nơi xa, khách hàng và đối tác bên ngoài",
    tat_ach: "thầy thuốc và những người đỡ bạn lúc yếu",
    tai_bach: "người gắn với chuyện tiền bạc như khách hàng, người góp vốn",
    tu_tuc: "lớp người trẻ hơn như học trò, con cháu, nhân viên mới",
    phu_the: "người bạn đời và gia đình bên ấy",
    huynh_de: "anh chị em và bạn bè ngang vai"
  };
  var MOI_TRUONG_NHOM = {
    cam_lai: "Về con người, bạn hợp nơi có phân vai rõ, có việc để chịu trách nhiệm và có người để dẫn dắt. Nơi quá lộn xộn làm bạn mệt vì phải dọn; nơi bạn không được quyết gì làm bạn héo dần.",
    xung_pha: "Về con người, bạn hợp nơi có việc khó, có mục tiêu rõ và được tự chọn cách làm. Nơi nhiều thủ tục, họp nhiều hơn làm, dễ khiến bạn bứt rứt và va chạm.",
    muu_tri: "Về con người, bạn hợp nơi tôn trọng chuyên môn, cho bạn thời gian nghĩ và có người đủ giỏi để hỏi. Nơi chỉ cần làm nhanh, không cần làm đúng, sẽ khiến bạn thấy mình thừa.",
    toa_sang: "Về con người, bạn hợp nơi có khách, có người nhìn thấy việc mình làm và có cái mới để hào hứng. Nơi lặng lẽ, ít giao tiếp, công sức không ai biết, sẽ làm bạn tắt dần.",
    em_diu: "Về con người, bạn hợp nơi không khí hòa nhã, đồng nghiệp tử tế, nhịp việc đều. Nơi cạnh tranh gắt, hay to tiếng, rút sức bạn nhanh hơn chính khối lượng công việc.",
    linh_hoat: "Về con người, bạn hợp nơi có người dẫn đường tốt và có nhiều kiểu việc để thử. Vì bạn dễ thấm nếp của nơi mình đứng, hãy chọn nơi có nếp tốt."
  };
  var VIEC_NGHE_NHOM = {
    cam_lai: "Xin hoặc tự nhận một phần việc mà bạn được quyết từ đầu đến cuối, dù nhỏ; làm tốt phần ấy là cách nhanh nhất để được giao phần lớn hơn.",
    xung_pha: "Chọn một việc khó mà mọi người đang ngại, nhận nó và làm cho xong trong ba tháng; sức của bạn cần một chỗ để dồn vào.",
    muu_tri: "Mỗi quý viết ra một đề xuất cải tiến có số liệu và gửi cho người có quyền quyết; đầu óc phân tích của bạn cần được nhìn thấy.",
    toa_sang: "Tìm một dịp để việc mình làm được nhiều người thấy: một buổi trình bày, một bài viết, một sản phẩm mang tên bạn.",
    em_diu: "Chọn một kỹ năng gần con người (lắng nghe, chăm sóc, hướng dẫn) và học cho thành nghề; đó là chỗ bạn hơn người mà không phải gồng.",
    linh_hoat: "Tìm một người đi trước đáng học và xin làm cùng họ một việc cụ thể; bạn lớn nhanh nhất khi đứng cạnh người giỏi."
  };
  var LAM_CHU_CAU = {
    lam_cong: "Bạn đang làm công. Nếu trong đầu có ý ra riêng, hãy thử ở quy mô nhỏ ngoài giờ trước: một đơn hàng, một khách đầu tiên cho bạn biết nhiều hơn cả năm ngồi tính.",
    lam_chu: "Bạn đang làm chủ. Hãy đọc phần trên như lời nhắc về việc nào nên tự tay giữ, việc nào nên giao: người làm chủ bền thường là người biết mình không nên ôm phần nào.",
    tu_do: "Bạn đang làm tự do, tức đã làm chủ chính mình. Câu hỏi kế tiếp là có nên dựng đội hay không; hãy thử thuê ngoài một phần việc trước khi nhận người cố định.",
    di_hoc: "Bạn đang đi học hoặc tạm nghỉ, nên chưa cần chọn dứt khoát. Vài năm đầu làm cho người khác là cách học rẻ nhất để biết mình có hợp làm chủ hay không.",
    noi_tro: "Bạn đang lo việc nhà hoặc đã nghỉ hưu. Nếu muốn có một việc riêng, hãy bắt đầu thật nhỏ, vốn ít, vui là chính; thấy hợp rồi mới tính lớn dần."
  };
  var AP_LUC = {
    cao: "Cung Quan Lộc (cung về công việc) của bạn đạt {d} điểm, nhiều sao đỡ. Vì vậy áp lực nghề với bạn thường ở mức vừa sức: khi việc dồn, hay có người hoặc có dịp gỡ giúp. Chỗ cần để ý là đừng vì thuận mà lơ phần nền.",
    vua: "Cung Quan Lộc (cung về công việc) của bạn đạt {d} điểm, sao đỡ và sao cản ngang nhau. Vì vậy nhịp làm việc có lúc trôi, có lúc khựng; cách bạn xếp việc và giữ sức quyết định phần lớn kết quả.",
    thap: "Cung Quan Lộc (cung về công việc) của bạn đạt {d} điểm, sao cản nhiều hơn sao đỡ. Vì vậy đường nghề thường đòi bạn bỏ công nhiều hơn người khác, nhất là mấy năm đầu. Bù lại, thứ bạn học được qua lúc khó thường là của thật, ít ai lấy đi được."
  };
  var GOC_VUNG = {
    menh: "Về phía vững, chỗ dựa đầu tiên là chính con người bạn: hãy chọn việc và cách kiếm tiền dựa trên tính cách thật của mình, thay vì ép mình theo nghề đang được giá.",
    quan_loc: "Về phía vững, chỗ dựa đầu tiên là công việc: cứ làm nghề cho tới nơi, tiền và chỗ đứng thường đi theo sau.",
    tai_bach: "Về phía vững, chỗ dựa đầu tiên là đồng tiền: bạn có duyên với chuyện kiếm và xoay tiền; hãy dùng nó để mua thời gian học nghề và chăm lại bản thân.",
    thien_di: "Về phía vững, chỗ dựa đầu tiên là chuyện ra ngoài: đi xa, gặp người lạ, làm việc với bên ngoài thường có lợi cho bạn hơn ngồi một chỗ."
  };
  var GOC_YEU = {
    menh: "Về phía cần đỡ, việc đầu tiên là chăm bản thân: sức khỏe, sự tự tin, cách giữ nhịp. Người mệt thì việc gì cũng thành nặng, nên chăm mình là chăm cả ba góc còn lại.",
    quan_loc: "Về phía cần đỡ, việc đầu tiên là công việc: đường nghề dễ có đoạn chững. Tay nghề thật và một người hướng dẫn tốt là hai thứ gia cố hiệu quả nhất.",
    tai_bach: "Về phía cần đỡ, việc đầu tiên là đồng tiền: thu nhập dễ thất thường hoặc khó giữ. Một quỹ dự phòng và thói quen ghi chép chi tiêu giúp góc này bớt chênh.",
    thien_di: "Về phía cần đỡ, việc đầu tiên là chuyện ra ngoài: môi trường lạ dễ làm bạn tốn sức. Chuẩn bị kỹ trước mỗi lần đổi chỗ, đi xa, làm với người mới là đủ."
  };

  B.quan_loc = function (m, ctx) {
    mucCung(m, "quan_loc", "quan", { sau: function (mm) { quizDoan(mm, "nghe"); } });
  };

  B.tam_hop = function (m, ctx) {
    var menh = ctx.menh, quan = ctx.K.quan_loc, tai = ctx.K.tai_bach, di = ctx.K.thien_di;
    m.cung = menh;
    m.hoiTT = false;
    m.moc = moc(m);
    m.mo();
    m.them(ctx.ND.tamPhuongGiai, null, "tamPhuongGiai");
    if (quan && tai && di) {
      var bo = [menh, quan, tai, di];
      var tb = Math.round((menh.diem + quan.diem + tai.diem + di.diem) / 4);
      m.them("Với lá số của bạn, bốn cung ấy là: cung Mệnh tại " + menh.chiTen + " " + ctx.coSao(menh) + " (" + menh.diem + " điểm); cung Quan Lộc tại " + quan.chiTen + " " + ctx.coSao(quan) + " (" + quan.diem +
        " điểm); cung Tài Bạch tại " + tai.chiTen + " " + ctx.coSao(tai) + " (" + tai.diem + " điểm); và cung Thiên Di nằm đối diện cung Mệnh, " + ctx.coSao(di) + " (" + di.diem +
        " điểm). Tính chung cả bộ được khoảng " + tb + " điểm, tức ở mức “" + ctx.nhan(tb) + "”.");
      var xs = bo.slice().sort(function (a, b) { return b.diem - a.diem; });
      if (xs[0].diem === xs[3].diem) {
        m.them("Bốn cung ngang điểm nhau, nên bộ khung này đứng khá cân: không góc nào kéo cả bộ lên, cũng không góc nào kéo xuống. Con người, công việc và đồng tiền của bạn thường lên xuống cùng nhau, nên chăm đều cả ba là cách đi vững nhất.");
      } else {
        var tenC = function (c) { return "cung " + c.ten; };
        var cao = xs.filter(function (c) { return c.diem === xs[0].diem; }), thap = xs.filter(function (c) { return c.diem === xs[3].diem; });
        m.them("Trong bộ bốn, phía vững hơn là " + noiDs(cao.map(tenC)) + " (" + (cao.length > 1 ? "cùng " : "") + xs[0].diem + " điểm); phía cần đỡ là " + noiDs(thap.map(tenC)) + " (" + (thap.length > 1 ? "cùng " : "") + xs[3].diem + " điểm). " +
          (GOC_VUNG[cao[0].key] || "") + " " + (GOC_YEU[thap[0].key] || ""));
      }
    }
    m.ket();
    m.visual = { type: "tamphuong", data: tamPhuongData(ctx, menh) };
  };

  B.nghe_hop = function (m, ctx) {
    var menh = ctx.menh, quan = ctx.K.quan_loc || menh;
    m.cung = quan;
    m.hoiTT = false;
    m.moc = moc(m);
    m.mo();
    var a = dsCT(ctx, quan, "nghe_hop", 6);
    var b = dsCT(ctx, menh, "nghe_hop", 12).filter(function (x) { return a.indexOf(x) < 0; }).slice(0, 4);
    m.them("Nghề hợp đọc trước hết ở cung Quan Lộc (cung về công việc), rồi mới tới cung Mệnh (con người bạn). Cung Quan Lộc của bạn " + ctx.coSaoDu(quan) + ", còn cung Mệnh " + ctx.coSaoDu(menh) +
      ". Dưới đây là những nhóm việc đúng với chất của hai cung ấy. Hãy coi đó là gợi ý về kiểu việc, không phải danh sách nghề bắt buộc phải chọn.");
    m.themDs(a, "ul", "Theo sao ở cung Quan Lộc");
    if (quan !== menh) { m.themDs(b, "ul", "Theo sao ở cung Mệnh"); }
    m.them("Điểm chung của các nhóm việc này là chúng cho nét “" + ctx.tuKhoa(quan, 0) + "” và “" + ctx.tuKhoa(menh, 1) + "” của bạn được dùng mỗi ngày. Một nghề không có tên trong danh sách vẫn hợp, miễn là nó có hai nét ấy.");
    var nc = NGHE_CAU[ctx.quiz.nghe];
    if (nc) { m.them(nc); }
    m.ket();
  };

  B.nghe_tranh = function (m, ctx) {
    var menh = ctx.menh, quan = ctx.K.quan_loc || menh;
    m.cung = quan;
    m.hoiTT = false;
    m.moc = moc(m);
    m.mo();
    var a = tronDs(dsCT(ctx, quan, "nghe_tranh", 4), dsCT(ctx, menh, "nghe_tranh", 4), 6);
    m.them("Nhóm việc “rút sức” là những việc đi ngược với chất của sao ở cung Quan Lộc (" + ctx.chuSao(quan, true) + ") và cung Mệnh (" + ctx.chuSao(menh, true) +
      "). Bạn vẫn làm được, có khi còn làm tốt, nhưng mỗi ngày phải bỏ ra nhiều sức hơn người hợp với nó. Làm vài tháng thì chưa sao; làm nhiều năm thì dễ cạn.");
    m.themDs(a, "ul", "Những kiểu việc nên cân nhắc kỹ");
    m.them("Nếu đang làm một việc nằm trong nhóm này, bạn không cần bỏ ngay. Hãy xem phần nào của công việc rút sức nhất rồi đổi phần đó trước: xin đổi vai, chia lại việc, hoặc thêm một mảng hợp chất mình vào bên cạnh. Đổi từng phần thường nhẹ hơn đổi tất cả.");
    m.ket();
  };

  B.phong_cach = function (m, ctx) {
    var menh = ctx.menh, quan = ctx.K.quan_loc;
    m.cung = menh;
    m.moc = moc(m);
    m.mo();
    doanKhiaCanh(m, menh, "phong_cach_lam");
    if (quan) {
      m.them(AP_LUC[mucDiem(quan.diem)], { d: quan.diem });
      var sat = saoTrongChi(ctx, LUC_SAT, [quan.chi]).slice(0, 2), cat = saoTrongChi(ctx, ["ta_phu", "huu_bat", "thien_khoi", "thien_viet", "van_xuong", "van_khuc"], [quan.chi]).slice(0, 2);
      if (sat.length || cat.length) {
        m.them("Nói riêng về cách phối hợp: " +
          (cat.length ? "cung Quan Lộc có " + noiDs(cat.map(function (x) { return damSao(x.sao); })) + ", nên bạn làm việc nhóm khá thuận, dễ có người đỡ đúng lúc" : "") +
          (cat.length && sat.length ? "; nhưng cũng có " : "") +
          (sat.length ? (cat.length ? "" : "cung Quan Lộc có ") + noiDs(sat.map(function (x) { return damSao(x.sao); })) + ", nên lúc gấp bạn dễ nóng hoặc ôm việc về làm một mình" : "") +
          ". Biết trước điều này, bạn có thể hẹn với đồng nghiệp một cách báo cho nhau khi ai đó sắp quá tải.");
      }
    }
    m.ket();
  };

  B.lam_chu = function (m, ctx) {
    var menh = ctx.menh, quan = ctx.K.quan_loc, tai = ctx.K.tai_bach;
    m.cung = menh;
    m.moc = moc(m);
    m.mo();
    doanKhiaCanh(m, menh, "lam_chu", { boHai: true });
    var tp = ctx.tamPhuongChi(menh.chi), y = [];
    var quyen = saoTrongChi(ctx, ["hoa_quyen"], tp)[0];
    if (quyen) { y.push("**Hóa Quyền** (sao chủ về quyền quyết) nằm ở cung " + quyen.cung.ten + ", trong nhóm cung chiếu về Mệnh, nên bạn hợp vai được tự quyết, khó chịu khi phải làm theo mà không được hỏi ý"); }
    var ta = saoTrongChi(ctx, ["ta_phu", "huu_bat"], tp);
    if (ta.length) { y.push("có " + noiDs(ta.map(function (x) { return damSao(x.sao); })) + " (sao chủ về người giúp sức) hội về, nên bạn dễ tìm được cộng sự và hợp dựng đội hơn là làm một mình"); }
    var kk = tai ? saoTrongChi(ctx, ["dia_khong", "dia_kiep"], [menh.chi, tai.chi]) : [];
    if (kk.length) { y.push("có " + noiDs(kk.map(function (x) { return damSao(x.sao) + " ở cung " + x.cung.ten; })) + " (sao chủ về những cú hụt bất ngờ), nên chuyện bỏ vốn phải thử nhỏ trước, đừng dồn hết vào một lần"); }
    if (y.length) { m.them("Nhìn thêm vào lá số: " + y.join("; ") + "."); }
    if (quan && tai) {
      m.them("So hai cung: Quan Lộc (công việc) " + quan.diem + " điểm, Tài Bạch (tiền bạc) " + tai.diem + " điểm. " +
        (quan.diem > tai.diem ? "Công việc vững hơn đồng tiền, nên bạn hợp đi lên bằng chuyên môn và vị trí; nếu làm chủ, nên có một người giỏi lo chuyện tiền."
          : quan.diem < tai.diem ? "Đồng tiền vững hơn công việc, nên bạn có khiếu nhìn ra chỗ sinh lời; nếu làm chủ, nên có một người giỏi lo phần vận hành hằng ngày."
            : "Hai cung ngang nhau, nên làm thuê hay làm chủ bạn đều theo được; lựa chọn nằm ở chỗ bạn chịu được loại áp lực nào lâu hơn."));
    }
    var lc = LAM_CHU_CAU[ctx.quiz.nghe];
    if (lc) { m.them(lc); }
    m.ket();
  };

  B.moi_truong = function (m, ctx) {
    var menh = ctx.menh, quan = ctx.K.quan_loc, di = ctx.K.thien_di, nb = ctx.K.no_boc;
    m.cung = quan || menh;
    m.hoiTT = false;
    m.moc = moc(m);
    m.mo();
    m.them(MOI_TRUONG_NHOM[ctx.nhomMenh()] || MOI_TRUONG_NHOM.linh_hoat);
    if (di) {
      m.them("Cung Thiên Di (cung về chuyện ra ngoài, đi xa) của bạn đạt " + di.diem + " điểm, so với " + menh.diem + " điểm của cung Mệnh. " +
        (di.diem > menh.diem ? "Bên ngoài sáng hơn bên trong: bạn thường gặp may khi rời chỗ quen, đi làm xa, làm với khách và đối tác ở nơi khác. Đừng ngại những công việc phải di chuyển."
          : di.diem < menh.diem ? "Bên trong vững hơn bên ngoài: bạn làm tốt nhất ở nơi quen người, quen việc. Mỗi lần đổi môi trường nên có thời gian làm quen, đừng đòi mình giỏi ngay từ tuần đầu."
            : "Hai cung ngang nhau: ở gần hay đi xa bạn đều thích nghi được, nên cứ chọn theo công việc, không cần chọn theo nơi chốn."));
    }
    m.them(MOI_TRUONG_HANH[ctx.hanhMenh]);
    if (nb) {
      m.them("Cuối cùng là người làm cùng. Cung Nô Bộc (cung về đồng nghiệp, cộng sự) của bạn đạt " + nb.diem + " điểm" +
        (nb.diem >= 57 ? ": bạn thường gặp đồng nghiệp tốt, nên chọn nơi làm theo đội ngũ là chọn đúng." : nb.diem >= 50 ? ": đồng nghiệp tốt xấu ngang nhau, nên hãy xem kỹ người sẽ làm trực tiếp với mình trước khi nhận việc." : ": chuyện người với người ở chỗ làm dễ tốn sức, nên ưu tiên nơi có quy định rõ, việc ai nấy làm, ít phải dựa vào tình cảm."));
    }
    m.ket();
  };

  B.no_boc = function (m, ctx) { mucCung(m, "no_boc", "no_boc"); };

  B.hoc_van = function (m, ctx) {
    var menh = ctx.menh, quan = ctx.K.quan_loc, pm = ctx.K.phu_mau;
    m.cung = quan || menh;
    m.hoiTT = false;
    m.moc = moc(m);
    m.mo();
    m.them(HOC_VAN[ctx.nhomMenh()] || HOC_VAN.linh_hoat);
    var chis = ctx.tamPhuongChi(menh.chi);
    if (quan) { ctx.tamPhuongChi(quan.chi).forEach(function (c) { if (chis.indexOf(c) < 0) { chis.push(c); } }); }
    var vt = saoTrongChi(ctx, ["hoa_khoa", "van_xuong", "van_khuc", "thien_khoi", "thien_viet", "van_tinh", "thai_phu", "phong_cao", "quoc_an", "tau_thu", "bac_si"], chis).slice(0, 6);
    if (vt.length) {
      m.them("Trong Tử Vi, chuyện học hành thi cử đọc qua nhóm sao chủ về chữ nghĩa và bằng cấp. Quanh cung Mệnh và cung Quan Lộc của bạn có " + moTaViTri(vt, true, ctx) + ". " +
        (vt.length >= 3 ? "Có từ ba sao loại này trở lên là dấu hiệu việc học giúp ích rõ cho đường nghề: bằng cấp, chứng chỉ hay một khóa học bài bản thường mở được cửa cho bạn."
          : "Số sao loại này không nhiều, nên bằng cấp giúp bạn ở mức vừa phải; thứ đưa bạn đi xa hơn là tay nghề thật và kinh nghiệm tích lại."));
    } else {
      m.them("Quanh cung Mệnh và cung Quan Lộc của bạn không có sao lớn nào chủ về thi cử, bằng cấp. Điều đó không có nghĩa là học kém; nó chỉ gợi ý rằng đường của bạn đi bằng việc làm nhiều hơn bằng giấy tờ. Học qua thực hành, học từ người đi trước, học tới đâu dùng tới đó sẽ hợp hơn những năm đèn sách dài.");
    }
    if (pm) {
      m.them("Cung Phụ Mẫu (cung về cha mẹ, thầy cô và giấy tờ) của bạn đạt " + pm.diem + " điểm. " +
        (pm.diem >= 57 ? "Đây là mức có lực đỡ: bạn dễ gặp thầy tốt, chuyện hồ sơ, thi cử, giấy tờ thường suôn sẻ."
          : pm.diem >= 50 ? "Đây là mức cân bằng: thầy cô và giấy tờ không cản mà cũng không nâng hẳn, phần lớn tùy công bạn bỏ ra."
            : "Đây là mức có lực cản: chuyện hồ sơ, thi cử, thủ tục nên làm sớm và kiểm tra kỹ, đừng để sát hạn mới lo."));
    }
    m.ket();
  };

  B.quy_nhan = function (m, ctx) {
    var quan = ctx.K.quan_loc;
    m.cung = quan || ctx.menh;
    m.hoiTT = false;
    m.moc = moc(m);
    m.mo();
    m.them("“Quý nhân” trong Tử Vi là cách gọi những người giúp mình đúng lúc. Lá số đánh dấu họ bằng một nhóm sao: **Thiên Khôi**, **Thiên Việt** (người trên nâng đỡ), **Tả Phù**, **Hữu Bật** (người ngang vai góp sức), cùng **Thiên Quan**, **Thiên Phúc**, **Ân Quang**, **Thiên Quý** (những may mắn đến từ lòng tốt). Sao đóng ở cung nào thì người giúp thường đến từ mảng đời ấy.");
    var ds = saoTrongChi(ctx, ["thien_khoi", "thien_viet", "ta_phu", "huu_bat", "thien_quan", "thien_phuc", "an_quang", "thien_quy"], MUOI_HAI);
    var theo = {}, nhom = [];
    ds.forEach(function (x) {
      if (!theo[x.cung.key]) { theo[x.cung.key] = { cung: x.cung, sao: [] }; nhom.push(theo[x.cung.key]); }
      theo[x.cung.key].sao.push(x.sao);
    });
    nhom.sort(function (a, b) { return (b.sao.length - a.sao.length) || (CUNG_KEYS.indexOf(a.cung.key) - CUNG_KEYS.indexOf(b.cung.key)); });
    if (nhom.length) {
      m.themDs(nhom.slice(0, 5).map(function (x) {
        return noiDs(x.sao.map(damSao)) + " ở cung " + x.cung.ten + ": người giúp thường là " + (CUNG_NGUOI[x.cung.key] || "người thuộc mảng đời này") + ".";
      }), "ul", "Quý nhân trên lá số của bạn");
    }
    var tpq = quan ? ctx.tamPhuongChi(quan.chi) : [];
    var gan = ds.filter(function (x) { return tpq.indexOf(x.cung.chi) >= 0; }).slice(0, 4);
    m.them(gan.length
      ? "Riêng với đường nghề, có " + noiDs(gan.map(function (x) { return damSao(x.sao); })) + " nằm trong nhóm cung chiếu về Quan Lộc. Nghĩa là trong công việc bạn hay gặp người chịu chỉ đường. Phần của bạn là làm việc tử tế đủ lâu để họ nhìn thấy, và dám mở lời nhờ khi cần."
      : "Riêng với đường nghề, không có sao quý nhân lớn nào nằm trong nhóm cung chiếu về Quan Lộc. Nghĩa là bạn ít khi được nâng sẵn; đổi lại, chỗ đứng bạn có thường do chính tay mình làm ra. Hãy chủ động tìm người hướng dẫn thay vì chờ họ tự đến.");
    m.ket();
  };

  B.thien_di = function (m, ctx) { mucCung(m, "thien_di", "thien_di"); };

  B.sai_cho = function (m, ctx) {
    var menh = ctx.menh, quan = ctx.K.quan_loc, nhom = ctx.nhomMenh();
    m.cung = menh;
    m.hoiTT = false;
    m.moc = moc(m);
    m.mo();
    m.them("Mỗi kiểu người có một kiểu “sai chỗ” riêng. Cung Mệnh của bạn " + ctx.coSaoDu(menh) + ", mang chất “" + ctx.tuKhoa(menh, 0) + "”" +
      (quan ? ", còn cung Quan Lộc " + ctx.coSao(quan) : "") + ". Khi công việc không cho chất ấy chỗ dùng, cơ thể và tâm trạng thường báo trước cả lý trí. Với bạn, ba dấu hiệu dưới đây đáng để ý nhất.");
    m.themDs(SAI_CHO[nhom] || SAI_CHO.linh_hoat, "ul", "Ba dấu hiệu thường gặp");
    m.them("Thấy một dấu hiệu trong vài tuần thì chưa nói lên điều gì; ai cũng có lúc mệt. Thấy cả ba kéo dài quá ba tháng thì nên ngồi lại: đổi cách làm trước, đổi vị trí sau, và chỉ đổi nơi làm khi hai bước kia không ăn thua. Đổi việc lúc đang kiệt sức thường chỉ mang cái mệt cũ sang chỗ mới.");
    if (ctx.quiz.chang === "ket_loi_cu") {
      m.them("Bạn nói mình đang kẹt ở lối cũ. Hãy thử đặt ba dấu hiệu trên cạnh chỗ làm hiện tại: nếu khớp từ hai trở lên, cái kẹt ấy nhiều khả năng đến từ chỗ đứng, không phải từ năng lực của bạn.");
    }
    m.ket();
  };

  // Các chặng đại vận trong tuổi làm việc (18–70), kèm cờ "nằm trong tam phương cung Quan Lộc".
  function changNghe(ctx) {
    var quan = ctx.K.quan_loc, tp = quan ? ctx.tamPhuongChi(quan.chi) : [];
    return ctx.dvList.filter(function (v) { return v.denTuoi >= 18 && v.tuTuoi <= 70; }).map(function (v) {
      var c = ctx.cungTai(v.chi), d = so(v.diem) != null ? v.diem : (c ? c.diem : 50);
      return { v: v, c: c, d: d, trong: tp.indexOf(m12(v.chi)) >= 0 };
    }).filter(function (x) { return !!x.c; });
  }
  function viTriChang(ctx, v) {
    if (ctx.tuoi > v.denTuoi) { return "da_qua"; }
    if (ctx.tuoi >= v.tuTuoi) { return "dang_di"; }
    return "sap_toi";
  }

  B.phat_quan = function (m, ctx) {
    var quan = ctx.K.quan_loc;
    m.cung = quan || ctx.menh;
    m.hoiTT = false;
    m.moc = moc(m);
    m.mo();
    m.them("Đại vận là cách Tử Vi chia đời người thành từng chặng mười năm; mỗi chặng đi qua một cung (Phần VI nói kỹ hơn). Nghề thường lên tay khi chặng ấy đi qua cung Quan Lộc, hoặc qua một trong ba cung chiếu về nó là Mệnh, Tài Bạch và Phu Thê, và khi cung đó không bị nhiều sao cản.");
    var tatCa = changNghe(ctx);
    var theoDiem = function (a, b) { return (b.d - a.d) || (a.v.tuTuoi - b.v.tuTuoi); };
    var ds = tatCa.filter(function (x) { return x.trong && x.d >= 50; }).sort(theoDiem).slice(0, 2);
    var caoNhat = tatCa.slice().sort(theoDiem)[0];
    var NHAN = { da_qua: "chặng này đã qua", dang_di: "bạn đang ở trong chặng này", sap_toi: "chặng này còn ở phía trước" };
    var dong = function (x) {
      return "Từ " + x.v.tuTuoi + " đến " + x.v.denTuoi + " tuổi (năm " + x.v.namTu + " đến " + x.v.namDen + "): đại vận qua cung " + x.c.ten + ", " + ctx.coSao(x.c) + ", " + x.d + " điểm; " + NHAN[viTriChang(ctx, x.v)] + ".";
    };
    if (ds.length) {
      m.themDs(ds.map(dong), "ul", ds.length > 1 ? "Hai chặng thuận cho nghề" : "Chặng thuận cho nghề");
    } else if (caoNhat) {
      m.them("Trong tuổi làm việc, lá số của bạn không có chặng nào vừa đi qua nhóm cung chiếu về Quan Lộc vừa có điểm từ 50 trở lên. Nghề của bạn vì thế lên theo kiểu tích dần từng năm, ít có cú bật rõ; chặng dễ thở nhất tính theo điểm là chặng nêu dưới đây.");
      m.themDs([dong(caoNhat)], "ul", "Chặng có điểm cao nhất");
    }
    if (ds.length && caoNhat && ds.indexOf(caoNhat) < 0 && caoNhat.d > ds[0].d) {
      m.them("Ngoài ra, tính riêng theo điểm thì chặng cao nhất trong tuổi làm việc là từ " + caoNhat.v.tuTuoi + " đến " + caoNhat.v.denTuoi + " tuổi, qua cung " + caoNhat.c.ten + " (" + caoNhat.d +
        " điểm). Chặng ấy thuận trước hết cho mảng " + ctx.mang(caoNhat.c.key) + "; công việc được hưởng theo, nhưng không phải là tâm điểm.");
    }
    var chon = ds.filter(function (x) { return viTriChang(ctx, x.v) === "dang_di"; })[0] ||
      ds.filter(function (x) { return viTriChang(ctx, x.v) === "sap_toi"; }).sort(function (a, b) { return a.v.tuTuoi - b.v.tuTuoi; })[0] || ds[0] || caoNhat;
    if (chon) {
      var vt = viTriChang(ctx, chon.v);
      m.them(vt === "dang_di" ? "Bạn đang ở ngay trong một chặng thuận cho nghề. Đây là lúc nên nhận việc lớn hơn sức một chút, nói rõ điều mình muốn với người có quyền quyết, và đừng để mấy năm này trôi qua trong một vị trí đứng yên."
        : vt === "sap_toi" ? "Chặng thuận gần nhất còn cách hiện tại khoảng " + (chon.v.tuTuoi - ctx.tuoi) + " năm. Việc của bây giờ là chuẩn bị: học cho vững một nghề, giữ sức, và dựng sẵn những mối quan hệ tử tế. Chặng thuận chỉ đẩy được người đã có sẵn đồ nghề trong tay."
          : "Các chặng thuận cho nghề đã ở phía sau. Điều đó không có nghĩa nghề hết đường lên: tay nghề, uy tín và những người bạn từng dìu dắt giờ là vốn. Các chặng sau hợp với việc làm ít mà sâu, truyền nghề, hoặc đứng sau góp ý.");
    } else {
      m.them("Lá số chưa đủ dữ kiện về các chặng đại vận để chỉ ra khoảng tuổi cụ thể. Bạn có thể xem bản đồ các chặng ở Phần VI: chặng nào có điểm cao và đi qua cung Quan Lộc, Mệnh hay Tài Bạch thì đó là lúc nghề dễ lên.");
    }
    m.ket();
    m.visual = { type: "duongvan", data: duongVanData(ctx).filter(function (v) { return v.tuTuoi <= 84; }) };
  };

  B.viec_nghe = function (m, ctx) {
    var menh = ctx.menh, quan = ctx.K.quan_loc, tai = ctx.K.tai_bach, nhom = ctx.nhomMenh();
    m.cung = quan || menh;
    m.hoiTT = false;
    m.moc = moc(m);
    m.mo();
    m.them("Ba việc dưới đây rút từ ba chỗ trên lá số: chất của bạn (cung Mệnh " + ctx.coSaoDu(menh) + "), góc yếu nhất trong bộ ba Mệnh – Quan Lộc – Tài Bạch, và chặng mười năm bạn đang đi.");
    var viec = [VIEC_NGHE_NHOM[nhom] || VIEC_NGHE_NHOM.linh_hoat];
    var bo = [menh, quan, tai].filter(laDT).sort(function (a, b) { return a.diem - b.diem; });
    var yeu = bo[0] ? bo[0].key : "menh";
    viec.push(yeu === "quan_loc" ? "Chọn một kỹ năng nghề cốt lõi và luyện nó đều đặn trong sáu tháng. Cung Quan Lộc là góc cần gia cố nhất của bạn, và tay nghề vững là thứ gia cố tốt nhất."
      : yeu === "tai_bach" ? "Tách chuyện tiền khỏi chuyện nghề: định một mức thu nhập đủ sống và giữ quỹ dự phòng ba đến sáu tháng. Cung Tài Bạch là góc yếu nhất, nên đừng để mình phải chọn việc chỉ vì đang cần tiền."
        : "Dành mỗi tuần một buổi cho chính mình: ngủ đủ, vận động, học một thứ không vì công việc. Cung Mệnh là góc cần chăm nhất trong bộ ba, mà người mệt thì nghề nào cũng thành nặng.");
    var dv = ctx.dv, d = dv ? (so(dv.diem) != null ? dv.diem : 50) : 50;
    var kh = dv ? "Chặng mười năm hiện tại (" + dv.tuTuoi + " đến " + dv.denTuoi + " tuổi) " : "Chặng hiện tại ";
    viec.push(d >= 57 ? kh + "đang thuận: hãy nhận việc lớn hơn sức một chút và nói rõ điều mình muốn với người có quyền quyết."
      : d >= 50 ? kh + "không thuận hẳn cũng không cản hẳn: chọn một hướng và giữ nó ít nhất hai năm, đừng đổi hướng mỗi lần thấy chán."
        : kh + "có lực cản: ưu tiên học nghề và giữ chỗ đứng cho vững, hoãn những cú nhảy lớn tới khi có sẵn chỗ đáp.");
    m.themDs(viec, "ol", "Ba việc cho công việc");
    m.ket();
  };

  /* =====================================================================
     11. NĂM VÀ VIỆC LỚN (dùng chung cho các ma trận năm × việc)
     ===================================================================== */
  NC.nam8 = function () {
    var a = [];
    for (var i = 0; i < 8; i++) { a.push(this.namXem + i); }
    return a;
  };
  function namCC(ctx, y) { return y + " (" + canChiNam(ctx, y) + ")"; }
  function dsNam(ctx, a) { return noiDs(a.map(function (y) { return String(y); })); }
  // Đếm sao lưu (theo danh sách key) có mặt ở các chi cho trước trong một năm.
  function saoLuuTai(L, chis, keys) {
    var n = 0, da = {};
    chis.forEach(function (c) {
      c = m12(c);
      if (da[c]) { return; }
      da[c] = 1;
      mang(mang(L.sao)[c]).forEach(function (s) { if (s && keys.indexOf(s.key) >= 0) { n++; } });
    });
    return n;
  }
  // cung: cung chủ việc (cung đầu là cung chính); w: điểm cộng khi tiểu hạn rơi đúng cung chủ việc.
  var VIEC = {
    cuoi: { ten: "Cưới hỏi", cung: ["phu_the"], w: 2, sao: ["luu_hong_loan", "luu_thien_hy", "luu_dao_hoa"], tuoiMin: 20 },
    gap_go: { ten: "Gặp gỡ, tìm hiểu", cung: ["phu_the", "thien_di", "no_boc", "menh"], w: 1, sao: ["luu_dao_hoa", "luu_hong_loan", "luu_thien_hy"], tuoiMin: 16 },
    mua_nha: { ten: "Mua nhà đất", cung: ["dien_trach", "tai_bach"], w: 2, sao: ["luu_loc_ton", "luu_hoa_loc"], tuoiMin: 20 },
    sua_nha: { ten: "Sửa sang, dọn về", cung: ["dien_trach"], w: 1, sao: ["luu_loc_ton", "luu_thien_khoi", "luu_thien_viet"], tuoiMin: 20 },
    doi_viec: { ten: "Đổi việc", cung: ["quan_loc", "thien_di", "menh"], w: 1, sao: ["luu_thien_ma", "luu_hoa_quyen", "luu_hoa_khoa"], tuoiMin: 17 },
    mo_rong: { ten: "Mở rộng làm ăn", cung: ["quan_loc", "tai_bach"], w: 2, sao: ["luu_hoa_loc", "luu_hoa_quyen", "luu_loc_ton"], tuoiMin: 20 }
  };
  /* Mức thuận của một việc trong một năm: 2 = thuận rõ, 1 = được, 0 = nên giữ.
     Công thức tự định, ổn định (cùng lá số, cùng năm → cùng kết quả):
       + w  nếu tiểu hạn rơi đúng một cung chủ việc; nếu không thì +1 khi cung chủ việc chính nằm trong tam phương tiểu hạn;
       + 1  cho mỗi sao lưu hợp việc trong tam phương tiểu hạn (tối đa 2);
       + 1  nếu điểm năm ≥ 57;  − 1 nếu điểm năm ≤ 36;
       − 1  nếu Lưu Hóa Kỵ đóng ở cung tiểu hạn hoặc cung chủ việc chính.
     Tổng ≥ 3 → 2; ≥ 1 → 1; còn lại 0. Chưa tới tuổi tối thiểu của việc → 0. */
  function mucViec(ctx, kv, nam) {
    var V = VIEC[kv], L = ctx.luu(nam);
    if (!V || !L || so(L.tieuHanChi) == null) { return null; }
    var tuoi = so(L.tuoi) != null ? L.tuoi : nam - ctx.namAm + 1;
    if (tuoi < V.tuoiMin) { return 0; }
    var th = m12(L.tieuHanChi), cth = ctx.cungTai(th), tp = ctx.tamPhuongChi(th), chu = ctx.K[V.cung[0]];
    var s = 0, d = so(L.diem) != null ? L.diem : 50;
    if (cth && V.cung.indexOf(cth.key) >= 0) { s += V.w; }
    else if (chu && tp.indexOf(chu.chi) >= 0) { s += 1; }
    s += Math.min(2, saoLuuTai(L, tp, V.sao));
    if (d >= 57) { s += 1; } else if (d <= 36) { s -= 1; }
    if (saoLuuTai(L, [th].concat(chu ? [chu.chi] : []), ["luu_hoa_ky"])) { s -= 1; }
    return s >= 3 ? 2 : (s >= 1 ? 1 : 0);
  }
  function maTranData(ctx, dsViec) {
    var nam = ctx.nam8();
    return {
      nam: nam,
      viec: dsViec.map(function (k) { return VIEC[k].ten; }),
      o: dsViec.map(function (k) { return nam.map(function (y) { var v = mucViec(ctx, k, y); return v == null ? 0 : v; }); })
    };
  }
  // Người còn nhỏ tuổi: các việc lớn chưa tới lúc, bảng chỉ để tham khảo.
  function ghiChuNho(m, ctx, viec) {
    if (ctx.tuoi + 7 >= 20) { return false; }
    m.them("Năm " + ctx.namXem + " bạn mới " + ctx.tuoi + " tuổi (tuổi âm), nên trong tám năm tới chuyện " + viec + " chưa tới lúc; bảng để trống là vì vậy. Khi lớn hơn, hãy lập lại lá số với năm xem mới để thấy những năm thuận của mình.");
    return true;
  }
  function namTheoMuc(mt, hang) {
    var r = { ro: [], duoc: [], giu: [] };
    mang(mt.o[hang]).forEach(function (v, i) { (v === 2 ? r.ro : v === 1 ? r.duoc : r.giu).push(mt.nam[i]); });
    return r;
  }
  // Kết luận cho một việc: gắn câu "Năm này hợp…/chưa…" của ND.viecNam vào đúng những năm cụ thể.
  function ketLuanViec(m, ctx, k, r) {
    var V = lay(ctx.ND, "viecNam." + k) || {};
    function ghep(nam, cau) {
      cau = str(cau);
      if (!nam.length || !/^Năm này /.test(cau)) { return ""; }
      return "Năm " + dsNam(ctx, nam) + " " + cau.replace(/^Năm này /, "");
    }
    var a = ghep(r.ro, V.hop), b = ghep(r.giu, V.chua);
    if (a || b) { return m.them((a + " " + b).trim(), null, "viecNam|" + k + "|kl"); }
    return false;
  }
  function cauNamViec(ctx, ten, r) {
    if (r.ro.length) { return "**" + ten + "**: thuận rõ vào năm " + dsNam(ctx, r.ro) + (r.duoc.length ? "; ở mức được vào năm " + dsNam(ctx, r.duoc) : "") + "."; }
    if (r.duoc.length) { return "**" + ten + "**: không có năm nào nổi hẳn lên; ở mức được là năm " + dsNam(ctx, r.duoc) + "."; }
    return "**" + ten + "**: tám năm tới chưa có năm thuận rõ, nên làm chậm và chuẩn bị kỹ hơn thường lệ.";
  }

  /* =====================================================================
     12. BỘ DỰNG TỪNG MỤC — PHẦN III: TÀI LỘC
     ===================================================================== */
  var KIEM = {
    cao: "Cung Tài Bạch (cung về tiền bạc) đạt {d} điểm, nhiều sao đỡ: tiền đến với bạn khá dễ, có giai đoạn đến nhanh và đến từ nhiều phía.",
    vua: "Cung Tài Bạch (cung về tiền bạc) đạt {d} điểm, ở mức cân bằng: tiền đến đều theo công sức, ít khi tự nhiên mà có, cũng ít khi tự nhiên mà mất.",
    thap: "Cung Tài Bạch (cung về tiền bạc) đạt {d} điểm, sao cản nhiều hơn sao đỡ: tiền đến chậm hơn công bạn bỏ ra, và hay có đoạn hụt giữa chừng."
  };
  var GIU = {
    cao: "Cung Điền Trạch (cung về nhà cửa và của để dành) đạt {d} điểm: cái kho của bạn kín, tiền đã vào thì dễ ở lại và dễ thành tài sản.",
    vua: "Cung Điền Trạch (cung về nhà cửa và của để dành) đạt {d} điểm: cái kho giữ được ở mức vừa, giữ hay không phần lớn do thói quen của bạn.",
    thap: "Cung Điền Trạch (cung về nhà cửa và của để dành) đạt {d} điểm: cái kho hơi hở, tiền vào rồi dễ đi tiếp nếu không có một cách giữ cụ thể."
  };
  var NGUONG_DU = {
    cam_lai: "Với bạn, “đủ” thường gắn với sự vững vàng và thể diện: một mái nhà đàng hoàng, một khoản dự phòng dày, và cảm giác mình lo được cho những người trông vào mình. Bạn ít khi thấy đủ khi còn phải nhờ ai về tiền.",
    xung_pha: "Với bạn, “đủ” thường gắn với tự do hành động: có tiền để nói “không” với việc mình không muốn làm, và để bắt đầu lại nếu cần. Con số cụ thể ít quan trọng hơn cảm giác không bị ai trói tay.",
    muu_tri: "Với bạn, “đủ” thường gắn với sự an tâm đã được tính trước: biết rõ mỗi tháng cần bao nhiêu, quỹ dự phòng được mấy tháng, về già sống bằng gì. Khi các con số ấy rõ ràng, bạn mới thật sự ngủ ngon.",
    toa_sang: "Với bạn, “đủ” thường gắn với một đời sống đẹp và rộng rãi: ăn ngon, đi đây đó, cho được người mình thương. Vì cái đủ này dễ nới ra theo thu nhập, bạn cần tự đặt một mức trần cho chi tiêu.",
    em_diu: "Với bạn, “đủ” thường gắn với sự yên ổn: nhà cửa ấm cúng, người thân khỏe mạnh, không phải lo từng bữa. Bạn không cần quá nhiều, nhưng rất cần đều; thu nhập thất thường làm bạn mệt hơn thu nhập thấp.",
    linh_hoat: "Với bạn, “đủ” hay đổi theo người bạn đang sống cùng và nơi bạn đang ở. Vì vậy nên tự viết ra con số của riêng mình, để khỏi lấy cái đủ của người khác làm thước đo."
  };
  var VIEC_TIEN_NHOM = {
    cam_lai: "Tách hẳn tiền của mình với tiền lo cho người khác; giúp ai thì định trước mức giúp, đừng để thể diện quyết thay ví.",
    xung_pha: "Đặt quy tắc chờ một ngày trước mọi khoản chi lớn; quyết nhanh là thế mạnh của bạn trong công việc, nhưng lại là chỗ hở trong chuyện tiền.",
    muu_tri: "Chọn một cách để dành đơn giản rồi để nó tự chạy; đừng đổi cách mỗi lần đọc được một ý hay hơn.",
    toa_sang: "Định một khoản “tiêu cho vui” cố định mỗi tháng và chỉ tiêu trong khoản ấy; vui có ngân sách thì vui được lâu.",
    em_diu: "Tập nói “để mình xem lại đã” khi có người hỏi vay hoặc rủ góp vốn; cả nể là cửa tiền ra lớn nhất của bạn.",
    linh_hoat: "Tự viết kế hoạch tiền của riêng mình và xem lại mỗi quý; đừng để cách tiêu của người quanh mình thành cách tiêu của bạn."
  };

  B.tai_bach = function (m, ctx) { mucCung(m, "tai_bach", "tai"); };

  B.tien_vao = function (m, ctx) {
    var tai = ctx.K.tai_bach || ctx.menh;
    m.cung = tai;
    m.moc = moc(m);
    m.mo();
    doanKhiaCanh(m, tai, "tien_vao");
    var tp = ctx.tamPhuongChi(tai.chi);
    var loc = saoTrongChi(ctx, ["hoa_loc", "loc_ton", "thien_ma", "hoa_quyen", "thien_khoi", "thien_viet"], tp).slice(0, 5);
    if (loc.length) {
      m.them("Nhìn rộng ra nhóm cung chiếu về Tài Bạch (gồm Tài Bạch, Mệnh, Quan Lộc và Phúc Đức), các sao mang lộc đến gồm " + moTaViTri(loc, true, ctx) +
        ". Sao nằm ở cung nào thì tiền dễ vào qua cửa ấy: ở Quan Lộc là qua công việc chính, ở Mệnh là qua chính tài riêng của bạn, ở Phúc Đức là qua phúc nhà và những mối duyên lâu năm.");
    } else {
      m.them("Nhóm cung chiếu về Tài Bạch (gồm Tài Bạch, Mệnh, Quan Lộc và Phúc Đức) không có sao lộc lớn nào hội về. Tiền của bạn vì thế ít đến bằng may mắn; nó đến bằng công sức và sự đều tay. Điểm hay là thứ kiếm được theo cách này thường bền và ít ai tranh.");
    }
    m.ket();
  };

  B.tien_ra = function (m, ctx) {
    var tai = ctx.K.tai_bach || ctx.menh, menh = ctx.menh;
    m.cung = menh;
    m.hoiTT = false;
    m.moc = moc(m);
    m.mo();
    doanKhiaCanh(m, tai, "tien_ra");
    var chis = [tai.chi, menh.chi];
    if (ctx.K.dien_trach) { chis.push(ctx.K.dien_trach.chi); }
    var hao = saoTrongChi(ctx, ["dia_khong", "dia_kiep", "dai_hao", "tieu_hao", "hoa_ky", "pha_toai", "thien_khong", "kinh_duong", "da_la"], chis).slice(0, 5);
    if (hao.length) {
      m.them("Về phía sao, ba cung liên quan trực tiếp tới túi tiền (Tài Bạch, Mệnh, Điền Trạch) có " + moTaViTri(hao, true, ctx) +
        ". Đây là nhóm sao làm tiền dễ lọt: có sao khiến bạn chi theo hứng, có sao khiến bạn hụt vì tin người hoặc vì một kế hoạch chưa chín. Chúng không làm bạn nghèo đi; chúng chỉ cho biết khe hở nằm ở đâu để bịt trước.");
    } else {
      m.them("Ba cung liên quan trực tiếp tới túi tiền (Tài Bạch, Mệnh, Điền Trạch) của bạn không có sao hao tán lớn. Tiền của bạn vì thế ít khi mất vì sự cố; nếu có hao, thường là hao dần qua những khoản nhỏ lặp lại mà bạn không để ý.");
    }
    m.ket();
  };

  B.loc = function (m, ctx) {
    var menh = ctx.menh;
    m.hoiTT = false;
    m.moc = moc(m);
    m.mo();
    var lt = ctx.saoTrenLaSo("loc_ton"), th = tuHoaData(ctx), hl = th.loc;
    var cHL = hl ? ctx.cungTai(hl.chi) : null;
    m.them("Lá số có hai ngôi sao lộc chính. **Lộc Tồn** là lộc để dành: đến chậm, giữ được lâu. **Hóa Lộc** là lộc chảy: đến theo cơ hội, theo người, và cần được dùng thì mới sinh thêm. " +
      (lt ? "Trên lá số của bạn, Lộc Tồn đóng ở cung " + lt.cung.ten + " (" + lt.cung.chiTen + ")" : "Trên lá số của bạn") +
      (cHL ? (lt ? ", còn Hóa Lộc" : ", Hóa Lộc") + " đi theo sao **" + hl.sao + "** vào cung " + cHL.ten + " (" + cHL.chiTen + ")" : "") + ".");
    if (lt) {
      var ndL = ctx.pt("loc_ton");
      if (ndL) { m.them(ndL.chung, { cung: lt.cung.ten }, "pt|loc_ton|chung|" + lt.cung.chi); }
    }
    if (cHL) { m.them(lay(ctx.ND, "tuHoaCung.loc." + cHL.key), { cung: cHL.ten }, "thc|loc|" + cHL.key); }
    var tpM = ctx.tamPhuongChi(menh.chi), y = [];
    if (lt && tpM.indexOf(lt.cung.chi) >= 0) { y.push("Lộc Tồn nằm trong nhóm cung chiếu về Mệnh, nên bạn có khiếu giữ của"); }
    if (cHL && tpM.indexOf(cHL.chi) >= 0) { y.push("Hóa Lộc nằm trong nhóm cung chiếu về Mệnh, nên cơ hội kiếm tiền hay tự tìm đến bạn"); }
    if (lt && cHL && (lt.cung.chi === cHL.chi || ctx.tamPhuongChi(lt.cung.chi).indexOf(cHL.chi) >= 0)) { y.push("hai sao lộc gặp nhau (cùng cung hoặc chiếu nhau), người xưa gọi là thế song lộc: nguồn thu dễ có hai lớp, một lớp đều và một lớp theo dịp"); }
    var ma = ctx.saoTrenLaSo("thien_ma");
    if (ma && ((lt && ctx.tamPhuongChi(lt.cung.chi).indexOf(ma.cung.chi) >= 0) || (cHL && ctx.tamPhuongChi(cHL.chi).indexOf(ma.cung.chi) >= 0))) {
      y.push("**Thiên Mã** (sao chủ về đi lại, xoay chuyển) gặp sao lộc, nên tiền của bạn hay đến khi bạn chịu di chuyển, đổi chỗ, mở rộng địa bàn");
    }
    m.them(y.length ? "Đọc kỹ hơn: " + y.join("; ") + "." : "Hai sao lộc của bạn không nằm trong nhóm cung chiếu về Mệnh, nên lộc đến qua mảng đời mà chúng đóng nhiều hơn là qua bản thân bạn. Cách dùng là đầu tư công sức vào đúng mảng ấy, thay vì chờ lộc tự tìm tới.");
    m.ket();
  };

  B.toc_do = function (m, ctx) {
    var tai = ctx.K.tai_bach, dien = ctx.K.dien_trach;
    m.cung = tai || ctx.menh;
    m.hoiTT = false;
    m.moc = moc(m);
    m.mo();
    if (tai && dien) {
      m.them(KIEM[mucDiem(tai.diem)], { d: tai.diem });
      m.them(GIU[mucDiem(dien.diem)], { d: dien.diem });
      m.them(tai.diem > dien.diem ? "Nhìn chung, bạn kiếm giỏi hơn giữ. Việc cần làm không phải là kiếm thêm, mà là dựng một “cái kho”: ngay khi nhận thu nhập, tự động chuyển một phần sang nơi khó rút."
        : tai.diem < dien.diem ? "Nhìn chung, bạn giữ giỏi hơn kiếm. Đây là thế vững: đi chậm mà không lùi. Việc cần làm là mở thêm nguồn thu, vì kho tốt mà ít nước chảy vào thì cũng lâu đầy."
          : tai.diem < 50 ? "Hai cung cùng ở mức có lực cản: kiếm đã chậm mà giữ cũng không dễ. Với thế này, thứ quan trọng nhất là sự đều đặn: một nguồn thu chính ổn định và một khoản để dành tự động, dù nhỏ. Đi đều thì vẫn tới."
            : tai.diem >= 57 ? "Hai cung cùng vững: bạn kiếm được và giữ được. Việc còn lại là đừng để sự thuận ấy làm mình chủ quan với những khoản lớn."
              : "Hai cung ngang nhau, nên tốc độ kiếm và sức giữ của bạn khá cân. Chỉ cần tránh quyết định lớn về tiền trong lúc đang vội hoặc đang vui quá.");
      m.them("Cung Tài Bạch của bạn " + ctx.coSaoDu(tai) + ", cung Điền Trạch " + ctx.coSaoDu(dien) + ". Chính tinh cho biết kiểu kiếm và kiểu giữ; còn điểm cung cho biết đường đi êm hay gập ghềnh. Hai thứ ấy cần đọc cùng nhau, đừng chỉ nhìn một con số.");
    }
    m.ket();
  };

  B.mao_hiem = function (m, ctx) {
    var menh = ctx.menh, tai = ctx.K.tai_bach;
    m.cung = menh;
    m.moc = moc(m);
    m.mo();
    doanKhiaCanh(m, menh, "mao_hiem", { boHai: true });
    if (tai) {
      var kk = saoTrongChi(ctx, ["dia_khong", "dia_kiep"], ctx.tamPhuongChi(tai.chi));
      if (kk.length) {
        m.them("Có " + noiDs(kk.map(function (x) { return damSao(x.sao) + " ở cung " + x.cung.ten; })) + " chiếu vào cung Tài Bạch. Hai sao Không, Kiếp chủ về những cú hụt bất ngờ, nên với khoản nào mang tính đặt cược, bạn chỉ nên dùng số tiền mà mất đi cũng không ảnh hưởng tới sinh hoạt.");
      } else if (tai.diem >= 57) {
        m.them("Cung Tài Bạch của bạn khá vững (" + tai.diem + " điểm) và không bị hai sao Không, Kiếp chiếu vào. Bạn chịu được rủi ro ở mức vừa, miễn là hiểu rõ thứ mình bỏ tiền vào và không vay để đặt cược.");
      } else {
        m.them("Cung Tài Bạch của bạn ở mức " + tai.diem + " điểm. Không có sao hụt lớn chiếu vào, nhưng nền cũng chưa dày, nên phần mạo hiểm nên giữ nhỏ và chỉ tăng dần khi đã có quỹ dự phòng.");
      }
    }
    m.them("Một cách đặt giới hạn dễ làm: chia tiền thành ba phần là phần để sống, phần để dành và phần để thử. Chỉ phần thứ ba mới được mang đi mạo hiểm; mất hết thì dừng, không lấy từ hai phần kia bù vào.");
    m.ket();
  };

  B.dien_trach = function (m, ctx) { mucCung(m, "dien_trach", "dien_trach"); };

  B.an_cu = function (m, ctx) {
    var dien = ctx.K.dien_trach;
    m.cung = dien || ctx.menh;
    m.hoiTT = false;
    m.moc = moc(m);
    m.mo();
    var mt = maTranData(ctx, ["mua_nha", "sua_nha"]);
    m.them(lay(ctx.ND, "viecNam.mua_nha.tieuChi"), null, "viecNam|mua_nha|tieuChi");
    var r = namTheoMuc(mt, 0), r2 = namTheoMuc(mt, 1);
    if (!ghiChuNho(m, ctx, "mua nhà, sửa nhà")) {
      m.them("Áp vào tám năm tới của bạn (từ " + mt.nam[0] + " đến " + mt.nam[7] + "). " + cauNamViec(ctx, "Mua nhà đất", r) + " " + cauNamViec(ctx, "Sửa sang, dọn về", r2));
      ketLuanViec(m, ctx, "mua_nha", r);
    }
    if (dien) {
      m.them("Cung Điền Trạch của bạn đạt " + dien.diem + " điểm" + (dien.triet || dien.tuan ? " và nằm dưới " + (dien.triet ? "Triệt" : "Tuần") + ", nên chuyện nhà cửa thường đến muộn hơn người khác một nhịp" : "") +
        ". " + (dien.diem >= 57 ? "Nền nhà cửa khá tốt: khi đã đủ tiền và đúng năm, bạn có thể quyết nhanh." : dien.diem >= 50 ? "Nền nhà cửa ở mức cân bằng: mua được, nhưng nên xem kỹ giấy tờ và đừng vay quá sức trả." : "Nền nhà cửa có lực cản: nên mua vừa sức, ưu tiên giấy tờ sạch, và nhờ người rành việc đi cùng."));
    }
    m.ket();
    m.visual = { type: "matran", data: mt };
  };

  B.nguong_du = function (m, ctx) {
    var phuc = ctx.K.phuc_duc, tai = ctx.K.tai_bach;
    m.cung = ctx.menh;
    m.hoiTT = false;
    m.moc = moc(m);
    m.mo();
    m.them(NGUONG_DU[ctx.nhomMenh()] || NGUONG_DU.linh_hoat);
    if (phuc && tai) {
      m.them("Cung Phúc Đức (cung về sự an trong lòng) của bạn đạt " + phuc.diem + " điểm, cung Tài Bạch đạt " + tai.diem + " điểm. " +
        (phuc.diem > tai.diem ? "Lòng bạn dễ an hơn túi bạn dễ đầy: bạn thường thấy đủ sớm hơn người khác, và đó là một cái phúc. Chỉ cần đừng vì dễ bằng lòng mà bỏ qua việc dành dụm cho lúc về già."
          : phuc.diem < tai.diem ? "Túi bạn dễ đầy hơn lòng bạn dễ an: kiếm được rồi vẫn hay thấy thiếu. Với bạn, tự đặt một con số “đủ” cụ thể và ăn mừng khi chạm tới nó là việc đáng làm."
            : "Hai cung ngang nhau: cái đủ trong lòng và cái đủ trong túi của bạn đi cùng nhịp, kiếm được tới đâu thường thấy yên tới đó."));
    }
    m.them("Hãy thử viết ra ba con số: tiền cần mỗi tháng để sống thoải mái, quỹ dự phòng cho sáu tháng, và khoản để dành cho mười năm tới. Ba con số ấy cộng lại chính là ngưỡng đủ của bạn ở giai đoạn này. Qua mỗi chặng đời, hãy viết lại một lần.");
    m.ket();
  };

  B.viec_tien = function (m, ctx) {
    var tai = ctx.K.tai_bach, dien = ctx.K.dien_trach, menh = ctx.menh;
    m.cung = tai || menh;
    m.hoiTT = false;
    m.moc = moc(m);
    m.mo();
    m.them("Ba việc dưới đây rút từ ba chỗ: thói quen tiền bạc đi kèm tính cách của bạn, khe hở lớn nhất quanh cung Tài Bạch, và độ kín của cung Điền Trạch (cái kho).");
    var viec = [VIEC_TIEN_NHOM[ctx.nhomMenh()] || VIEC_TIEN_NHOM.linh_hoat];
    var chis = [menh.chi].concat(tai ? ctx.tamPhuongChi(tai.chi) : []);
    if (saoTrongChi(ctx, ["dia_khong", "dia_kiep"], chis).length) {
      viec.push("Trước mỗi khoản đầu tư, góp vốn hay cho vay lớn, chờ đủ bảy ngày và hỏi ý một người không có lợi ích trong đó; lá số của bạn có sao Không, Kiếp gần cung Tài Bạch, nên cần một lớp phanh.");
    } else if (saoTrongChi(ctx, ["dai_hao", "tieu_hao", "pha_toai"], chis).length) {
      viec.push("Ghi lại mọi khoản chi trong ba tháng để thấy tiền rỉ đi ở đâu, rồi bịt hai khe lớn nhất; lá số của bạn có sao hao gần cung Tài Bạch, nên tiền hay đi qua những khoản nhỏ.");
    } else {
      viec.push("Giữ một quỹ dự phòng đủ ba đến sáu tháng chi tiêu ở nơi rút được ngay nhưng không tiện tiêu; có quỹ này, mọi quyết định khác về tiền đều nhẹ đi.");
    }
    viec.push(dien && dien.diem < 50 ? "Mỗi lần nhận thu nhập, chuyển ngay một phần cố định sang tài khoản khác trước khi tiêu; cung Điền Trạch của bạn cần một cái kho có khóa."
      : "Chuyển dần tiền để dành thành thứ có giá trị lâu dài như nhà đất, học vấn hay một nghề tay trái; cung Điền Trạch của bạn giữ được của, nên đừng để tiền nằm yên quá lâu.");
    m.themDs(viec, "ol", "Ba việc cho chuyện tiền");
    m.ket();
  };

  /* =====================================================================
     13. BỘ DỰNG TỪNG MỤC — PHẦN IV: NHÂN HÒA
     ===================================================================== */
  var BAN_DOI_HANH = {
    "Kim": "Sao này thuộc hành Kim, nên người hợp với bạn thường gọn gàng, rõ ràng, trọng lời hứa; họ ít nói lời ngọt nhưng làm được việc mình nhận.",
    "Mộc": "Sao này thuộc hành Mộc, nên người hợp với bạn thường hiền, ham học, có chí tiến lên; họ lớn dần theo năm tháng và thích cùng bạn vun một thứ gì đó.",
    "Thủy": "Sao này thuộc hành Thủy, nên người hợp với bạn thường mềm mỏng, khéo ăn nói, nhiều cảm xúc; họ dễ hiểu ý bạn, nhưng tâm trạng cũng lên xuống nhiều hơn.",
    "Hỏa": "Sao này thuộc hành Hỏa, nên người hợp với bạn thường nhiệt tình, thẳng tính, nóng mà mau nguội; ở cạnh họ ít khi buồn, nhưng hai người cần học cách cãi nhau cho tử tế.",
    "Thổ": "Sao này thuộc hành Thổ, nên người hợp với bạn thường điềm đạm, vững vàng, lo được việc nhà; họ không lãng mạn nhiều, nhưng là chỗ dựa đáng tin."
  };
  var BAN_DOI_NHOM = {
    cam_lai: "Trong đời bạn, người ấy thường giữ vai người sắp xếp: lo toan, quyết việc lớn trong nhà. Bạn được nhờ nhiều; đổi lại, hãy chừa cho họ phần được tôn trọng và được hỏi ý.",
    xung_pha: "Trong đời bạn, người ấy thường giữ vai người mở đường: dám làm, dám đổi, kéo bạn ra khỏi chỗ quen. Sống cùng họ không nhàn, nhưng ít khi đứng yên một chỗ.",
    muu_tri: "Trong đời bạn, người ấy thường giữ vai người bàn bạc: nghĩ kỹ, hay góp ý, thích nói chuyện cho ra lẽ. Bạn có một người để hỏi, và cũng có một người hay hỏi lại.",
    toa_sang: "Trong đời bạn, người ấy thường giữ vai người mang không khí: vui, có sức hút, nhiều bạn bè. Điều cần là hai người thống nhất sớm về ranh giới với bên ngoài.",
    em_diu: "Trong đời bạn, người ấy thường giữ vai người giữ lửa ấm: nhẹ nhàng, chăm chút, và cần được quan tâm lại. Họ ít đòi hỏi bằng lời, nên bạn phải tinh ý hơn một chút.",
    linh_hoat: "Cung này không có chính tinh, nên chân dung người ấy không đóng khung sẵn: họ là người thế nào tùy nhiều vào lúc hai người gặp nhau và cách hai người cùng lớn lên."
  };
  var DUYEN_CAU = {
    le_bong: "Bạn đang lẻ bóng: những năm được đánh dấu là lúc nên ra ngoài nhiều hơn, nhận lời mời, để người khác có dịp gặp bạn.",
    co_doi: "Bạn đang có đôi: những năm được đánh dấu là lúc thuận để hai người tính bước kế tiếp, như ra mắt gia đình hay bàn chuyện về chung một nhà.",
    cuoi_em: "Bạn đã cưới và đang êm ấm: hãy đọc các năm được đánh dấu như năm hợp để cùng nhau làm một việc lớn, như đón con, mua nhà hay một chuyến đi dài.",
    cuoi_truc_trac: "Hôn nhân của bạn đang trục trặc: các năm được đánh dấu là lúc hai người dễ ngồi lại nói chuyện hơn; các năm còn lại nên tránh quyết định lớn trong lúc nóng.",
    do_vo: "Bạn từng đi qua đổ vỡ: các năm được đánh dấu là lúc lòng dễ mở lại. Không cần vội, chỉ cần đừng đóng cửa."
  };
  var VIEC_TINH_TT = {
    le_bong: "Mỗi tháng nhận lời ít nhất một cuộc gặp mới, như một lớp học hay một nhóm cùng sở thích; duyên cần có chỗ để gặp.",
    co_doi: "Cùng người ấy nói rõ một lần về ba chuyện: tiền, gia đình hai bên và nơi sẽ sống; nói sớm thì nhẹ hơn nói muộn.",
    cuoi_em: "Giữ một buổi hẹn riêng mỗi tháng như lúc mới quen; êm ấm cũng cần được chăm, không tự có mãi.",
    cuoi_truc_trac: "Chọn chuyện nhỏ nhất trong các chuyện đang vướng và gỡ nó trước; nếu hai người không tự nói được, hãy tìm một người thứ ba có chuyên môn.",
    do_vo: "Viết ra điều mình đã học được từ lần trước và điều mình muốn khác đi; đừng mang nguyên bộ tiêu chí cũ vào mối quan hệ mới."
  };

  B.phu_the = function (m, ctx) {
    mucCung(m, "phu_the", "phu_the", { sau: function (mm) { quizDoan(mm, "tinh"); } });
  };

  B.ban_doi = function (m, ctx) {
    var pt = ctx.K.phu_the || ctx.menh, ch = ctx.chinhCua(pt);
    m.cung = pt;
    m.hoiTT = false;
    m.moc = moc(m, { tkPT: ctx.tuKhoa(pt, 0) });
    m.mo();
    if (ch.ds.length) {
      var s1 = ch.ds[0], nd = ctx.ct(s1.key) || {};
      var tk = mang(nd.tuKhoa).filter(function (x) { return !!str(x) && !KHONG_LA_NET.test(x); }).slice(0, 3);
      m.them("Cung Phu Thê (cung về tình duyên và người bạn đời) của bạn an tại " + pt.chiTen + ", " +
        (ch.muon ? "không có chính tinh nên mượn " + noiDs(ch.ds.map(damSao)) + " từ cung " + ch.cungMuon.ten + " đối diện; vì là sao mượn, các nét dưới đây chỉ nên xem như bản phác" : "có " + noiDs(ch.ds.map(damSao)) + " tọa thủ") +
        ". " + (tk.length ? "Sao " + s1.ten + " mang các nét " + noiDs(tk.map(function (x) { return "“" + x + "”"; })) + (str(nd.bieuTuong) ? ", hình ảnh quen thuộc của nó là " + nd.bieuTuong : "") + ". " : "") +
        "Lá số không vẽ ra một khuôn mặt cụ thể; nó gợi ra một kiểu người, và người thật bạn gặp có thể đậm hay nhạt hơn.");
      m.them(BAN_DOI_HANH[s1.hanh] || "");
      m.them(BAN_DOI_NHOM[ch.muon ? "linh_hoat" : (NHOM_SAO[s1.key] || "linh_hoat")]);
    } else {
      m.them("Cung Phu Thê (cung về tình duyên và người bạn đời) của bạn an tại " + pt.chiTen + " và không có chính tinh, cung đối diện cũng vậy. Chân dung người bạn đời vì thế phải đọc qua các sao phụ trong cung và qua chính cách bạn chọn người.");
      m.them(BAN_DOI_NHOM.linh_hoat);
    }
    doanPhuTinh(m, pt, "phu_the", { toiDa: 2 });
    var tc = TINH_CAU[ctx.quiz.tinh];
    if (tc) { m.them(tc); }
    m.ket();
  };

  B.trong_tinh = function (m, ctx) {
    var menh = ctx.menh, pt = ctx.K.phu_the, phuc = ctx.K.phuc_duc;
    m.cung = menh;
    m.moc = moc(m);
    m.mo();
    doanKhiaCanh(m, menh, "trong_tinh_cam", { boHai: true });
    var chis = [menh.chi];
    if (pt) { chis.push(pt.chi); }
    if (phuc) { chis.push(phuc.chi); }
    var co = saoTrongChi(ctx, ["co_than", "qua_tu"], chis);
    if (co.length) {
      m.them("Lá số của bạn có " + noiDs(co.map(function (x) { return damSao(x.sao) + " ở cung " + x.cung.ten; })) + ". Hai sao Cô Thần, Quả Tú chủ về nhu cầu ở một mình. Với bạn, có lúc cần lùi ra để nạp lại sức; đó là nhu cầu, không phải lạnh nhạt. Nói trước với người kia để họ khỏi hiểu lầm là mình đang giận.");
    } else {
      m.them("Cung Mệnh, Phu Thê và Phúc Đức của bạn không có hai sao Cô Thần, Quả Tú (hai sao chủ về sự lẻ loi). Vì vậy bạn dễ mở lòng, dễ sống chung, và thường thấy vui hơn khi có người ở cạnh.");
    }
    if (pt) {
      m.them("Cung Phu Thê đạt " + pt.diem + " điểm, cung Mệnh đạt " + menh.diem + " điểm. " +
        (pt.diem > menh.diem ? "Người kia thường là chỗ dựa cho bạn nhiều hơn chiều ngược lại; hãy nhớ nói lời cảm ơn, đừng coi sự nâng đỡ ấy là điều đương nhiên."
          : pt.diem < menh.diem ? "Bạn thường là người cho nhiều hơn trong mối quan hệ; hãy để ý xem mình có được nhận lại không, và nói ra khi thấy mệt."
            : "Hai cung ngang nhau, nên trong tình cảm hai người dễ đứng ngang vai: không ai phải gánh ai."));
    }
    m.ket();
  };

  B.dao_hoa = function (m, ctx) {
    m.hoiTT = false;
    m.moc = moc(m);
    m.mo();
    var ds = saoTrongChi(ctx, ["dao_hoa", "hong_loan", "thien_hy", "thien_dieu"], MUOI_HAI);
    m.them("Tử Vi có một nhóm sao nói về sức hút và chuyện tình cảm: **Đào Hoa** (duyên, vẻ ưa nhìn), **Hồng Loan** (duyên cưới hỏi), **Thiên Hỷ** (tin vui) và **Thiên Diêu** (sự lôi cuốn khó giải thích)." +
      (ds.length ? " Trên lá số của bạn: " + moTaViTri(ds, false, ctx) + "." : ""));
    ds.slice(0, 3).forEach(function (x) {
      var nd = ctx.pt(x.sao.key);
      if (!nd) { return; }
      var f = LINH_VUC[x.cung.key];
      f = (f && str(nd[f])) ? f : "chung";
      // Đoạn theo cung đã dùng ở mục đọc cung ấy thì chỉ nhắc lại nghĩa gốc của sao (một, hai câu).
      if (!m.them(ganTenSao(nd[f], x.sao.ten), { cung: x.cung.ten }, "pt|" + x.sao.key + "|" + (f === "chung" ? "chung|" + x.cung.chi : f))) {
        m.them(nd.nghia, { cung: x.cung.ten }, "ptn|" + x.sao.key);
      }
    });
    var lo = ds.filter(function (x) { return ["menh", "thien_di", "phu_the"].indexOf(x.cung.key) >= 0; });
    var viec = ds.filter(function (x) { return ["quan_loc", "tai_bach", "no_boc"].indexOf(x.cung.key) >= 0; });
    m.them(lo.length ? "Vì có " + noiDs(lo.map(function (x) { return damTen(x.sao); })) + " nằm ở cung " + noiDs(lo.map(function (x) { return x.cung.ten; }).filter(function (t, i, a) { return a.indexOf(t) === i; })) + ", sức hút của bạn lộ ra ngoài: người mới gặp cũng dễ có thiện cảm. Điều cần giữ là sự rõ ràng, để thiện cảm không bị hiểu thành lời hứa."
      : viec.length ? "Các sao này nằm ở những cung về công việc và quan hệ xã hội, nên sức hút của bạn giúp ích nhiều cho nghề: bán hàng, đối ngoại, thuyết phục. Trong chuyện tình, bạn lại kín hơn người ta tưởng."
        : "Các sao này không nằm ở cung Mệnh hay cung Thiên Di, nên sức hút của bạn thuộc loại kín: người ta phải ở gần một thời gian mới thấy. Tình cảm đến chậm, nhưng thường đến từ người đã hiểu bạn.");
    var chung = ds.filter(function (x) { return saoTrongChi(ctx, LUC_SAT.concat(["hoa_ky"]), [x.cung.chi]).length > 0; })[0];
    if (chung) {
      m.them("Một lưu ý nhỏ: " + damTen(chung.sao) + " ở cung " + chung.cung.ten + " đứng chung với sát tinh. Duyên ở mảng này dễ kéo theo chuyện rắc rối nếu bạn nhập nhằng; cứ rõ ràng ngay từ đầu thì không có gì đáng lo.");
    }
    m.ket();
  };

  B.vong_lap = function (m, ctx) {
    var menh = ctx.menh, pt = ctx.K.phu_the;
    m.cung = menh;
    m.hoiTT = false;
    m.moc = moc(m);
    m.mo();
    m.them(VONG_LAP[ctx.nhomMenh()] || VONG_LAP.linh_hoat);
    if (pt) {
      var sat = saoTrongChi(ctx, LUC_SAT.concat(["hoa_ky", "thien_hinh"]), ctx.tamPhuongChi(pt.chi)).slice(0, 4);
      m.them(sat.length ? "Về phía lá số, cung Phu Thê và các cung chiếu về nó có " + moTaViTri(sat, true, ctx) + ". Đây là những sao dễ biến chuyện nhỏ thành chuyện to khi một trong hai người đang mệt. Biết trước điều này, hai người có thể hẹn nhau một quy ước: không bàn chuyện lớn sau mười giờ đêm, và không bàn khi đang đói."
        : "Cung Phu Thê và các cung chiếu về nó không có sát tinh lớn. Vòng lặp trên vì thế chủ yếu đến từ tính cách hai người, ít bị hoàn cảnh xô đẩy; nó sửa được bằng thói quen, không cần đợi thời điểm.");
    }
    if (ctx.quiz.tinh === "cuoi_truc_trac" || ctx.quiz.chanh_long === "vong_lap") {
      m.them("Bạn có nhắc tới những chuyện cứ lặp lại. Lần tới, khi nhận ra mình đang đi vào đúng lối cũ, hãy thử nói to lên một câu: “Mình lại đang cãi nhau kiểu cũ rồi.” Chỉ riêng việc gọi tên vòng lặp đã đủ làm nó chậm lại.");
    }
    m.ket();
  };

  B.hon_nhan = function (m, ctx) {
    var menh = ctx.menh, pt = ctx.K.phu_the, phuc = ctx.K.phuc_duc, dien = ctx.K.dien_trach;
    m.cung = pt || menh;
    m.hoiTT = false;
    m.moc = moc(m);
    m.mo();
    doanKhiaCanh(m, menh, "hon_nhan_thu_thach", { boHai: true });
    var bo = [pt, phuc, dien].filter(laDT).sort(function (a, b) { return b.diem - a.diem; });
    if (bo.length === 3) {
      var TUA = {
        phu_the: "Điểm tựa lớn nhất là chính cung Phu Thê: hai người có duyên với nhau, dễ tìm lại nhau sau mỗi lần va chạm.",
        phuc_duc: "Điểm tựa lớn nhất là cung Phúc Đức: nền tinh thần và nếp nhà giữ hai người lại; lúc khó, hãy quay về những điều cả hai cùng quý.",
        dien_trach: "Điểm tựa lớn nhất là cung Điền Trạch: mái nhà và những gì cùng vun đắp là sợi dây bền; cùng lo một việc chung giúp hai người gần nhau hơn."
      };
      m.them("Hôn nhân trên lá số đứng trên ba cung: Phu Thê (" + pt.diem + " điểm, nói về người bạn đời), Phúc Đức (" + phuc.diem + " điểm, nói về sự an trong lòng) và Điền Trạch (" + dien.diem + " điểm, nói về mái nhà chung). " + TUA[bo[0].key] +
        (bo[2].diem < 50 ? " Chỗ cần chăm thêm là cung " + bo[2].ten + ", vì đây là góc thấp nhất trong ba." : ""));
    }
    if (pt) {
      var cat = saoTrongChi(ctx, CAT_TINH, [pt.chi]).slice(0, 3);
      if (cat.length) { m.them("Ngay trong cung Phu Thê có " + noiDs(cat.map(function (x) { return damSao(x.sao); })) + ". Cát tinh ở đây giống những người làm chứng tốt cho cuộc hôn nhân: lúc căng, thường có một việc vui, một người thân hay một dịp chung kéo hai người lại gần."); }
    }
    m.them("Dù điểm tựa nằm ở đâu, thứ giữ hai người lâu dài thường không nằm ở lúc vui, mà ở cách cả hai cư xử lúc mệt: có chịu nghe hết câu không, có biết xin lỗi trước không, có nhớ rằng mình đang cùng một phía không.");
    m.ket();
  };

  B.duyen_chin = function (m, ctx) {
    var pt = ctx.K.phu_the;
    m.cung = pt || ctx.menh;
    m.hoiTT = false;
    m.moc = moc(m);
    m.mo();
    var mt = maTranData(ctx, ["cuoi", "gap_go"]);
    m.them(lay(ctx.ND, "viecNam.cuoi.tieuChi"), null, "viecNam|cuoi|tieuChi");
    var r = namTheoMuc(mt, 0), r2 = namTheoMuc(mt, 1);
    if (!ghiChuNho(m, ctx, "cưới hỏi")) {
      m.them("Áp vào tám năm tới của bạn (từ " + mt.nam[0] + " đến " + mt.nam[7] + "). " + cauNamViec(ctx, "Cưới hỏi", r) + " " + cauNamViec(ctx, "Gặp gỡ, tìm hiểu", r2));
      ketLuanViec(m, ctx, "cuoi", r);
      var dc = DUYEN_CAU[ctx.quiz.tinh];
      m.them(dc || "Nếu bạn đã yên bề gia thất, hãy đọc các năm được đánh dấu như năm tình cảm ấm lên, hợp để cùng nhau làm một việc lớn. Nếu chưa, đó là những năm nên mở lòng và chịu gặp gỡ nhiều hơn.");
    }
    m.them("Bảng này chỉ nói về thời điểm. Duyên thành hay không còn tùy hai người có hợp cách sống không và đã sẵn sàng chưa; năm thuận chỉ giúp mọi việc trôi hơn, không làm thay phần của bạn.");
    m.ket();
    m.visual = { type: "matran", data: mt };
  };

  B.tu_tuc = function (m, ctx) { mucCung(m, "tu_tuc", "tu_tuc"); };
  B.phu_mau = function (m, ctx) { mucCung(m, "phu_mau", "phu_mau"); };
  B.huynh_de = function (m, ctx) { mucCung(m, "huynh_de", "huynh_de"); };

  B.ban_be = function (m, ctx) {
    var nb = ctx.K.no_boc, hd = ctx.K.huynh_de, di = ctx.K.thien_di;
    m.cung = nb || ctx.menh;
    m.hoiTT = false;
    m.moc = moc(m);
    m.mo();
    m.them(BAN_BE[ctx.nhomMenh()] || BAN_BE.linh_hoat);
    if (nb && hd && di) {
      var bo = [
        { c: nb, ten: "bạn bè, đồng nghiệp" },
        { c: hd, ten: "anh chị em và bạn thân ngang vai" },
        { c: di, ten: "người quen ngoài xã hội" }
      ].sort(function (a, b) { return b.c.diem - a.c.diem; });
      m.them("Ba cung nói về những người quanh bạn: Nô Bộc (bạn bè, đồng nghiệp) " + nb.diem + " điểm, Huynh Đệ (anh chị em, bạn thân ngang vai) " + hd.diem + " điểm, Thiên Di (người gặp ngoài xã hội) " + di.diem + " điểm. " +
        (bo[0].c.diem === bo[2].c.diem ? "Ba cung ngang nhau, nên bạn không có nhóm nào trội hẳn: quan hệ tốt hay không tùy từng người, không tùy nhóm."
          : "Nhóm dễ giúp bạn nhất là " + bo[0].ten + "; nhóm cần chọn lọc kỹ hơn là " + bo[2].ten + ". Chọn lọc không có nghĩa là xa lánh, chỉ là đừng trao lòng tin quá sớm."));
    }
    m.them("Một phép thử đơn giản cho tình bạn: sau buổi gặp, bạn thấy mình nhẹ hơn hay nặng hơn? Người làm bạn nhẹ hơn nên được gặp nhiều; người làm bạn nặng hơn thì gặp thưa lại, không cần cắt đứt.");
    m.ket();
  };

  B.viec_tinh = function (m, ctx) {
    var pt = ctx.K.phu_the;
    m.cung = pt || ctx.menh;
    m.hoiTT = false;
    m.moc = moc(m);
    m.mo();
    m.them("Ba việc dưới đây rút từ ba chỗ: cách bạn hay va chạm (đọc từ cung Mệnh), hoàn cảnh tình cảm lúc này, và tình trạng cung Phu Thê trên lá số.");
    var viec = [VIEC_TINH_NHOM[ctx.nhomMenh()] || VIEC_TINH_NHOM.linh_hoat];
    viec.push(VIEC_TINH_TT[ctx.quiz.tinh] || "Mỗi tuần hỏi người mình thương một câu về họ mà bạn chưa biết câu trả lời; sự tò mò giữ cho tình cảm tươi lâu.");
    var sat = pt ? saoTrongChi(ctx, LUC_SAT.concat(["hoa_ky"]), [pt.chi])[0] : null;
    viec.push(sat ? "Khi có chuyện, hẹn giờ nói lại thay vì nói ngay lúc nóng; cung Phu Thê của bạn có " + damSao(sat.sao) + ", nên lời nói lúc giận dễ để lại vết lâu."
      : pt && pt.diem < 50 ? "Đừng chờ người kia đoán ý: nói thẳng điều mình cần bằng một câu ngắn, mỗi lần một điều."
        : "Nói lời cảm ơn cho những việc nhỏ hằng ngày; cung Phu Thê của bạn có nền tốt, và nền tốt được giữ bằng chính những điều nhỏ ấy.");
    m.themDs(viec, "ol", "Ba việc cho chuyện tình cảm");
    m.ket();
  };

  /* =====================================================================
     14. BỘ DỰNG TỪNG MỤC — PHẦN V: THÂN TÂM
     ===================================================================== */
  var VIEC_SUC_NHOM = {
    cam_lai: "Chặn một khung giờ nghỉ cố định trong lịch làm việc và giữ nó như giữ một cuộc hẹn quan trọng; bạn quen lo cho người khác trước mình.",
    xung_pha: "Thêm một ngày nghỉ hẳn sau mỗi đợt làm dồn; bạn có sức bật tốt nên dễ quên rằng cơ thể cũng cần được trả lại.",
    muu_tri: "Mỗi ngày có ba mươi phút không màn hình, không đọc, không nghĩ việc; đầu óc bạn chạy nhiều hơn chân tay nên cần được tắt máy.",
    toa_sang: "Giới hạn số buổi tiệc tùng, thức khuya mỗi tuần và giữ ít nhất hai buổi tối ở nhà; cuộc vui là chỗ bạn hao sức mà ít nhận ra.",
    em_diu: "Tìm một hoạt động có bạn cùng tập như đi bộ, yoga, bơi, để có người kéo mình đi; bạn dễ nhường giờ của mình cho việc của người khác.",
    linh_hoat: "Giữ giờ ăn, giờ ngủ cố định dù lịch thay đổi; nếp sinh hoạt đều là cái trục giúp bạn khỏi bị cuốn theo nhịp của người khác."
  };
  var NHAC_KHAM = "Những điều trên là xu hướng cơ địa đọc theo lá số, không phải chẩn đoán. Khám sức khỏe định kỳ và nghe lời bác sĩ vẫn là cách biết đúng nhất về cơ thể mình.";

  // Tỷ lệ ngũ hành: ưu tiên tám chữ Bát Tự; không có thì ước theo lá số
  // (nạp âm ×3, cục ×2, chính tinh tại Mệnh ×2, tại Tật Ách và cung Thân ×1, hành cung Mệnh ×1).
  function nguHanhPct(ctx) {
    var bt = ctx.batTu, r = {}, co = false;
    if (bt && laDT(bt.nguHanhPct)) {
      HANH.forEach(function (h) { var v = so(bt.nguHanhPct[h]); r[h] = v != null && v > 0 ? v : 0; if (r[h] > 0) { co = true; } });
      if (co) { return { pct: r, nguon: "bt" }; }
    }
    var w = {};
    HANH.forEach(function (h) { w[h] = 0; });
    function cong(h, n) { if (Object.prototype.hasOwnProperty.call(w, h)) { w[h] += n; } }
    cong(ctx.hanhMenh, 3);
    cong(ctx.hanhCuc, 2);
    chinhTinhCua(ctx.menh).forEach(function (s) { cong(s.hanh, 2); });
    if (ctx.K.tat_ach) { chinhTinhCua(ctx.K.tat_ach).forEach(function (s) { cong(s.hanh, 1); }); }
    if (ctx.than !== ctx.menh) { chinhTinhCua(ctx.than).forEach(function (s) { cong(s.hanh, 1); }); }
    cong(str(ctx.menh.hanhCung), 1);
    var tong = 0;
    HANH.forEach(function (h) { tong += w[h]; });
    HANH.forEach(function (h) { r[h] = tong ? Math.round(w[h] * 100 / tong) : 20; });
    return { pct: r, nguon: "laso" };
  }
  function hanhCucTri(pct) {
    var a = HANH.slice().sort(function (x, y) { return (pct[y] - pct[x]) || (HANH.indexOf(x) - HANH.indexOf(y)); });
    return { cao: a[0], thap: a[a.length - 1] };
  }

  B.tat_ach = function (m, ctx) {
    mucCung(m, "tat_ach", "tat_ach", { sau: function (mm) { mm.them(NHAC_KHAM); } });
  };

  B.tang_phu = function (m, ctx) {
    var tat = ctx.K.tat_ach, hm = ctx.hanhMenh;
    m.cung = tat || ctx.menh;
    m.hoiTT = false;
    m.moc = moc(m);
    m.mo();
    m.them("Bản mệnh của bạn thuộc hành " + hm + ". " + str(lay(ctx.ND, "hanhMenh." + hm + ".tang")), null, "hanhMenh|tang");
    if (tat) {
      var tang = dsCT(ctx, tat, "tang", 5);
      if (tang.length) {
        m.them("Cung Tật Ách (cung về sức khỏe) của bạn " + ctx.coSaoDu(tat) + ". Theo sao này, những chỗ nên để ý sớm là " + noiDs(tang) +
          ". Đây là nơi cơ thể bạn hay “lên tiếng” đầu tiên mỗi khi làm quá sức, thức khuya hoặc căng thẳng kéo dài.");
      }
    }
    var nh = nguHanhPct(ctx), ct = hanhCucTri(nh.pct);
    if (nh.nguon === "bt") {
      m.them("Thanh màu bên dưới lấy từ tám chữ Bát Tự của bạn (năm, tháng, ngày, giờ sinh đổi thành can chi rồi quy ra năm hành). Hành dày nhất là " + ct.cao + " (" + nh.pct[ct.cao] + "%), hành mỏng nhất là " + ct.thap + " (" + nh.pct[ct.thap] + "%).");
      if (nh.pct[ct.cao] >= 28) { m.them(lay(ctx.ND, "batTu.hanhThua." + ct.cao), null, "bt|thua|" + ct.cao); }
      if (nh.pct[ct.thap] <= 15) { m.them(lay(ctx.ND, "batTu.hanhThieu." + ct.thap), null, "bt|thieu|" + ct.thap); }
    } else {
      m.them("Thanh màu bên dưới ước lượng tỷ lệ năm hành trên lá số của bạn, tính từ hành bản mệnh, hành cục và các chính tinh ở cung Mệnh, cung Thân, cung Tật Ách. Hành dày nhất là " + ct.cao + ", hành mỏng nhất là " + ct.thap +
        ". Hành dày thì tạng ứng với nó dễ làm việc quá mức; hành mỏng thì tạng ứng với nó cần được bồi thêm.");
    }
    m.them(NHAC_KHAM);
    m.ket();
    m.visual = { type: "nguhanh", data: nh.pct };
  };

  B.cam_xuc = function (m, ctx) {
    var menh = ctx.menh, tat = ctx.K.tat_ach, phuc = ctx.K.phuc_duc;
    m.cung = menh;
    m.moc = moc(m);
    m.mo();
    doanKhiaCanh(m, menh, "cam_xuc", { boHai: true });
    var chis = [menh.chi];
    if (tat) { chis.push(tat.chi); }
    if (phuc) { chis.push(phuc.chi); }
    var ds = saoTrongChi(ctx, ["thien_khoc", "thien_hu", "linh_tinh", "hoa_tinh", "co_than", "qua_tu", "hoa_ky"], chis).slice(0, 4);
    m.them(ds.length ? "Về phía sao, ba cung gần với đời sống cảm xúc nhất (Mệnh, Phúc Đức, Tật Ách) có " + moTaViTri(ds, true, ctx) + ". Nhóm sao này làm cảm xúc đọng lại lâu hơn: buồn, lo hay bực mà không nói ra. Khi cảm xúc không có lối thoát, thân thể thường gánh thay bằng mất ngủ, đau đầu, đau dạ dày. Tìm một lối xả đều đặn (viết, vận động, nói với người tin cậy) có ích hơn cố nén."
      : "Ba cung gần với đời sống cảm xúc nhất (Mệnh, Phúc Đức, Tật Ách) của bạn không có nhóm sao chủ về buồn lo dai dẳng. Cảm xúc của bạn vì thế đến rồi đi khá nhanh; điều cần chỉ là đừng bỏ qua tín hiệu mệt của cơ thể khi đang mải việc.");
    quizDoan(m, "met_moi");
    m.ket();
  };

  B.an_uong = function (m, ctx) {
    var tat = ctx.K.tat_ach || ctx.menh;
    m.cung = tat;
    m.hoiTT = false;
    m.moc = moc(m);
    m.mo();
    doanKhiaCanh(m, tat, "an_uong", { boHai: true });
    m.them(AN_HANH[ctx.hanhMenh]);
    m.them("Hai gợi ý trên, một theo sao ở cung Tật Ách, một theo hành bản mệnh, phần lớn sẽ trùng nhau. Chỗ nào chúng khác nhau, hãy nghe cơ thể mình: món nào ăn xong thấy nhẹ người, ngủ ngon thì giữ; món nào ăn xong thấy nặng, mệt thì bớt.");
    m.ket();
  };

  B.van_dong = function (m, ctx) {
    var menh = ctx.menh;
    m.cung = menh;
    m.hoiTT = false;
    m.moc = moc(m);
    m.mo();
    doanKhiaCanh(m, menh, "van_dong", { boHai: true });
    m.them(VAN_DONG_HANH[ctx.hanhMenh]);
    m.them("Dù chọn môn nào, mức vừa đủ là tập xong thấy khỏe hơn chứ không rã rời. Ba buổi một tuần, mỗi buổi ba mươi phút, giữ được suốt năm, có ích hơn một tháng tập hăng rồi bỏ.");
    m.ket();
  };

  B.giac_ngu = function (m, ctx) {
    var menh = ctx.menh, tat = ctx.K.tat_ach, phuc = ctx.K.phuc_duc;
    m.cung = menh;
    m.hoiTT = false;
    m.moc = moc(m);
    m.mo();
    doanKhiaCanh(m, menh, "giac_ngu", { boHai: true });
    var chis = [menh.chi];
    if (tat) { chis.push(tat.chi); }
    if (phuc) { chis.push(phuc.chi); }
    var ds = saoTrongChi(ctx, ["thien_hu", "thien_khoc", "linh_tinh", "hoa_ky", "dia_khong"], chis).slice(0, 3);
    if (ds.length) {
      m.them("Trên lá số, " + moTaViTri(ds, false, ctx) + " là những sao dễ làm đầu óc khó tắt khi nằm xuống: người thì hay nghĩ chuyện chưa xong, người thì hay tỉnh giữa đêm. Một cuốn sổ đặt cạnh giường để viết ra việc đang lo thường giúp giấc ngủ đến nhanh hơn.");
    }
    m.them("Theo nhịp sinh học cổ truyền, từ khoảng mười một giờ đêm đến ba giờ sáng là lúc cơ thể sửa chữa nhiều nhất. Bạn không cần ngủ sớm mỗi ngày; chỉ cần vài đêm mỗi tuần lên giường trước mười một giờ đã tạo ra khác biệt thấy được sau một tháng.");
    m.ket();
  };

  B.va_cham = function (m, ctx) {
    var menh = ctx.menh, tat = ctx.K.tat_ach, di = ctx.K.thien_di;
    m.hoiTT = false;
    m.moc = moc(m);
    m.mo();
    var chis = [menh.chi];
    if (tat) { chis.push(tat.chi); }
    if (di) { chis.push(di.chi); }
    var ds = saoTrongChi(ctx, ["kinh_duong", "da_la", "hoa_tinh", "linh_tinh", "dia_khong", "dia_kiep", "thien_hinh", "kiep_sat"], chis);
    if (ds.length) {
      m.them("Tử Vi đọc chuyện va chạm qua nhóm sát tinh nằm ở ba cung: Mệnh (bản thân), Tật Ách (sức khỏe) và Thiên Di (đi lại bên ngoài). Trên lá số của bạn, ba cung ấy có các sao dưới đây. Hãy đọc như lời nhắc cẩn thận, không phải lời báo trước chuyện xấu.");
      m.themDs(ds.slice(0, 5).map(function (x) { return damSao(x.sao) + " ở cung " + x.cung.ten + ": " + VA_CHAM[x.sao.key] + "."; }), "ul", "Chỗ nên chậm lại một nhịp");
    } else {
      m.them("Tử Vi đọc chuyện va chạm qua nhóm sát tinh nằm ở ba cung: Mệnh (bản thân), Tật Ách (sức khỏe) và Thiên Di (đi lại bên ngoài). Ba cung ấy trên lá số của bạn không có sát tinh lớn nào, nên bạn không có chỗ dễ sơ ý đặc biệt. Sự cẩn thận thông thường khi đi lại, làm việc là đủ.");
    }
    var y = di ? namTieuHanToi(ctx, di.chi, ctx.namXem, 12) : null, y2 = tat ? namTieuHanToi(ctx, tat.chi, ctx.namXem, 12) : null;
    if (y || y2) {
      m.them("Về thời điểm: " + (y ? "năm " + y + " tiểu hạn (vận của năm) đi qua cung Thiên Di" : "") + (y && y2 ? ", còn " : "") + (y2 ? "năm " + y2 + " tiểu hạn đi qua cung Tật Ách" : "") +
        ". Đó là những năm nên để ý hơn chuyện đi lại và sức khỏe: kiểm tra xe cộ, đừng lái khi mệt, khám tổng quát một lần.");
    }
    m.them("Phần lớn sự cố đến vào lúc vội, lúc mệt hoặc lúc đầu óc để ở nơi khác. Thói quen đơn giản nhất là dừng lại ba giây trước khi nổ máy xe, cầm dao, leo thang.");
    m.ket();
  };

  B.hoi_phuc = function (m, ctx) {
    var tat = ctx.K.tat_ach, phuc = ctx.K.phuc_duc;
    m.hoiTT = false;
    m.moc = moc(m);
    m.mo();
    var ds = saoTrongChi(ctx, ["thien_giai", "dia_giai", "giai_than", "thien_y", "thien_duc", "nguyet_duc", "thien_tho"], MUOI_HAI);
    var gan = ds.filter(function (x) { return ["menh", "tat_ach", "phuc_duc", "thien_di"].indexOf(x.cung.key) >= 0; });
    m.them("Khả năng hồi phục đọc qua nhóm sao “giải”, tức những sao giúp chuyện xấu nhẹ đi và người mau khỏe lại: **Thiên Giải**, **Địa Giải**, **Giải Thần**, **Thiên Y**, **Thiên Đức**, **Nguyệt Đức**, **Thiên Thọ**. " +
      (ds.length ? "Trên lá số của bạn: " + moTaViTri(ds.slice(0, 6), false, ctx) + ". " : "") +
      (gan.length ? "Trong đó " + noiDs(gan.slice(0, 3).map(function (x) { return damTen(x.sao); })) + " nằm ở những cung gần với thân thể và tinh thần, nên bạn thuộc kiểu người ốm thì mau khỏe, vấp thì mau đứng dậy."
        : "Các sao này không nằm ở những cung gần với thân thể (Mệnh, Tật Ách, Phúc Đức), nên sức hồi phục của bạn không đến sẵn; nó đến từ nếp sống đều và từ việc chịu nghỉ đúng lúc."));
    if (tat && tat.trangSinh && tat.trangSinh.key) {
      var nd = lay(ctx.ND, "trangSinh." + tat.trangSinh.key);
      if (nd) { m.them("Cung Tật Ách của bạn có sao **" + tat.trangSinh.ten + "** thuộc vòng Tràng sinh (vòng mười hai sao mô tả nhịp sinh trưởng). " + str(nd.chung), { cung: tat.ten }, "ts|" + tat.trangSinh.key + "|chung|" + tat.chi); }
    }
    if (phuc) {
      m.them("Cung Phúc Đức (cung về nền tinh thần) của bạn đạt " + phuc.diem + " điểm. " + (phuc.diem >= 57 ? "Nền tinh thần dày giúp bạn giữ được bình tĩnh lúc ốm đau, và đó đã là một nửa của hồi phục." : phuc.diem >= 50 ? "Nền tinh thần ở mức cân bằng: lúc yếu, bạn cần người ở cạnh để đỡ phần lo." : "Nền tinh thần dễ chao khi cơ thể mệt, nên lúc ốm hãy để người thân lo giúp các việc khác, đừng vừa ốm vừa gánh."));
    }
    var mm = MET_MOI_CAU[ctx.quiz.met_moi];
    if (mm) { m.them(mm); }
    m.ket();
  };

  B.viec_suc = function (m, ctx) {
    var tat = ctx.K.tat_ach;
    m.cung = tat || ctx.menh;
    m.hoiTT = false;
    m.moc = moc(m);
    m.mo();
    m.them("Ba việc dưới đây rút từ ba chỗ: hành bản mệnh " + ctx.hanhMenh + ", sao ở cung Tật Ách, và nhịp sống đi kèm tính cách của bạn. Cả ba đều nhỏ, làm được ngay, không cần mua gì.");
    var viec = [SUC_HANH[ctx.hanhMenh]];
    var tang = tat ? dsCT(ctx, tat, "tang", 3) : [];
    viec.push(tang.length ? "Khi khám sức khỏe định kỳ, nhờ bác sĩ xem kỹ hơn nhóm " + noiDs(tang) + "; đó là những chỗ cung Tật Ách gợi ý nên để ý sớm."
      : "Khám sức khỏe tổng quát mỗi năm một lần, kể cả khi thấy mình vẫn khỏe; biết sớm bao giờ cũng nhẹ hơn biết muộn.");
    viec.push(VIEC_SUC_NHOM[ctx.nhomMenh()] || VIEC_SUC_NHOM.linh_hoat);
    m.themDs(viec, "ol", "Ba việc cho sức khỏe");
    m.ket();
  };

  /* =====================================================================
     15. BỘ DỰNG TỪNG MỤC — PHẦN VI: THIÊN THỜI
     ===================================================================== */
  var HOA_VAN = {
    loc: "**Hóa Lộc** (chỗ dễ có lộc), nên chặng này dễ có thêm nguồn thu hoặc cơ hội mới",
    quyen: "**Hóa Quyền** (chỗ bạn cầm lái), nên chặng này bạn dễ được giao quyền quyết",
    khoa: "**Hóa Khoa** (chỗ được ghi nhận), nên chặng này công sức của bạn dễ được nhìn thấy",
    ky: "**Hóa Kỵ** (chỗ hay vướng bận), nên chặng này có một mối bận lòng cần gỡ cho xong"
  };
  var DIEM_CHANG_TOI = {
    cao: "Chặng tới có nhiều sao đỡ. Điều nên làm từ bây giờ là chuẩn bị sẵn một việc lớn để bắt tay vào ngay khi chặng mở ra, thay vì đợi tới lúc đó mới nghĩ.",
    vua: "Chặng tới ở thế cân bằng: không có gió lớn đẩy, cũng không có dốc cao chắn. Kết quả của chặng ấy tùy nhiều vào hướng bạn chọn trong một, hai năm đầu.",
    thap: "Chặng tới có lực cản. Hãy vào chặng ấy với hành lý nhẹ: ít nợ, sức khỏe ổn, một nghề vững trong tay. Chặng khó dạy nhiều hơn chặng dễ, miễn là mình không bị kiệt sức."
  };
  var DIEM_NAM_TOI = {
    cao: "Năm tới nghiêng về thuận. Việc gì đang ấp ủ nên chuẩn bị xong trong năm nay, để sang năm chỉ còn việc bắt tay vào làm.",
    vua: "Năm tới ở thế cân bằng. Không cần chờ đợi gì đặc biệt; cứ giữ nhịp đều và làm cho xong những việc đang dở.",
    thap: "Năm tới có lực cản. Từ bây giờ nên để dành thêm, bớt cam kết mới, và hoãn những khoản chi lớn chưa thật cần."
  };
  var QUAN_TAM_CUNG = { su_nghiep: "quan_loc", tai_loc: "tai_bach", tinh_duyen: "phu_the", suc_khoe: "tat_ach", hieu_minh: "menh" };
  var QUAN_TAM_TEN = { su_nghiep: "công việc", tai_loc: "tiền bạc", tinh_duyen: "tình cảm", suc_khoe: "sức khỏe", hieu_minh: "việc hiểu chính mình" };

  B.thoi_gian = function (m, ctx) {
    var L = ctx.laSo, dv0 = ctx.dvList[0];
    m.hoiTT = false;
    m.moc = moc(m);
    m.mo();
    m.them(lay(ctx.ND, "daiVan.gioiThieu"), null, "daiVan|gt");
    m.them("Với lá số của bạn: cục là **" + ctx.tkGoc.cuc + "**, nên chặng đại vận đầu tiên bắt đầu từ " + (dv0 ? dv0.tuTuoi : (so(lay(L, "cuc.so")) || 2)) + " tuổi, ngay tại cung Mệnh. Bạn là " + str(L.amDuong) +
      ", nên các chặng sau đi " + (L.thuan ? "thuận (theo chiều kim đồng hồ trên lá số)" : "nghịch (ngược chiều kim đồng hồ trên lá số)") + ", mỗi chặng mười năm qua một cung. Tuổi dùng ở đây là tuổi âm, tức tuổi mụ: năm " + ctx.namXem + " bạn " + ctx.tuoi + " tuổi.");
    m.them(lay(ctx.ND, "luuNien.gioiThieu"), null, "luuNien|gt");
    m.them("Cách dùng ba lớp này khá đơn giản. Đại vận cho biết mười năm này hợp làm loại việc gì. Lưu niên cho biết năm nào nên bước tới, năm nào nên giữ. Từng tháng thì giúp bạn xếp lịch. Các mục tiếp theo đi lần lượt từ lớp rộng tới lớp hẹp.");
    m.ket();
  };

  B.ban_do_van = function (m, ctx) {
    m.hoiTT = false;
    m.moc = moc(m);
    m.mo();
    var dv = duongVanData(ctx).filter(function (v) { return v.tuTuoi <= 84; });
    if (dv.length) {
      var xs = dv.slice().sort(function (a, b) { return (b.diem - a.diem) || (a.tuTuoi - b.tuTuoi); });
      var cao = xs[0], thapD = xs[xs.length - 1].diem;
      var thap = dv.filter(function (v) { return v.diem === thapD; });
      var khoang = function (v) { return v.tuTuoi + " đến " + v.denTuoi + " tuổi (cung " + v.cungTen + ")"; };
      m.them("Bản đồ bên dưới vẽ " + dv.length + " chặng đại vận của bạn. Mỗi cột là một chặng mười năm; con số trên cột là điểm của chặng, tính từ cung mà chặng ấy đi qua cùng ba cung chiếu về nó. Cột càng cao, đường càng êm; cột thấp là chặng cần đi chậm và chuẩn bị kỹ hơn.");
      m.them("Chặng cao nhất là từ " + cao.tuTuoi + " đến " + cao.denTuoi + " tuổi, khi đại vận qua cung " + cao.cungTen + " (" + cao.diem + " điểm)." +
        (thapD < cao.diem ? " Thấp nhất, cùng " + thapD + " điểm, là " + (thap.length > 1 ? "các chặng " : "chặng ") + noiDs(thap.slice(0, 4).map(khoang)) + "." +
          (thapD >= 50 ? " Không chặng nào dưới 50 điểm, tức là không có chặng nào sao cản lấn hẳn sao đỡ." : "") : " Các chặng còn lại ngang điểm nhau.") +
        (ctx.dv && !ctx.dvChuaVao ? " Năm " + ctx.namXem + " bạn " + ctx.tuoi + " tuổi, đang ở chặng " + ctx.dv.tuTuoi + " đến " + ctx.dv.denTuoi + " tuổi (cột có chữ “đang đi”)."
          : ctx.dv ? " Năm " + ctx.namXem + " bạn " + ctx.tuoi + " tuổi, chưa bước vào chặng đầu tiên (bắt đầu từ " + ctx.dv.tuTuoi + " tuổi)." : ""));
    }
    var KH = lay(ctx.ND, "daiVan.changKhoang"), ten = null;
    if (laDT(KH)) {
      Object.keys(KH).forEach(function (k) { var kh = mang(KH[k]); if (ten == null && ctx.tuoi >= kh[0] && ctx.tuoi <= kh[1]) { ten = k; } });
    }
    if (ten) { m.them(lay(ctx.ND, "daiVan.chang." + ten), null, "daiVan|chang"); }
    m.ket();
    m.visual = { type: "duongvan", data: dv };
  };

  // Khung chung cho hai mục "chặng đang đi" và "chặng tới".
  function mucChang(m, ctx, v, hienTai) {
    m.hoiTT = false;
    var c = v ? ctx.cungTai(v.chi) : null;
    if (!v || !c) {
      m.moc = moc(m);
      m.mo();
      m.them(hienTai ? "Lá số chưa đủ dữ kiện để xác định chặng đại vận bạn đang đi. Bạn vẫn có thể đọc bản đồ các chặng ở mục trước để thấy hình dáng chung của đường đời."
        : "Sau chặng hiện tại, lá số không còn chặng đại vận nào trong khoảng tuổi thường xét. Phần đáng đọc lúc này là chặng bạn đang đi và từng năm trong đó.");
      m.ket();
      return;
    }
    var d = so(v.diem) != null ? v.diem : c.diem;
    m.cung = c;
    m.tkTT = { cung: c.ten };
    m.moc = (hienTai && mocCT(m, c, "dai_van")) || moc(m);
    m.mo();
    var tot = phuNoiBat(c, "tot", 3), xau = phuNoiBat(c, "xau", 2);
    var dau = hienTai
      ? (ctx.dvChuaVao ? "Năm " + ctx.namXem + " bạn " + ctx.tuoi + " tuổi (tuổi âm), chưa bước vào chặng đại vận đầu tiên. Chặng ấy bắt đầu từ " + v.tuTuoi + " tuổi (năm " + v.namTu + ") và kéo tới " + v.denTuoi + " tuổi."
        : "Năm " + ctx.namXem + " bạn " + ctx.tuoi + " tuổi (tuổi âm), đang ở chặng đại vận từ " + v.tuTuoi + " đến " + v.denTuoi + " tuổi (năm " + v.namTu + " đến " + v.namDen + ").")
      : "Từ năm " + v.namTu + ", khi bạn " + v.tuTuoi + " tuổi, bạn bước sang một chặng mới, kéo dài tới " + v.denTuoi + " tuổi (năm " + v.namDen + ").";
    m.them(dau + " Chặng này đi qua cung " + c.ten + " tại " + c.chiTen + ", cung về " + ctx.mang(c.key) + ", " + ctx.coSaoDu(c) +
      (tot.length ? ", đi cùng " + noiDs(tot.map(damSao)) : "") + (xau.length ? (tot.length ? ", bên cạnh " : ", đi cùng ") + noiDs(xau.map(damSao)) : "") +
      ". Điểm của chặng là " + d + ", thuộc nhóm “" + ctx.nhan(d) + "”.");
    m.them(lay(ctx.ND, "daiVan.theoCung." + c.key), { cung: c.ten }, "daiVan|cung|" + c.key);
    doanChinhTinh(m, c, "dai_van", { boCapY: true });
    m.them(hienTai ? lay(ctx.ND, "daiVan.theoDiem." + mucDiem(d)) : DIEM_CHANG_TOI[mucDiem(d)]);
    var th = tuHoaData(ctx), tp = ctx.tamPhuongChi(c.chi), y = [];
    ["loc", "quyen", "khoa", "ky"].forEach(function (h) { if (th[h] && tp.indexOf(m12(th[h].chi)) >= 0) { y.push(HOA_VAN[h]); } });
    if (y.length) { m.them("Nhóm cung chiếu về cung " + c.ten + " có " + y.join("; có ") + "."); }
    var bt = ctx.batTu, tuoiXet = hienTai ? ctx.tuoi : v.tuTuoi + 2, vb = null;
    if (bt) { mang(bt.daiVan).forEach(function (x) { if (laDT(x) && vb == null && tuoiXet >= x.tuTuoi && tuoiXet <= x.denTuoi) { vb = x; } }); }
    if (vb && str(vb.thapThan)) {
      var cau = str(lay(ctx.ND, "batTu.daiVanThapThan." + vb.thapThan));
      if (cau && !ctx.nguon["bt|dv|" + vb.thapThan]) {
        m.them("Đặt cạnh Bát Tự (cách đọc lá số theo tám chữ can chi): quanh tuổi này, đại vận Bát Tự của bạn là **" + str(vb.canChi) + "** (" + vb.tuTuoi + " đến " + vb.denTuoi + " tuổi), mang khí **" + vb.thapThan + "**. " + cau, null, "bt|dv|" + vb.thapThan);
      }
    }
    if (hienTai) {
      quizDoan(m, "chang");
      if (!ctx.dvChuaVao && v.denTuoi > ctx.tuoi) { m.them("Chặng này còn " + (v.denTuoi - ctx.tuoi) + " năm nữa, đến hết năm " + v.namDen + ". Việc nào cần đúng “khí” của cung " + c.ten + " thì nên làm trong khoảng ấy."); }
    } else if (ctx.dv) {
      var dn = so(ctx.dv.diem) != null ? ctx.dv.diem : 50;
      m.them(d > dn ? "So với chặng hiện tại (" + dn + " điểm), chặng tới cao hơn. Những gì bạn rèn bây giờ sẽ có chỗ dùng; đừng bỏ dở việc học và những mối quan hệ đang vun."
        : d < dn ? "So với chặng hiện tại (" + dn + " điểm), chặng tới thấp hơn. Nên dùng mấy năm còn lại của chặng này để dành dụm, trả bớt nợ và chăm sức khỏe, như người chuẩn bị đi một đoạn đường dài."
          : "Chặng tới ngang điểm với chặng hiện tại, nên nhịp sống không đổi đột ngột; thứ thay đổi là mảng đời được soi vào, từ " + ctx.mang(ctx.dv.key) + " sang " + ctx.mang(c.key) + ".");
    }
    m.ket();
    m.visual = { type: "doanvan", data: doanVanData(ctx, v) };
  }

  B.chang_nay = function (m, ctx) { mucChang(m, ctx, ctx.dv, true); };
  B.chang_toi = function (m, ctx) { mucChang(m, ctx, ctx.dvToi, false); };

  B.dinh_cao = function (m, ctx) {
    m.hoiTT = false;
    m.moc = moc(m);
    m.mo();
    m.them(lay(ctx.ND, "daiVan.dinhCao"), null, "daiVan|dinhCao");
    var ds = ctx.dvList.filter(function (v) { return v.tuTuoi <= 84 && v.denTuoi >= 15; }).map(function (v) {
      var c = ctx.cungTai(v.chi);
      return { v: v, c: c, d: so(v.diem) != null ? v.diem : (c ? c.diem : 50) };
    }).filter(function (x) { return !!x.c; }).sort(function (a, b) { return (b.d - a.d) || (a.v.tuTuoi - b.v.tuTuoi); });
    if (ds.length) {
      var x = ds[0], vt = viTriChang(ctx, x.v);
      m.them("Trên lá số của bạn, chặng có điểm cao nhất là từ " + x.v.tuTuoi + " đến " + x.v.denTuoi + " tuổi (năm " + x.v.namTu + " đến " + x.v.namDen + "), khi đại vận đi qua cung " + x.c.ten + ", " + ctx.coSaoDu(x.c) + ", " + x.d +
        " điểm. Vì chặng này đi qua cung " + x.c.ten + ", đỉnh cao của bạn nghiêng về mảng " + ctx.mang(x.c.key) + ".");
      if (vt === "dang_di") {
        m.them("Bạn đang ở ngay trong chặng ấy. Đây là lúc nên dồn sức cho việc quan trọng nhất của mình, và nói “không” với những việc làm tản sức. Chặng đẹp qua nhanh hơn mình tưởng.");
      } else if (vt === "sap_toi") {
        m.them("Chặng ấy còn cách hiện tại khoảng " + (x.v.tuTuoi - ctx.tuoi) + " năm. Việc của bây giờ là chuẩn bị ba thứ: một nghề đủ vững, một sức khỏe đủ bền, và vài người đủ tin để cùng đi.");
      } else {
        var sau = ds.filter(function (y) { return y.v.tuTuoi > ctx.tuoi; })[0];
        m.them("Chặng ấy đã ở phía sau. Điều đó không có nghĩa phần hay nhất đã hết: những gì bạn dựng được khi ấy giờ là vốn." +
          (sau ? " Trong các chặng còn ở phía trước, chặng sáng nhất là từ " + sau.v.tuTuoi + " đến " + sau.v.denTuoi + " tuổi, qua cung " + sau.c.ten + " (" + sau.d + " điểm)." : ""));
      }
    }
    m.ket();
  };

  // Khung chung cho hai mục "năm nay" và "năm tới".
  function mucNam(m, ctx, nam, namNay) {
    m.hoiTT = false;
    var L = ctx.luu(nam), c = L ? ctx.cungTai(L.tieuHanChi) : null;
    if (!L || !c) {
      m.moc = moc(m, { nam: nam, cung: "tiểu hạn" });
      m.mo();
      m.them("Lá số này được nạp ở dạng rút gọn nên chưa tính được các sao theo năm cho năm " + nam + ". Hãy mở lại lá số từ Thư phòng để phần lưu niên được tính đủ.");
      m.ket();
      return;
    }
    var d = so(L.diem) != null ? L.diem : 50, nhan = str(L.nhan) || ctx.nhan(d);
    var tuoi = so(L.tuoi) != null ? L.tuoi : nam - ctx.namAm + 1;
    m.cung = c;
    m.tkTT = { cung: c.ten, nam: String(nam) };
    m.moc = moc(m, { nam: nam, cung: c.ten });
    m.mo();
    var dv = laDT(L.daiVan) ? L.daiVan : null, cdv = dv ? ctx.cungTai(dv.chi) : null;
    m.them("Năm " + nam + " là năm " + str(L.canChi) + ", bạn " + tuoi + " tuổi (tuổi âm). Tiểu hạn, tức cung mà năm đó bạn “đứng”, rơi vào cung " + c.ten + " tại " + c.chiTen + ", cung về " + ctx.mang(c.key) + ", " + ctx.coSaoDu(c) +
      ". Điểm của năm là " + d + ", thuộc nhóm “" + nhan + "”" + (cdv ? "; năm này nằm trong chặng đại vận " + dv.tuTuoi + " đến " + dv.denTuoi + " tuổi qua cung " + cdv.ten : "") + ".");
    if (!namNay) { m.them(lay(ctx.ND, "luuNien.namToi"), { nam: String(nam), cung: c.ten }, "luuNien|namToi"); }
    m.them(lay(ctx.ND, "luuNien.theoCung." + c.key), { cung: c.ten }, "luuNien|cung|" + c.key);
    doanKhiaCanh(m, c, "luu_nien", { boHai: true });
    var sl = mang(mang(L.sao)[m12(L.tieuHanChi)]).filter(laDT);
    if (sl.length) {
      var tot = sl.filter(function (s) { return !!s.tot; }), xau = sl.filter(function (s) { return !s.tot; });
      m.them("Mỗi năm, lá số có thêm một lớp sao lưu (sao đi theo năm, tên bắt đầu bằng chữ L.). Năm " + nam + ", các sao lưu ghé cung " + c.ten + " gồm " +
        (tot.length ? noiDs(tot.map(damTen)) + " (sao đỡ)" : "") + (tot.length && xau.length ? ", cùng " : "") + (xau.length ? noiDs(xau.map(damTen)) + " (sao cần để ý)" : "") + ".");
      [xau[0], tot[0]].forEach(function (s) {
        if (!s) { return; }
        m.them(lay(ctx.ND, "saoLuu." + s.key + ".nam"), { cung: c.ten }, "sl|" + s.key);
      });
    } else {
      var tp = ctx.tamPhuongChi(c.chi).slice(1), quanh = [];
      tp.forEach(function (ch) { mang(mang(L.sao)[ch]).forEach(function (s) { if (laDT(s) && quanh.length < 4) { quanh.push(s); } }); });
      m.them("Mỗi năm, lá số có thêm một lớp sao lưu (sao đi theo năm, tên bắt đầu bằng chữ L.). Năm " + nam + " không có sao lưu nào đóng ngay cung " + c.ten +
        (quanh.length ? "; ảnh hưởng đến từ ba cung chiếu về, nơi có " + noiDs(quanh.map(damTen)) : "") + ". Năm như vậy thường ít biến động lớn: việc đến đều, tùy sức mình mà làm.");
    }
    m.them(namNay ? lay(ctx.ND, "luuNien.theoDiem." + mucDiem(d)) : DIEM_NAM_TOI[mucDiem(d)]);
    var co = [];
    if (L.tamTai) { co.push("năm tam tai của tuổi bạn"); }
    if (L.phamThaiTue) { co.push("năm trùng chi với năm sinh (phạm Thái Tuế)"); }
    if (L.xungThaiTue) { co.push("năm xung với chi năm sinh (xung Thái Tuế)"); }
    if (co.length) { m.them("Năm " + nam + " cũng là " + noiDs(co) + ". Điều này chỉ nhắc bạn đi chậm và giữ chắc hơn thường lệ; mục “Tam tai và xung Thái Tuế” ở cuối phần này nói rõ nên làm gì."); }
    var bt = ctx.batTu, bl = null;
    if (bt && typeof bt.luuNien === "function") { try { bl = bt.luuNien(nam); } catch (e) { bl = null; } }
    if (laDT(bl) && str(bl.moTa)) { m.them("Đặt cạnh Bát Tự (cách đọc theo tám chữ can chi), năm này được đọc như sau. " + bl.moTa, null, "bt|ln|" + nam); }
    if (namNay) {
      var qt = ctx.quiz.quan_tam, kq = QUAN_TAM_CUNG[qt], cq = kq ? ctx.K[kq] : null;
      if (cq) {
        m.them("Bạn nói điều đang bận tâm nhất là " + QUAN_TAM_TEN[qt] + ", ứng với cung " + cq.ten + ". " +
          (ctx.tamPhuongChi(c.chi).indexOf(cq.chi) >= 0 ? "Năm nay cung ấy nằm trong nhóm cung được tiểu hạn soi tới, nên chuyện bạn quan tâm sẽ có chuyển động rõ; đây là năm đáng để bỏ công vào nó."
            : "Năm nay cung ấy không nằm trong tâm điểm của tiểu hạn, nên thay đổi lớn, nếu có, sẽ đến từ nỗ lực của bạn nhiều hơn là từ thời vận."));
      }
    }
    m.ket();
    m.visual = { type: "luunien", data: luuNienData(ctx, nam) };
  }

  B.nam_nay = function (m, ctx) { mucNam(m, ctx, ctx.namXem, true); };
  B.nam_toi = function (m, ctx) { mucNam(m, ctx, ctx.namXem + 1, false); };

  B.muoi_hai_thang = function (m, ctx) {
    m.hoiTT = false;
    m.moc = moc(m);
    m.mo();
    m.them(lay(ctx.ND, "thang.gioiThieu"), null, "thang|gt");
    var th = ctx.thangHan(ctx.namXem).filter(function (x) { return so(x.thang) != null && so(x.diem) != null; });
    if (th.length) {
      var xs = th.slice().sort(function (a, b) { return (b.diem - a.diem) || (a.thang - b.thang); });
      var cao = xs.slice(0, 3), thap = xs.slice(-3).reverse();
      var CAU = lay(ctx.ND, "thang.theoDiem") || {};
      var dong = function (x, i, nhom) {
        var c = str(mang(CAU[nhom])[i % 3]).replace(/^[^:]{0,40}:\s*/, "");
        return "**Tháng " + x.thang + "** (" + x.diem + " điểm): " + (c || (nhom === "cao" ? "hợp để khởi sự và gặp người quan trọng." : "nên làm chậm, giữ sức và tránh quyết định vội."));
      };
      m.them("Trong năm " + ctx.namXem + " (tính theo tháng âm lịch), ba tháng sáng nhất của bạn là tháng " + noiDs(cao.map(function (x) { return String(x.thang); })) + "; ba tháng nên đi chậm là tháng " + noiDs(thap.map(function (x) { return String(x.thang); })) + ".");
      m.themDs(cao.map(function (x, i) { return dong(x, i, "cao"); }), "ul", "Ba tháng thuận nhất");
      if (thap[0].diem < cao[0].diem) { m.themDs(thap.map(function (x, i) { return dong(x, i, "thap"); }), "ul", "Ba tháng nên chậm lại"); }
      m.them("Cách dùng: việc cần sức và cần gặp may, như ký kết, ra mắt, phỏng vấn, nên xếp vào tháng sáng. Việc cần yên, như sửa sang, học thêm, nghỉ ngơi, xếp vào tháng chậm. Tháng điểm thấp không phải tháng xấu; nó chỉ hợp với loại việc khác.");
    } else {
      m.them("Lá số này được nạp ở dạng rút gọn nên chưa tính được điểm từng tháng. Hãy mở lại lá số từ Thư phòng để bảng mười hai tháng hiện đủ.");
    }
    m.ket();
    m.visual = { type: "nhiet", data: th.map(function (x) { return { thang: x.thang, diem: x.diem, nhan: str(x.nhan) || ctx.nhan(x.diem) }; }) };
  };

  function tamNamData(ctx) {
    return ctx.nam8().map(function (y) {
      var L = ctx.luu(y);
      if (!L) { return null; }
      var c = ctx.cungTai(L.tieuHanChi), d = so(L.diem) != null ? L.diem : 50;
      return { nam: y, canChi: canChiNam(ctx, y), diem: d, nhan: str(L.nhan) || ctx.nhan(d), cungTen: c ? c.ten : "", cungKey: c ? c.key : "" };
    }).filter(laDT);
  }

  B.tam_nam = function (m, ctx) {
    m.hoiTT = false;
    m.moc = moc(m);
    m.mo();
    var a = tamNamData(ctx);
    if (a.length) {
      var mo = a.filter(function (x) { return x.diem >= 57; }), giu = a.filter(function (x) { return x.diem <= 43; });
      m.them("Tám cột bên dưới là điểm của tám năm, từ " + a[0].nam + " đến " + a[a.length - 1].nam + ". Điểm mỗi năm tính từ các sao lưu tốt, xấu ở cung tiểu hạn và những cung chiếu về, cộng với nền của chính cung ấy và của chặng đại vận đang đi. " +
        (mo.length ? "Năm mở (từ 57 điểm trở lên) gồm " + dsNam(ctx, mo.map(function (x) { return x.nam; })) + ". " : "Tám năm này không có năm nào vượt hẳn lên. ") +
        (giu.length ? "Năm nên giữ (từ 43 điểm trở xuống) gồm " + dsNam(ctx, giu.map(function (x) { return x.nam; })) + ". " : "Không có năm nào rơi xuống mức phải giữ chặt. ") +
        "Các năm còn lại ở thế cân bằng.");
      var xs = a.slice().sort(function (x, y) { return (y.diem - x.diem) || (x.nam - y.nam); });
      var cao = xs[0], thap = xs[xs.length - 1];
      m.them("Năm sáng nhất là " + namCC(ctx, cao.nam) + ", " + cao.diem + " điểm, tiểu hạn ở cung " + cao.cungTen + ": nếu có việc lớn về " + ctx.mang(cao.cungKey) + ", đây là năm đáng chọn." +
        (thap.diem < cao.diem ? " Năm cần giữ chắc nhất là " + namCC(ctx, thap.nam) + ", " + thap.diem + " điểm, tiểu hạn ở cung " + thap.cungTen + ": năm ấy nên làm ít mà kỹ, nhất là ở mảng " + ctx.mang(thap.cungKey) + "." : ""));
      m.them("Cách dùng bảng này: dồn việc lớn vào năm mở; dùng năm giữ để học, sửa sang và dành dụm. Hai năm thấp liền nhau thì nên chuẩn bị quỹ dự phòng từ năm trước đó. Điểm năm chỉ là thời tiết; người đã mang áo mưa thì trời mưa vẫn đi được.");
    } else {
      m.them("Lá số này được nạp ở dạng rút gọn nên chưa tính được điểm từng năm. Hãy mở lại lá số từ Thư phòng để bảng tám năm hiện đủ.");
    }
    m.ket();
    m.visual = { type: "luunien8", data: a.map(function (x) { return { nam: x.nam, canChi: x.canChi, diem: x.diem, nhan: x.nhan }; }) };
  };

  B.viec_lon = function (m, ctx) {
    m.hoiTT = false;
    m.moc = moc(m);
    m.mo();
    var ds = ["cuoi", "mua_nha", "doi_viec"];
    if (ctx.quiz.nghe === "lam_chu" || ctx.quiz.nghe === "tu_do") { ds.push("mo_rong"); }
    var mt = maTranData(ctx, ds);
    m.them("Bảng bên dưới ghép tám năm tới với những việc lớn của đời người. Mỗi ô có ba mức: thuận rõ, được, và nên giữ. Cách tính: xem tiểu hạn năm đó có đi qua cung chủ về việc ấy không, có sao lưu hợp việc hội về không, và điểm chung của năm cao hay thấp.");
    m.them(lay(ctx.ND, "viecNam.doi_viec.tieuChi"), null, "viecNam|doi_viec|tieuChi");
    if (!ghiChuNho(m, ctx, "cưới hỏi, mua nhà hay đổi việc")) {
      m.themDs(ds.map(function (k, i) { return cauNamViec(ctx, VIEC[k].ten, namTheoMuc(mt, i)); }), "ul", "Đọc nhanh theo từng việc");
      ds.forEach(function (k, i) {
        if (k === "cuoi" || k === "mua_nha") { return; }
        ketLuanViec(m, ctx, k, namTheoMuc(mt, i));
      });
    }
    m.them("Bảng này chỉ xét thời điểm. Hai điều kiện còn lại là người và tiền thì lá số không thay bạn chuẩn bị được. Năm thuận mà chưa sẵn sàng thì cứ để qua; năm chưa thuận mà việc đã chín thì vẫn làm được, chỉ cần kỹ hơn.");
    m.ket();
    m.visual = { type: "matran", data: mt };
  };

  B.tam_tai = function (m, ctx) {
    m.hoiTT = false;
    m.moc = moc(m);
    m.mo();
    var tt = [], pham = [], xung = [], co = false;
    ctx.nam8().forEach(function (y) {
      var L = ctx.luu(y);
      if (!L) { return; }
      co = true;
      if (L.tamTai) { tt.push(y); }
      if (L.phamThaiTue) { pham.push(y); }
      if (L.xungThaiTue) { xung.push(y); }
    });
    var chiNam = CHI[m12(so(ctx.laSo.chiNam) != null ? ctx.laSo.chiNam : 0)];
    if (co) {
      m.them("Dân gian có ba kiểu “năm cần giữ” tính theo tuổi, tức theo chi năm sinh; bạn tuổi " + chiNam + ". Trong tám năm tới (" + ctx.namXem + " đến " + (ctx.namXem + 7) + "): " +
        (tt.length ? "năm tam tai là " + dsNam(ctx, tt) : "không có năm tam tai") + "; " +
        (pham.length ? "năm phạm Thái Tuế (năm trùng chi với năm sinh) là " + dsNam(ctx, pham) : "không có năm phạm Thái Tuế") + "; " +
        (xung.length ? "năm xung Thái Tuế (năm có chi đối nghịch với chi năm sinh) là " + dsNam(ctx, xung) : "không có năm xung Thái Tuế") + ".");
    }
    m.them(lay(ctx.ND, "luuNien.tamTai"), null, "luuNien|tamTai");
    if (pham.length || !xung.length) { m.them(lay(ctx.ND, "luuNien.phamThaiTue"), null, "luuNien|pham"); }
    if (xung.length) { m.them(lay(ctx.ND, "luuNien.xungThaiTue"), null, "luuNien|xung"); }
    var a = tamNamData(ctx), trung = a.filter(function (x) { return (tt.indexOf(x.nam) >= 0 || pham.indexOf(x.nam) >= 0 || xung.indexOf(x.nam) >= 0) && x.diem <= 43; });
    m.them(trung.length ? "Đáng để ý nhất là năm " + dsNam(ctx, trung.map(function (x) { return x.nam; })) + ": vừa rơi vào một trong ba kiểu trên, vừa có điểm lưu niên thấp. Với năm như vậy, ba việc nên làm trước là giữ quỹ dự phòng, khám sức khỏe, và hoãn những cam kết lớn chưa gấp."
      : "Trong tám năm tới, không có năm nào vừa rơi vào ba kiểu trên vừa có điểm lưu niên thấp. Các năm được nhắc tên vì thế chỉ cần sự cẩn thận thông thường: đi lại chậm hơn, giấy tờ kỹ hơn, lời nói nhẹ hơn.");
    m.ket();
  };

  /* =====================================================================
     16. BỘ DỰNG TỪNG MỤC — PHẦN VII: ĐÚC KẾT
     ===================================================================== */
  var HOA_TEN = { loc: "Hóa Lộc", quyen: "Hóa Quyền", khoa: "Hóa Khoa", ky: "Hóa Kỵ" };
  var NHOM_MOTA = {
    cam_lai: "quen sắp xếp và cầm lái", xung_pha: "quyết liệt, thích xông vào việc khó", toa_sang: "hướng ra ngoài, thích được nhìn thấy",
    muu_tri: "thiên về suy tính và phân tích", em_diu: "mềm mỏng, trọng sự êm ấm", linh_hoat: "linh hoạt, dễ đổi theo hoàn cảnh"
  };
  var NHOM_CHU_DONG = { cam_lai: 1, xung_pha: 1, toa_sang: 1 };
  var SINH_RA = { "Kim": "Thổ", "Thủy": "Kim", "Mộc": "Thủy", "Hỏa": "Mộc", "Thổ": "Hỏa" };   // hành sinh ra hành của bạn
  var DUOC_SINH = { "Kim": "Thủy", "Thủy": "Mộc", "Mộc": "Hỏa", "Hỏa": "Thổ", "Thổ": "Kim" }; // hành được hành của bạn sinh
  var LUC_HOP = [1, 0, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2];   // Tý–Sửu, Dần–Hợi, Mão–Tuất, Thìn–Dậu, Tỵ–Thân, Ngọ–Mùi
  var TAM_HOP = [[8, 0, 4], [2, 6, 10], [5, 9, 1], [11, 3, 7]];   // Thân Tý Thìn · Dần Ngọ Tuất · Tỵ Dậu Sửu · Hợi Mão Mùi

  B.tu_hoa_mach = function (m, ctx) {
    var L = ctx.laSo, th = tuHoaData(ctx), menh = ctx.menh;
    m.hoiTT = false;
    m.moc = moc(m);
    m.mo();
    var ds = ["loc", "quyen", "khoa", "ky"].filter(function (h) { return !!th[h]; });
    if (ds.length) {
      var can = str(L.canChiNam).split(" ")[0];
      m.them("Tứ hóa là bốn “luồng khí” mà can của năm sinh gửi vào bốn ngôi sao. Bạn sinh năm " + str(L.canChiNam) + ", can " + can + ". Theo lệ, can " + can + " đưa " +
        noiDs(ds.map(function (h) { return "**" + HOA_TEN[h] + "** vào sao **" + th[h].sao + "** (cung " + th[h].cungTen + ")"; })) + ".");
      var MACH = { loc: "chỗ dễ có lộc là mảng ", quyen: "chỗ bạn nắm quyền quyết là mảng ", khoa: "chỗ bạn được tiếng tốt là mảng ", ky: "và chỗ hay bận lòng là mảng " };
      m.them("Đọc nối lại thành một mạch: " + ds.map(function (h) { return MACH[h] + ctx.mang(th[h].cungKey) + " (cung " + th[h].cungTen + ")"; }).join("; ") +
        ". Bốn điểm ấy giống bốn cái mốc trên bản đồ: ba mốc đầu là chỗ nên đặt sức, mốc cuối là chỗ nên đặt sự kiên nhẫn.");
      var tp = ctx.tamPhuongChi(menh.chi);
      var tot = ["loc", "quyen", "khoa"].filter(function (h) { return th[h] && tp.indexOf(m12(th[h].chi)) >= 0; });
      var y = [];
      if (tot.length >= 2) { y.push("có " + tot.length + " trong ba ngôi hóa tốt (" + noiDs(tot.map(function (h) { return HOA_TEN[h]; })) + ") nằm trong nhóm cung chiếu về Mệnh, nên lực đỡ dồn thẳng về con người bạn"); }
      else if (tot.length === 1) { y.push(HOA_TEN[tot[0]] + " nằm trong nhóm cung chiếu về Mệnh, nên bạn hưởng trực tiếp luồng khí này"); }
      else { y.push("ba ngôi hóa tốt đều nằm ngoài nhóm cung chiếu về Mệnh, nên cái lợi đến qua người khác và qua các mảng đời ấy nhiều hơn là qua bản thân bạn"); }
      if (th.ky && tp.indexOf(m12(th.ky.chi)) >= 0) { y.push("Hóa Kỵ cũng nằm trong nhóm cung chiếu về Mệnh, nên nỗi bận lòng ấy là chuyện bạn mang theo bên mình, cần gỡ dần chứ không tránh được"); }
      if (th.loc && th.ky && m12(th.loc.chi) === m12(th.ky.chi)) { y.push("Hóa Lộc và Hóa Kỵ cùng một cung, nên ở mảng ấy được và vướng đi liền nhau: có lợi thì cũng kèm một việc phải lo"); }
      else if (th.loc && th.ky && m12(th.loc.chi + 6) === m12(th.ky.chi)) { y.push("Hóa Lộc và Hóa Kỵ nằm đối nhau, nên lộc đến hay kéo theo một mối bận lòng ở phía bên kia"); }
      m.them("Với lá số của bạn: " + y.join("; ") + ".");
    }
    ["loc", "quyen", "khoa"].forEach(function (h) {
      m.them(lay(ctx.ND, "tuHoaNghia." + h), null, "thn|" + h);
      if (th[h] && th[h].cungKey) { m.them(lay(ctx.ND, "tuHoaCung." + h + "." + th[h].cungKey), { cung: th[h].cungTen }, "thc|" + h + "|" + th[h].cungKey); }
    });
    m.ket();
    m.visual = { type: "tuhoa", data: th };
  };

  B.manh_mong = function (m, ctx) {
    m.hoiTT = false;
    m.moc = moc(m);
    m.mo();
    var xs = cungTheoDiem(ctx);
    if (xs.length >= 6) {
      var cao = xs.slice(0, 3), thap = xs.slice(-3).reverse();
      var tb = Math.round(xs.reduce(function (s, c) { return s + c.diem; }, 0) / xs.length);
      var nDo = xs.filter(function (c) { return c.diem >= 57; }).length, nCan = xs.filter(function (c) { return c.diem <= 43; }).length;
      m.them("Xếp mười hai cung theo điểm, lá số của bạn có " + nDo + " cung có lực đỡ (từ 57 điểm), " + nCan + " cung có lực cản (từ 43 điểm trở xuống), còn lại ở thế cân bằng. Trung bình cả lá số là " + tb + " điểm. Con số này không nói bạn hơn hay kém ai; nó chỉ cho biết đường đi của bạn nhìn chung êm hay cần bỏ công nhiều.");
      var kem = function (c) { return "cung " + c.ten + " (" + c.diem + " điểm), nói về " + ctx.mang(c.key); };
      m.them("Ba chỗ dày nhất: " + cao.map(kem).join("; ") + ". Đây là nơi công bỏ ra dễ thành quả, nên đặt việc quan trọng vào đó.");
      m.them("Ba chỗ mỏng nhất: " + thap.map(kem).join("; ") + ". Đây là nơi nên đi chậm, hỏi người rành và chuẩn bị trước.");
      var z = thap[0], tp = ctx.tamPhuongChi(z.chi).slice(1);
      var tbq = Math.round(tp.reduce(function (s, ch) { var c = ctx.cungTai(ch); return s + (c ? c.diem : 50); }, 0) / 3);
      m.them("Riêng cung thấp nhất là " + z.ten + ": ba cung chiếu về nó có điểm trung bình " + tbq + ". " +
        (tbq >= 54 ? "Mức này khá vững, nên chỗ mỏng ấy có nơi đỡ: khi mảng " + ctx.mang(z.key) + " gặp khó, thường có người hoặc có việc khác bù lại."
          : "Mức này cũng không cao, nên chỗ mỏng ấy ít được đỡ sẵn. Bạn nên chủ động gia cố mảng " + ctx.mang(z.key) + " từ sớm, đừng đợi có chuyện mới lo."));
      m.them("Một lá số đều điểm không hẳn hay hơn một lá số lệch. Lá số lệch cho người ta một thế mạnh rõ để dựa vào; lá số đều cho sự ổn định. Việc của bạn là dùng chỗ dày để nuôi chỗ mỏng, chứ không cố làm cho mọi cung bằng nhau.");
    }
    m.ket();
    m.visual = {
      type: "cancung", data: xs.map(function (c) { return { key: c.key, ten: c.ten, diem: c.diem, nhan: c.nhanDiem, tt: ttCua(c).toUpperCase(), than: c.laThan === true }; })
    };
  };

  B.doi_chieu_bt = function (m, ctx) {
    var bt = ctx.batTu, menh = ctx.menh, BTN = lay(ctx.ND, "batTu") || {};
    m.cung = menh;
    m.hoiTT = false;
    m.moc = moc(m);
    m.mo();
    m.them(BTN.gioiThieu, null, "bt|gt");
    if (!bt) {
      m.them("Lá số này chưa lập được tứ trụ Bát Tự (thường do thiếu dữ kiện ngày giờ sinh), nên phần đối chiếu để ngỏ. Khi có đủ, bạn sẽ thấy ở đây bốn trụ năm, tháng, ngày, giờ, hành nào dày, hành nào mỏng, và chỗ hai hệ cùng nói về bạn.");
      m.them(lay(BTN, "doiChieu.mo"), null, "bt|dc|mo");
      m.ket();
      return;
    }
    var nc = bt.nhatChu || {}, can = str(nc.canTen), ndC = lay(BTN, "nhatChu." + can) || {};
    var tv = bt.thanVuong || {}, kl = str(tv.ketLuan);
    m.them(lay(BTN, "doiChieu.mo"), null, "bt|dc|mo");
    m.them("Nhật chủ (chữ can của ngày sinh, đại diện cho chính bạn) là **" + can + "**, thuộc hành " + str(nc.hanh) + ". " + str(ndC.hinhAnh) + " " + str(ndC.tinhCach), null, "bt|nc|" + can);
    if (kl) {
      m.them("Xét cả tám chữ, nhật chủ của bạn ở thế **" + (kl === "trung hòa" ? "trung hòa" : "thân " + kl) + "**" + (so(tv.diem) != null ? " (" + tv.diem + "/100)" : "") + ". “Thân vượng” nghĩa là hành của mình được nâng đỡ nhiều; “thân nhược” nghĩa là hành của mình bị các hành khác lấn. Không thế nào tốt hơn thế nào; mỗi thế có cách sống hợp riêng. " +
        (kl === "vượng" ? str(ndC.vuong) : kl === "nhược" ? str(ndC.nhuoc) : "Ở thế trung hòa, bạn không quá cứng cũng không quá mềm: dễ thích nghi, ít khi rơi vào hai thái cực, và nên giữ chính sự cân bằng ấy bằng nếp sống đều."), null, "bt|tv");
    }
    if (str(bt.mua)) { m.them(lay(BTN, "mua." + bt.mua), null, "bt|mua"); }
    var dt = bt.dungThan || {}, hd = mang(dt.hanh).filter(function (h) { return !!str(h); });
    if (hd.length) { m.them(lay(BTN, "dungThan." + hd[0]), null, "bt|dungThan"); }
    var nhom = ctx.nhomMenh(), chuDong = !!NHOM_CHU_DONG[nhom];
    var hop = kl === "trung hòa" || (chuDong && kl === "vượng") || (!chuDong && kl === "nhược");
    m.them("Giờ đặt hai hệ cạnh nhau. Tử Vi: cung Mệnh của bạn " + ctx.coSaoDu(menh) + ", thuộc kiểu người " + (NHOM_MOTA[nhom] || NHOM_MOTA.linh_hoat) + ". Bát Tự: nhật chủ " + can + (kl ? ", " + (kl === "trung hòa" ? "thế trung hòa" : "thân " + kl) : "") +
      ". " + (hop ? "Hai hệ nói khá khớp nhau: nét bạn thấy ở cung Mệnh cũng là nét tám chữ xác nhận." : "Hai hệ nói hai mặt khác nhau: bên ngoài bạn hiện ra một kiểu, bên trong khí chất lại nghiêng về kiểu khác."));
    m.them(lay(BTN, "doiChieu." + (hop ? "hop" : "lech")), null, "bt|dc|kl");
    if (hd.length) {
      m.them("Về ngũ hành: bản mệnh theo Tử Vi của bạn thuộc hành " + ctx.hanhMenh + ", còn Bát Tự gợi ý nên bổ sung hành " + noiDs(hd) + ". " +
        (hd.indexOf(ctx.hanhMenh) >= 0 ? "Hai gợi ý trùng nhau, nên các lời khuyên về màu, hướng ở mục kế tiếp bạn có thể dùng trọn." : "Hai gợi ý không trùng: bạn có thể dùng màu, hướng theo bản mệnh cho không gian sống, và thêm một chút hành " + hd[0] + " cho những việc cần cân lại sức, như chỗ nghỉ ngơi hay góc làm việc."));
    }
    m.ket();
    var tru = [];
    ["nam", "thang", "ngay", "gio"].forEach(function (k) {
      var t = lay(bt, "tru." + k);
      if (!laDT(t)) { return; }
      tru.push({ nhan: str(t.nhan) || { nam: "Năm", thang: "Tháng", ngay: "Ngày", gio: "Giờ" }[k], canChi: str(t.canChi), thapThan: k === "ngay" ? "Nhật chủ" : str(t.thapThan), napAm: str(lay(t, "napAm.ten")) || str(t.napAm), hanhCan: str(t.hanhCan), hanhChi: str(t.hanhChi) });
    });
    m.visual = {
      type: "battu", data: {
        tru: tru, nhatChu: { canTen: can, hanh: str(nc.hanh) }, nguHanhPct: laDT(bt.nguHanhPct) ? bt.nguHanhPct : null,
        ketLuan: kl ? "Nhật chủ **" + can + "** (" + str(nc.hanh) + "), " + (kl === "trung hòa" ? "thế trung hòa" : "thân " + kl) + (hd.length ? "; hành nên bổ sung: " + noiDs(hd) : "") + "." : ""
      }
    };
  };

  B.mau_huong = function (m, ctx) {
    var hm = ctx.hanhMenh, cm = lay(ctx.ND, "caiMenh.theoHanh." + hm) || {}, hmN = lay(ctx.ND, "hanhMenh." + hm) || {};
    m.hoiTT = false;
    m.moc = moc(m);
    m.mo();
    m.them(cm.doan, null, "caiMenh|doan");
    var ds = [];
    if (mang(cm.mau).length) { ds.push("Màu nên dùng nhiều: " + mang(cm.mau).join(", ") + "."); }
    if (mang(cm.huong).length) { ds.push("Hướng hợp để đặt bàn làm việc, giường ngủ: " + mang(cm.huong).join(", ") + "."); }
    if (mang(cm.gio).length) { ds.push("Khung giờ hợp cho việc quan trọng: giờ " + mang(cm.gio).join(", giờ ") + "."); }
    if (str(cm.vat)) { ds.push("Vật nhỏ nên có: " + thuongDau(cm.vat)); }
    if (mang(hmN.so).length) { ds.push("Con số gắn với hành " + hm + ": " + mang(hmN.so).join(" và ") + "."); }
    m.themDs(ds, "ul", "Gợi ý nhanh cho bản mệnh " + ctx.tkGoc.napAm + " (hành " + hm + ")");
    m.them("Hành sinh ra hành " + hm + " là hành " + SINH_RA[hm] + ", nên các màu và vật thuộc hành " + SINH_RA[hm] + " cũng hợp với bạn. Hãy dùng những gợi ý này cho những lựa chọn vốn phải chọn hằng ngày, như màu áo, chỗ ngồi, giờ hẹn; không cần đổi cả nếp sống vì chúng.");
    m.ket();
  };

  B.nguoi_hop = function (m, ctx) {
    var hm = ctx.hanhMenh, L = ctx.laSo, nb = ctx.K.no_boc, pt = ctx.K.phu_the, hd = ctx.K.huynh_de;
    m.hoiTT = false;
    m.moc = moc(m);
    m.mo();
    m.them(lay(ctx.ND, "caiMenh.nguoiHop"), null, "caiMenh|nguoiHop");
    var chi = m12(so(L.chiNam) != null ? L.chiNam : 0);
    m.them("Cụ thể với bạn: bản mệnh hành " + hm + ", nên người mệnh " + SINH_RA[hm] + " (" + SINH_RA[hm] + " sinh " + hm + ") thường nâng bạn lên; người cùng mệnh " + hm + " dễ hiểu bạn; còn với người mệnh " + DUOC_SINH[hm] + ", bạn là người hay cho đi (" + hm + " sinh " + DUOC_SINH[hm] +
      "). Bạn tuổi " + CHI[chi] + ", thuộc nhóm tam hợp " + (TAM_HOP.filter(function (g3) { return g3.indexOf(chi) >= 0; })[0] || [chi]).map(function (c) { return CHI[c]; }).join(" – ") + ", và hợp đôi (lục hợp) với tuổi " + CHI[LUC_HOP[chi]] + ". Tuổi đối xung là " + CHI[m12(chi + 6)] +
      ": không phải kỵ nhau, chỉ là hai người hay nhìn một việc từ hai phía ngược nhau, nên cần kiên nhẫn hơn khi làm chung.");
    var bo = [nb, pt, hd].filter(laDT).sort(function (a, b) { return b.diem - a.diem; });
    if (bo.length) {
      m.them("Trên lá số, trong ba cung nói về người đi cùng (Nô Bộc, Phu Thê, Huynh Đệ), cung cao điểm nhất là " + bo[0].ten + " (" + bo[0].diem + " điểm). Nhóm người dễ đưa bạn lên nhất vì thế là " + (CUNG_NGUOI[bo[0].key] || "những người thuộc cung ấy") + ". Việc lớn nên có họ đi cùng.");
    }
    m.ket();
  };

  B.giai_han = function (m, ctx) {
    var hm = ctx.hanhMenh;
    m.hoiTT = false;
    m.moc = moc(m);
    m.mo();
    var a = tamNamData(ctx).filter(function (x) { return x.diem <= 43; }).sort(function (x, y) { return (x.diem - y.diem) || (x.nam - y.nam); }).slice(0, 3);
    m.them("“Giải hạn” ở đây hiểu theo nghĩa đời thường: làm trước những việc giúp năm khó trôi qua nhẹ hơn. Không cần lễ lạt tốn kém; cần sự chuẩn bị. " +
      (a.length ? "Trong tám năm tới, những năm bạn nên chuẩn bị kỹ nhất là " + noiDs(a.map(function (x) { return x.nam + " (" + x.diem + " điểm, tiểu hạn ở cung " + x.cungTen + ")"; })) + "."
        : "Trong tám năm tới, lá số của bạn không có năm nào điểm thấp hẳn, nên các việc dưới đây làm như thói quen giữ nền là đủ."));
    var gh = mang(lay(ctx.ND, "caiMenh.giaiHan")).filter(function (x) { return !!str(x); });
    if (gh.length) {
      var h = m.hat("gh"), chon = [];
      for (var i = 0; i < gh.length && chon.length < 6; i++) { chon.push(gh[(h + i) % gh.length]); }
      m.themDs(chon, "ul", "Những việc nên làm trước năm khó");
    }
    m.them(lay(ctx.ND, "caiMenh.tuDuong." + hm), null, "caiMenh|tuDuong");
    m.ket();
  };

  B.khong_quyet = function (m, ctx) {
    m.hoiTT = false;
    m.moc = moc(m);
    m.mo();
    m.them(lay(ctx.ND, "loiKet.khongQuyet"), null, "loiKet|khongQuyet");
    var can = cungTheoDiem(ctx).filter(function (c) { return c.diem === 50; }).slice(0, 4);
    var vcd = CUNG_KEYS.map(function (k) { return ctx.K[k]; }).filter(function (c) { return laDT(c) && !chinhTinhCua(c).length; }).slice(0, 3);
    var y = [];
    if (can.length) { y.push("các cung " + noiDs(can.map(function (c) { return c.ten; })) + " đều ở mức cân bằng 50 điểm, tức là nơi sao tốt và sao xấu ngang nhau, nên lựa chọn của bạn ở những mảng ấy có sức nặng nhất"); }
    if (vcd.length) { y.push("cung " + noiDs(vcd.map(function (c) { return c.ten; })) + " không có chính tinh, nên ở đó bạn tự vẽ nhiều hơn là đi theo khuôn có sẵn"); }
    if (ctx.laSo.gioUocLuong) { y.push("giờ sinh chưa rõ, nên những gì phụ thuộc vào giờ (cung Mệnh, cung Thân, nhiều sao phụ) chỉ nên đọc tham khảo"); }
    if (y.length) { m.them("Riêng với lá số của bạn, phần để ngỏ còn rộng hơn mức thường: " + y.join("; ") + "."); }
    m.ket();
  };

  B.cam_tay = function (m, ctx) {
    var L = ctx.laSo, menh = ctx.menh, than = ctx.than;
    m.hoiTT = false;
    m.moc = moc(m);
    m.mo();
    m.them(lay(ctx.ND, "loiKet.camTay"), null, "loiKet|camTay");
    m.them("Bạn có thể in riêng trang này, chụp lại, hoặc chép vào sổ; mỗi lần phân vân trước một việc lớn, đọc lại mất chưa tới một phút. Ba lời nhắc ở cuối trang được rút từ ba chỗ: cung dày nhất của lá số, cung cần giữ, và vận của năm đang xem.");
    var xs = cungTheoDiem(ctx), th = tuHoaData(ctx), dong = [];
    dong.push(["Cung Mệnh", "tại " + menh.chiTen + ", " + ctx.chuSao(menh, true)]);
    dong.push(["Cung Thân", than.key === "menh" ? "cùng cung Mệnh" : "cư " + than.ten + " tại " + than.chiTen]);
    dong.push(["Bản mệnh · Cục", ctx.tkGoc.napAm + " (" + ctx.hanhMenh + ") · " + ctx.tkGoc.cuc]);
    if (ctx.chanDung && str(ctx.chanDung.ten)) { dong.push(["Hình mẫu", ctx.chanDung.ten]); }
    if (xs.length) {
      dong.push(["Chỗ dày nhất", "cung " + xs[0].ten + " (" + xs[0].diem + " điểm)"]);
      dong.push(["Chỗ cần giữ", "cung " + xs[xs.length - 1].ten + " (" + xs[xs.length - 1].diem + " điểm)"]);
    }
    if (th.loc) { dong.push(["Hóa Lộc", th.loc.sao + " ở cung " + th.loc.cungTen]); }
    if (th.ky) { dong.push(["Hóa Kỵ", th.ky.sao + " ở cung " + th.ky.cungTen]); }
    var c = ctx.dv ? ctx.cungTai(ctx.dv.chi) : null;
    if (c && !ctx.dvChuaVao) { dong.push(["Chặng đang đi", ctx.dv.tuTuoi + " đến " + ctx.dv.denTuoi + " tuổi, qua cung " + c.ten + " (" + (so(ctx.dv.diem) != null ? ctx.dv.diem : c.diem) + " điểm)"]); }
    var ln = luuNienData(ctx, ctx.namXem);
    if (ln) { dong.push(["Năm " + ctx.namXem, ln.canChi + ", tiểu hạn ở cung " + ln.cungTen + " (" + ln.diem + " điểm, " + ln.nhan + ")"]); }
    var cm = lay(ctx.ND, "caiMenh.theoHanh." + ctx.hanhMenh) || {};
    if (mang(cm.mau).length) { dong.push(["Màu · hướng hợp", mang(cm.mau).slice(0, 2).join(", ") + " · " + mang(cm.huong).join(", ")]); }
    var lk = [];
    if (xs.length) {
      lk.push("Dựa vào cung " + xs[0].ten + ": đặt việc quan trọng vào mảng " + ctx.mang(xs[0].key) + ".");
      lk.push(th.ky ? "Kiên nhẫn với cung " + th.ky.cungTen + ", nơi Hóa Kỵ đóng: gỡ từng việc, đừng né." : "Đi chậm ở cung " + xs[xs.length - 1].ten + ": hỏi người rành và chuẩn bị trước.");
    }
    if (ln) { lk.push(ln.diem >= 57 ? "Năm " + ctx.namXem + " thuận: việc đã chuẩn bị thì cứ bước tới." : ln.diem >= 50 ? "Năm " + ctx.namXem + " cân bằng: giữ nhịp đều, làm xong việc đang dở." : "Năm " + ctx.namXem + " nên giữ: làm ít mà kỹ, để dành sức và tiền."); }
    m.ket();
    m.visual = { type: "camtay", data: { dong: dong.map(function (d) { return [d[0], lamSach(d[1])]; }), loiKhuyen: lk } };
  };

  /* =====================================================================
     17. RÁP BÀI
     ===================================================================== */
  // tomTat: mẫu ND.tieuDeTomTat (đủ token mới dùng) + một câu nêu phụ tinh nổi bật ở lần đầu nhắc tới cung.
  function tomTatCua(m) {
    var ctx = m.ctx, cung = m.cung, k;
    var t = {};
    for (k in ctx.tkGoc) { if (Object.prototype.hasOwnProperty.call(ctx.tkGoc, k) && k !== "dam") { t[k] = ctx.tkGoc[k]; } }
    if (cung) {
      var ch = ctx.chinhCua(cung);
      t.cung = cung.ten;
      t.chi = cung.chiTen;
      t.sao = !ch.ds.length ? "thế vô chính diệu" : (ch.muon ? "sao mượn " : "") + noiDs(ch.ds.map(damSao));
    }
    if (m.tkTT) { for (k in m.tkTT) { if (Object.prototype.hasOwnProperty.call(m.tkTT, k)) { t[k] = m.tkTT[k]; } } }
    var s = thayToken(str(lay(ctx.ND, "tieuDeTomTat." + m.ma)), t);
    if (!s || /\{[A-Za-z0-9_]+\}/.test(s)) {
      s = cung ? "Cung " + cung.ten + " tại " + cung.chiTen + " có " + t.sao + ", " + cung.diem + " điểm (" + cung.nhanDiem + ")."
        : "Đọc cùng cung Mệnh tại " + ctx.menh.chiTen + " (" + ctx.chuSao(ctx.menh, true) + ") và chặng đại vận đang đi.";
    }
    if (m.hoiTT && cung && !ctx.ttCung[cung.key]) {
      var p = phuNoiBat(cung, "all", 3, m.ma === "hoa_ky");
      if (p.length) { s += " Trong cung còn có " + noiDs(p.map(damTen)) + "."; }
      ctx.ttCung[cung.key] = 1;
    }
    return lamSach(s);
  }

  // Không để mục nào rỗng hoặc quá mỏng: thêm đoạn dùng chung chưa dùng, cuối cùng là một câu riêng theo tiêu đề.
  function damBao(m) {
    var ctx = m.ctx, soDoan = m.doan.filter(function (d) { return typeof d === "string"; }).length;
    if (soDoan >= 2 && m.doDai() >= 380) { return; }
    var h = m.hat("bs");
    for (var i = 0; i < BO_SUNG.length; i++) {
      if (m.them(BO_SUNG[(h + i) % BO_SUNG.length])) { return; }
    }
    m.them("Mục “" + m.tieuDe + "” nên đọc cùng cung Mệnh tại " + ctx.menh.chiTen + " (" + ctx.menh.diem + " điểm) và chặng đại vận bạn đang đi: một nét trên lá số chỉ rõ nghĩa khi đặt cạnh con người và thời điểm.");
  }

  function dungMuc(ctx, x) {
    var m = new Muc(ctx, x[0], x[1], x[2], x[3]);
    try {
      if (typeof B[m.ma] === "function") { B[m.ma](m, ctx); }
    } catch (e) {
      ctx.loi.push(m.ma + ": " + (e && e.message ? e.message : String(e)));
    }
    if (!m.moc) { m.moc = moc(m); }
    damBao(m);
    var tieuDe = m.tieuDe;
    if (m.ma === "nam_nay") { tieuDe = "Năm nay: " + namCC(ctx, ctx.namXem); }
    if (m.ma === "nam_toi") { tieuDe = "Năm tới: " + namCC(ctx, ctx.namXem + 1); }
    var r = { so: m.so, ma: m.ma, tieuDe: tieuDe, moc: lamSach(m.moc), tomTat: tomTatCua(m), van: m.html() };
    if (m.visual && m.visual.type && m.visual.data != null) { r.visual = m.visual; }
    return r;
  }

  // Bốn nét "độ hiếm" từ bảng thống kê TK (không có TK thì vẫn nêu nét, bỏ tỷ lệ).
  function doHiemData(ctx) {
    var TK = ctx.TK, L = ctx.laSo, menh = ctx.menh, r = [];
    var ds = chinhTinhCua(menh);
    function pct(nhom, khoa) { var v = TK ? so(lay(TK, nhom) && TK[nhom][khoa]) : null; return v; }
    if (ds.length) {
      var key = ds.map(function (s) { return s.key; }).join("+"), sang = ds.map(function (s) { return s.sang || ""; }).join("+");
      var p1 = pct("menhChinhTinhSang", key + "|" + sang);
      r.push({
        pct: p1 != null ? p1 : pct("menhChinhTinh", key),
        gt: noiDs(ds.map(tenSang)) + " thủ Mệnh" + (p1 != null ? "" : " (không xét độ sáng)"),
        giai: ds.length > 1 ? "Hai chính tinh cùng ngồi một cung là thế ít gặp hơn hẳn một sao đứng riêng." : "Tính cả vị trí lẫn độ sáng của sao; cùng một sao, sáng hay tối là hai kiểu người khác nhau."
      });
    } else {
      r.push({ pct: pct("menhChinhTinh", "vcd"), gt: "Cung Mệnh vô chính diệu", giai: "Cung Mệnh không có sao nào trong mười bốn chính tinh, phải mượn sao cung đối diện để đọc." });
    }
    var cl = L.canLuong || {};
    if (so(cl.tong) != null) { r.push({ pct: pct("canLuong", String(cl.tong)), gt: "Cân lượng " + str(cl.moTa), giai: "Con số dân gian cộng từ năm, tháng, ngày, giờ sinh; phần đông rơi vào khoảng 3 đến 5 lượng." }); }
    r.push({ pct: pct("diemMenh", String(menh.diem)), gt: "Cung Mệnh " + menh.diem + " điểm", giai: "Điểm cung Mệnh cho biết quanh con người bạn sao đỡ nhiều hay sao cản nhiều." });
    if (menh.tuan || menh.triet) {
      r.push({ pct: TK ? so(menh.tuan && menh.triet ? null : (menh.triet ? TK.menhTriet : TK.menhTuan)) : null, gt: "Cung Mệnh gặp " + (menh.tuan && menh.triet ? "cả Tuần lẫn Triệt" : menh.triet ? "Triệt" : "Tuần"), giai: "Dấu chắn nằm ngay cung Mệnh khiến cái hay đến chậm hơn, cái dở cũng nhẹ đi." });
    } else {
      r.push({ pct: pct("napAm", ctx.tkGoc.napAm), gt: "Bản mệnh " + ctx.tkGoc.napAm, giai: "Nạp âm là tên gọi bản mệnh theo năm sinh; ba mươi nạp âm chia khá đều nhau." });
    }
    return r.filter(function (x) { return !!x.gt; }).slice(0, 4);
  }

  function thongTinData(ctx) {
    var L = ctx.laSo, I = laDT(L.input) ? L.input : {}, d = L.duong || {}, a = L.am || {}, r = [];
    if (ctx.coTen) { r.push(["Tên gọi", ctx.ten]); }
    r.push(["Năm", (so(d.nam) != null ? d.nam + " " : "") + str(L.canChiNam)]);
    r.push(["Tháng", (so(d.thang) != null ? d.thang + " " : "") + (so(a.thang) != null ? "(" + a.thang + (a.nhuan ? " nhuận" : "") + ") " : "") + str(L.canChiThang)]);
    r.push(["Ngày", (so(d.ngay) != null ? d.ngay + " " : "") + (so(a.ngay) != null ? "(" + a.ngay + ") " : "") + str(L.canChiNgay)]);
    var gio = L.gioUocLuong ? "chưa rõ, tạm tính giờ " + str(L.gioTen)
      : (so(I.gio) != null ? I.gio + " giờ" + (so(I.phut) != null ? " " + I.phut + " phút" : "") : "giờ " + str(L.gioTen)) + (str(L.canChiGio) ? " " + L.canChiGio : "");
    r.push(["Giờ", gio]);
    r.push(["Âm dương", str(L.amDuong)]);
    r.push(["Bản mệnh", ctx.tkGoc.napAm + " · " + ctx.tkGoc.cuc + (str(lay(L, "sinhKhac.moTa")) ? " (" + L.sinhKhac.moTa + ")" : "")]);
    if (str(lay(L, "canLuong.moTa"))) { r.push(["Cân lượng", L.canLuong.moTa]); }
    if (str(L.menhChu)) { r.push(["Chủ mệnh", L.menhChu]); }
    if (str(L.thanChu)) { r.push(["Chủ thân", L.thanChu]); }
    r.push(["Năm xem", ctx.namXem + " " + canChiNam(ctx, ctx.namXem) + " · " + ctx.tuoi + " tuổi"]);
    return r.filter(function (x) { return !!str(x[1]).trim(); });
  }

  var DOC_NHANH = {
    su_nghiep: [18, 20, 23, 30, 31, 65, 68, 2],
    tai_loc: [32, 33, 34, 36, 41, 65, 68, 2],
    tinh_duyen: [42, 43, 44, 46, 48, 53, 68, 2],
    suc_khoe: [54, 55, 56, 59, 62, 65, 68, 2],
    hieu_minh: [1, 2, 4, 5, 17, 65, 68, 81]
  };
  var CUNG_PHAN = {
    "I": ["menh", "phuc_duc", "thien_di"],
    "II": ["quan_loc", "no_boc", "thien_di", "menh"],
    "III": ["tai_bach", "dien_trach", "phuc_duc"],
    "IV": ["phu_the", "tu_tuc", "phu_mau", "huynh_de"],
    "V": ["tat_ach", "phuc_duc", "menh"]
  };
  function dongCung(ctx, cung, chu) {
    return {
      key: cung.key, ten: cung.ten, chu: str(chu) || str(lay(ctx.ND, "cung." + cung.key + ".chu")),
      saoChu: chuoiSaoDs(chinhTinhCua(cung)), diem: cung.diem, nhan: cung.nhanDiem, tt: ttCua(cung).toUpperCase()
    };
  }
  function cungLienQuan(ctx, p) {
    var r = [], da = {};
    function them(cung, chu) { if (laDT(cung) && !da[cung.key]) { da[cung.key] = 1; r.push(dongCung(ctx, cung, chu)); } }
    if (CUNG_PHAN[p.so]) {
      CUNG_PHAN[p.so].forEach(function (k, i) {
        them(ctx.K[k]);
        if (p.so === "I" && i === 0 && ctx.than.key !== "menh") { them(ctx.than, "nơi cung Thân đóng"); }
      });
    } else if (p.so === "VI") {
      if (ctx.dv) { them(ctx.cungTai(ctx.dv.chi), ctx.dvChuaVao ? "chặng đại vận đầu tiên" : "chặng đại vận đang đi"); }
      [0, 1].forEach(function (i) {
        var L = ctx.luu(ctx.namXem + i);
        if (L) { them(ctx.cungTai(L.tieuHanChi), "tiểu hạn năm " + (ctx.namXem + i)); }
      });
      if (ctx.dvToi) { them(ctx.cungTai(ctx.dvToi.chi), "chặng đại vận kế tiếp"); }
    } else {
      var th = tuHoaData(ctx);
      ["loc", "quyen", "khoa", "ky"].forEach(function (h) { if (th[h]) { them(ctx.cungTai(th[h].chi), "nơi " + HOA_TEN[h] + " đóng"); } });
      them(ctx.menh);
    }
    return r;
  }

  var LOI_KET = [
    "Bài đọc dừng ở đây. Nếu phải giữ lại một điều, hãy giữ điều này: lá số của {ten} có chỗ dày để dựa và chỗ mỏng cần chăm, và cả hai đều là của mình. Chỗ dày không phải để khoe, chỗ mỏng không phải để buồn.",
    "Tám mươi mốt mục vừa rồi vẽ một tấm bản đồ, không vẽ một con đường. Đường đi là thứ {ten} chọn mỗi ngày: nhận việc nào, thương ai, nghỉ lúc nào, đứng dậy ra sao. Tấm bản đồ chỉ giúp những lựa chọn ấy bớt mò mẫm.",
    "Hãy quay lại bài này sau một năm. Những đoạn hôm nay đọc thấy chưa đúng có thể khi ấy sẽ rõ nghĩa hơn; những đoạn hôm nay thấy đúng có thể đã được bạn sống khác đi. Cả hai đều là dấu hiệu tốt: bạn đang cầm lái."
  ];

  LUAN.dungBai = function (laSo, batTu, quiz, opts) {
    if (!laDT(laSo) || !Array.isArray(laSo.cung) || laSo.cung.filter(laDT).length < 12) {
      throw new Error("LUAN.dungBai: thiếu lá số hợp lệ (cần đối tượng do TV.lapLaSo trả về).");
    }
    var ctx = new NguCanh(laSo, batTu, quiz, opts);
    ctx.ttCung = {};
    ctx.loi = [];
    var ND = ctx.ND, tim = typeof ND.chanDungTim === "function" ? ND.chanDungTim : function (key) {
      var r = null;
      mang(ND.chanDung).forEach(function (x) { if (laDT(x) && x.key === key) { r = x; } });
      return r;
    };
    var chon = {};
    try { if (typeof ND.chanDungChon === "function") { chon = ND.chanDungChon(laSo, ctx.batTu) || {}; } } catch (e) { chon = {}; }
    ctx.chanDung = str(chon.tuVi) ? (tim(chon.tuVi) || null) : null;
    ctx.chanDungBT = ctx.batTu && str(chon.batTu) ? (tim(chon.batTu) || null) : null;
    ctx.doHiem = doHiemData(ctx);

    var menh = ctx.menh, than = ctx.than, ctM = chinhTinhCua(menh);
    var the = [
      { nhan: ctM.length ? "CHÍNH TINH THỦ MỆNH · ĐỘ SÁNG " + ctM.map(function (s) { return s.sang || "–"; }).join(", ") : "CUNG MỆNH · VÔ CHÍNH DIỆU",
        gt: ctM.length ? ctM.map(function (s) { return s.ten; }).join(" · ") : "Mượn " + (ctx.chinhCua(menh).ds.map(function (s) { return s.ten; }).join(" · ") || "sao cung đối") },
      { nhan: "CUNG THÂN · " + (than.key === "menh" ? "ĐỒNG CUNG MỆNH" : "CƯ " + than.ten.toUpperCase()), gt: chinhTinhCua(than).map(function (s) { return s.ten; }).join(" · ") || "Vô chính diệu" },
      { nhan: "MỆNH CỤC · CÂN LƯỢNG " + str(lay(laSo, "canLuong.moTa")).toUpperCase(), gt: ctx.tkGoc.napAm + " · " + ctx.tkGoc.cuc }
    ];

    var mucTheoSo = {};
    DS_MUC.forEach(function (x) { mucTheoSo[x[0]] = dungMuc(ctx, x); });

    var TB = lay(ND, "trang.bai") || {};
    var phan = PHAN.map(function (p, i) {
      var muc = [];
      for (var n = p.tu; n <= p.den; n++) { if (mucTheoSo[n]) { muc.push(mucTheoSo[n]); } }
      var cung = p.cung ? ctx.K[p.cung] : (ctx.dv ? ctx.cungTai(ctx.dv.chi) : null);
      var r = {
        so: p.so, ten: p.ten, tenPhu: p.tenPhu, phu: str(mang(TB.phuDePhan)[i]),
        cungLienQuan: cungLienQuan(ctx, p), muc: muc, nghi: str(mang(TB.nghiNhip)[i])
      };
      if (cung) {
        r.tamPhuong = tamPhuongData(ctx, cung);
        r.diemNguon = { key: cung.key, tro: phuCua(cung, "tot").length, ep: phuCua(cung, "xau").length, diem: cung.diem };
      }
      return r;
    });

    var lk = LOI_KET.map(function (s) { return ctx.xuLy(s); }).filter(function (s) { return !!s; });
    var th = tuHoaData(ctx), tuHoaMap = {};
    Object.keys(th).forEach(function (h) { tuHoaMap[h] = { sao: th[h].sao, key: th[h].key, cungTen: th[h].cungTen, cungKey: th[h].cungKey, chi: th[h].chi }; });

    return {
      ten: ctx.coTen ? ctx.ten : "",
      tieuDe: str(TB.tieuDe) || str(ctx.CFG.tieuDeBai) || "Một Đời Người Trên Một Lá Số",
      heThong: (str(ctx.opts.he) === "battu" && ctx.batTu) ? "Tử Vi · Bát Tự" : "Tử Vi",
      namXem: ctx.namXem,
      tuoi: ctx.tuoi,
      chanDung: ctx.chanDung,
      chanDungBT: ctx.chanDungBT,
      the: the,
      doHiem: ctx.doHiem,
      thongTin: thongTinData(ctx),
      docNhanh: (DOC_NHANH[ctx.quiz.quan_tam] || DOC_NHANH.hieu_minh).slice(),
      diemCung: cungTheoDiem(ctx).map(function (c) { return { key: c.key, ten: c.ten, diem: c.diem, nhan: c.nhanDiem, tt: ttCua(c).toUpperCase(), than: c.laThan === true }; }),
      tuHoaMap: tuHoaMap,
      phan: phan,
      loiKet: { tieuDe: ctx.coTen ? "Gửi " + ctx.ten : "Gửi bạn", van: lk.join("\n\n") },
      soMuc: DS_MUC.length,
      loi: ctx.loi
    };
  };

  // Tiện ích kiểm bài (dùng cho tests/ và scripts/smoke.js): trả về danh sách lỗi dạng chuỗi, rỗng nếu bài sạch.
  LUAN.kiemBai = function (bai) {
    var loi = [];
    if (!laDT(bai)) { return ["bài không phải đối tượng"]; }
    var json = "";
    try { json = JSON.stringify(bai); } catch (e) { return ["bài không tuần tự hóa JSON được: " + e.message]; }
    var tk = json.match(/\{[A-Za-z0-9_]+\}/g);
    if (tk) { loi.push("còn token chưa thay: " + tk.slice(0, 5).join(" ")); }
    // Chuỗi cấm chỉ xét trong các giá trị chuỗi (null hợp lệ của JSON không tính).
    (function quet(x, duong) {
      if (typeof x === "string") {
        var bad = CAM.exec(x);
        if (bad) { loi.push("còn chuỗi cấm ở " + duong + ": …" + x.substr(Math.max(0, bad.index - 30), 70) + "…"); }
      } else if (Array.isArray(x)) {
        x.forEach(function (y, i) { quet(y, duong + "[" + i + "]"); });
      } else if (laDT(x)) {
        Object.keys(x).forEach(function (k) { quet(x[k], duong + "." + k); });
      }
    })(bai, "bai");
    var dem = 0;
    mang(bai.phan).forEach(function (p) {
      mang(p.muc).forEach(function (m) {
        dem++;
        var chu = str(m.van).replace(/<[^>]+>/g, "").trim();
        if (chu.length < 300) { loi.push("mục " + m.so + " (" + m.ma + ") quá ngắn: " + chu.length + " ký tự"); }
        if (!str(m.moc).trim()) { loi.push("mục " + m.so + " (" + m.ma + ") thiếu câu neo"); }
        if (!str(m.tomTat).trim()) { loi.push("mục " + m.so + " (" + m.ma + ") thiếu tóm tắt"); }
        if (/\*\*/.test(str(m.van))) { loi.push("mục " + m.so + " (" + m.ma + ") còn dấu ** chưa đổi"); }
      });
    });
    if (mang(bai.phan).length !== PHAN.length) { loi.push("số phần = " + mang(bai.phan).length + ", cần " + PHAN.length); }
    if (dem !== DS_MUC.length) { loi.push("số mục = " + dem + ", cần " + DS_MUC.length); }
    mang(bai.loi).forEach(function (x) { loi.push("lỗi khi dựng: " + x); });
    return loi;
  };
})(typeof window !== "undefined" ? window : globalThis);
