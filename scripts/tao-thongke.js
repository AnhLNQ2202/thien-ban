/*
 * Thiên Bàn — scripts/tao-thongke.js (ENGINE-TV)
 * --------------------------------------------------------------------------
 * Sinh file assets/js/thongke.js (global TK, SPEC §4.5).
 * Chạy ở thư mục thien-ban:   node scripts/tao-thongke.js
 *
 * Cách quét:
 *   - Mọi ngày dương lịch từ Tết Giáp Thìn 1964 (13/2/1964) đến hết ngày trước
 *     Tết Giáp Thìn 2024 (9/2/2024): đúng một vòng 60 năm âm lịch, mỗi can chi
 *     năm xuất hiện đúng một lần.
 *   - Mỗi ngày × 12 giờ (Tý → Hợi), giới tính nam → "tong" lá số.
 *   - Chỉ số phụ thuộc giới tính (điểm cung Mệnh: vòng Bác Sỹ, Hỏa/Linh đổi
 *     chiều theo Âm/Dương Nam/Nữ) được quét thêm cho nữ và gộp 50/50.
 *   - Tháng nhuận tính như tháng chính cùng số (giống TV.lapLaSo).
 *   - Không dựng lá số đầy đủ: gọi thẳng lõi TV.anSaoLoi (chỉ tính vị trí sao).
 *
 * pct = phần trăm, làm tròn 1 chữ số thập phân.
 * --------------------------------------------------------------------------
 */
"use strict";
var path = require("path");
var fs = require("fs");

var GOC = path.join(__dirname, "..");
require(path.join(GOC, "assets/js/lich.js"));
require(path.join(GOC, "assets/js/tuvi.js"));
var TV = globalThis.TV;
var L = TV.lich;

var NAM_TU = 1964;           // năm âm lịch đầu vòng (Giáp Thìn)
var NAM_DEN = NAM_TU + 59;   // năm âm lịch cuối vòng (Quý Mão 2023)

var batDau = Date.now();

var tetDau = L.amSangDuong(1, 1, NAM_TU, false);
var tetSau = L.amSangDuong(1, 1, NAM_DEN + 1, false);
var jdDau = L.jd(tetDau.ngay, tetDau.thang, tetDau.nam);
var jdCuoi = L.jd(tetSau.ngay, tetSau.thang, tetSau.nam) - 1;

var KEY_CHINH = TV.DS.chinh;
var KEY_TOT = TV.DS.tot;
var KEY_XAU = TV.DS.xau;
var CUNG_KEYS = TV.CUNG_KEYS;

/* ---------- bộ đếm ---------- */
var tong = 0, tongNu = 0;
var demMenhCT = {}, demMenhCTS = {}, demSaoMenhSang = {};
var demCuc = {}, demCanLuong = {}, demThanCu = {}, demNapAm = {};
var demTuanTriet = 0, demTuan = 0, demTriet = 0;
var demDiemNam = {}, demDiemNu = {};

function cong(o, k) { o[k] = (o[k] || 0) + 1; }

/* k (số sao tốt − số sao xấu) tại một cung, đọc từ bảng vị trí */
function kTaiCung(vt, c) {
  var k = 0, i;
  for (i = 0; i < KEY_TOT.length; i++) { if (vt[KEY_TOT[i]] === c) { k++; } }
  for (i = 0; i < KEY_XAU.length; i++) { if (vt[KEY_XAU[i]] === c) { k--; } }
  return k;
}
function diemTuK(k) { var d = 50 + 7 * k; return d < 22 ? 22 : (d > 88 ? 88 : d); }

/* ---------- quét ---------- */
var boNhoCanLuongNam = {};
for (var jd = jdDau; jd <= jdCuoi; jd++) {
  var am = L.amTuJd(jd);
  var ccNam = L.canChiNam(am.nam);
  var canNam = ccNam.can, chiNam = ccNam.chi;
  var namDuong = canNam % 2 === 0;
  var tenNapAm = TV.napAm(canNam, chiNam).ten;

  for (var gio = 0; gio < 12; gio++) {
    /* --- nam --- */
    var p = { canNam: canNam, chiNam: chiNam, thang: am.thang, ngay: am.ngay, gio: gio, thuan: namDuong };
    var loi = TV.anSaoLoi(p);
    var vt = loi.vt, menh = loi.menh;
    tong++;

    /* chính tinh tại Mệnh, theo thứ tự §3 */
    var ds = [], sang = [];
    for (var i = 0; i < KEY_CHINH.length; i++) {
      if (vt[KEY_CHINH[i]] === menh) {
        ds.push(KEY_CHINH[i]);
        var s = TV.doSang(KEY_CHINH[i], menh) || "-";
        sang.push(s);
        cong(demSaoMenhSang, KEY_CHINH[i] + "|" + s);
      }
    }
    if (ds.length === 0) {
      cong(demMenhCT, "vcd");
    } else {
      cong(demMenhCT, ds.join("+"));
      cong(demMenhCTS, ds.join("+") + "|" + sang.join("+"));
    }

    cong(demCuc, String(loi.cucSo));
    cong(demCanLuong, String(TV.canLuong(canNam, chiNam, am.thang, am.ngay, gio).tong));
    cong(demThanCu, CUNG_KEYS[((loi.than - menh) % 12 + 12) % 12]);
    cong(demNapAm, tenNapAm);
    var coTuan = loi.tuan[0] === menh || loi.tuan[1] === menh;
    var coTriet = loi.triet[0] === menh || loi.triet[1] === menh;
    if (coTuan) { demTuan++; }
    if (coTriet) { demTriet++; }
    if (coTuan || coTriet) { demTuanTriet++; }
    cong(demDiemNam, String(diemTuK(kTaiCung(vt, menh))));

    /* --- nữ: chỉ cần điểm Mệnh (đổi chiều vòng Bác Sỹ, Hỏa/Linh, Tràng sinh) --- */
    p.thuan = !namDuong;
    var loiNu = TV.anSaoLoi(p);
    tongNu++;
    cong(demDiemNu, String(diemTuK(kTaiCung(loiNu.vt, loiNu.menh))));
  }
}

/* ---------- đổi sang phần trăm ---------- */
function pct(n, mau) { return Math.round(n * 1000 / mau) / 10; }

/* sắp khóa theo số đếm giảm dần (dễ đọc), giữ nguyên số đếm gốc để tính % */
function bangPct(dem, mau, dsKhoaDu) {
  var khoa = Object.keys(dem);
  if (dsKhoaDu) {
    /* đủ mọi bậc theo danh sách (bậc không gặp lần nào vẫn có mặt với 0), thêm khóa lạ nếu có */
    var them = khoa.filter(function (k) { return dsKhoaDu.indexOf(k) < 0; });
    khoa = dsKhoaDu.concat(them);
  } else {
    khoa.sort(function (a, b) { return (dem[b] || 0) - (dem[a] || 0) || (a < b ? -1 : 1); });
  }
  var o = {};
  khoa.forEach(function (k) { o[k] = pct(dem[k] || 0, mau); });
  return o;
}

var KHOA_CUC = ["2", "3", "4", "5", "6"];
var KHOA_CAN_LUONG = [];
for (var t = 21; t <= 71; t++) { KHOA_CAN_LUONG.push(String(t)); }
var KHOA_DIEM = ["22", "29", "36", "43", "50", "57", "64", "71", "78", "85", "88"];
var KHOA_THAN = CUNG_KEYS.filter(function (k) { return demThanCu[k]; });
var KHOA_NAP_AM = TV.NAP_AM.map(function (x) { return x.ten; });

var demDiemGop = {};
KHOA_DIEM.forEach(function (k) { demDiemGop[k] = (demDiemNam[k] || 0) + (demDiemNu[k] || 0); });

var TK = {
  tong: tong,
  nam: [NAM_TU, NAM_DEN],
  ngay: [tetDau.ngay + "/" + tetDau.thang + "/" + tetDau.nam,
    L.jdSangNgay(jdCuoi).ngay + "/" + L.jdSangNgay(jdCuoi).thang + "/" + L.jdSangNgay(jdCuoi).nam],
  menhChinhTinh: bangPct(demMenhCT, tong),
  menhChinhTinhSang: bangPct(demMenhCTS, tong),
  cuc: bangPct(demCuc, tong, KHOA_CUC),
  canLuong: bangPct(demCanLuong, tong, KHOA_CAN_LUONG),
  thanCu: bangPct(demThanCu, tong, KHOA_THAN),
  menhTuanTriet: pct(demTuanTriet, tong),
  napAm: bangPct(demNapAm, tong, KHOA_NAP_AM),
  diemMenh: bangPct(demDiemGop, tong + tongNu, KHOA_DIEM),
  /* phần mở rộng (ngoài SPEC, dùng thêm nếu cần) */
  saoMenhSang: bangPct(demSaoMenhSang, tong),
  menhTuan: pct(demTuan, tong),
  menhTriet: pct(demTriet, tong),
  diemMenhTheoGioi: {
    nam: bangPct(demDiemNam, tong, KHOA_DIEM),
    nu: bangPct(demDiemNu, tongNu, KHOA_DIEM)
  }
};

/* ---------- ghi file ---------- */
var dau = [
  "/*",
  " * Thiên Bàn — thongke.js (ENGINE-TV)",
  " * TỰ SINH bởi scripts/tao-thongke.js — không sửa tay; muốn đổi thì sửa script rồi chạy lại.",
  " *",
  " * Nguồn: quét mọi ngày dương lịch từ " + TK.ngay[0] + " đến " + TK.ngay[1] + " (một vòng 60 năm âm lịch",
  " * " + NAM_TU + "–" + NAM_DEN + ") × 12 giờ, giới tính nam: " + tong + " lá số. Riêng diemMenh gộp thêm " + tongNu + " lá số nữ.",
  " * Mọi giá trị là phần trăm (làm tròn 1 chữ số thập phân).",
  " *",
  " * Khóa:",
  " *   menhChinhTinh      \"tham_lang\", \"tu_vi+thien_phu\", \"vcd\" … = bộ chính tinh tại Mệnh (thứ tự SPEC §3).",
  " *   menhChinhTinhSang  \"tham_lang|H\", \"tu_vi+thien_phu|M+M\" … = bộ chính tinh tại Mệnh kèm độ sáng",
  " *                      (độ sáng ghép theo đúng thứ tự sao, nối bằng \"+\"; không có mục cho vcd).",
  " *   cuc \"2\"…\"6\", canLuong \"21\"…\"71\" (chỉ), thanCu theo key cung, menhTuanTriet (Mệnh có Tuần hoặc Triệt),",
  " *   napAm theo tên nạp âm năm sinh, diemMenh \"22\"…\"88\" (điểm cung Mệnh, nam + nữ).",
  " *   Mở rộng: saoMenhSang \"key|độ sáng\" (từng chính tinh có mặt ở Mệnh, đứng một mình hay đi đôi),",
  " *   menhTuan, menhTriet, diemMenhTheoGioi {nam, nu}.",
  " */"
].join("\n");

var noiDung = dau + "\n" +
  "(function (g) {\n" +
  "  \"use strict\";\n" +
  "  var TK = g.TK = " + JSON.stringify(TK, null, 2).replace(/\n/g, "\n  ") + ";\n" +
  "  if (typeof module !== \"undefined\" && module.exports) { module.exports = TK; }\n" +
  "})(typeof window !== \"undefined\" ? window : globalThis);\n";

var dich = path.join(GOC, "assets/js/thongke.js");
fs.writeFileSync(dich, noiDung, "utf8");

var giay = (Date.now() - batDau) / 1000;
console.log("Đã ghi " + path.relative(GOC, dich) + " — " + tong + " lá số nam + " + tongNu + " lá số nữ, " +
  Object.keys(TK.menhChinhTinh).length + " bộ chính tinh Mệnh, " + giay.toFixed(2) + " giây.");
