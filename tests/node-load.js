/*
 * Thiên Bàn — tests/node-load.js (LUAN)
 * Nạp mọi file JS theo đúng thứ tự thẻ <script> trong index.html vào Node,
 * với globalThis đóng vai window. Dùng chung cho các bài kiểm thử.
 *
 *   var N = require("./node-load");
 *   N.TV, N.BT, N.TK, N.ND, N.LUAN, N.VE (nếu ve-bai.js nạp được trong Node)
 *
 * Thứ tự lấy trực tiếp từ index.html (nếu đọc được); nếu không thì dùng danh sách dự phòng.
 * Các file giao diện (app.js) cần DOM nên chỉ nạp khi có `window`/`document`; ve-bai.js
 * được thử nạp, lỗi thì bỏ qua (VE = null).
 */
"use strict";
var path = require("path");
var fs = require("fs");

var GOC = path.join(__dirname, "..");

var DU_PHONG = [
  "assets/js/config.js", "assets/js/lich.js", "assets/js/tuvi.js", "assets/js/battu.js", "assets/js/thongke.js",
  "assets/js/nd/chinhtinh-1.js", "assets/js/nd/chinhtinh-2.js", "assets/js/nd/chinhtinh-3.js",
  "assets/js/nd/chinhtinh-4.js", "assets/js/nd/chinhtinh-5.js", "assets/js/nd/chinhtinh-6.js",
  "assets/js/nd/chinhtinh-7.js", "assets/js/nd/phutinh-1.js", "assets/js/nd/phutinh-2.js",
  "assets/js/nd/cung.js", "assets/js/nd/mobai.js", "assets/js/nd/vanhan.js", "assets/js/nd/chandung.js",
  "assets/js/nd/battu.js", "assets/js/nd/quiz-trang.js",
  "assets/js/luan.js", "assets/js/ve-bai.js", "assets/js/app.js"
];

function danhSachTuIndex() {
  try {
    var html = fs.readFileSync(path.join(GOC, "index.html"), "utf8");
    var re = /<script[^>]*\ssrc="([^"]+)"/g, m, ds = [];
    while ((m = re.exec(html))) { ds.push(m[1]); }
    return ds.length ? ds : DU_PHONG;
  } catch (e) {
    return DU_PHONG;
  }
}

// Các file cần DOM thật: không nạp trong Node.
var CAN_DOM = { "assets/js/app.js": true };
// Các file giao diện: thử nạp, lỗi thì bỏ qua.
var TUY_CHON = { "assets/js/ve-bai.js": true };

var daNap = [], boQua = [], loi = [];
danhSachTuIndex().forEach(function (rel) {
  rel = rel.replace(/^\.\//, "");
  var p = path.join(GOC, rel);
  if (CAN_DOM[rel] && typeof document === "undefined") { boQua.push(rel); return; }
  if (!fs.existsSync(p)) { boQua.push(rel + " (chưa có)"); return; }
  try {
    require(p);
    daNap.push(rel);
  } catch (e) {
    if (TUY_CHON[rel]) { boQua.push(rel + " (lỗi: " + e.message + ")"); }
    else { loi.push(rel + ": " + e.message); throw e; }
  }
});

var g = globalThis;
module.exports = {
  GOC: GOC,
  CONFIG: g.CONFIG || null,
  TV: g.TV || null,
  BT: g.BT || null,
  TK: g.TK || null,
  ND: g.ND || null,
  LUAN: g.LUAN || null,
  VE: g.VE || null,
  daNap: daNap,
  boQua: boQua,
  loi: loi
};
