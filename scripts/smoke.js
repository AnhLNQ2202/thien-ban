/*
 * Thiên Bàn — scripts/smoke.js
 * Chạy thử cả chuỗi như trình duyệt sẽ chạy, trên hai lá số mẫu của tests/fixtures.json:
 *   lập lá số (TV) → lập tứ trụ (BT) → dựng bài (LUAN) → vẽ HTML (VE)
 * rồi kiểm: đủ 7 phần / 81 mục, không còn token {…}, không mục rỗng, không "undefined".
 *
 *   node scripts/smoke.js                 chạy và in bảng tóm tắt (mã thoát 1 nếu có lỗi)
 *   node scripts/smoke.js --xuat <thư mục>  ghi thêm bai-A.html, bai-B.html để mở xem bằng mắt
 */
"use strict";
var path = require("path");
var fs = require("fs");

var N = require(path.join(__dirname, "..", "tests", "node-load.js"));
var FX = JSON.parse(fs.readFileSync(path.join(N.GOC, "tests", "fixtures.json"), "utf8"));

var xuat = null, iX = process.argv.indexOf("--xuat");
if (iX >= 0 && process.argv[iX + 1]) { xuat = path.resolve(process.argv[iX + 1]); }

var loi = [];
function bao(mau, x) { loi.push("[" + mau + "] " + x); }

["TV", "BT", "ND", "LUAN"].forEach(function (k) { if (!N[k]) { bao("nạp", "thiếu bộ phận " + k); } });
if (N.loi.length) { N.loi.forEach(function (x) { bao("nạp", x); }); }
if (loi.length) { ketThuc(); }

var QUIZ = [
  null,
  { quan_tam: "su_nghiep", nghe: "lam_cong", tinh: "co_doi", chang: "nga_re", nhan_xet: "nghi_sau", chanh_long: "chua_du", met_moi: "thu_minh" },
  { quan_tam: "tinh_duyen", nghe: "lam_chu", tinh: "le_bong", chang: "ket_loi_cu", nhan_xet: "de_tinh", chanh_long: "vong_lap", met_moi: "tim_nguoi_noi" }
];
var TOKEN = /\{[A-Za-z0-9_]+\}/;
var CAM = /undefined|NaN|\[object/;

function boThe(h) { return String(h).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim(); }
function trang(than, tieuDe) {
  var css = path.relative(xuat, path.join(N.GOC, "assets", "css")).split(path.sep).join("/");
  return "<!doctype html><html lang=\"vi\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">" +
    "<title>" + tieuDe + "</title><link rel=\"stylesheet\" href=\"" + css + "/site.css\"><link rel=\"stylesheet\" href=\"" + css + "/bai.css\"></head>" +
    "<body data-theme=\"b\">" + than + "</body></html>";
}

var bang = [];
["A", "B"].forEach(function (mau) {
  var s = FX[mau].sinh, inp = {}, k;
  for (k in s) { inp[k] = s[k]; }
  if (typeof inp.gioChi === "string") { delete inp.gioChi; }
  inp.namXem = (N.CONFIG && N.CONFIG.namXemMacDinh) || new Date().getFullYear();

  var laSo, batTu = null;
  try { laSo = N.TV.lapLaSo(inp); } catch (e) { bao(mau, "TV.lapLaSo ném lỗi: " + e.message); return; }
  try { batTu = N.BT.lapBatTu(inp); } catch (e2) { bao(mau, "BT.lapBatTu ném lỗi: " + e2.message); }

  QUIZ.forEach(function (quiz, iq) {
    var nhan = mau + (iq ? " · quiz " + iq : " · không quiz"), bai, t0 = Date.now();
    try { bai = N.LUAN.dungBai(laSo, batTu, quiz, { namXem: inp.namXem, he: "tuvi", ten: inp.ten }); }
    catch (e3) { bao(nhan, "LUAN.dungBai ném lỗi: " + e3.message); return; }
    var ms = Date.now() - t0;

    N.LUAN.kiemBai(bai).forEach(function (x) { bao(nhan, x); });
    var soMuc = 0, soChu = 0, nganNhat = null;
    (bai.phan || []).forEach(function (p) {
      (p.muc || []).forEach(function (m) {
        soMuc++;
        var c = boThe(m.van);
        soChu += c.length;
        if (!nganNhat || c.length < nganNhat.dai) { nganNhat = { so: m.so, ma: m.ma, dai: c.length }; }
        if (!c) { bao(nhan, "mục " + m.so + " (" + m.ma + ") rỗng"); }
        [["tieuDe", m.tieuDe], ["moc", m.moc], ["tomTat", m.tomTat], ["van", m.van]].forEach(function (f) {
          if (TOKEN.test(f[1])) { bao(nhan, "mục " + m.so + " còn token ở " + f[0] + ": " + f[1].match(TOKEN)[0]); }
        });
      });
    });
    if ((bai.phan || []).length !== 7) { bao(nhan, "số phần = " + (bai.phan || []).length + " (cần 7)"); }
    if (soMuc !== 81) { bao(nhan, "số mục = " + soMuc + " (cần 81)"); }

    var html = "", kb = "—";
    if (N.VE) {
      try {
        html = N.VE.baiHtml(bai, laSo, batTu);
        kb = Math.round(html.length / 1024) + " KB";
        if (html.indexOf("id=\"vb-muc-81\"") < 0) { bao(nhan, "VE.baiHtml không vẽ đủ 81 mục"); }
        if (TOKEN.test(html)) { bao(nhan, "HTML còn token: " + html.match(TOKEN)[0]); }
        if (CAM.test(html)) { bao(nhan, "HTML có chuỗi cấm: …" + boThe(html.substr(Math.max(0, html.search(CAM) - 60), 120)) + "…"); }
      } catch (e4) { bao(nhan, "VE.baiHtml ném lỗi: " + e4.message); }
      if (iq === 0) {
        try { if (N.VE.laSoHtml(laSo, inp.namXem).length < 5000) { bao(nhan, "VE.laSoHtml trả về quá ngắn"); } } catch (e5) { bao(nhan, "VE.laSoHtml ném lỗi: " + e5.message); }
        try { if (batTu && N.VE.batTuHtml(batTu).length < 1000) { bao(nhan, "VE.batTuHtml trả về quá ngắn"); } } catch (e6) { bao(nhan, "VE.batTuHtml ném lỗi: " + e6.message); }
      }
    }
    bang.push([nhan, (bai.phan || []).length + " phần", soMuc + " mục", soChu + " ký tự", "ngắn nhất: mục " + nganNhat.so + " (" + nganNhat.dai + ")", ms + " ms", kb]);

    if (xuat && iq === 1 && html) {
      fs.mkdirSync(xuat, { recursive: true });
      fs.writeFileSync(path.join(xuat, "bai-" + mau + ".html"), trang(html, "Bài đọc mẫu " + mau), "utf8");
    }
  });
});

ketThuc();

function ketThuc() {
  console.log("Thiên Bàn — smoke: đã nạp " + N.daNap.length + " file" + (N.boQua.length ? ", bỏ qua " + N.boQua.join(", ") : "") + (N.VE ? "" : " (không có VE: bỏ bước vẽ HTML)"));
  bang.forEach(function (r) { console.log("  " + r.join(" | ")); });
  if (xuat && !loi.length) { console.log("Đã ghi bai-A.html, bai-B.html vào " + xuat); }
  if (loi.length) {
    console.log("\nFAIL — " + loi.length + " lỗi:");
    loi.slice(0, 40).forEach(function (x) { console.log("  ✗ " + x); });
    process.exit(1);
  }
  console.log("\nPASS — hai lá số mẫu dựng và vẽ được trọn bài, không còn token, không mục rỗng.");
  process.exit(0);
}
