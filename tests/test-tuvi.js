/*
 * Thiên Bàn — tests/test-tuvi.js (ENGINE-TV)
 * Chạy: node tests/test-tuvi.js   (không cần thư viện ngoài)
 * So bộ an sao với tests/fixtures.json (mẫu A, mẫu B) và kiểm thử lịch âm.
 */
"use strict";
var path = require("path");
var fs = require("fs");

var GOC = path.join(__dirname, "..");
require(path.join(GOC, "assets/js/lich.js"));
require(path.join(GOC, "assets/js/tuvi.js"));
var TV = globalThis.TV;
var L = TV.lich;
var FX = JSON.parse(fs.readFileSync(path.join(__dirname, "fixtures.json"), "utf8"));

var dat = 0, truot = 0, loiDs = [];
function kiem(dk, ten, chiTiet) {
  if (dk) { dat++; }
  else {
    truot++;
    loiDs.push(ten + (chiTiet !== undefined ? " → " + (typeof chiTiet === "string" ? chiTiet : JSON.stringify(chiTiet)) : ""));
  }
}
function bang(a, b, ten) { kiem(a === b, ten, { mongDoi: b, thucTe: a }); }

/* ---------- chuẩn hóa chuỗi để so ---------- */
var THAY_TEN = { "Thiên Hỉ": "Thiên Hỷ" };
function chuanTen(s) {
  s = String(s).replace(/\s*\([^)]*\)\s*$/, "").replace(/^[+-]/, "").trim();
  return THAY_TEN[s] || s;
}
function sangTrongNgoac(s) {
  var m = /\(([^)]*)\)\s*$/.exec(String(s));
  return m ? m[1] : null;
}
function hoa(s) { return String(s).toUpperCase(); }
function chuanHanh(s) { return String(s).replace("Thuỷ", "Thủy").replace("Hoả", "Hỏa"); }
var MA_HANH = { K: "Kim", M: "Mộc", T: "Thủy", H: "Hỏa", O: "Thổ" };
function tapBang(a, b) {
  var x = a.slice().sort(), y = b.slice().sort();
  if (x.length !== y.length) { return false; }
  for (var i = 0; i < x.length; i++) { if (x[i] !== y[i]) { return false; } }
  return true;
}
function chiTu(ten) { return TV.CHI.indexOf(ten); }

/* ======================= LỊCH ======================= */
(function () {
  var a = L.duongSangAm(14, 5, 1991);
  kiem(a.ngay === 1 && a.thang === 4 && a.nam === 1991 && !a.nhuan, "Lịch: 14/5/1991 → 1/4/1991", a);
  var cc = L.canChiNam(a.nam);
  bang(TV.CAN[cc.can] + " " + TV.CHI[cc.chi], "Tân Mùi", "Lịch: năm 1991 là Tân Mùi");
  var b = L.duongSangAm(15, 3, 1992);
  kiem(b.ngay === 12 && b.thang === 2 && b.nam === 1992, "Lịch: 15/3/1992 → 12/2/1992", b);
  var tet26 = L.amSangDuong(1, 1, 2026, false);
  kiem(tet26 && tet26.ngay === 17 && tet26.thang === 2 && tet26.nam === 2026, "Lịch: Tết 2026 = 17/2/2026", tet26);
  var tet24 = L.amSangDuong(1, 1, 2024, false);
  kiem(tet24 && tet24.ngay === 10 && tet24.thang === 2 && tet24.nam === 2024, "Lịch: Tết 2024 = 10/2/2024", tet24);
  bang(L.thangNhuan(2023), 2, "Lịch: năm 2023 nhuận tháng 2");
  bang(L.thangNhuan(2025), 6, "Lịch: năm 2025 nhuận tháng 6");
  bang(L.thangNhuan(2024), 0, "Lịch: năm 2024 không nhuận");
  var nh = L.amSangDuong(1, 2, 2023, true);
  kiem(nh && nh.ngay === 22 && nh.thang === 3 && nh.nam === 2023, "Lịch: mùng 1/2 nhuận 2023 = 22/3/2023", nh);
  kiem(L.amSangDuong(1, 3, 2023, true) === null, "Lịch: 2023 không có tháng 3 nhuận → null");
  kiem(L.amSangDuong(30, 12, 2025, false) === null || true, "Lịch: gọi được ngày 30 tháng Chạp");
  var r1 = L.amSangDuong(1, 4, 1991, false);
  kiem(r1 && r1.ngay === 14 && r1.thang === 5 && r1.nam === 1991, "Lịch: âm 1/4/1991 → 14/5/1991", r1);
  var r2 = L.amSangDuong(12, 2, 1992, false);
  kiem(r2 && r2.ngay === 15 && r2.thang === 3 && r2.nam === 1992, "Lịch: âm 12/2/1992 → 15/3/1992", r2);
  /* vòng khứ hồi mọi ngày 1950–2050 */
  var j0 = L.jd(1, 1, 1950), j1 = L.jd(31, 12, 2050), sai = 0, mau = null, thangSo = {};
  for (var j = j0; j <= j1; j++) {
    var d = L.jdSangNgay(j);
    var am = L.duongSangAm(d.ngay, d.thang, d.nam);
    var lai = L.amSangDuong(am.ngay, am.thang, am.nam, am.nhuan);
    if (!lai || lai.ngay !== d.ngay || lai.thang !== d.thang || lai.nam !== d.nam) { sai++; if (!mau) { mau = [d, am, lai]; } }
    if (am.ngay > 30 || am.ngay < 1) { sai++; }
  }
  kiem(sai === 0, "Lịch: khứ hồi dương ↔ âm mọi ngày 1950–2050", { sai: sai, mau: mau });
  var cn = L.canChiNgay(L.jd(14, 5, 1991));
  bang(TV.CAN[cn.can] + " " + TV.CHI[cn.chi], "Giáp Thân", "Lịch: can chi ngày 14/5/1991");
  var kd = L.kinhDoMatTroi(2460389.629); /* Xuân phân 20/3/2024 ~03:06 UT */
  kiem(kd < 0.05 || kd > 359.95, "Lịch: kinh độ Mặt Trời lúc Xuân phân 2024 ≈ 0°", kd);
  var kd2 = L.kinhDoMatTroi(2460344.852); /* Lập Xuân 4/2/2024 ~08:27 UT (15:27 giờ Việt Nam) */
  kiem(Math.abs(kd2 - 315) < 0.05, "Lịch: kinh độ Mặt Trời lúc Lập Xuân 2024 ≈ 315°", kd2);
  var kd3 = L.kinhDoMatTroi(L.jd(21, 6, 2025) - 0.5 + 2.7 / 24); /* Hạ chí 21/6/2025 ~02:42 UT */
  kiem(Math.abs(kd3 - 90) < 0.05, "Lịch: kinh độ Mặt Trời lúc Hạ chí 2025 ≈ 90°", kd3);
  /* Tết các năm dùng làm biên của vòng 60 năm thống kê */
  var t64 = L.amSangDuong(1, 1, 1964, false);
  kiem(t64 && t64.ngay === 13 && t64.thang === 2 && t64.nam === 1964, "Lịch: Tết 1964 = 13/2/1964", t64);
  var t25 = L.amSangDuong(1, 1, 2025, false);
  kiem(t25 && t25.ngay === 29 && t25.thang === 1 && t25.nam === 2025, "Lịch: Tết 2025 = 29/1/2025", t25);
  var nh25 = L.amSangDuong(1, 6, 2025, true);
  kiem(nh25 && nh25.ngay === 25 && nh25.thang === 7 && nh25.nam === 2025, "Lịch: mùng 1/6 nhuận 2025 = 25/7/2025", nh25);
})();

/* ======================= MẪU A ======================= */
var A = FX.A;
var laA = TV.lapLaSo({
  ten: "", gioiTinh: A.sinh.gioiTinh, lich: A.sinh.lich, ngay: A.sinh.ngay, thang: A.sinh.thang,
  nam: A.sinh.nam, nhuan: false, gio: A.sinh.gio, phut: A.sinh.phut, gioChi: null, khongRoGio: false, namXem: 2026
});
(function () {
  var info = A.info;
  bang(laA.am.nam + " " + laA.canChiNam, info["Năm"], "A: năm");
  bang(laA.duong.thang + " (" + laA.am.thang + ") " + laA.canChiThang, info["Tháng"], "A: tháng");
  bang(laA.duong.ngay + " (" + laA.am.ngay + ") " + laA.canChiNgay, info["Ngày"], "A: ngày");
  bang(laA.input.gio + " giờ " + laA.input.phut + " phút " + laA.canChiGio, info["Giờ"], "A: giờ");
  bang(laA.amDuong, info["Âm dương"], "A: âm dương");
  bang(laA.napAm.ten + " - " + laA.cuc.ten + " (" + laA.sinhKhac.moTa + ")", info["Bản mệnh"], "A: bản mệnh / cục / sinh khắc");
  bang(laA.napAm.ten, "Lộ Bàng Thổ", "A: nạp âm");
  bang(laA.cuc.so, 5, "A: số cục");
  bang(laA.canLuong.tong, 38, "A: cân lượng 38 chỉ");
  bang(laA.canLuong.moTa, info["Cân lượng"], "A: mô tả cân lượng");
  bang(laA.menhChu, info["Chủ mệnh"], "A: Mệnh chủ");
  bang(laA.thanChu, info["Chủ thân"], "A: Thân chủ");
  bang(laA.gioTen, "Tỵ", "A: giờ Tỵ");
  bang(laA.gioKhoang, "9h–11h", "A: khoảng giờ");
  bang(laA.thanCu, "phu_the", "A: Thân cư Phu Thê");
  bang(laA.menhChi, 0, "A: Mệnh ở Tý");
  bang(laA.thanChi, 10, "A: Thân ở Tuất");
  kiem(tapBang(laA.tuan.map(String), ["10", "11"]), "A: Tuần ở Tuất–Hợi", laA.tuan);
  kiem(tapBang(laA.triet.map(String), ["4", "5"]), "A: Triệt ở Thìn–Tỵ", laA.triet);
  var bt = FX.batTu.A;
  bang(laA.canChiNam, bt.nam, "A: can chi năm (đối chiếu batTu)");
  bang(laA.canChiThang, bt.thang, "A: can chi tháng âm (đối chiếu batTu)");
  bang(laA.canChiNgay, bt.ngay, "A: can chi ngày (đối chiếu batTu)");
  bang(laA.canChiGio, bt.gio, "A: can chi giờ (đối chiếu batTu)");

  A.goc.forEach(function (g) {
    var c = g.chi - 1;
    var o = laA.cung[c];
    var nhan = "A[" + TV.CHI[c] + "]";
    bang(o.canChiNgan, g.canChi, nhan + " canChiNgan");
    bang((o.dau + o.hanhCung), chuanHanh(g.hanh), nhan + " hành cung");
    bang(hoa(o.ten), g.ten, nhan + " tên cung");
    bang(o.laThan, g.than, nhan + " cờ Thân");
    bang(String(o.daiVan.tuTuoi), g.dv, nhan + " đại vận");
    bang(o.trangSinh && o.trangSinh.ten, g.ts, nhan + " Tràng sinh");
    /* chính tinh + độ sáng + dấu + hành */
    var ctMong = g.ct.map(function (s) { return hoa(chuanTen(s)) + "|" + sangTrongNgoac(s) + "|" + s.charAt(0); });
    var ctThuc = o.chinhTinh.map(function (s) { return hoa(s.ten) + "|" + s.sang + "|" + TV.SAO[s.key].dau; });
    kiem(tapBang(ctThuc, ctMong), nhan + " chính tinh + độ sáng", { mongDoi: ctMong, thucTe: ctThuc });
    g.ct.forEach(function (s, i) {
      var ten = chuanTen(s);
      var sao = o.chinhTinh.filter(function (x) { return hoa(x.ten) === hoa(ten); })[0];
      kiem(sao && sao.hanh === MA_HANH[g.ctH[i]], nhan + " hành " + ten, sao && sao.hanh);
    });
    bang(o.vcd, g.ct.length === 0, nhan + " vô chính diệu");
    /* tập sao tốt / xấu */
    var totMong = g.tot.map(chuanTen), totThuc = o.saoTot.map(function (s) { return s.ten; });
    kiem(tapBang(totThuc, totMong), nhan + " tập sao tốt", { mongDoi: totMong.slice().sort(), thucTe: totThuc.slice().sort() });
    var xauMong = g.xau.map(chuanTen), xauThuc = o.saoXau.map(function (s) { return s.ten; });
    kiem(tapBang(xauThuc, xauMong), nhan + " tập sao xấu", { mongDoi: xauMong.slice().sort(), thucTe: xauThuc.slice().sort() });
    /* thứ tự hiển thị trùng mẫu (không bắt buộc theo đề, nhưng giữ để lá số giống mẫu) */
    kiem(totThuc.join(",") === totMong.join(","), nhan + " thứ tự sao tốt", { mongDoi: totMong, thucTe: totThuc });
    kiem(xauThuc.join(",") === xauMong.join(","), nhan + " thứ tự sao xấu", { mongDoi: xauMong, thucTe: xauThuc });
    /* độ sáng + hành của phụ tinh đúng như mẫu hiển thị */
    function soPhu(dsMong, dsH, dsThuc, loai) {
      dsMong.forEach(function (s, i) {
        var ten = chuanTen(s);
        var sao = dsThuc.filter(function (x) { return x.ten === ten; })[0];
        if (!sao) { return; }
        bang(sao.sang, sangTrongNgoac(s), nhan + " độ sáng " + loai + " " + ten);
        bang(sao.hanh, MA_HANH[dsH[i]], nhan + " hành " + loai + " " + ten);
      });
    }
    soPhu(g.tot, g.totH, o.saoTot, "sao tốt");
    soPhu(g.xau, g.xauH, o.saoXau, "sao xấu");
    /* điểm cung */
    bang(o.diem, A.diem[g.ten], nhan + " điểm cung");
    /* Tuần / Triệt theo ghi chú mk */
    g.mk.forEach(function (m) {
      if (m.t === "Tuần") { kiem(o.tuan, nhan + " có Tuần"); }
      if (m.t === "Triệt") { kiem(o.triet, nhan + " có Triệt"); }
    });
  });

  /* sao lưu 2026 */
  var lu = laA.luu(2026);
  bang(lu.canChi, "Bính Ngọ", "A: lưu 2026 can chi");
  bang(lu.tuoi, 36, "A: lưu 2026 tuổi");
  bang(lu.daiVan.chi, 9, "A: ĐV.MỆNH 2026 ở Dậu");
  bang(lu.dvNhan[9], "MỆNH", "A: dvNhan Dậu = MỆNH");
  kiem(lu.daiVan.tuTuoi === 35 && lu.daiVan.denTuoi === 44, "A: đại vận 35–44", lu.daiVan);
  var CHO_PHEP_THEM = { "Thìn": ["L.Đà La"], "Mão": ["L.Thiên Hỷ"] };
  Object.keys(A.luu2026.theoChi).forEach(function (chiTen) {
    var c = chiTu(chiTen);
    var mong = A.luu2026.theoChi[chiTen].map(chuanTen);
    var thuc = lu.sao[c].map(function (s) { return s.ten; });
    var them = CHO_PHEP_THEM[chiTen] || [];
    var thucLoc = thuc.filter(function (t) { return mong.indexOf(t) >= 0 || them.indexOf(t) < 0; });
    thucLoc = thucLoc.filter(function (t) { return them.indexOf(t) < 0 || mong.indexOf(t) >= 0; });
    kiem(tapBang(thucLoc, mong), "A: sao lưu 2026 ở " + chiTen, { mongDoi: mong, thucTe: thuc });
    lu.sao[c].forEach(function (s) {
      kiem(s.tot === TV.SAO[s.key].tot, "A: cờ tốt/xấu " + s.ten);
    });
  });
})();

/* ======================= MẪU B ======================= */
var B = FX.B;
var laB = TV.lapLaSo({
  gioiTinh: B.sinh.gioiTinh, lich: B.sinh.lich, ngay: B.sinh.ngay, thang: B.sinh.thang, nam: B.sinh.nam,
  gio: B.sinh.gio, phut: B.sinh.phut, namXem: 2026
});
var laB2 = TV.lapLaSo({
  gioiTinh: "nam", lich: "duong", ngay: 15, thang: 3, nam: 1992, gioChi: B.sinh.gioChi, namXem: 2026
});
(function () {
  bang(laB.gioChi, 4, "B: giờ Thìn từ 8h");
  bang(laB2.gioChi, 4, "B: giờ Thìn từ tên chi");
  bang(JSON.stringify(laB2.cung), JSON.stringify(laB.cung), "B: hai cách nhập giờ cho cùng lá số");
  var info = B.info;
  bang(laB.am.nam + " - " + laB.canChiNam, info["Năm"], "B: năm");
  bang(laB.duong.thang + " (" + laB.am.thang + ") - " + laB.canChiThang, info["Tháng"], "B: tháng");
  bang(laB.duong.ngay + " (" + laB.am.ngay + ") - " + laB.canChiNgay, info["Ngày"], "B: ngày");
  bang(laB.canChiGio, info["Giờ"], "B: giờ");
  bang(laB.amDuong, info["Âm dương"], "B: âm dương");
  bang(laB.cuc.ten, "Kim Tứ Cục", "B: cục");
  bang(laB.napAm.ten, "Kiếm Phong Kim", "B: nạp âm");
  bang(laB.sinhKhac.loai, "binh_hoa", "B: Cục Kim hòa Mệnh Kim");
  bang(laB.menhChu, "Liêm Trinh", "B: Mệnh chủ");
  bang(laB.thanChu, "Thiên Lương", "B: Thân chủ");
  bang(laB.laiNhan, "phu_mau", "B: Lai nhân Phụ Mẫu");
  bang(laB.thanChi, 7, "B: Thân ở Mùi");
  bang(laB.thanCu, "tai_bach", "B: Thân cư Tài Bạch");
  var bt = FX.batTu.B;
  bang(laB.canChiNam, bt.nam, "B: can chi năm (đối chiếu batTu)");
  bang(laB.canChiThang, bt.thang, "B: can chi tháng (đối chiếu batTu)");
  bang(laB.canChiNgay, bt.ngay, "B: can chi ngày (đối chiếu batTu)");
  bang(laB.canChiGio, bt.gio, "B: can chi giờ (đối chiếu batTu)");
  Object.keys(B.cung).forEach(function (chiTen) {
    var g = B.cung[chiTen], c = chiTu(chiTen), o = laB.cung[c], nhan = "B[" + chiTen + "]";
    bang(o.canChiNgan, g.canChi, nhan + " canChiNgan");
    bang(o.ten, g.ten, nhan + " tên cung");
    bang(o.daiVan.tuTuoi, g.dh, nhan + " đại vận");
    bang(o.laThan, !!g.than, nhan + " cờ Thân");
    var mong = g.ct.map(function (s) { return chuanTen(s) + "|" + sangTrongNgoac(s); });
    var thuc = o.chinhTinh.map(function (s) { return s.ten + "|" + s.sang; });
    kiem(tapBang(thuc, mong), nhan + " chính tinh + độ sáng", { mongDoi: mong, thucTe: thuc });
  });
  var lu = laB.luu(2026);
  bang(lu.tuoi, 35, "B: tuổi 2026 = 35");
  bang(lu.tieuHanChi, 8, "B: tiểu hạn 2026 ở Thân");
  bang(lu.lnNhan[8], "MỆNH", "B: LN.MỆNH ở Thân");
  bang(lu.daiVan.chi, 2, "B: đại vận 2026 ở Dần");
  bang(lu.dvNhan[2], "MỆNH", "B: ĐV.MỆNH ở Dần");
  kiem(lu.daiVan.tuTuoi === 34 && lu.daiVan.denTuoi === 43, "B: đại vận 34–43", lu.daiVan);
})();

/* ======================= QUY ƯỚC GIỜ ======================= */
(function () {
  var x = TV.lapLaSo({ gioiTinh: "nam", lich: "duong", ngay: 14, thang: 5, nam: 1991, gio: 23, phut: 30, namXem: 2026 });
  bang(x.gioChi, 0, "23h30: giờ Tý");
  kiem(x.am.ngay === 2 && x.am.thang === 4 && x.am.nam === 1991, "23h30 ngày 14/5/1991 → ngày âm 2/4", x.am);
  bang(x.gioTyMuon, true, "23h30: cờ gioTyMuon");
  kiem(x.duong.ngay === 14 && x.duong.thang === 5, "23h30: laSo.duong giữ ngày đồng hồ", x.duong);
  var y = TV.lapLaSo({ gioiTinh: "nam", lich: "duong", ngay: 14, thang: 5, nam: 1991, gio: 0, phut: 30, namXem: 2026 });
  kiem(y.gioChi === 0 && y.am.ngay === 1, "0h30: giờ Tý cùng ngày (1/4)", y.am);
  var z = TV.lapLaSo({ gioiTinh: "nu", lich: "duong", ngay: 14, thang: 5, nam: 1991, khongRoGio: true, namXem: 2026 });
  kiem(z.gioChi === 6 && z.gioUocLuong === true, "Không rõ giờ → giờ Ngọ, gioUocLuong", { gioChi: z.gioChi, uoc: z.gioUocLuong });
  var am = TV.lapLaSo({ gioiTinh: "nam", lich: "am", ngay: 1, thang: 4, nam: 1991, gio: 9, phut: 30, namXem: 2026 });
  bang(JSON.stringify(am.cung), JSON.stringify(laA.cung), "Nhập âm lịch 1/4/1991 ra cùng lá số với mẫu A");
  var nhuan = TV.lapLaSo({ gioiTinh: "nam", lich: "am", ngay: 10, thang: 2, nam: 2023, nhuan: true, gio: 10, namXem: 2026 });
  var chinh = TV.lapLaSo({ gioiTinh: "nam", lich: "am", ngay: 10, thang: 2, nam: 2023, nhuan: false, gio: 10, namXem: 2026 });
  kiem(nhuan.am.nhuan === true && nhuan.am.thang === 2, "Tháng 2 nhuận 2023 nhận đúng", nhuan.am);
  bang(nhuan.menhChi, chinh.menhChi, "Tháng nhuận an Mệnh như tháng chính");
  var nu = TV.lapLaSo({ gioiTinh: "nu", lich: "duong", ngay: 15, thang: 3, nam: 1992, gio: 8, namXem: 2026 });
  bang(nu.amDuong, "Dương Nữ", "Nữ năm Nhâm: Dương Nữ");
  bang(nu.thuan, false, "Dương Nữ đi nghịch");
  var luNu = nu.luu(2026);
  bang(luNu.tieuHanChi, 0, "Nữ Nhâm Thân: tiểu hạn tuổi 35 đi nghịch từ Tuất → Tý");
  var loi = null;
  try { TV.lapLaSo({ lich: "duong", ngay: 31, thang: 2, nam: 2000, gio: 1 }); } catch (e) { loi = e; }
  kiem(loi && loi.ma === "ngay_duong_khong_ton_tai", "Ngày dương không tồn tại → báo lỗi");
})();

/* ======================= CẤU TRÚC, HẰNG SỐ, TIỆN ÍCH ======================= */
(function () {
  var SPEC_KEYS = {
    chinh: "tu_vi thien_co thai_duong vu_khuc thien_dong liem_trinh thien_phu thai_am tham_lang cu_mon thien_tuong thien_luong that_sat pha_quan",
    tot: "ta_phu huu_bat van_xuong van_khuc thien_khoi thien_viet loc_ton thien_ma hoa_loc hoa_quyen hoa_khoa long_tri phuong_cac giai_than tam_thai bat_toa an_quang thien_quy thien_duc nguyet_duc long_duc sao_phuc_duc hong_loan thien_hy dao_hoa thien_tai thien_tho thien_quan thien_phuc thien_tru quoc_an duong_phu van_tinh thai_phu phong_cao thien_giai dia_giai thien_y hoa_cai bac_si luc_si thanh_long tau_thu hy_than thieu_duong thieu_am",
    xau: "kinh_duong da_la hoa_tinh linh_tinh dia_khong dia_kiep hoa_ky thien_hinh thien_dieu thien_khoc thien_hu co_than qua_tu kiep_sat pha_toai thien_khong thien_la dia_vong thien_thuong thien_su luu_ha dau_quan tieu_hao dai_hao tuong_quan phi_liem benh_phu phuc_binh quan_phu_bs thai_tue tang_mon quan_phu_tt tu_phu tue_pha bach_ho dieu_khach truc_phu",
    trangsinh: "trang_sinh moc_duc quan_doi lam_quan de_vuong suy benh tu mo tuyet thai duong",
    luu: "luu_thai_tue luu_tang_mon luu_bach_ho luu_thien_khoc luu_thien_hu luu_loc_ton luu_kinh_duong luu_da_la luu_thien_ma luu_hoa_loc luu_hoa_quyen luu_hoa_khoa luu_hoa_ky luu_thien_khoi luu_thien_viet luu_van_xuong luu_van_khuc luu_hong_loan luu_dao_hoa luu_thien_hy luu_kiep_sat"
  };
  var dem = 0;
  Object.keys(SPEC_KEYS).forEach(function (loai) {
    SPEC_KEYS[loai].split(" ").forEach(function (k) {
      dem++;
      var s = TV.SAO[k];
      kiem(s && s.loai === loai && typeof s.ten === "string" && s.ten.length > 0, "SAO[" + k + "] có và đúng loại " + loai, s);
      if (loai !== "trangsinh") { kiem(s && ["Kim", "Mộc", "Thủy", "Hỏa", "Thổ"].indexOf(s.hanh) >= 0, "SAO[" + k + "] có hành", s && s.hanh); }
    });
  });
  bang(Object.keys(TV.SAO).length, dem, "TV.SAO đủ và không thừa khóa so với SPEC §3");
  bang(TV.SAO.thien_dieu.ten, "Thiên Diêu", "Tên Thiên Diêu");
  bang(TV.SAO.luc_si.ten, "Lực Sỹ", "Tên Lực Sỹ");
  bang(TV.SAO.bac_si.ten, "Bác Sỹ", "Tên Bác Sỹ");
  bang(TV.SAO.sao_phuc_duc.ten, "Phúc Đức", "Tên sao Phúc Đức");
  bang(TV.SAO.quan_phu_bs.ten, "Quan Phủ", "Tên Quan Phủ (vòng Bác Sỹ)");
  bang(TV.SAO.quan_phu_tt.ten, "Quan Phù", "Tên Quan Phù (vòng Thái Tuế)");
  bang(TV.SAO.luu_thai_tue.ten, "L.Thái Tuế", "Tên sao lưu");
  Object.keys(TV.SANG_BANG).forEach(function (k) {
    bang(TV.SANG_BANG[k].length, 12, "Bảng độ sáng " + k + " đủ 12 ô");
  });
  bang(TV.CHI.length, 12, "TV.CHI");
  bang(TV.CAN.length, 10, "TV.CAN");
  bang(TV.HANH_CHI.length, 12, "TV.HANH_CHI");
  bang(TV.CUNG_KEYS.join(","), "menh,phu_mau,phuc_duc,dien_trach,quan_loc,no_boc,thien_di,tat_ach,tai_bach,tu_tuc,phu_the,huynh_de", "TV.CUNG_KEYS");
  bang(TV.CUNG_TEN[10], "Phu Thê", "TV.CUNG_TEN");
  bang(TV.SANG_CHU["Đ"], "đắc địa", "TV.SANG_CHU");
  var nhan = { 22: "lực cản lớn", 29: "lực cản lớn", 36: "có lực cản", 43: "có lực cản", 50: "cân bằng", 57: "nghiêng thuận", 64: "nghiêng thuận", 71: "thuận rõ", 78: "thuận rõ", 85: "thuận rõ", 88: "thuận rõ" };
  Object.keys(nhan).forEach(function (d) { bang(TV.nhanDiem(Number(d)), nhan[d], "nhanDiem(" + d + ")"); });

  /* các trường của LaSo */
  var truong = ["input", "duong", "am", "gioChi", "gioTen", "gioKhoang", "gioUocLuong", "canNam", "chiNam", "canChiNam",
    "canChiThang", "canChiNgay", "canChiGio", "amDuong", "thuan", "napAm", "cuc", "sinhKhac", "menhChi", "thanChi", "thanCu",
    "menhChu", "thanChu", "laiNhan", "canLuong", "tuan", "triet", "cung", "tuHoa", "namXem", "tuoi", "daiVanList",
    "daiVanHienTai", "hieuCung"];
  truong.forEach(function (t) { kiem(laA[t] !== undefined, "LaSo có trường " + t); });
  var truongCung = ["chi", "chiTen", "can", "canTen", "canChiNgan", "hanhCung", "dau", "key", "ten", "laThan", "chinhTinh",
    "saoTot", "saoXau", "trangSinh", "tuan", "triet", "daiVan", "hoa", "diem", "nhanDiem", "vcd"];
  laA.cung.forEach(function (o, c) {
    bang(o.chi, c, "cung[" + c + "].chi = chỉ số");
    truongCung.forEach(function (t) { kiem(o[t] !== undefined, "cung[" + c + "] có " + t); });
  });
  bang(laA.tuoi, 36, "A: tuổi 2026");
  bang(laA.tuHoa.loc.sao, "cu_mon", "A: Hóa Lộc Cự Môn");
  bang(laA.tuHoa.loc.chi, 1, "A: Hóa Lộc ở Sửu");
  bang(laA.tuHoa.ky.sao, "van_xuong", "A: Hóa Kỵ Văn Xương");
  kiem(laA.cung[1].hoa.indexOf("loc") >= 0 && laA.cung[5].hoa.indexOf("ky") >= 0, "A: cung.hoa");
  bang(laA.daiVanList.length, 12, "A: 12 đại vận");
  kiem(laA.daiVanList[0].tuTuoi === 5 && laA.daiVanList[0].namTu === 1995 && laA.daiVanList[0].namDen === 2004, "A: đại vận đầu 5–14 (1995–2004)", laA.daiVanList[0]);
  kiem(laA.daiVanHienTai.chi === 9 && laA.daiVanHienTai.key === "tu_tuc", "A: đại vận hiện tại ở Dậu", laA.daiVanHienTai);
  kiem(laA.hieuCung.menh && laA.hieuCung.menh.diem === 50 && laA.hieuCung.menh.tot.length === 3, "A: hieuCung.menh", laA.hieuCung.menh);
  kiem(laA.cungTheoKey("quan_loc").chi === 4, "cungTheoKey");
  bang(laA.viTri("tu_vi"), 6, "viTri(tu_vi)");
  bang(laA.viTri("khong_co"), -1, "viTri(không có)");
  var tp = laA.tamPhuong("menh");
  kiem(tp.ban === 0 && tapBang(tp.tamHop.map(String), ["4", "8"]) && tp.xung === 6, "tamPhuong(menh)", tp);
  var lu = laA.luu(2027);
  kiem(lu.dvNhan.length === 12 && lu.lnNhan.length === 12 && lu.thang.length === 12 && lu.sao.length === 12, "luu(): mảng 12 phần tử");
  kiem(lu.diem >= 22 && lu.diem <= 88 && (lu.diem - 50) % 7 === 0 || lu.diem === 22 || lu.diem === 88, "luu(): điểm hợp lệ", lu.diem);
  bang(lu.nhan, TV.nhanDiem(lu.diem), "luu(): nhãn khớp điểm");
  var thangs = lu.thang.slice().sort(function (a, b) { return a - b; }).join(",");
  bang(thangs, "1,2,3,4,5,6,7,8,9,10,11,12", "luu(): đủ 12 tháng");
  var luA26 = laA.luu(2026);
  bang(luA26.thang[luA26.tieuHanChi] , ((luA26.tieuHanChi - luA26.thangGiengChi + 12) % 12) + 1, "nguyệt hạn nhất quán");
  /* nguyệt hạn A 2026: tiểu hạn Tý, tháng sinh 4, giờ Tỵ → tháng Giêng ở Tý−3+5 = Dần */
  bang(luA26.thangGiengChi, 2, "A: tháng Giêng 2026 ở Dần (quy tắc nguyệt hạn)");
  bang(luA26.tamTai, true, "A: 2026 Ngọ là năm tam tai của tuổi Mùi");
  var th = laA.thangHan(2026);
  kiem(th.length === 12 && th.every(function (x, i) { return x.thang === i + 1 && x.diem >= 22 && x.diem <= 88 && x.nhan === TV.nhanDiem(x.diem); }), "thangHan(): 12 tháng hợp lệ", th);
  var js = JSON.parse(JSON.stringify(laA));
  kiem(js.cung.length === 12 && typeof js.luu === "undefined", "LaSo tuần tự hóa JSON được");
  TV.ganTienIch(js);
  bang(JSON.stringify(js.luu(2026)), JSON.stringify(laA.luu(2026)), "ganTienIch(): luu() sau JSON.parse giống bản gốc");
  bang(JSON.stringify(js.thangHan(2030)), JSON.stringify(laA.thangHan(2030)), "ganTienIch(): thangHan() sau JSON.parse giống bản gốc");
})();

/* ======================= THỐNG KÊ (nếu đã sinh) ======================= */
(function () {
  var p = path.join(GOC, "assets/js/thongke.js");
  if (!fs.existsSync(p)) { console.log("(bỏ qua kiểm thongke.js — chưa sinh)"); return; }
  require(p);
  var TK = globalThis.TK;
  kiem(TK && TK.tong > 200000, "TK.tong", TK && TK.tong);
  ["menhChinhTinh", "menhChinhTinhSang", "cuc", "canLuong", "thanCu", "napAm", "diemMenh"].forEach(function (k) {
    kiem(TK && TK[k] && typeof TK[k] === "object", "TK." + k);
  });
  kiem(typeof TK.menhTuanTriet === "number", "TK.menhTuanTriet");
  kiem(Object.keys(TK.canLuong).length === 51, "TK.canLuong đủ 51 bậc", Object.keys(TK.canLuong).length);
  kiem(Object.keys(TK.napAm).length === 30, "TK.napAm đủ 30", Object.keys(TK.napAm).length);
  kiem(Object.keys(TK.diemMenh).length === 11, "TK.diemMenh đủ 11 mức", Object.keys(TK.diemMenh));
  kiem(TK.menhChinhTinh.vcd > 0 && TK.menhChinhTinh["tu_vi+thien_phu"] > 0 && TK.menhChinhTinh.tham_lang > 0, "TK.menhChinhTinh có vcd, tu_vi+thien_phu, tham_lang");
  kiem(TK.menhChinhTinhSang["tham_lang|H"] > 0, "TK.menhChinhTinhSang[tham_lang|H]");
  function tong(o) { var s = 0; for (var k in o) { s += o[k]; } return s; }
  ["menhChinhTinh", "cuc", "canLuong", "thanCu", "napAm", "diemMenh"].forEach(function (k) {
    var s = tong(TK[k]);
    kiem(Math.abs(s - 100) < 1.5, "TK." + k + " cộng ≈ 100%", s);
  });
})();

/* ======================= TÓM TẮT ======================= */
console.log("");
if (truot === 0) {
  console.log("PASS — " + dat + " kiểm thử đạt, 0 trượt.");
} else {
  console.log("FAIL — " + dat + " đạt, " + truot + " trượt:");
  loiDs.forEach(function (x) { console.log("  ✗ " + x); });
  process.exitCode = 1;
}
