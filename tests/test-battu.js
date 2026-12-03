/*
 * Thiên Bàn — tests/test-battu.js (ENGINE-BT)
 * Chạy: node tests/test-battu.js   (ở thư mục thien-ban)
 * Kiểm: tứ trụ theo fixtures.json, mốc Lập Xuân, lịch âm (kể cả tháng nhuận),
 * không rõ giờ, giờ Tý muộn, thập thần, nạp âm, khởi vận, đại vận, lưu niên, cấu trúc dữ liệu.
 */
"use strict";
var path = require("path");
var fs = require("fs");

require(path.join(__dirname, "..", "assets", "js", "battu.js"));
var BT = globalThis.BT;
var fixtures = JSON.parse(fs.readFileSync(path.join(__dirname, "fixtures.json"), "utf8"));

var dat = 0, truot = 0;
function kiem(dieuKien, ten, chiTiet) {
  if (dieuKien) { dat++; return; }
  truot++;
  console.log("  ✗ " + ten + (chiTiet !== undefined ? " → " + JSON.stringify(chiTiet) : ""));
}
function bang(thuc, mong, ten) { kiem(thuc === mong, ten, { thuc: thuc, mong: mong }); }
function nhom(ten, fn) {
  var truoc = truot;
  try { fn(); } catch (e) { truot++; console.log("  ✗ " + ten + " ném lỗi: " + (e && e.stack || e)); }
  console.log((truot === truoc ? "✓ " : "✗ ") + ten);
}
function bonTru(r) {
  return [r.tru.nam.canChi, r.tru.thang.canChi, r.tru.ngay.canChi, r.tru.gio ? r.tru.gio.canChi : null];
}
function kiemTru(r, mong, ten) {
  var t = bonTru(r);
  bang(t[0], mong[0], ten + " · trụ năm");
  bang(t[1], mong[1], ten + " · trụ tháng");
  bang(t[2], mong[2], ten + " · trụ ngày");
  bang(t[3], mong[3], ten + " · trụ giờ");
}
function tong(o) { var s = 0; for (var k in o) s += o[k]; return s; }

var sinhA = fixtures.A.sinh, sinhB = fixtures.B.sinh;
var mauA = fixtures.batTu.A, mauB = fixtures.batTu.B;
function inputA(them) {
  var o = { ten: sinhA.ten, gioiTinh: sinhA.gioiTinh, lich: sinhA.lich, ngay: sinhA.ngay, thang: sinhA.thang,
    nam: sinhA.nam, nhuan: false, gio: sinhA.gio, phut: sinhA.phut, khongRoGio: false, namXem: 2026 };
  for (var k in (them || {})) o[k] = them[k];
  return o;
}
function inputB(them) {
  var o = { ten: sinhB.ten, gioiTinh: sinhB.gioiTinh, lich: sinhB.lich, ngay: sinhB.ngay, thang: sinhB.thang,
    nam: sinhB.nam, nhuan: false, gio: sinhB.gio, phut: sinhB.phut, gioChi: sinhB.gioChi, khongRoGio: false, namXem: 2026 };
  for (var k in (them || {})) o[k] = them[k];
  return o;
}

console.log("ENGINE-BT · kiểm thử battu.js\n");

nhom("Có global BT và đủ API theo SPEC §5", function () {
  kiem(BT && typeof BT.lapBatTu === "function", "BT.lapBatTu là hàm");
  ["thapThan", "napAm", "kinhDoMatTroi", "thoiDiemTiet", "tietKhiNam", "lapXuan", "amSangDuong", "duongSangAm",
    "canChiNam", "canChiNgay", "nhanDiem", "jd"].forEach(function (f) { kiem(typeof BT[f] === "function", "BT." + f); });
  bang(BT.THAP_THAN.length, 10, "10 thập thần");
  bang(BT.NAP_AM.length, 30, "30 nạp âm");
  bang(BT.TIET.length, 12, "12 tiết");
  bang(BT.TIET_KHI.length, 24, "24 tiết khí");
});

nhom("Mẫu A (fixtures) 14/5/1991 9:30 nam → Tân Mùi, Quý Tỵ, Giáp Thân, Kỷ Tỵ", function () {
  var r = BT.lapBatTu(inputA());
  kiemTru(r, [mauA.nam, mauA.thang, mauA.ngay, mauA.gio], "A");
  bang(r.amDuong, "Âm Nam", "A · âm dương");
  bang(r.nhatChu.canTen, "Giáp", "A · nhật chủ");
  bang(r.nhatChu.hanh, "Mộc", "A · hành nhật chủ");
  bang(r.nhatChu.amDuong, "Dương", "A · âm dương nhật chủ");
  bang(String(r.tru.nam.napAm), "Lộ Bàng Thổ", "A · nạp âm năm (String)");
  bang(r.tru.nam.napAm.ten, "Lộ Bàng Thổ", "A · nạp âm năm (.ten)");
  bang(r.tru.nam.napAm.hanh, "Thổ", "A · hành nạp âm năm");
  bang(r.tru.nam.thapThan, "Chính Quan", "A · thập thần can năm Tân");
  bang(r.tru.thang.thapThan, "Chính Ấn", "A · thập thần can tháng Quý");
  bang(r.tru.ngay.thapThan, "Nhật chủ", "A · trụ ngày là Nhật chủ");
  bang(r.tru.gio.thapThan, "Chính Tài", "A · thập thần can giờ Kỷ");
  bang(r.tru.ngay.tangCan.map(function (x) { return x.canTen; }).join(","), "Canh,Nhâm,Mậu", "A · tàng can Thân");
  bang(r.tru.ngay.tangCan[0].thapThan, "Thất Sát", "A · Canh trong Thân là Thất Sát");
  bang(r.mua, "Hạ", "A · mùa");
  bang(r.lenhThang, "Tỵ", "A · lệnh tháng");
  bang(r.thanVuong.ketLuan, "nhược", "A · Giáp sinh tháng Tỵ, Kim Hỏa Thổ dày → thân nhược");
  bang(r.dungThan.hanh[0], "Thủy", "A · dụng thần đầu là Thủy (Ấn)");
  bang(r.dungThan.hanh[1], "Mộc", "A · dụng thần thứ hai là Mộc");
  bang(r.tiet.truoc.ten, "Lập Hạ", "A · tiết trước");
  bang(r.tiet.sau.ten, "Mang Chủng", "A · tiết sau");
  bang(r.thuan, false, "A · Âm nam đi nghịch");
  bang(r.khoiVanChiTiet.huong, "nghịch", "A · hướng vận");
  bang(r.khoiVan, 4, "A · khởi vận 4 tuổi mụ (≈ 8 ngày tới Lập Hạ)");
  bang(r.daiVan.map(function (d) { return d.canChi; }).join(", "),
    "Nhâm Thìn, Tân Mão, Canh Dần, Kỷ Sửu, Mậu Tý, Đinh Hợi, Bính Tuất, Ất Dậu", "A · 8 đại vận nghịch từ Quý Tỵ");
  bang(r.daiVan[0].thapThan, "Thiên Ấn", "A · thập thần đại vận 1 (Nhâm)");
  bang(r.daiVan[1].tuTuoi - r.daiVan[0].tuTuoi, 10, "A · mỗi vận 10 năm");
  bang(r.daiVanHienTai && r.daiVanHienTai.canChi, "Kỷ Sửu", "A · đại vận năm 2026");
  bang(r.tuoi, 36, "A · tuổi mụ 2026");
  var ln = r.luuNien(2026);
  bang(ln.canChi, "Bính Ngọ", "A · lưu niên 2026");
  bang(ln.thapThanCan, "Thực Thần", "A · Bính với Giáp là Thực Thần");
  bang(ln.thapThanChi, "Thương Quan", "A · Ngọ (Đinh) với Giáp là Thương Quan");
  bang(ln.tuoi, 36, "A · tuổi trong lưu niên");
  kiem(typeof ln.nhan === "string" && ln.nhan.length > 0, "A · lưu niên có nhãn");
  bang(r.luuNien(2024).canChi, "Giáp Thìn", "A · lưu niên 2024");
});

nhom("Mẫu B (fixtures) 15/3/1992 8:00 (giờ Thìn) nam → Nhâm Thân, Quý Mão, Canh Dần, Canh Thìn", function () {
  var r = BT.lapBatTu(inputB());
  kiemTru(r, [mauB.nam, mauB.thang, mauB.ngay, mauB.gio], "B");
  bang(r.amDuong, "Dương Nam", "B · âm dương");
  bang(String(r.tru.nam.napAm), "Kiếm Phong Kim", "B · nạp âm năm");
  bang(r.nhatChu.canTen, "Canh", "B · nhật chủ");
  bang(r.tru.nam.thapThan, "Thực Thần", "B · Nhâm với Canh là Thực Thần");
  bang(r.tru.thang.thapThan, "Thương Quan", "B · Quý với Canh là Thương Quan");
  bang(r.tru.gio.thapThan, "Tỷ Kiên", "B · Canh với Canh là Tỷ Kiên");
  bang(r.thuan, true, "B · Dương nam đi thuận");
  bang(r.tiet.sau.ten, "Thanh Minh", "B · tiết kế là Thanh Minh");
  bang(r.daiVan[0].canChi, "Giáp Thìn", "B · đại vận đầu thuận từ Quý Mão");
  bang(r.daiVan[7].canChi, "Tân Hợi", "B · đại vận thứ 8");
  kiem(r.khoiVan >= 1 && r.khoiVan <= 11, "B · khởi vận trong khoảng hợp lý", r.khoiVan);
  bang(r.khoiVan, r.khoiVanChiTiet.namBatDau - 1992 + 1, "B · khởi vận = tuổi mụ ở năm bắt đầu");
  var ln = r.luuNien(2026);
  bang(ln.thapThanCan, "Thất Sát", "B · Bính với Canh là Thất Sát");
  bang(ln.thapThanChi, "Chính Quan", "B · Ngọ (Đinh) với Canh là Chính Quan");
  bang(ln.tuoi, 35, "B · tuổi mụ 2026 (khớp fixtures: 35 tuổi)");
  // chỉ có khung giờ "Thìn", không có giờ đồng hồ
  var r2 = BT.lapBatTu(inputB({ gio: null, phut: null }));
  bang(r2.tru.gio && r2.tru.gio.canChi, "Canh Thìn", "B · chỉ có gioChi chuỗi \"Thìn\"");
  var r3 = BT.lapBatTu(inputB({ gio: null, phut: null, gioChi: 4 }));
  bang(r3.tru.gio && r3.tru.gio.canChi, "Canh Thìn", "B · gioChi dạng số");
});

nhom("1/1/2000 12:00 → Kỷ Mão, Bính Tý, Mậu Ngọ, Mậu Ngọ (trước Lập Xuân vẫn là năm cũ)", function () {
  var r = BT.lapBatTu({ ngay: 1, thang: 1, nam: 2000, gio: 12, phut: 0, gioiTinh: "nam", lich: "duong", namXem: 2026 });
  kiemTru(r, ["Kỷ Mão", "Bính Tý", "Mậu Ngọ", "Mậu Ngọ"], "1/1/2000");
  bang(r.namBatTu, 1999, "1/1/2000 · năm Bát Tự");
  bang(r.mua, "Đông", "1/1/2000 · mùa");
});

nhom("Lập Xuân 2024 (≈ 15:27 giờ VN, tức 16:27 giờ UTC+8): Quý Mão → Giáp Thìn", function () {
  var lx = BT.lapXuan(2024);
  var phutVN = lx.gio * 60 + lx.phut;
  kiem(lx.ngay === 4 && lx.thang === 2 && Math.abs(phutVN - (15 * 60 + 27)) <= 3, "Lập Xuân 2024 ≈ 4/2 15:27 (+7)", lx);
  var lx8 = BT.thoiDiemTiet(2024, 315, 8);
  kiem(lx8.gio === 16 && Math.abs(lx8.phut - 27) <= 3, "Lập Xuân 2024 ≈ 16:27 theo múi +8", lx8);
  [[14, 0, "Quý Mão", "Ất Sửu"], [15, 15, "Quý Mão", "Ất Sửu"], [15, 40, "Giáp Thìn", "Bính Dần"], [17, 0, "Giáp Thìn", "Bính Dần"]]
    .forEach(function (c) {
      var r = BT.lapBatTu({ ngay: 4, thang: 2, nam: 2024, gio: c[0], phut: c[1], gioiTinh: "nam", namXem: 2026 });
      bang(r.tru.nam.canChi, c[2], "4/2/2024 " + c[0] + ":" + c[1] + " · trụ năm");
      bang(r.tru.thang.canChi, c[3], "4/2/2024 " + c[0] + ":" + c[1] + " · trụ tháng");
      bang(r.tru.ngay.canChi, "Mậu Tuất", "4/2/2024 · trụ ngày không đổi theo tiết");
    });
  var dauNam = BT.lapBatTu({ ngay: 4, thang: 2, nam: 2024, gio: 17, phut: 0, gioiTinh: "nam" });
  bang(dauNam.namBatTu, 2024, "4/2/2024 17:00 · năm Bát Tự 2024");
});

nhom("Âm lịch: đổi âm → dương, tháng nhuận, ngày không tồn tại", function () {
  var rA = BT.lapBatTu({ gioiTinh: "nam", lich: "am", ngay: 1, thang: 4, nam: 1991, nhuan: false, gio: 9, phut: 30, namXem: 2026 });
  kiemTru(rA, [mauA.nam, mauA.thang, mauA.ngay, mauA.gio], "âm 1/4/1991 (= mẫu A)");
  bang(rA.duong.ngay + "/" + rA.duong.thang + "/" + rA.duong.nam, "14/5/1991", "âm 1/4/1991 → 14/5/1991");
  var rB = BT.lapBatTu({ gioiTinh: "nam", lich: "am", ngay: 12, thang: 2, nam: 1992, gio: 8, phut: 0, namXem: 2026 });
  kiemTru(rB, [mauB.nam, mauB.thang, mauB.ngay, mauB.gio], "âm 12/2/1992 (= mẫu B)");
  var n1 = BT.amSangDuong(1, 2, 2023, true);
  bang(n1 && (n1.ngay + "/" + n1.thang + "/" + n1.nam), "22/3/2023", "1/2 nhuận Quý Mão 2023 → 22/3/2023");
  var n2 = BT.amSangDuong(1, 4, 2020, true);
  bang(n2 && (n2.ngay + "/" + n2.thang + "/" + n2.nam), "23/5/2020", "1/4 nhuận Canh Tý 2020 → 23/5/2020");
  bang(BT.amSangDuong(1, 5, 2023, true), null, "2023 không có tháng 5 nhuận → null");
  var tet = BT.amSangDuong(1, 1, 2024, false);
  bang(tet && (tet.ngay + "/" + tet.thang + "/" + tet.nam), "10/2/2024", "Tết Giáp Thìn → 10/2/2024");
  // tìm một tháng thiếu (29 ngày) của năm 2023 để kiểm ngày 30 không tồn tại
  var thangThieu = 0;
  for (var m = 1; m <= 12 && !thangThieu; m++) if (!BT._noi.amSangDuongNoi(30, m, 2023, false)) thangThieu = m;
  kiem(thangThieu > 0, "2023 có ít nhất một tháng thiếu");
  var loiBat = null;
  try {
    BT.lapBatTu({ gioiTinh: "nu", lich: "am", ngay: 30, thang: thangThieu, nam: 2023, gio: 10, phut: 0 });
  } catch (e) { loiBat = e; }
  kiem(loiBat && loiBat.code === "BT_NGAY_AM", "ngày 30 của tháng thiếu → ném lỗi BT_NGAY_AM", loiBat && loiBat.message);
  var loiNhuan = null;
  try { BT.lapBatTu({ lich: "am", ngay: 1, thang: 5, nam: 2023, nhuan: true, gio: 10 }); } catch (e) { loiNhuan = e; }
  kiem(loiNhuan && loiNhuan.code === "BT_NGAY_AM", "tháng nhuận không có → ném lỗi BT_NGAY_AM");
  var am = BT.duongSangAm(22, 3, 2023);
  kiem(am.ngay === 1 && am.thang === 2 && am.nam === 2023 && am.nhuan === true, "22/3/2023 → 1/2 nhuận", am);
  var rN = BT.lapBatTu({ gioiTinh: "nam", lich: "am", ngay: 1, thang: 2, nam: 2023, nhuan: true, gio: 10, phut: 0 });
  bang(rN.am.nhuan, true, "lá số sinh tháng nhuận giữ cờ nhuận");
  bang(rN.tru.nam.canChi, "Quý Mão", "22/3/2023 · trụ năm");
  bang(rN.tru.thang.canChi, "Ất Mão", "22/3/2023 · trụ tháng (sau Kinh Trập)");
});

nhom("Không rõ giờ: bỏ trụ giờ, ba trụ còn lại giữ nguyên", function () {
  var r = BT.lapBatTu(inputA({ gio: null, phut: null, khongRoGio: true }));
  bang(r.tru.gio, null, "trụ giờ = null");
  bang(r.khongRoGio, true, "cờ khongRoGio");
  bang(r.tru.nam.canChi, mauA.nam, "trụ năm");
  bang(r.tru.thang.canChi, mauA.thang, "trụ tháng");
  bang(r.tru.ngay.canChi, mauA.ngay, "trụ ngày");
  bang(tong(r.nguHanhPct), 100, "phần trăm ngũ hành cộng 100");
  bang(Math.round(tong(r.nguHanh) * 100) / 100, 6.5, "tổng lực ba trụ = 3 can + 2 chi + 1,5 chi tháng");
  bang(tong(r.thapThanDem), 5, "đếm thập thần: 2 can lộ + 3 chi");
  kiem(r.canhBao.length >= 1, "có cảnh báo thiếu giờ");
  kiem(r.thanVuong.lyDo.indexOf("ba trụ") >= 0, "lý do ghi rõ tính trên ba trụ");
  bang(r.daiVan.length, 8, "vẫn có 8 đại vận");
  var r2 = BT.lapBatTu(inputA({ gio: null, phut: null }));
  bang(r2.tru.gio, null, "giờ null (không bật cờ) cũng coi là không rõ giờ");
  // ngày giao tiết mà không có giờ → cảnh báo
  var r3 = BT.lapBatTu({ ngay: 4, thang: 2, nam: 2024, khongRoGio: true, gioiTinh: "nam" });
  kiem(r3.canhBao.some(function (c) { return c.indexOf("Lập Xuân") >= 0; }), "cảnh báo ngày giao tiết Lập Xuân", r3.canhBao);
});

nhom("Giờ Tý muộn (từ 23h) tính sang ngày hôm sau", function () {
  var r = BT.lapBatTu(inputA({ gio: 23, phut: 30 }));
  bang(r.tru.ngay.canChi, "Ất Dậu", "14/5/1991 23:30 → trụ ngày Ất Dậu");
  bang(r.tru.gio.canChi, "Bính Tý", "14/5/1991 23:30 → giờ Bính Tý");
  var r0 = BT.lapBatTu(inputA({ gio: 0, phut: 30 }));
  bang(r0.tru.ngay.canChi, "Giáp Thân", "14/5/1991 0:30 → vẫn ngày Giáp Thân");
  bang(r0.tru.gio.canChi, "Giáp Tý", "14/5/1991 0:30 → giờ Giáp Tý");
  var r22 = BT.lapBatTu(inputA({ gio: 22, phut: 59 }));
  bang(r22.tru.gio.canChi, "Ất Hợi", "14/5/1991 22:59 → giờ Ất Hợi");
});

nhom("Nữ mệnh: Âm nữ đi thuận", function () {
  var r = BT.lapBatTu(inputA({ gioiTinh: "nu" }));
  bang(r.amDuong, "Âm Nữ", "âm dương");
  bang(r.thuan, true, "đi thuận");
  bang(r.daiVan[0].canChi, "Giáp Ngọ", "đại vận đầu thuận từ Quý Tỵ");
  bang(r.tiet.sau.ten, "Mang Chủng", "đếm tới Mang Chủng");
});

nhom("Thập thần, nạp âm, can chi rời", function () {
  bang(BT.thapThan("Giáp", "Giáp"), "Tỷ Kiên", "Giáp-Giáp");
  bang(BT.thapThan("Giáp", "Ất"), "Kiếp Tài", "Giáp-Ất");
  bang(BT.thapThan("Giáp", "Bính"), "Thực Thần", "Giáp-Bính");
  bang(BT.thapThan("Giáp", "Đinh"), "Thương Quan", "Giáp-Đinh");
  bang(BT.thapThan("Giáp", "Mậu"), "Thiên Tài", "Giáp-Mậu");
  bang(BT.thapThan("Giáp", "Kỷ"), "Chính Tài", "Giáp-Kỷ");
  bang(BT.thapThan("Giáp", "Canh"), "Thất Sát", "Giáp-Canh");
  bang(BT.thapThan("Giáp", "Tân"), "Chính Quan", "Giáp-Tân");
  bang(BT.thapThan("Giáp", "Nhâm"), "Thiên Ấn", "Giáp-Nhâm");
  bang(BT.thapThan("Giáp", "Quý"), "Chính Ấn", "Giáp-Quý");
  bang(BT.thapThan(7, 2), "Chính Quan", "Tân-Bính (chỉ số)");
  bang(BT.napAm("Giáp", "Tý").ten, "Hải Trung Kim", "Giáp Tý");
  bang(BT.napAm("Quý", "Hợi").ten, "Đại Hải Thủy", "Quý Hợi");
  bang(BT.napAm("Bính", "Ngọ").ten, "Thiên Hà Thủy", "Bính Ngọ");
  bang(BT.canChiNam(1984).canChi, "Giáp Tý", "năm 1984");
  bang(BT.canChiNam(2026).canChi, "Bính Ngọ", "năm 2026");
  bang(BT.canChiNgay(1, 1, 2000).canChi, "Mậu Ngọ", "ngày 1/1/2000");
  bang(BT.jd(1, 1, 2000), 2451545, "JDN 1/1/2000");
});

nhom("Thiên văn: kinh độ Mặt Trời và tiết khí", function () {
  var lam = BT._noi.kinhDoMatTroiTT(2448908.5);
  kiem(Math.abs(lam - 199.90606) < 0.0005, "Meeus 25.b: 13/10/1992 0h TD → λ ≈ 199,90606°", lam);
  var xp = BT.thoiDiemTiet(2024, 0, 0);
  kiem(xp.ngay === 20 && xp.thang === 3 && Math.abs(xp.gio * 60 + xp.phut - (3 * 60 + 6)) <= 2, "Xuân phân 2024 ≈ 20/3 03:06 UTC", xp);
  var dc = BT.thoiDiemTiet(2024, 270, 0);
  kiem(dc.ngay === 21 && dc.thang === 12 && Math.abs(dc.gio * 60 + dc.phut - (9 * 60 + 21)) <= 2, "Đông chí 2024 ≈ 21/12 09:21 UTC", dc);
  var ds = BT.tietKhiNam(2024);
  bang(ds.length, 24, "24 tiết khí 2024");
  bang(ds[0].ten, "Tiểu Hàn", "tiết đầu năm dương lịch là Tiểu Hàn");
  bang(ds[23].ten, "Đông Chí", "tiết cuối năm dương lịch là Đông Chí");
  var tang = true;
  for (var i = 1; i < ds.length; i++) if (ds[i].jd <= ds[i - 1].jd) tang = false;
  kiem(tang, "tiết khí xếp tăng dần theo thời gian");
});

nhom("Cấu trúc dữ liệu đúng SPEC §5, tuần tự hóa JSON được", function () {
  var r = BT.lapBatTu(inputA());
  ["tru", "nhatChu", "nguHanh", "nguHanhPct", "vuong", "thieu", "thanVuong", "dungThan", "mua", "lenhThang",
    "thapThanDem", "khoiVan", "daiVan", "luuNien"].forEach(function (k) { kiem(r[k] !== undefined, "có khóa " + k); });
  ["nam", "thang", "ngay", "gio"].forEach(function (k) {
    var t = r.tru[k];
    ["can", "chi", "canTen", "chiTen", "canChi", "napAm", "hanhCan", "hanhChi", "tangCan", "thapThan"].forEach(function (f) {
      kiem(t[f] !== undefined, "tru." + k + "." + f);
    });
    t.tangCan.forEach(function (tc) {
      kiem(tc.can !== undefined && tc.canTen && tc.hanh && tc.thapThan, "tàng can đủ trường ở trụ " + k);
    });
  });
  ["can", "canTen", "hanh", "amDuong"].forEach(function (f) { kiem(r.nhatChu[f] !== undefined, "nhatChu." + f); });
  ["Kim", "Mộc", "Thủy", "Hỏa", "Thổ"].forEach(function (h) {
    kiem(typeof r.nguHanh[h] === "number", "nguHanh." + h);
    kiem(typeof r.nguHanhPct[h] === "number", "nguHanhPct." + h);
  });
  bang(tong(r.nguHanhPct), 100, "phần trăm cộng 100");
  bang(Math.round(tong(r.nguHanh) * 100) / 100, 8.5, "tổng lực bốn trụ = 4 can + 3 chi + 1,5 chi tháng");
  kiem(Array.isArray(r.vuong) && r.vuong.length >= 1, "vuong là mảng không rỗng");
  kiem(Array.isArray(r.thieu) && r.thieu.length >= 1, "thieu là mảng không rỗng");
  kiem(r.vuong.every(function (h) { return r.thieu.indexOf(h) < 0; }), "vuong và thieu không trùng");
  kiem(["vượng", "nhược", "trung hòa"].indexOf(r.thanVuong.ketLuan) >= 0, "thanVuong.ketLuan hợp lệ");
  kiem(typeof r.thanVuong.diem === "number" && r.thanVuong.lyDo.length > 80, "thanVuong.diem, lyDo");
  kiem(r.dungThan.hanh.length === 2 && r.dungThan.lyDo.length > 60, "dungThan.hanh (2), lyDo");
  kiem(r.dungThan.hanh.every(function (h) { return r.dungThan.ky.indexOf(h) < 0; }), "dụng và kỵ không trùng");
  bang(Object.keys(r.thapThanDem).length, 10, "thapThanDem đủ 10 khóa");
  bang(tong(r.thapThanDem), 7, "thapThanDem: 3 can lộ + 4 chi");
  bang(r.daiVan.length, 8, "8 đại vận");
  r.daiVan.forEach(function (d, i) {
    kiem(d.tuTuoi === r.khoiVan + 10 * i && d.denTuoi === d.tuTuoi + 9 && d.canChi && d.can !== undefined &&
      d.chi !== undefined && d.thapThan, "đại vận " + (i + 1) + " đủ trường");
  });
  var ln = r.luuNien(2030);
  ["nam", "canChi", "thapThanCan", "thapThanChi", "nhan"].forEach(function (f) { kiem(ln[f] !== undefined, "luuNien." + f); });
  kiem(ln.moTa.indexOf("undefined") < 0, "luuNien.moTa không có undefined");
  var json = JSON.stringify(r);
  kiem(json.indexOf("undefined") < 0 && json.indexOf("NaN") < 0, "JSON không có undefined/NaN");
  var lai = JSON.parse(json);
  bang(lai.tru.nam.napAm.ten, "Lộ Bàng Thổ", "napAm còn .ten sau JSON");
  kiem(lai._nhom === undefined && lai.thanVuong._nhom === undefined, "không lộ trường nội bộ");
  kiem(r.thanVuong.lyDo.indexOf("undefined") < 0 && r.dungThan.lyDo.indexOf("undefined") < 0, "lý do không có undefined");
});

nhom("Đầu vào sai → ném lỗi có mã", function () {
  var e1 = null;
  try { BT.lapBatTu({ ngay: 31, thang: 2, nam: 2001, gio: 8 }); } catch (e) { e1 = e; }
  kiem(e1 && e1.code === "BT_NGAY_DUONG", "31/2 dương lịch");
  var e2 = null;
  try { BT.lapBatTu({ thang: 2, nam: 2001 }); } catch (e) { e2 = e; }
  kiem(e2 && e2.code === "BT_THIEU_NGAY", "thiếu ngày");
  var e3 = null;
  try { BT.lapBatTu({ ngay: 1, thang: 2, nam: 2001, gio: 25 }); } catch (e) { e3 = e; }
  kiem(e3 && e3.code === "BT_GIO", "giờ 25");
});

nhom("Dùng TV.lich khi có, rơi về bản nội bộ khi TV.lich hỏng", function () {
  var cu = globalThis.TV, goi = 0;
  globalThis.TV = { lich: { amSangDuong: function (d, m, y, n) { goi++; return BT._noi.amSangDuongNoi(d, m, y, n); } } };
  var r = BT.lapBatTu({ gioiTinh: "nam", lich: "am", ngay: 1, thang: 4, nam: 1991, gio: 9, phut: 30 });
  kiem(goi === 1, "đã gọi TV.lich.amSangDuong", goi);
  bang(r.tru.ngay.canChi, "Giáp Thân", "kết quả qua TV.lich");
  globalThis.TV = { lich: { amSangDuong: function () { throw new Error("hỏng"); }, duongSangAm: function () { return {}; } } };
  var r2 = BT.lapBatTu({ gioiTinh: "nam", lich: "am", ngay: 1, thang: 4, nam: 1991, gio: 9, phut: 30 });
  bang(r2.tru.ngay.canChi, "Giáp Thân", "TV.lich ném lỗi → dùng bản nội bộ");
  var r3 = BT.lapBatTu(inputA());
  bang(r3.am && r3.am.nam, 1991, "duongSangAm trả sai dạng → dùng bản nội bộ");
  if (cu === undefined) delete globalThis.TV; else globalThis.TV = cu;
});

nhom("Quét rộng 1900–2100: không lỗi, tháng/năm khớp tiết", function () {
  var loi = 0, lech = 0, dem = { "vượng": 0, "nhược": 0, "trung hòa": 0 };
  for (var y = 1900; y <= 2100; y += 3) {
    for (var m = 1; m <= 12; m++) {
      for (var d = 1; d <= 28; d += 9) {
        try {
          var r = BT.lapBatTu({ ngay: d, thang: m, nam: y, gio: (d + m) % 24, phut: 7, gioiTinh: d % 2 ? "nam" : "nu", namXem: 2026 });
          dem[r.thanVuong.ketLuan]++;
          // chi tháng phải là chi của khoảng tiết chứa thời điểm sinh
          var k = BT.TIET.map(function (t) { return t.ten; }).indexOf(r.tiet.truoc.ten);
          if ((k + 2) % 12 !== r.tru.thang.chi) lech++;
          if (r.tiet.truoc.jd > r.tiet.sau.jd) lech++;
          if (tong(r.nguHanhPct) !== 100) lech++;
        } catch (e) { loi++; }
      }
    }
  }
  bang(loi, 0, "không ném lỗi");
  bang(lech, 0, "không lệch tiết/tháng, phần trăm đủ 100");
  kiem(dem["vượng"] > 0 && dem["nhược"] > 0 && dem["trung hòa"] > 0, "có đủ ba kết luận thân", dem);
});

console.log("\nKết quả: " + dat + " đạt, " + truot + " trượt.");
if (truot > 0) process.exitCode = 1;
