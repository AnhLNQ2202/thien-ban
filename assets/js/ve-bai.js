/* Thiên Bàn — vẽ bài luận, lá số 12 cung, khối Bát Tự, thẻ hình mẫu (UI-BAI)
 * Global VE (docs/SPEC.md §1):
 *   VE.baiHtml(bai, laSo, batTu)   → HTML trọn bài luận
 *   VE.laSoHtml(laSo, namXem)      → HTML lá số 12 cung + thước năm xem
 *   VE.batTuHtml(batTu)            → HTML tứ trụ + ngũ hành + đại vận Bát Tự
 *   VE.chanDungTheHtml(cd, opts)   → thẻ hình mẫu
 *   VE.ganSuKien(rootEl, ctx)      → gắn sự kiện (chỉ chạy trên trình duyệt)
 * Chạy được trên trình duyệt (file://) và nạp được trong Node (không cần document).
 * Mọi chuỗi chèn vào HTML đều được escape, trừ trường `van` của mục (LUAN đã dựng sẵn HTML).
 * Dữ liệu đọc phòng thủ: thiếu trường thì bỏ qua, không bao giờ in "undefined" hay "NaN".
 * Mọi lớp CSS có tiền tố "vb-" (xem assets/css/bai.css).
 */
(function (g) {
  "use strict";
  var VE = g.VE = g.VE || {};

  /* =====================================================================
     1. TIỆN ÍCH CHUNG
     ===================================================================== */
  function cfg() { return g.CONFIG || {}; }
  function nd() { return g.ND || {}; }
  function tv() { return g.TV || {}; }

  var CHI_MD = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
  var CAN_MD = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
  var HANH_DS = ["Kim", "Mộc", "Thủy", "Hỏa", "Thổ"];
  var HANH_LOP = { "Kim": "kim", "Mộc": "moc", "Thủy": "thuy", "Hỏa": "hoa", "Thổ": "tho" };
  var HANH_MAU = { "Kim": "#4C575F", "Mộc": "#4A6339", "Thủy": "#1E4C6B", "Hỏa": "#9E2A20", "Thổ": "#7A5A22" };
  var SANG_CHU_MD = { "M": "miếu địa", "V": "vượng địa", "Đ": "đắc địa", "B": "bình hòa", "H": "hãm địa" };

  function CHI() { var t = tv().CHI; return (t && t.length === 12) ? t : CHI_MD; }
  function CAN() { var t = tv().CAN; return (t && t.length === 10) ? t : CAN_MD; }

  function huuHan(x) { return typeof x === "number" && isFinite(x); }
  // Số hữu hạn hoặc null (nhận cả chuỗi số).
  function so(x) {
    if (huuHan(x)) { return x; }
    if (typeof x === "string" && x.trim() !== "" && isFinite(+x)) { return +x; }
    return null;
  }
  function ds(x) { return Array.isArray(x) ? x : []; }
  function laDoiTuong(x) { return !!x && typeof x === "object" && !Array.isArray(x); }
  function chuoi(x) {
    if (x == null) { return ""; }
    if (typeof x === "string") { return x.normalize ? x.normalize("NFC") : x; }
    if (huuHan(x)) { return String(x); }
    return "";
  }
  // Lấy chữ hiển thị từ chuỗi / số / đối tượng có ten|moTa|gt.
  function chu(x) {
    if (laDoiTuong(x)) {
      if (typeof x.ten === "string") { return chuoi(x.ten); }
      if (typeof x.moTa === "string") { return chuoi(x.moTa); }
      if (typeof x.gt === "string") { return chuoi(x.gt); }
      if (typeof x.canTen === "string") { return chuoi(x.canTen); }
      return "";
    }
    return chuoi(x);
  }
  var ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" };
  function esc(x) { return chuoi(x).replace(/[&<>"']/g, function (c) { return ESC[c]; }); }
  // Bỏ token chưa thay ({ten}, {minilaso}…) nếu lọt ra.
  function boToken(s) { return chuoi(s).replace(/\{ten\}/g, "bạn").replace(/\s*\{[a-zA-Z0-9_]+\}/g, ""); }
  // Một dòng: escape, đổi **…** → <strong>, xuống dòng → khoảng trắng.
  function md(s) {
    return esc(boToken(s)).replace(/\*\*([\s\S]+?)\*\*/g, "<strong>$1</strong>").replace(/\s*\n+\s*/g, " ");
  }
  // Nhiều đoạn: tách theo dòng trống thành <p>.
  function mdP(s, lop) {
    var t = boToken(s).trim();
    if (!t) { return ""; }
    var a = lop ? " class=\"" + esc(lop) + "\"" : "";
    return t.split(/\n\s*\n/).map(function (d) {
      d = d.trim();
      return d ? "<p" + a + ">" + esc(d).replace(/\*\*([\s\S]+?)\*\*/g, "<strong>$1</strong>").replace(/\n/g, "<br>") + "</p>" : "";
    }).join("");
  }
  function hoa(s) { return chuoi(s).toUpperCase(); }
  function soVN(x, le) {
    var n = so(x);
    if (n == null) { return ""; }
    var k = Math.pow(10, le == null ? 1 : le);
    return String(Math.round(n * k) / k).replace(".", ",");
  }
  function pctChu(x) { var t = soVN(x, 1); return t ? t + "%" : ""; }
  function dem2(n) { n = so(n); if (n == null) { return ""; } return n < 10 ? "0" + n : String(n); }
  function kep(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function bo(o, khoa) { return (o && typeof o === "object") ? o[khoa] : undefined; }

  function chuanHanh(h) {
    var t = chuoi(h).trim();
    if (t === "Thuỷ") { t = "Thủy"; }
    if (t === "Hoả") { t = "Hỏa"; }
    return HANH_LOP[t] ? t : "";
  }
  function lopHanh(h) { var t = chuanHanh(h); return t ? "vb-h-" + HANH_LOP[t] : ""; }

  // Bảng tên sao → hành (dựng một lần từ TV.SAO) để tô màu khi dữ liệu chỉ có chuỗi tên.
  var _tenHanh = null;
  function hanhTheoTen(ten) {
    if (!_tenHanh) {
      _tenHanh = {};
      var S = tv().SAO;
      if (S && typeof S === "object") {
        Object.keys(S).forEach(function (k) { var s = S[k]; if (s && s.ten && s.hanh) { _tenHanh[s.ten] = s.hanh; } });
      }
    }
    var goc = chuoi(ten).replace(/\s*\([^)]*\)\s*$/, "").replace(/^L\./, "").trim();
    return _tenHanh[goc] || "";
  }
  function tenSao(x) {
    var t = chuoi(x);
    var S = tv().SAO;
    if (S && S[t] && S[t].ten) { return S[t].ten; }
    if (/^[a-z_]+$/.test(t)) { return t.replace(/_/g, " "); }
    return t;
  }
  // Sao (đối tượng {ten, sang, hanh} hoặc chuỗi) → {ten, sang, hanh}.
  function chuanSao(s) {
    if (laDoiTuong(s)) {
      var ten = chuoi(s.ten) || tenSao(s.key);
      return { ten: ten, sang: chuoi(s.sang), hanh: chuanHanh(s.hanh) || hanhTheoTen(ten), tot: s.tot };
    }
    var t = chuoi(s);
    var m = /^(.*?)\s*\(([^)]*)\)\s*$/.exec(t);
    var ten2 = m ? m[1] : t;
    return { ten: ten2, sang: m ? m[2] : "", hanh: hanhTheoTen(ten2), tot: undefined };
  }
  function dsSao(x) {
    if (typeof x === "string") { x = x.split(/\s*[,;·]\s*/); }
    return ds(x).map(chuanSao).filter(function (s) { return !!s.ten; });
  }
  function saoChu(s, voiSang) {
    s = chuanSao(s);
    return s.ten + (voiSang !== false && s.sang ? " (" + s.sang + ")" : "");
  }
  function saoSpan(s, lopThem) {
    s = chuanSao(s);
    if (!s.ten) { return ""; }
    var lop = [lopHanh(s.hanh), lopThem || ""].join(" ").trim();
    return "<span" + (lop ? " class=\"" + lop + "\"" : "") + ">" + esc(s.ten) +
      (s.sang ? " <small class=\"vb-sang\">(" + esc(s.sang) + ")</small>" : "") + "</span>";
  }

  // Màu theo điểm: vàng kim ≥ 50, son < 50.
  function lopDiem(d) { d = so(d); return d == null ? "" : (d >= 50 ? "vb-d-vang" : "vb-d-son"); }
  function lopNhan(d, nhan) {
    d = so(d);
    var n = chuoi(nhan).toLowerCase();
    if (d == null) {
      if (n.indexOf("thuận rõ") >= 0) { d = 78; }
      else if (n.indexOf("nghiêng thuận") >= 0 || n.indexOf("thuận") >= 0) { d = 60; }
      else if (n.indexOf("lực cản lớn") >= 0) { d = 22; }
      else if (n.indexOf("cản") >= 0) { d = 40; }
      else if (n.indexOf("cân bằng") >= 0) { d = 50; }
      else { return "vb-n-can"; }
    }
    if (d >= 71) { return "vb-n-rat-thuan"; }
    if (d > 50) { return "vb-n-thuan"; }
    if (d === 50) { return "vb-n-can"; }
    if (d >= 30) { return "vb-n-tro"; }
    return "vb-n-rat-tro";
  }
  function nhanTheoDiem(d) {
    d = so(d);
    if (d == null) { return ""; }
    var f = tv().nhanDiem;
    if (typeof f === "function") { try { return chuoi(f(d)); } catch (e) { /* bỏ qua */ } }
    if (d >= 71) { return "thuận rõ"; }
    if (d > 50) { return "nghiêng thuận"; }
    if (d === 50) { return "cân bằng"; }
    if (d >= 30) { return "có lực cản"; }
    return "lực cản lớn";
  }
  function chip(nhan, d) {
    var t = chuoi(nhan) || nhanTheoDiem(d);
    return t ? "<span class=\"vb-chip " + lopNhan(d, t) + "\">" + esc(t) + "</span>" : "";
  }
  function theTT(tt) {
    var t = hoa(tt).trim();
    return t ? "<span class=\"vb-tt\">" + esc(t) + "</span>" : "";
  }
  // Thanh đo 0–100 có vạch 50.
  function thanhDiem(d, nhan, gon) {
    d = so(d);
    if (d == null) { return ""; }
    var w = kep(d, 0, 100);
    var n = chuoi(nhan) || nhanTheoDiem(d);
    return "<div class=\"vb-thanh" + (gon ? " vb-thanh-gon" : "") + "\">" +
      "<div class=\"vb-thanh-truc\" role=\"img\" aria-label=\"Điểm " + esc(d) + " trên 100\">" +
      "<span class=\"vb-thanh-day " + lopDiem(d) + "\" style=\"width:" + w + "%\"></span><i class=\"vb-thanh-50\"></i></div>" +
      "<span class=\"vb-thanh-so\"><b>" + esc(d) + "</b>/100" + (n ? " · " + esc(n) : "") + "</span></div>";
  }
  function canChiNam(y) {
    y = so(y);
    if (y == null) { return ""; }
    return CAN()[((y + 6) % 10 + 10) % 10] + " " + CHI()[((y + 8) % 12 + 12) % 12];
  }
  function mauHop(m) { var t = chuoi(m).trim(); return /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(t) ? t : "#9A3526"; }
  function chuBai(khoa, duPhong) {
    var t = nd().trang, b = t && t.bai, v = b && b[khoa];
    return (typeof v === "string" && v.trim()) ? v : duPhong;
  }
  function chuBaiMang(khoa, i) {
    var t = nd().trang, b = t && t.bai, v = b && b[khoa];
    return (Array.isArray(v) && typeof v[i] === "string") ? v[i] : "";
  }
  function brand() { return chuoi(cfg().brand) || "Thiên Bàn"; }
  function brandHan() { return chuoi(cfg().brandHan) || "天盤"; }
  function kyTuDs(s) { return Array.from ? Array.from(chuoi(s)) : chuoi(s).split(""); }

  // Con dấu son nhỏ của thương hiệu (SVG).
  function conDau(cls) {
    var k = kyTuDs(brandHan()).slice(0, 2);
    var chuHan = k.length === 2
      ? "<text x=\"32\" y=\"25\" text-anchor=\"middle\" dy=\".35em\" font-size=\"17\">" + esc(k[0]) + "</text>" +
        "<text x=\"32\" y=\"43\" text-anchor=\"middle\" dy=\".35em\" font-size=\"17\">" + esc(k[1]) + "</text>"
      : "<text x=\"32\" y=\"32\" text-anchor=\"middle\" dy=\".35em\" font-size=\"22\">" + esc(k.join("")) + "</text>";
    return "<svg class=\"" + (cls || "vb-dau") + "\" viewBox=\"0 0 64 64\" aria-hidden=\"true\" focusable=\"false\">" +
      "<rect x=\"3\" y=\"3\" width=\"58\" height=\"58\" rx=\"7\" fill=\"#9A3526\"/>" +
      "<rect x=\"8\" y=\"8\" width=\"48\" height=\"48\" rx=\"3\" fill=\"none\" stroke=\"#FBF7EC\" stroke-width=\"1.6\"/>" +
      "<g fill=\"#FBF7EC\" class=\"vb-chu-han\">" + chuHan + "</g></svg>";
  }

  /* =====================================================================
     2. THẺ HÌNH MẪU (SPEC §6.5)
     ===================================================================== */
  function huyHieu(cd) {
    var mau = mauHop(cd.mau);
    var k = kyTuDs(cd.kyTu).filter(function (c) { return c.trim(); }).slice(0, 2);
    var vuong = chuoi(cd.he) === "Bát Tự";
    var nhan = "Huy hiệu hình mẫu" + (cd.ten ? " " + chuoi(cd.ten) : "");
    var p = ["<svg class=\"vb-cd-huy\" viewBox=\"0 0 120 120\" role=\"img\" aria-label=\"" + esc(nhan) + "\" focusable=\"false\">"];
    var i, a, x1, y1, x2, y2;
    if (vuong) {
      p.push("<rect x=\"6\" y=\"6\" width=\"108\" height=\"108\" rx=\"12\" fill=\"" + mau + "\"/>");
      p.push("<rect x=\"14\" y=\"14\" width=\"92\" height=\"92\" rx=\"5\" fill=\"none\" stroke=\"#FBF7EC\" stroke-width=\"2.2\"/>");
      p.push("<rect x=\"20\" y=\"20\" width=\"80\" height=\"80\" rx=\"3\" fill=\"none\" stroke=\"#FBF7EC\" stroke-width=\".8\" stroke-dasharray=\"3 3\" opacity=\".7\"/>");
    } else {
      p.push("<circle cx=\"60\" cy=\"60\" r=\"56\" fill=\"" + mau + "\"/>");
      p.push("<circle cx=\"60\" cy=\"60\" r=\"49\" fill=\"none\" stroke=\"#FBF7EC\" stroke-width=\"1.6\" opacity=\".9\"/>");
      p.push("<circle cx=\"60\" cy=\"60\" r=\"38\" fill=\"none\" stroke=\"#FBF7EC\" stroke-width=\".8\" stroke-dasharray=\"2 3\" opacity=\".75\"/>");
      for (i = 0; i < 12; i++) {
        a = i * Math.PI / 6;
        x1 = (60 + 49 * Math.sin(a)).toFixed(2); y1 = (60 - 49 * Math.cos(a)).toFixed(2);
        x2 = (60 + 43 * Math.sin(a)).toFixed(2); y2 = (60 - 43 * Math.cos(a)).toFixed(2);
        p.push("<line x1=\"" + x1 + "\" y1=\"" + y1 + "\" x2=\"" + x2 + "\" y2=\"" + y2 + "\" stroke=\"#FBF7EC\" stroke-width=\"" + (i % 3 === 0 ? 2 : 1) + "\"/>");
      }
    }
    p.push("<g fill=\"#FBF7EC\" class=\"vb-chu-han\">");
    if (k.length === 2 && vuong) {
      p.push("<text x=\"60\" y=\"42\" text-anchor=\"middle\" dy=\".35em\" font-size=\"30\">" + esc(k[0]) + "</text>");
      p.push("<text x=\"60\" y=\"78\" text-anchor=\"middle\" dy=\".35em\" font-size=\"30\">" + esc(k[1]) + "</text>");
    } else if (k.length) {
      p.push("<text x=\"60\" y=\"60\" text-anchor=\"middle\" dy=\".35em\" font-size=\"" + (k.length === 2 ? 27 : 40) + "\">" + esc(k.join("")) + "</text>");
    } else {
      p.push("<circle cx=\"60\" cy=\"60\" r=\"6\"/>");
    }
    p.push("</g></svg>");
    return p.join("");
  }

  VE.chanDungTheHtml = function (cd, opts) {
    if (!laDoiTuong(cd)) { return ""; }
    opts = opts || {};
    var he = chuoi(cd.he);
    var kicker = chuoi(opts.kicker) || (he === "Bát Tự" ? "HÌNH MẪU THEO BÁT TỰ" : "HÌNH MẪU CỦA BẠN");
    var p = ["<article class=\"vb-cd" + (he === "Bát Tự" ? " vb-cd-bt" : " vb-cd-tv") + (opts.gon ? " vb-cd-gon" : "") +
      "\" style=\"--vb-cd-mau:" + mauHop(cd.mau) + "\"" + (cd.key ? " data-cd=\"" + esc(cd.key) + "\"" : "") + ">"];
    p.push("<div class=\"vb-cd-dau\"><div class=\"vb-cd-huy-khung\">" + huyHieu(cd) + "</div><div class=\"vb-cd-dau-chu\">");
    p.push("<p class=\"vb-kicker\">" + esc(kicker) + "</p>");
    if (cd.ten) { p.push("<h3 class=\"vb-cd-ten\">" + esc(cd.ten) + "</h3>"); }
    if (cd.phu) { p.push("<p class=\"vb-cd-phu\">" + md(cd.phu) + "</p>"); }
    if (he) { p.push("<p class=\"vb-cd-he\">Theo " + esc(he) + "</p>"); }
    p.push("</div></div>");
    if (cd.cau) { p.push("<div class=\"vb-cd-cau\">" + mdP(cd.cau) + "</div>"); }
    if (!opts.gon) {
      if (cd.luu) { p.push("<div class=\"vb-cd-luu\"><p class=\"vb-nhan\">MẶT KHUẤT CẦN LƯU Ý</p>" + mdP(cd.luu) + "</div>"); }
      if (cd.bienThe) { p.push("<p class=\"vb-cd-bien\"><b>Biến thể:</b> " + md(cd.bienThe) + "</p>"); }
      var net = ds(cd.net).filter(function (n) { return (Array.isArray(n) && (n[0] || n[1])) || laDoiTuong(n); });
      if (net.length) {
        p.push("<dl class=\"vb-cd-net\">");
        net.slice(0, 4).forEach(function (n) {
          var k = Array.isArray(n) ? n[0] : (n.nhan || n.ten), v = Array.isArray(n) ? n[1] : (n.gt || n.moTa);
          p.push("<div><dt>" + esc(k) + "</dt><dd>" + md(v) + "</dd></div>");
        });
        p.push("</dl>");
      }
    }
    if (cd.neo) { p.push("<blockquote class=\"vb-cd-neo\"><p>" + md(cd.neo) + "</p></blockquote>"); }
    p.push("</article>");
    return p.join("");
  };

  /* =====================================================================
     3. LÁ SỐ 12 CUNG (SPEC §4.2, §8)
     ===================================================================== */
  // Vị trí [hàng, cột] của từng chi trong lưới 4×4.
  var VI_TRI = { 5: [1, 1], 6: [1, 2], 7: [1, 3], 8: [1, 4], 4: [2, 1], 9: [2, 4], 3: [3, 1], 10: [3, 4], 2: [4, 1], 1: [4, 2], 0: [4, 3], 11: [4, 4] };
  // Dấu Tuần/Triệt: cặp chi (2k, 2k+1) luôn kề nhau; đặt nhãn trên khung ngoài, ngay đường ranh giữa hai ô.
  var TT_VI_TRI = [
    { s: "left:50%;top:100%", doc: false },  // Tý–Sửu (đáy)
    { s: "left:0;top:75%", doc: true },      // Dần–Mão (trái)
    { s: "left:0;top:25%", doc: true },      // Thìn–Tỵ (trái)
    { s: "left:50%;top:0", doc: false },     // Ngọ–Mùi (đỉnh)
    { s: "left:100%;top:25%", doc: true },   // Thân–Dậu (phải)
    { s: "left:100%;top:75%", doc: true }    // Tuất–Hợi (phải)
  ];

  function layLuu(laSo, nam) {
    if (!laSo || typeof laSo.luu !== "function" || so(nam) == null) { return null; }
    try { var l = laSo.luu(so(nam)); return laDoiTuong(l) ? l : null; } catch (e) { return null; }
  }
  function cungTai(laSo, chi) {
    var c = laSo && Array.isArray(laSo.cung) ? laSo.cung[chi] : null;
    return laDoiTuong(c) ? c : null;
  }
  function tenCungTheoKey(laSo, key) {
    var k = chuoi(key);
    if (!k) { return ""; }
    var cs = laSo && Array.isArray(laSo.cung) ? laSo.cung : [];
    for (var i = 0; i < cs.length; i++) { if (cs[i] && cs[i].key === k) { return chuoi(cs[i].ten); } }
    var T = tv(), ks = T.CUNG_KEYS, ts = T.CUNG_TEN;
    if (Array.isArray(ks) && Array.isArray(ts)) { var j = ks.indexOf(k); if (j >= 0) { return chuoi(ts[j]); } }
    var C = nd().cung;
    return (C && C[k] && C[k].ten) ? chuoi(C[k].ten) : "";
  }

  // Sao lưu trong một ô.
  function saoLuuHtml(luu, chi) {
    var a = luu && Array.isArray(luu.sao) ? ds(luu.sao[chi]) : [];
    if (!a.length) { return ""; }
    return a.map(function (s) {
      var t = laDoiTuong(s) ? chuoi(s.ten) || tenSao(s.key) : chuoi(s);
      if (!t) { return ""; }
      var tot = laDoiTuong(s) ? s.tot : undefined;
      return "<i class=\"" + (tot === true ? "vb-l-tot" : tot === false ? "vb-l-xau" : "vb-l") + "\">" + esc(t) + "</i>";
    }).join(" ");
  }
  // Chân ô: ĐV.xxx · vòng Tràng sinh · LN.xxx · Th.n
  function chanOHtml(laSo, luu, chi) {
    var c = cungTai(laSo, chi) || {};
    var dv = luu && Array.isArray(luu.dvNhan) ? chuoi(luu.dvNhan[chi]) : "";
    var ln = luu && Array.isArray(luu.lnNhan) ? chuoi(luu.lnNhan[chi]) : "";
    var th = luu && Array.isArray(luu.thang) ? so(luu.thang[chi]) : null;
    var ts = c.trangSinh ? chu(c.trangSinh) || tenSao(c.trangSinh.key) : "";
    return "<span class=\"vb-o-dvn\">" + (dv ? "ĐV." + esc(dv) : "") + "</span>" +
      "<span class=\"vb-o-ts\">" + esc(ts) + "</span>" +
      "<span class=\"vb-o-lnn\">" + (ln ? "LN." + esc(ln) : "") + (th != null ? (ln ? " · " : "") + "Th." + th : "") + "</span>";
  }
  function oCungHtml(laSo, chi, luu) {
    var c = cungTai(laSo, chi);
    var vt = VI_TRI[chi];
    var st = "grid-row:" + vt[0] + ";grid-column:" + vt[1];
    if (!c) { return "<div class=\"vb-o vb-o-trong\" data-chi=\"" + chi + "\" style=\"" + st + "\"></div>"; }
    var menh = c.key === "menh" || (so(laSo.menhChi) === chi);
    var than = c.laThan === true || (so(laSo.thanChi) === chi);
    var thChi = luu ? so(luu.tieuHanChi) : null;
    var dvChi = luu && luu.daiVan ? so(luu.daiVan.chi) : null;
    var lop = ["vb-o"];
    if (menh) { lop.push("vb-o-menh"); }
    if (than) { lop.push("vb-o-than"); }
    if (thChi === chi) { lop.push("vb-o-th"); }
    if (dvChi === chi) { lop.push("vb-o-dv"); }
    var ct = ds(c.chinhTinh);
    if (c.vcd === true || !ct.length) { lop.push("vb-o-vcd"); }
    var p = ["<div class=\"" + lop.join(" ") + "\" data-chi=\"" + chi + "\" style=\"" + st + "\">"];
    // Đầu ô
    var dau = chuoi(c.dau) === "-" ? "−" : chuoi(c.dau) === "+" ? "+" : "";
    var cc = chuoi(c.canChiNgan) || ((chuoi(c.canTen).charAt(0) ? chuoi(c.canTen).charAt(0) + "." : "") + (chuoi(c.chiTen) || CHI()[chi]));
    var hanhC = chuanHanh(c.hanhCung);
    p.push("<div class=\"vb-o-dau\"><span class=\"vb-o-cc\">" + esc(cc) +
      (hanhC ? " <span class=\"vb-o-hanh " + lopHanh(hanhC) + "\">" + esc(dau) + esc(hanhC) + "</span>" : "") + "</span>");
    p.push("<span class=\"vb-o-ten\">" + esc(hoa(c.ten)) + (than ? " <span class=\"vb-o-nhan-than\">THÂN</span>" : "") + "</span>");
    var tu = c.daiVan ? so(c.daiVan.tuTuoi) : null;
    p.push("<span class=\"vb-o-tuoi\"" + (tu != null ? " title=\"Đại vận từ " + tu + " tuổi\"" : "") + ">" + (tu != null ? tu : "") + "</span></div>");
    // Chính tinh
    p.push("<div class=\"vb-o-ct\">");
    if (ct.length) {
      ct.forEach(function (s) {
        s = chuanSao(s);
        if (!s.ten) { return; }
        p.push("<span class=\"vb-o-ctsao " + lopHanh(s.hanh) + "\">" + esc(hoa(s.ten)) + (s.sang ? "<small> (" + esc(s.sang) + ")</small>" : "") + "</span>");
      });
    } else {
      p.push("<span class=\"vb-o-vcdc\">Vô chính diệu</span>");
    }
    p.push("</div>");
    // Hai cột sao tốt / xấu
    function cot(a, lopCot) {
      return "<ul class=\"" + lopCot + "\">" + ds(a).map(function (s) {
        s = chuanSao(s);
        return s.ten ? "<li class=\"" + lopHanh(s.hanh) + "\">" + esc(s.ten) + (s.sang ? " <small>(" + esc(s.sang) + ")</small>" : "") + "</li>" : "";
      }).join("") + "</ul>";
    }
    p.push("<div class=\"vb-o-cot\">" + cot(c.saoTot, "vb-o-tot") + cot(c.saoXau, "vb-o-xau") + "</div>");
    // Lớp lưu + chân ô (vẽ lại khi đổi năm xem)
    p.push("<div class=\"vb-o-luu\" data-chi=\"" + chi + "\">" + saoLuuHtml(luu, chi) + "</div>");
    p.push("<div class=\"vb-o-chan\" data-chi=\"" + chi + "\">" + chanOHtml(laSo, luu, chi) + "</div>");
    p.push("</div>");
    return p.join("");
  }

  function ngayChu(d) {
    if (!laDoiTuong(d)) { return ""; }
    var n = so(d.ngay), t = so(d.thang), y = so(d.nam);
    if (n == null || t == null || y == null) { return ""; }
    return dem2(n) + "/" + dem2(t) + "/" + y;
  }
  function namXemChu(laSo, luu, nam) {
    var cc = (luu && chuoi(luu.canChi)) || canChiNam(nam);
    var tuoi = luu ? so(luu.tuoi) : null;
    if (tuoi == null && laSo && so(laSo.am && laSo.am.nam) != null && so(nam) != null) { tuoi = so(nam) - laSo.am.nam + 1; }
    return (so(nam) != null ? nam : "") + (cc ? " " + cc : "") + (tuoi != null && tuoi > 0 ? " · " + tuoi + " tuổi" : "");
  }
  function giuaHtml(laSo, luu, nam) {
    var inp = laSo.input || {};
    var p = ["<div class=\"vb-ls-giua\" style=\"grid-row:2/4;grid-column:2/4\">"];
    p.push("<div class=\"vb-giua-dau\">" + conDau("vb-dau vb-giua-an") + "<div>");
    p.push("<p class=\"vb-kicker\">LÁ SỐ TỬ VI · " + esc(hoa(brand())) + "</p>");
    var ten = chuoi(inp.ten).trim();
    p.push("<p class=\"vb-giua-ten\">" + esc(ten || "Lá số của bạn") + "</p>");
    if (laSo.amDuong) { p.push("<p class=\"vb-giua-ad\">" + esc(laSo.amDuong) + "</p>"); }
    p.push("</div></div><dl class=\"vb-giua-ds\">");
    function dong(k, v, rong, attr) {
      if (!v && !attr) { return; }
      p.push("<div" + (rong ? " class=\"vb-rong\"" : "") + "><dt>" + esc(k) + "</dt><dd" + (attr || "") + ">" + v + "</dd></div>");
    }
    var gioChu = "";
    if (laSo.gioUocLuong || inp.khongRoGio) { gioChu = " · giờ chưa rõ"; }
    else if (so(inp.gio) != null) { gioChu = " · " + inp.gio + "h" + (so(inp.phut) != null ? dem2(inp.phut) : ""); }
    var dl = ngayChu(laSo.duong);
    dong("Dương lịch", dl ? esc(dl + gioChu) : "", true);
    var am = laSo.am;
    if (laDoiTuong(am) && so(am.ngay) != null && so(am.thang) != null) {
      dong("Âm lịch", esc("ngày " + am.ngay + " tháng " + am.thang + (am.nhuan ? " (nhuận)" : "") + (laSo.canChiNam ? " năm " + laSo.canChiNam : "")), true);
    }
    dong("Năm", esc(laSo.canChiNam));
    dong("Tháng", esc(laSo.canChiThang));
    dong("Ngày", esc(laSo.canChiNgay));
    dong("Giờ", esc(chuoi(laSo.canChiGio) + (laSo.gioKhoang ? " (" + chuoi(laSo.gioKhoang) + ")" : "") + (laSo.gioUocLuong ? " · ước lượng" : "")));
    dong("Bản mệnh", esc(chu(laSo.napAm)));
    dong("Cục", esc(chu(laSo.cuc)));
    dong("Sinh khắc", esc(laSo.sinhKhac && laSo.sinhKhac.moTa), true);
    dong("Mệnh chủ", esc(laSo.menhChu));
    dong("Thân chủ", esc(laSo.thanChu));
    var tc = tenCungTheoKey(laSo, laSo.thanCu);
    dong("Thân cư", esc(tc));
    dong("Cân lượng", esc(laSo.canLuong && laSo.canLuong.moTa));
    dong("Năm xem", esc(namXemChu(laSo, luu, nam)), true, " data-ls-namxem");
    p.push("</dl></div>");
    return p.join("");
  }

  function tuanTrietHtml(laSo) {
    var cap = [];
    var tuan = ds(laSo.tuan).map(so), triet = ds(laSo.triet).map(so);
    for (var k = 0; k < 6; k++) {
      var a = 2 * k, b = 2 * k + 1;
      var ca = cungTai(laSo, a) || {}, cb = cungTai(laSo, b) || {};
      var coTuan = tuan.indexOf(a) >= 0 || tuan.indexOf(b) >= 0 || ca.tuan === true || cb.tuan === true;
      var coTriet = triet.indexOf(a) >= 0 || triet.indexOf(b) >= 0 || ca.triet === true || cb.triet === true;
      if (!coTuan && !coTriet) { continue; }
      var t = coTuan && coTriet ? "TUẦN · TRIỆT" : coTuan ? "TUẦN" : "TRIỆT";
      var vt = TT_VI_TRI[k];
      cap.push("<span class=\"vb-ls-tt" + (vt.doc ? " vb-ls-tt-doc" : "") + (coTriet ? " vb-ls-tt-triet" : "") + "\" style=\"" + vt.s +
        "\" title=\"" + esc((coTuan && coTriet ? "Tuần và Triệt" : coTuan ? "Tuần" : "Triệt") + " án ngữ hai cung " + CHI()[a] + ", " + CHI()[b]) + "\">" + esc(t) + "</span>");
    }
    return cap.join("");
  }

  // Thước năm xem: 8 nút, bắt đầu từ `dau`.
  function thuocNutHtml(laSo, dau, namChon) {
    var p = [];
    for (var i = 0; i < 8; i++) {
      var n = dau + i;
      var l = layLuu(laSo, n);
      var d = l ? so(l.diem) : null;
      var chon = n === namChon;
      p.push("<button type=\"button\" class=\"vb-thuoc-nut\" data-nam-xem=\"" + n + "\" aria-pressed=\"" + (chon ? "true" : "false") + "\"" +
        (d != null ? " title=\"Năm " + n + ": điểm " + d + (l.nhan ? " – " + esc(l.nhan) : "") + "\"" : "") + ">" +
        "<b>" + n + "</b><span>" + esc((l && chuoi(l.canChi)) || canChiNam(n)) + "</span>" +
        (d != null ? "<i class=\"vb-thuoc-cham " + lopDiem(d) + "\" aria-hidden=\"true\"></i>" : "") + "</button>");
    }
    return p.join("");
  }
  // Dòng ghi chú dưới thước: tóm tắt năm đang xem.
  function ghiNamHtml(laSo, luu, nam) {
    if (!luu) { return "Chọn một năm để xem các sao lưu (L.) và nhãn tháng đổi chỗ trên lá số."; }
    var p = [];
    p.push("Năm <strong>" + esc(namXemChu(laSo, luu, nam)) + "</strong>");
    var th = so(luu.tieuHanChi);
    if (th != null) {
      var ct = cungTai(laSo, th);
      if (ct) { p.push("tiểu hạn tại cung <strong>" + esc(ct.ten) + "</strong> (" + esc(ct.chiTen || CHI()[th]) + ")"); }
    }
    var dv = luu.daiVan;
    if (laDoiTuong(dv)) {
      var tdv = tenCungTheoKey(laSo, dv.key) || (cungTai(laSo, so(dv.chi)) || {}).ten;
      if (tdv) {
        p.push("đại vận cung <strong>" + esc(tdv) + "</strong>" +
          (so(dv.tuTuoi) != null && so(dv.denTuoi) != null ? " (" + dv.tuTuoi + "–" + dv.denTuoi + " tuổi)" : ""));
      }
    }
    var d = so(luu.diem);
    if (d != null) { p.push("điểm năm <strong>" + d + "</strong>" + (luu.nhan ? " – " + esc(luu.nhan) : "")); }
    var the = [];
    if (luu.tamTai === true) { the.push("TAM TAI"); }
    if (luu.phamThaiTue === true) { the.push("PHẠM THÁI TUẾ"); }
    if (luu.xungThaiTue === true) { the.push("XUNG THÁI TUẾ"); }
    return p.join(" · ") + (the.length ? " " + the.map(function (t) { return "<span class=\"vb-tt\">" + t + "</span>"; }).join(" ") : "");
  }

  VE.laSoHtml = function (laSo, namXem) {
    if (!laDoiTuong(laSo) || !Array.isArray(laSo.cung) || !laSo.cung.length) {
      return "<section class=\"vb-ls vb-ls-trong\"><p>Chưa có dữ liệu lá số để vẽ.</p></section>";
    }
    var nam = so(namXem);
    if (nam == null) { nam = so(laSo.namXem); }
    if (nam == null) { nam = so(cfg().namXemMacDinh); }
    if (nam == null) { nam = new Date().getFullYear(); }
    var luu = layLuu(laSo, nam);
    var coLuu = typeof laSo.luu === "function";
    var dau = nam - 1;
    var p = ["<section class=\"vb-ls\" data-ls-nam=\"" + nam + "\" data-ls-dau=\"" + dau + "\">"];
    p.push("<p class=\"vb-ls-goiy\" aria-hidden=\"true\">Vuốt ngang để xem trọn lá số <span>⟷</span></p>");
    p.push("<div class=\"vb-ls-cuon\" tabindex=\"0\" role=\"region\" aria-label=\"Lá số mười hai cung (cuộn ngang được)\"><div class=\"vb-ls-luoi\">");
    for (var c = 0; c < 12; c++) { p.push(oCungHtml(laSo, c, luu)); }
    p.push(giuaHtml(laSo, luu, nam));
    p.push(tuanTrietHtml(laSo));
    p.push("</div></div>");
    if (coLuu) {
      p.push("<div class=\"vb-ls-thuoc\" role=\"group\" aria-label=\"Chọn năm xem lưu niên\">" +
        "<p class=\"vb-nhan\">NĂM XEM</p><div class=\"vb-thuoc-hang\">" +
        "<button type=\"button\" class=\"vb-thuoc-dich\" data-dich=\"-8\" aria-label=\"Tám năm trước\">‹</button>" +
        "<div class=\"vb-thuoc-ds\">" + thuocNutHtml(laSo, dau, nam) + "</div>" +
        "<button type=\"button\" class=\"vb-thuoc-dich\" data-dich=\"8\" aria-label=\"Tám năm sau\">›</button></div>" +
        "<p class=\"vb-thuoc-ghi\" data-ls-ghi aria-live=\"polite\">" + ghiNamHtml(laSo, luu, nam) + "</p></div>");
    }
    // Chú giải
    p.push("<div class=\"vb-ls-chugiai\"><p class=\"vb-nhan\">CHÚ GIẢI</p><ul>");
    p.push("<li><b>M</b> miếu · <b>V</b> vượng · <b>Đ</b> đắc · <b>B</b> bình hòa · <b>H</b> hãm — độ sáng của sao, từ mạnh nhất đến yếu nhất.</li>");
    p.push("<li class=\"vb-cg-hanh\">Màu chữ theo hành: " + HANH_DS.map(function (h) {
      return "<span class=\"" + lopHanh(h) + "\"><i style=\"background:" + HANH_MAU[h] + "\"></i>" + h + "</span>";
    }).join(" ") + "</li>");
    p.push("<li>Trong mỗi ô: chính tinh in hoa ở giữa, cột trái là sao tốt, cột phải là sao xấu, đáy ô là vòng Tràng sinh.</li>");
    p.push("<li><i class=\"vb-l-tot\">L.Tên sao</i> in nghiêng là sao lưu của năm đang xem. <b>ĐV.</b> nhãn cung theo đại vận, <b>LN.</b> nhãn cung theo lưu niên (tiểu hạn), <b>Th.</b> tháng âm lịch đi qua cung.</li>");
    p.push("<li><span class=\"vb-tt\">TUẦN</span> <span class=\"vb-tt\">TRIỆT</span> nằm trên đường ranh giữa hai cung bị chắn. Số nhỏ góc phải mỗi ô là tuổi bắt đầu đại vận của cung đó.</li>");
    p.push("</ul></div></section>");
    return p.join("");
  };

  /* =====================================================================
     4. NGŨ HÀNH + KHỐI BÁT TỰ (SPEC §5)
     ===================================================================== */
  function nguHanhHtml(pct, tieuDe) {
    if (!laDoiTuong(pct)) { return ""; }
    var gt = HANH_DS.map(function (h) { var v = so(pct[h]); return v == null || v < 0 ? 0 : v; });
    var tong = gt.reduce(function (a, b) { return a + b; }, 0);
    if (!(tong > 0)) { return ""; }
    var max = Math.max.apply(null, gt), min = Math.min.apply(null, gt);
    var p = ["<div class=\"vb-nh\">"];
    if (tieuDe) { p.push("<p class=\"vb-nhan\">" + esc(tieuDe) + "</p>"); }
    p.push("<div class=\"vb-nh-thanh\" role=\"img\" aria-label=\"" + esc(HANH_DS.map(function (h, i) { return h + " " + soVN(gt[i] * 100 / tong, 0) + "%"; }).join(", ")) + "\">");
    HANH_DS.forEach(function (h, i) {
      if (gt[i] <= 0) { return; }
      p.push("<span class=\"vb-nh-doan\" style=\"width:" + (gt[i] * 100 / tong).toFixed(2) + "%;background:" + HANH_MAU[h] + "\"></span>");
    });
    p.push("</div><ul class=\"vb-nh-ds\">");
    HANH_DS.forEach(function (h, i) {
      var phan = gt[i] * 100 / tong;
      var nhan = max !== min ? (gt[i] === max ? "vượng nhất" : gt[i] === min ? "mỏng nhất" : "") : "";
      p.push("<li class=\"" + lopHanh(h) + "\"><i style=\"background:" + HANH_MAU[h] + "\"></i><b>" + h + "</b> " + soVN(phan, 0) + "%" +
        (nhan ? " <small>" + nhan + "</small>" : "") + "</li>");
    });
    p.push("</ul></div>");
    return p.join("");
  }

  function hanhChips(a) {
    return ds(a).map(function (h) {
      var t = chuanHanh(h) || chuoi(h);
      return t ? "<span class=\"vb-hanh-chip\" style=\"--vb-hm:" + (HANH_MAU[t] || "#40352A") + "\">" + esc(t) + "</span>" : "";
    }).join(" ");
  }

  function truCotHtml(tru, nhanMacDinh, laNgay) {
    var p = ["<div class=\"vb-tru" + (laNgay ? " vb-tru-ngay" : "") + (tru ? "" : " vb-tru-trong") + "\">"];
    p.push("<p class=\"vb-tru-nhan\">" + esc((tru && chuoi(tru.nhan)) || nhanMacDinh) + "</p>");
    if (!tru) {
      p.push("<p class=\"vb-tru-tt\">&nbsp;</p><p class=\"vb-tru-can vb-tru-an\">?</p><p class=\"vb-tru-chi vb-tru-an\">?</p>" +
        "<p class=\"vb-tru-chua\">Chưa rõ giờ sinh, trụ này để trống.</p></div>");
      return p.join("");
    }
    p.push("<p class=\"vb-tru-tt\">" + esc(laNgay ? "Nhật chủ" : (tru.thapThan || "")) + "</p>");
    p.push("<p class=\"vb-tru-can " + lopHanh(tru.hanhCan) + "\" title=\"" + esc(chuoi(tru.canTen) + (tru.hanhCan ? " · " + chuoi(tru.hanhCan) : "")) + "\">" + esc(tru.canTen) + "</p>");
    p.push("<p class=\"vb-tru-chi " + lopHanh(tru.hanhChi) + "\" title=\"" + esc(chuoi(tru.chiTen) + (tru.hanhChi ? " · " + chuoi(tru.hanhChi) : "")) + "\">" + esc(tru.chiTen) + "</p>");
    var tang = ds(tru.tangCan).filter(laDoiTuong);
    p.push("<ul class=\"vb-tru-tang\">" + tang.map(function (t) {
      return "<li class=\"" + lopHanh(t.hanh) + "\">" + esc(t.canTen) + (t.thapThan ? " <small>" + esc(t.thapThan) + "</small>" : "") + "</li>";
    }).join("") + "</ul>");
    p.push("<p class=\"vb-tru-na\">" + esc(chu(tru.napAm)) + "</p>");
    p.push("</div>");
    return p.join("");
  }

  VE.batTuHtml = function (batTu) {
    if (!laDoiTuong(batTu) || !laDoiTuong(batTu.tru)) { return ""; }
    var tru = batTu.tru;
    var p = ["<section class=\"vb-bt\">"];
    // Bốn trụ (cột nhãn bên trái ẩn trên màn hẹp)
    p.push("<div class=\"vb-bt-tru\"><div class=\"vb-tru vb-tru-cot-nhan\" aria-hidden=\"true\"><p class=\"vb-tru-nhan\">&nbsp;</p>" +
      "<p class=\"vb-tru-tt\">Thập thần</p><p class=\"vb-tru-can\">Can</p><p class=\"vb-tru-chi\">Chi</p><p class=\"vb-tru-tangn\">Tàng can</p><p class=\"vb-tru-na\">Nạp âm</p></div>");
    p.push(truCotHtml(laDoiTuong(tru.nam) ? tru.nam : null, "Năm", false));
    p.push(truCotHtml(laDoiTuong(tru.thang) ? tru.thang : null, "Tháng", false));
    p.push(truCotHtml(laDoiTuong(tru.ngay) ? tru.ngay : null, "Ngày", true));
    p.push(truCotHtml(laDoiTuong(tru.gio) ? tru.gio : null, "Giờ", false));
    p.push("</div>");
    // Nhật chủ
    var nc = batTu.nhatChu;
    if (laDoiTuong(nc) && nc.canTen) {
      p.push("<p class=\"vb-bt-nc\">Nhật chủ <strong class=\"" + lopHanh(nc.hanh) + "\">" + esc(nc.canTen) + "</strong>" +
        (nc.hanh ? " – hành " + esc(nc.hanh) + (nc.amDuong ? " " + esc(chuoi(nc.amDuong).toLowerCase()) : "") : "") +
        (batTu.mua ? " · sinh mùa " + esc(batTu.mua) : "") + (batTu.lenhThang ? ", lệnh tháng " + esc(batTu.lenhThang) : "") + "</p>");
    }
    p.push(nguHanhHtml(batTu.nguHanhPct || batTu.nguHanh, "NGŨ HÀNH TRONG TỨ TRỤ (TÍNH CẢ TÀNG CAN)"));
    // Kết luận thân vượng / nhược + dụng thần
    var tvg = batTu.thanVuong, dt = batTu.dungThan;
    var coTV = laDoiTuong(tvg) && !!tvg.ketLuan, coDT = laDoiTuong(dt) && (ds(dt.hanh).length > 0 || !!dt.lyDo);
    if (coTV || coDT) {
      p.push("<div class=\"vb-bt-kl\">");
      if (coTV) {
        var dtv = so(tvg.diem);
        p.push("<div class=\"vb-bt-kl-o\"><p class=\"vb-nhan\">THÂN VƯỢNG HAY NHƯỢC</p><p class=\"vb-bt-kl-gt\">Thân " + esc(tvg.ketLuan) +
          (dtv != null ? " <small>" + dtv + "/100</small>" : "") + "</p>");
        if (dtv != null) {
          p.push("<div class=\"vb-bt-can\" role=\"img\" aria-label=\"Điểm thân " + dtv + " trên 100\"><span class=\"vb-bt-can-kim\" style=\"left:" + kep(dtv, 0, 100) + "%\"></span></div>" +
            "<p class=\"vb-bt-can-nhan\" aria-hidden=\"true\"><span>nhược</span><span>trung hòa</span><span>vượng</span></p>");
        }
        if (tvg.lyDo) { p.push(mdP(tvg.lyDo)); }
        p.push("</div>");
      }
      if (coDT) {
        p.push("<div class=\"vb-bt-kl-o\"><p class=\"vb-nhan\">DỤNG THẦN" + (dt.phep ? " · " + esc(hoa(dt.phep)) : "") + "</p>");
        if (ds(dt.hanh).length) { p.push("<p class=\"vb-bt-dt\"><span>Nên bồi:</span> " + hanhChips(dt.hanh) + "</p>"); }
        if (ds(dt.ky).length) { p.push("<p class=\"vb-bt-dt\"><span>Nên tiết chế:</span> " + hanhChips(dt.ky) + "</p>"); }
        if (dt.lyDo) { p.push(mdP(dt.lyDo)); }
        p.push("</div>");
      }
      p.push("</div>");
    }
    // Dải đại vận
    var dv = ds(batTu.daiVan).filter(laDoiTuong);
    if (dv.length) {
      var kv = so(batTu.khoiVan);
      p.push("<div class=\"vb-bt-dv\"><p class=\"vb-nhan\">ĐẠI VẬN BÁT TỰ" + (kv != null ? " · KHỞI VẬN " + kv + " TUỔI" : "") + "</p>");
      if (batTu.khoiVanChiTiet && batTu.khoiVanChiTiet.moTa) { p.push("<p class=\"vb-bt-dv-mt\">" + md(batTu.khoiVanChiTiet.moTa) + "</p>"); }
      p.push("<div class=\"vb-cuon-ngang\" tabindex=\"0\" role=\"region\" aria-label=\"Dải đại vận Bát Tự\"><ol class=\"vb-bt-dv-ds\">");
      dv.forEach(function (v) {
        var tu = so(v.tuTuoi), den = so(v.denTuoi), d = so(v.diem);
        var cc = chuoi(v.canChi).split(" ");
        p.push("<li class=\"" + (v.hienTai === true ? "vb-hien-tai" : "") + "\">" +
          "<span class=\"vb-bt-dv-tuoi\">" + (tu != null ? tu : "") + (den != null ? "–" + den : "") + "</span>" +
          "<b class=\"vb-bt-dv-cc\"><span class=\"" + lopHanh(v.hanhCan) + "\">" + esc(v.canTen || cc[0]) + "</span> " +
          "<span class=\"" + lopHanh(v.hanhChi) + "\">" + esc(v.chiTen || cc[1]) + "</span></b>" +
          "<span class=\"vb-bt-dv-tt\">" + esc(v.thapThan) + "</span>" +
          (so(v.namTu) != null ? "<span class=\"vb-bt-dv-nam\">" + v.namTu + "</span>" : "") +
          (d != null ? "<i class=\"vb-thuoc-cham " + lopDiem(d) + "\" title=\"" + esc(d + (v.nhan ? " – " + chuoi(v.nhan) : "")) + "\"></i>" : "") +
          (v.hienTai === true ? "<em>đang đi</em>" : "") + "</li>");
      });
      p.push("</ol></div></div>");
    }
    // Lưu niên của năm xem
    if (typeof batTu.luuNien === "function") {
      var namX = so(batTu.input && batTu.input.namXem);
      if (namX == null) { namX = so(cfg().namXemMacDinh); }
      var ln = null;
      try { ln = namX != null ? batTu.luuNien(namX) : null; } catch (e) { ln = null; }
      if (laDoiTuong(ln) && (ln.moTa || ln.canChi)) {
        p.push("<div class=\"vb-bt-ln\"><p class=\"vb-nhan\">NĂM " + esc(so(ln.nam) != null ? ln.nam : namX) + (ln.canChi ? " · " + esc(hoa(ln.canChi)) : "") + "</p>" +
          (ln.thapThanCan || ln.thapThanChi ? "<p class=\"vb-bt-ln-tt\">Can năm: <b>" + esc(ln.thapThanCan) + "</b> · Chi năm: <b>" + esc(ln.thapThanChi) + "</b></p>" : "") +
          (ln.moTa ? mdP(ln.moTa) : "") + "</div>");
      }
    }
    p.push("</section>");
    return p.join("");
  };

  /* =====================================================================
     5. KHỐI DÙNG CHUNG: độ hiếm, tứ hóa, tam phương, thanh điểm cung
     ===================================================================== */
  function doHiemHtml(a) {
    a = ds(a).filter(laDoiTuong);
    if (!a.length) { return ""; }
    return "<div class=\"vb-dh\">" + a.map(function (x) {
      var pc = pctChu(x.pct);
      return "<div class=\"vb-dh-the\">" + (pc ? "<p class=\"vb-dh-so\">" + esc(pc) + "</p>" : "") +
        (x.gt ? "<p class=\"vb-dh-gt\">" + md(x.gt) + "</p>" : "") +
        (x.giai ? "<p class=\"vb-dh-giai\">" + md(x.giai) + "</p>" : "") + "</div>";
    }).join("") + "</div>";
  }

  var TU_HOA = [
    { k: "loc", ten: "HÓA LỘC", y: "chỗ dòng chảy thuận" },
    { k: "quyen", ten: "HÓA QUYỀN", y: "chỗ bạn cầm lái" },
    { k: "khoa", ten: "HÓA KHOA", y: "chỗ được ghi nhận" },
    { k: "ky", ten: "HÓA KỴ", y: "chỗ hay vướng bận" }
  ];
  function tuHoaHtml(d, laSo) {
    if (!laDoiTuong(d)) { return ""; }
    var co = false;
    var o = TU_HOA.map(function (h) {
      var x = d[h.k];
      var sao = "", cung = "";
      if (laDoiTuong(x)) {
        sao = tenSao(x.sao || x.saoTen || x.ten || x.key);
        cung = chuoi(x.cungTen) || chu(x.cung);
        if (!cung && so(x.chi) != null) { var c = cungTai(laSo, so(x.chi)); cung = c ? chuoi(c.ten) : ""; }
      } else if (typeof x === "string") { sao = tenSao(x); }
      if (sao || cung) { co = true; }
      return "<div class=\"vb-th-o vb-th-" + h.k + "\"><p class=\"vb-th-ten\">" + h.ten + "</p>" +
        "<p class=\"vb-th-sao\">" + (sao ? saoSpan(sao) : "—") + "</p>" +
        (cung ? "<p class=\"vb-th-cung\">tại cung <b>" + esc(cung) + "</b></p>" : "") +
        "<p class=\"vb-th-y\">" + esc(h.y) + "</p></div>";
    });
    return co ? "<div class=\"vb-th\">" + o.join("") + "</div>" : "";
  }
  function tuHoaTuLaSo(laSo) {
    var t = laSo && laSo.tuHoa;
    if (!laDoiTuong(t)) { return null; }
    var r = {};
    TU_HOA.forEach(function (h) {
      var x = t[h.k];
      if (laDoiTuong(x)) {
        var c = cungTai(laSo, so(x.chi));
        r[h.k] = { sao: tenSao(x.sao), cungTen: c ? c.ten : "" };
      }
    });
    return r;
  }

  // Một ô của tam phương: nhận số chi, hoặc đối tượng {ten, sao, diem, key}.
  function tpO(x, laSo) {
    if (x == null) { return null; }
    var n = so(x);
    if (n != null) {
      var c = cungTai(laSo, n);
      if (!c) { return null; }
      return { ten: chuoi(c.ten), chiTen: chuoi(c.chiTen), sao: ds(c.chinhTinh).map(function (s) { return saoChu(s); }), diem: so(c.diem), nhan: chuoi(c.nhanDiem) };
    }
    if (laDoiTuong(x)) {
      var sao = x.sao != null ? x.sao : (x.saoChu != null ? x.saoChu : x.chinhTinh);
      return { ten: chuoi(x.ten) || tenCungTheoKey(laSo, x.key), chiTen: chuoi(x.chiTen), sao: dsSao(sao).map(function (s) { return saoChu(s); }), diem: so(x.diem), nhan: chuoi(x.nhan) };
    }
    if (typeof x === "string") { return { ten: x, chiTen: "", sao: [], diem: null, nhan: "" }; }
    return null;
  }
  function tamPhuongHtml(d, laSo) {
    if (!laDoiTuong(d)) { return ""; }
    var ban = tpO(d.ban, laSo);
    if (!ban || !ban.ten) { return ""; }
    var th = ds(d.tamHop).map(function (x) { return tpO(x, laSo); });
    var xung = tpO(d.xung, laSo);
    function o(x, vai, lop) {
      if (!x || !x.ten) { return "<div class=\"vb-tp-o " + lop + " vb-tp-trong\"><p class=\"vb-tp-vai\">" + vai + "</p></div>"; }
      return "<div class=\"vb-tp-o " + lop + "\"><p class=\"vb-tp-vai\">" + vai + "</p>" +
        "<p class=\"vb-tp-ten\">" + esc(x.ten) + (x.chiTen ? " <small>" + esc(x.chiTen) + "</small>" : "") + "</p>" +
        "<p class=\"vb-tp-sao\">" + (x.sao.length ? x.sao.map(function (s) { return saoSpan(s); }).join(", ") : "<span class=\"vb-mo\">Vô chính diệu</span>") + "</p>" +
        (x.diem != null ? "<p class=\"vb-tp-diem\">" + chip(x.nhan, x.diem) + " <b>" + x.diem + "</b></p>" : "") + "</div>";
    }
    return "<div class=\"vb-tp\">" +
      "<svg class=\"vb-tp-net\" viewBox=\"0 0 100 100\" preserveAspectRatio=\"none\" aria-hidden=\"true\" focusable=\"false\">" +
      "<polygon points=\"50,82 18,50 82,50\" fill=\"none\" stroke=\"#A9834C\" stroke-width=\"1.2\" vector-effect=\"non-scaling-stroke\"/>" +
      "<line x1=\"50\" y1=\"82\" x2=\"50\" y2=\"18\" stroke=\"#9A3526\" stroke-width=\"1.2\" stroke-dasharray=\"4 4\" vector-effect=\"non-scaling-stroke\"/></svg>" +
      o(xung, "XUNG CHIẾU", "vb-tp-xung") + o(th[0], "TAM HỢP", "vb-tp-h1") + o(th[1], "TAM HỢP", "vb-tp-h2") + o(ban, "BẢN CUNG", "vb-tp-ban") +
      "</div>";
  }

  function diemCungHtml(a, gon) {
    a = ds(a).filter(laDoiTuong);
    if (!a.length) { return ""; }
    return "<ol class=\"vb-dc" + (gon ? " vb-dc-gon" : "") + "\">" + a.map(function (x) {
      var d = so(x.diem);
      var tags = "";
      if (x.than === true) { tags += " <span class=\"vb-tt vb-tt-than\">THÂN</span>"; }
      if (x.tt) { tags += " " + theTT(x.tt); }
      var w = d == null ? 0 : kep(d, 0, 100);
      return "<li><span class=\"vb-dc-ten\">" + esc(x.ten || tenCungTheoKey(null, x.key)) + tags + "</span>" +
        "<span class=\"vb-dc-truc\"><span class=\"vb-dc-day " + lopDiem(d) + "\" style=\"width:" + w + "%\"></span><i class=\"vb-thanh-50\"></i></span>" +
        "<span class=\"vb-dc-so\">" + (d != null ? d : "") + "</span>" +
        "<span class=\"vb-dc-nhan\">" + chip(x.nhan, d) + "</span></li>";
    }).join("") + "</ol>";
  }
  function diemCungTuLaSo(laSo) {
    if (!laSo || !Array.isArray(laSo.cung)) { return []; }
    return laSo.cung.filter(laDoiTuong).map(function (c) {
      return { key: c.key, ten: c.ten, diem: c.diem, nhan: c.nhanDiem, tt: c.triet ? "TRIỆT" : c.tuan ? "TUẦN" : "", than: c.laThan === true };
    }).sort(function (a, b) { return (so(b.diem) || 0) - (so(a.diem) || 0); });
  }

  /* =====================================================================
     6. MƯỜI BẢY KIỂU VISUAL (SPEC §7)
     ===================================================================== */
  var VIS = {};

  // 1. minilaso — lưới 12 chi rút gọn, tô ô Mệnh và Thân
  VIS.minilaso = function (d) {
    if (!laDoiTuong(d)) { return ""; }
    var m = laDoiTuong(d.menh) ? d.menh : {}, t = laDoiTuong(d.than) ? d.than : {};
    var mc = so(m.chi), tc = so(t.chi);
    if (mc == null && tc == null) { return ""; }
    var p = ["<div class=\"vb-mini\">"];
    for (var c = 0; c < 12; c++) {
      var vt = VI_TRI[c];
      var laM = c === mc, laT = c === tc;
      var sao = laM ? dsSao(m.sao) : laT ? dsSao(t.sao) : [];
      p.push("<div class=\"vb-mini-o" + (laM ? " vb-mini-menh" : "") + (laT ? " vb-mini-than" : "") + "\" style=\"grid-row:" + vt[0] + ";grid-column:" + vt[1] + "\">" +
        "<span class=\"vb-mini-chi\">" + esc(CHI()[c]) + "</span>" +
        (laM || laT ? "<b>" + (laM ? "MỆNH" : "") + (laM && laT ? " · " : "") + (laT ? "THÂN" : "") + "</b>" : "") +
        (sao.length ? "<span class=\"vb-mini-sao\">" + sao.map(function (s) { return esc(saoChu(s)); }).join("<br>") + "</span>"
          : (laM || laT ? "<span class=\"vb-mini-sao vb-mo\">vô chính diệu</span>" : "")) +
        "</div>");
    }
    var cuc = chu(d.cuc), na = chu(d.napAm);
    p.push("<div class=\"vb-mini-giua\" style=\"grid-row:2/4;grid-column:2/4\">" +
      (cuc ? "<p><span>Cục</span><b>" + esc(cuc) + "</b></p>" : "") + (na ? "<p><span>Bản mệnh</span><b>" + esc(na) + "</b></p>" : "") + "</div>");
    p.push("</div>");
    var cap = [];
    if (mc != null) { cap.push("Mệnh an tại " + (chuoi(m.chiTen) || CHI()[mc])); }
    if (tc != null) { cap.push("Thân an tại " + (chuoi(t.chiTen) || CHI()[tc])); }
    p.push("<figcaption>" + esc(cap.join(" · ")) + "</figcaption>");
    return p.join("");
  };

  // 2. thecung — một cung phóng to
  VIS.thecung = function (d) {
    if (!laDoiTuong(d) || !(d.ten || d.key)) { return ""; }
    var ten = chuoi(d.ten) || tenCungTheoKey(null, d.key);
    var ct = dsSao(d.chinhTinh);
    function cot(a, nhan) {
      a = dsSao(a);
      return "<div><p class=\"vb-tc-cotn\">" + nhan + "</p>" + (a.length ? "<ul>" + a.map(function (s) { return "<li>" + saoSpan(s) + "</li>"; }).join("") + "</ul>" : "<p class=\"vb-mo\">không có</p>") + "</div>";
    }
    return "<div class=\"vb-tc\"><div class=\"vb-tc-dau\">" +
      (d.canChiNgan ? "<span class=\"vb-tc-cc\">" + esc(d.canChiNgan) + "</span>" : "") +
      "<b class=\"vb-tc-ten\">CUNG " + esc(hoa(ten)) + "</b>" + (d.chiTen ? "<span class=\"vb-tc-chi\">tại " + esc(d.chiTen) + "</span>" : "") + theTT(d.tt) + "</div>" +
      "<div class=\"vb-tc-ct\">" + (ct.length ? ct.map(function (s) {
        return "<span class=\"" + lopHanh(s.hanh) + "\">" + esc(hoa(s.ten)) + (s.sang ? " <small>(" + esc(s.sang) + ")</small>" : "") + "</span>";
      }).join("") : "<span class=\"vb-mo\">Vô chính diệu — mượn sao cung đối</span>") + "</div>" +
      "<div class=\"vb-tc-cot\">" + cot(d.tot, "SAO TỐT") + cot(d.xau, "SAO XẤU") + "</div>" +
      thanhDiem(d.diem, d.nhan) + "</div>";
  };

  // 3. canbang — hành Mệnh và hành Cục, mũi tên sinh/khắc
  var SINH_KHAC = {
    binh_hoa: { huong: "hai", chu: "bình hòa" },
    cuc_sinh_menh: { huong: "trai", chu: "Cục sinh Mệnh" },
    menh_sinh_cuc: { huong: "phai", chu: "Mệnh sinh Cục" },
    cuc_khac_menh: { huong: "trai", chu: "Cục khắc Mệnh", khac: true },
    menh_khac_cuc: { huong: "phai", chu: "Mệnh khắc Cục", khac: true }
  };
  VIS.canbang = function (d) {
    if (!laDoiTuong(d)) { return ""; }
    var m = laDoiTuong(d.menh) ? d.menh : {}, c = laDoiTuong(d.cuc) ? d.cuc : {};
    var hm = chuanHanh(m.hanh), hc = chuanHanh(c.hanh);
    if (!hm && !hc) { return ""; }
    var sk = SINH_KHAC[chuoi(d.loai)] || { huong: "hai", chu: "" };
    function tron(nhan, h, ten) {
      return "<div class=\"vb-cb-tron\" style=\"--vb-hm:" + (HANH_MAU[h] || "#40352A") + "\"><span>" + nhan + "</span><b>" + esc(h || "?") + "</b>" +
        (ten ? "<small>" + esc(ten) + "</small>" : "") + "</div>";
    }
    var mui = sk.huong === "phai" ? "⟶" : sk.huong === "trai" ? "⟵" : "⟷";
    return "<div class=\"vb-cb\">" + tron("MỆNH", hm, chu(m.ten)) +
      "<div class=\"vb-cb-giua" + (sk.khac ? " vb-cb-khac" : "") + "\"><span class=\"vb-cb-mui\" aria-hidden=\"true\">" + mui + "</span>" +
      (sk.chu ? "<b>" + esc(sk.chu) + "</b>" : "") + "</div>" +
      tron("CỤC", hc, chu(c.ten)) + "</div>" +
      (d.moTa ? "<figcaption>" + md(d.moTa) + "</figcaption>" : "");
  };

  // 4. thuoccan — thước cân lượng 2,1 → 7,1 lượng
  VIS.thuoccan = function (d) {
    if (!laDoiTuong(d)) { return ""; }
    var tong = so(d.tong);
    if (tong == null) { return ""; }
    var mn = so(d.min), mx = so(d.max);
    if (mn == null) { mn = 21; }
    if (mx == null || mx <= mn) { mx = 71; }
    var vt = kep((tong - mn) / (mx - mn) * 100, 0, 100);
    var vach = [];
    for (var v = Math.ceil(mn / 10) * 10; v <= mx; v += 10) {
      vach.push("<span class=\"vb-tcn-vach\" style=\"left:" + ((v - mn) / (mx - mn) * 100).toFixed(2) + "%\">" + (v / 10) + "</span>");
    }
    var pc = pctChu(d.pct);
    var moTa = chuoi(d.moTa) || (soVN(tong / 10, 1) + " lượng");
    return "<div class=\"vb-tcn\"><p class=\"vb-tcn-gt\"><b>" + esc(moTa) + "</b>" +
      (pc ? "<span>khoảng " + esc(pc) + " số người có cùng cân lượng</span>" : "") + "</p>" +
      "<div class=\"vb-tcn-truc\" role=\"img\" aria-label=\"" + esc("Cân lượng " + moTa + " trên thước từ " + soVN(mn / 10, 1) + " đến " + soVN(mx / 10, 1) + " lượng") + "\">" +
      "<span class=\"vb-tcn-day\" style=\"width:" + vt.toFixed(2) + "%\"></span>" +
      "<span class=\"vb-tcn-kim\" style=\"left:" + vt.toFixed(2) + "%\"></span>" + vach.join("") + "</div>" +
      "<p class=\"vb-tcn-mut\"><span>nhẹ</span><span>đơn vị: lượng</span><span>nặng</span></p></div>";
  };

  // 5–7. dohiem, tuhoa, tamphuong — dùng lại khối chung
  VIS.dohiem = function (d) { return doHiemHtml(d); };
  VIS.tuhoa = function (d, ctx) { return tuHoaHtml(d, ctx && ctx.laSo); };
  VIS.tamphuong = function (d, ctx) {
    var h = tamPhuongHtml(d, ctx && ctx.laSo);
    return h ? h + "<figcaption>Tam hợp nâng đỡ, xung chiếu soi vào: bốn cung cùng nói về một chuyện.</figcaption>" : "";
  };

  // 8. duongvan — dải các chặng đại vận
  VIS.duongvan = function (d) {
    var a = ds(d).filter(laDoiTuong);
    if (!a.length) { return ""; }
    return "<div class=\"vb-cuon-ngang\" tabindex=\"0\" role=\"region\" aria-label=\"Các chặng đại vận\"><ol class=\"vb-dv\">" + a.map(function (v) {
      var di = so(v.diem);
      var sao = dsSao(v.sao);
      return "<li class=\"" + (v.hienTai === true ? "vb-hien-tai" : "") + "\">" +
        "<b class=\"vb-dv-so\">" + (di != null ? di : "") + "</b>" +
        "<span class=\"vb-dv-cot\">" + (di != null ? "<span class=\"vb-dv-day " + lopDiem(di) + "\" style=\"height:" + kep(di, 4, 100) + "%\"></span>" : "") + "<i class=\"vb-dv-50\"></i></span>" +
        "<span class=\"vb-dv-tuoi\">" + (so(v.tuTuoi) != null ? v.tuTuoi : "") + (so(v.denTuoi) != null ? "–" + v.denTuoi : "") + "</span>" +
        "<span class=\"vb-dv-cung\">" + esc(v.cungTen) + "</span>" +
        "<span class=\"vb-dv-sao\">" + (sao.length ? sao.map(function (s) { return esc(saoChu(s)); }).join("<br>") : "<span class=\"vb-mo\">vô chính diệu</span>") + "</span>" +
        (v.hienTai === true ? "<em>đang đi</em>" : "") + "</li>";
    }).join("") + "</ol></div>";
  };

  // 9. doanvan — một chặng mười năm
  VIS.doanvan = function (d) {
    if (!laDoiTuong(d)) { return ""; }
    var tu = so(d.tuTuoi), den = so(d.denTuoi);
    if (tu == null && !d.cungTen) { return ""; }
    var sao = dsSao(d.sao);
    return "<div class=\"vb-the-van\"><p class=\"vb-kicker\">CHẶNG MƯỜI NĂM</p>" +
      "<p class=\"vb-the-van-so\">" + (tu != null ? tu : "") + (den != null ? "<span>–</span>" + den : "") + "<small> tuổi</small></p>" +
      (d.cungTen ? "<p class=\"vb-the-van-cung\">Đại vận đi qua cung <b>" + esc(d.cungTen) + "</b></p>" : "") +
      (sao.length ? "<p class=\"vb-the-van-sao\">" + sao.map(function (s) { return saoSpan(s); }).join(" · ") + "</p>" : "") +
      thanhDiem(d.diem, d.nhan) + "</div>";
  };

  // 10. luunien — một năm
  function saoLuuChips(a) {
    return ds(a).map(function (s) {
      var t = laDoiTuong(s) ? chuoi(s.ten) || tenSao(s.key) : chuoi(s);
      if (!t) { return ""; }
      var tot = laDoiTuong(s) ? s.tot : undefined;
      return "<i class=\"" + (tot === true ? "vb-l-tot" : tot === false ? "vb-l-xau" : "vb-l") + "\">" + esc(t) + "</i>";
    }).filter(Boolean);
  }
  VIS.luunien = function (d) {
    if (!laDoiTuong(d) || so(d.nam) == null) { return ""; }
    var sao = saoLuuChips(d.sao);
    var tuoi = so(d.tuoi);
    return "<div class=\"vb-the-van vb-the-nam\"><p class=\"vb-kicker\">LƯU NIÊN</p>" +
      "<p class=\"vb-the-van-so\">" + so(d.nam) + (d.canChi ? " <small>" + esc(d.canChi) + "</small>" : "") + "</p>" +
      ((tuoi != null || d.cungTen) ? "<p class=\"vb-the-van-cung\">" + (tuoi != null ? tuoi + " tuổi" : "") +
        (d.cungTen ? (tuoi != null ? " · " : "") + "tiểu hạn tại cung <b>" + esc(d.cungTen) + "</b>" : "") + "</p>" : "") +
      thanhDiem(d.diem, d.nhan) +
      (sao.length ? "<p class=\"vb-the-van-luu\"><span>Sao lưu tại cung tiểu hạn:</span> " + sao.join(" ") + "</p>" : "") + "</div>";
  };

  // 11. luunien8 — tám cột năm
  VIS.luunien8 = function (d) {
    var a = ds(d).filter(function (x) { return laDoiTuong(x) && so(x.nam) != null; });
    if (!a.length) { return ""; }
    return "<div class=\"vb-cuon-ngang\" tabindex=\"0\" role=\"region\" aria-label=\"Điểm tám năm\"><ol class=\"vb-l8\">" + a.map(function (x, i) {
      var di = so(x.diem);
      return "<li class=\"" + (i === 0 ? "vb-hien-tai" : "") + "\" title=\"" + esc(so(x.nam) + (di != null ? ": " + di : "") + (x.nhan ? " – " + chuoi(x.nhan) : "")) + "\">" +
        "<b class=\"vb-l8-so\">" + (di != null ? di : "") + "</b>" +
        "<span class=\"vb-l8-cot\">" + (di != null ? "<span class=\"vb-l8-day " + lopDiem(di) + "\" style=\"height:" + kep(di, 4, 100) + "%\"></span>" : "") + "<i class=\"vb-dv-50\"></i></span>" +
        "<span class=\"vb-l8-nam\">" + so(x.nam) + "</span><span class=\"vb-l8-cc\">" + esc(x.canChi) + "</span>" +
        (x.nhan ? "<span class=\"vb-l8-nhan\">" + esc(x.nhan) + "</span>" : "") + "</li>";
    }).join("") + "</ol></div><figcaption>Cột vàng là năm mở, cột son là năm nên giữ nhịp; vạch ngang là mốc 50.</figcaption>";
  };

  // 12. nhiet — dải nhiệt 12 tháng
  function mauNhiet(d) {
    var t = (d - 50) / 38;
    var a = kep(0.12 + 0.78 * Math.abs(t), 0.12, 0.9);
    var rgb = t >= 0 ? "169,131,76" : "154,53,38";
    return { nen: "rgba(" + rgb + "," + a.toFixed(2) + ")", sang: a > 0.55 };
  }
  VIS.nhiet = function (d) {
    var a = ds(d).filter(laDoiTuong);
    if (!a.length) { return ""; }
    return "<ol class=\"vb-nhiet\">" + a.map(function (x, i) {
      var di = so(x.diem);
      var th = so(x.thang) != null ? so(x.thang) : i + 1;
      var m = di != null ? mauNhiet(di) : null;
      return "<li" + (m ? " style=\"background:" + m.nen + "\"" + (m.sang ? " class=\"vb-nhiet-sang\"" : "") : "") +
        " title=\"" + esc("Tháng " + th + (di != null ? ": " + di : "") + (x.nhan ? " – " + chuoi(x.nhan) : "")) + "\">" +
        "<span class=\"vb-nhiet-th\">Th." + th + "</span><b>" + (di != null ? di : "") + "</b>" +
        (x.nhan ? "<small>" + esc(x.nhan) + "</small>" : "") + "</li>";
    }).join("") + "</ol><figcaption>Tháng tính theo âm lịch. Ô càng đậm vàng càng thuận, càng đậm son càng nên chậm lại.</figcaption>";
  };

  // 13. matran — năm × việc lớn
  var MT_KY = [
    { lop: "vb-mt-0", chu: "nên giữ", ky: "–" },
    { lop: "vb-mt-1", chu: "được", ky: "○" },
    { lop: "vb-mt-2", chu: "thuận rõ", ky: "●" }
  ];
  VIS.matran = function (d) {
    if (!laDoiTuong(d)) { return ""; }
    var nam = ds(d.nam), viec = ds(d.viec), o = ds(d.o);
    if (!nam.length || !viec.length || !o.length) { return ""; }
    // Mặc định o[viec][nam]; nếu số hàng khớp số năm mà không khớp số việc thì coi là o[nam][viec].
    var dao = o.length === nam.length && o.length !== viec.length;
    function gt(vi, ni) {
      var r = so(dao ? ds(o[ni])[vi] : ds(o[vi])[ni]);
      return r == null ? null : kep(Math.round(r), 0, 2);
    }
    var p = ["<div class=\"vb-cuon-ngang\" tabindex=\"0\" role=\"region\" aria-label=\"Bảng năm và việc lớn\"><table class=\"vb-mt\"><thead><tr><th scope=\"col\"><span class=\"vb-an-chu\">Việc</span></th>"];
    nam.forEach(function (n) { p.push("<th scope=\"col\">" + esc(n) + "</th>"); });
    p.push("</tr></thead><tbody>");
    viec.forEach(function (v, vi) {
      p.push("<tr><th scope=\"row\">" + esc(v) + "</th>");
      nam.forEach(function (n, ni) {
        var x = gt(vi, ni);
        p.push(x == null ? "<td></td>" : "<td class=\"" + MT_KY[x].lop + "\" title=\"" + esc(chuoi(v) + " · " + chuoi(n) + ": " + MT_KY[x].chu) + "\"><span aria-hidden=\"true\">" + MT_KY[x].ky + "</span><span class=\"vb-an-chu\">" + MT_KY[x].chu + "</span></td>");
      });
      p.push("</tr>");
    });
    p.push("</tbody></table></div><figcaption class=\"vb-mt-chu\">" + MT_KY.slice().reverse().map(function (k) {
      return "<span class=\"" + k.lop + "\"><i aria-hidden=\"true\">" + k.ky + "</i> " + k.chu + "</span>";
    }).join(" ") + "</figcaption>");
    return p.join("");
  };

  // 14. cancung — 12 cung theo điểm (bản gọn)
  VIS.cancung = function (d) { return diemCungHtml(d, true); };

  // 15. battu — tứ trụ rút gọn
  VIS.battu = function (d) {
    if (!laDoiTuong(d)) { return ""; }
    var tru = ds(d.tru).filter(laDoiTuong);
    var nh = nguHanhHtml(d.nguHanhPct, "");
    if (!tru.length && !nh && !d.ketLuan) { return ""; }
    var p = ["<div class=\"vb-btg\">"];
    if (tru.length) {
      p.push("<div class=\"vb-btg-tru\">" + tru.map(function (t) {
        var cc = chuoi(t.canChi).split(" ");
        return "<div class=\"vb-btg-o\"><p class=\"vb-btg-nhan\">" + esc(t.nhan) + "</p><p class=\"vb-btg-tt\">" + esc(t.thapThan) + "</p>" +
          "<p class=\"vb-btg-cc\"><span class=\"" + lopHanh(t.hanhCan) + "\">" + esc(cc[0]) + "</span><br><span class=\"" + lopHanh(t.hanhChi) + "\">" + esc(cc.slice(1).join(" ")) + "</span></p>" +
          "<p class=\"vb-btg-na\">" + esc(chu(t.napAm)) + "</p></div>";
      }).join("") + "</div>");
    }
    var nc = laDoiTuong(d.nhatChu) ? (chuoi(d.nhatChu.canTen) + (d.nhatChu.hanh ? " (" + chuoi(d.nhatChu.hanh) + ")" : "")) : chuoi(d.nhatChu);
    if (nc) { p.push("<p class=\"vb-btg-nc\">Nhật chủ: <b>" + esc(nc) + "</b></p>"); }
    p.push(nh);
    if (d.ketLuan) { p.push("<div class=\"vb-btg-kl\">" + mdP(chu(d.ketLuan)) + "</div>"); }
    p.push("</div>");
    return p.join("");
  };

  // 16. nguhanh — thanh năm màu
  VIS.nguhanh = function (d) { return nguHanhHtml(d, ""); };

  // 17. camtay — trang cầm tay
  VIS.camtay = function (d) {
    if (!laDoiTuong(d)) { return ""; }
    var dong = ds(d.dong).filter(function (x) { return Array.isArray(x) && (chuoi(x[0]) || chuoi(x[1])); });
    var lk = ds(d.loiKhuyen).filter(function (x) { return chuoi(x); });
    if (!dong.length && !lk.length) { return ""; }
    return "<div class=\"vb-ct\"><div class=\"vb-ct-dau\">" + conDau("vb-dau vb-ct-an") + "<p><b>Một trang cầm tay</b><span>Cắt theo đường chấm, kẹp vào sổ tay.</span></p></div>" +
      (dong.length ? "<dl class=\"vb-ct-ds\">" + dong.map(function (x) { return "<div><dt>" + esc(x[0]) + "</dt><dd>" + md(x[1]) + "</dd></div>"; }).join("") + "</dl>" : "") +
      (lk.length ? "<p class=\"vb-nhan\">BA LỜI NHẮC</p><ol class=\"vb-ct-lk\">" + lk.map(function (x) { return "<li>" + md(x) + "</li>"; }).join("") + "</ol>" : "") +
      "</div>";
  };

  function visualHtml(v, ctx) {
    if (Array.isArray(v)) { return v.map(function (x) { return visualHtml(x, ctx); }).join(""); }
    if (!laDoiTuong(v)) { return ""; }
    var t = chuoi(v.type);
    if (!t || !Object.prototype.hasOwnProperty.call(VIS, t)) { return ""; }
    var h = "";
    try { h = VIS[t](v.data, ctx || {}); } catch (e) { h = ""; }
    return h ? "<figure class=\"vb-vis vb-vis-" + t + "\">" + h + "</figure>" : "";
  }
  VE.visualHtml = visualHtml;
  VE.KIEU_VISUAL = Object.keys(VIS);

  /* =====================================================================
     7. BÀI LUẬN (SPEC §7)
     ===================================================================== */
  var LA_MA = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

  function sec(id, kicker, tieuDe, giai, than, lop) {
    if (!than) { return ""; }
    return "<section class=\"vb-sec" + (lop ? " " + lop : "") + "\" id=\"" + id + "\" aria-labelledby=\"" + id + "-td\">" +
      "<header class=\"vb-sec-dau\">" + (kicker ? "<p class=\"vb-kicker\">" + esc(kicker) + "</p>" : "") +
      "<h2 class=\"vb-sec-td\" id=\"" + id + "-td\" tabindex=\"-1\">" + esc(tieuDe) + "</h2>" +
      (giai ? "<p class=\"vb-sec-giai\">" + md(giai) + "</p>" : "") + "</header>" + than + "</section>";
  }

  // Vòng trang trí bìa: 12 địa chi ở vòng ngoài, 10 thiên can ở vòng trong.
  function vongBia() {
    var p = ["<svg class=\"vb-bia-vong\" viewBox=\"0 0 400 400\" aria-hidden=\"true\" focusable=\"false\">",
      "<g fill=\"none\" stroke=\"#A9834C\"><circle cx=\"200\" cy=\"200\" r=\"190\" stroke-width=\"1\"/><circle cx=\"200\" cy=\"200\" r=\"160\" stroke-width=\".7\"/>",
      "<circle cx=\"200\" cy=\"200\" r=\"118\" stroke-width=\".7\" stroke-dasharray=\"2 4\"/><circle cx=\"200\" cy=\"200\" r=\"84\" stroke-width=\".7\"/></g>"];
    var i, a, x, y;
    for (i = 0; i < 12; i++) {
      a = (i * 30 - 90) * Math.PI / 180;
      p.push("<line x1=\"" + (200 + 160 * Math.cos(a + Math.PI / 12)).toFixed(1) + "\" y1=\"" + (200 + 160 * Math.sin(a + Math.PI / 12)).toFixed(1) +
        "\" x2=\"" + (200 + 190 * Math.cos(a + Math.PI / 12)).toFixed(1) + "\" y2=\"" + (200 + 190 * Math.sin(a + Math.PI / 12)).toFixed(1) + "\" stroke=\"#A9834C\" stroke-width=\".7\"/>");
      x = (200 + 175 * Math.cos(a)).toFixed(1); y = (200 + 175 * Math.sin(a)).toFixed(1);
      p.push("<text x=\"" + x + "\" y=\"" + y + "\" text-anchor=\"middle\" dy=\".35em\" font-size=\"13\">" + esc(CHI()[i]) + "</text>");
    }
    for (i = 0; i < 10; i++) {
      a = (i * 36 - 90) * Math.PI / 180;
      x = (200 + 139 * Math.cos(a)).toFixed(1); y = (200 + 139 * Math.sin(a)).toFixed(1);
      p.push("<text x=\"" + x + "\" y=\"" + y + "\" text-anchor=\"middle\" dy=\".35em\" font-size=\"11\" opacity=\".8\">" + esc(CAN()[i]) + "</text>");
    }
    p.push("</svg>");
    return p.join("");
  }

  function biaHtml(bai, laSo) {
    var cd = laDoiTuong(bai.chanDung) ? bai.chanDung : null;
    var tieuDe = chuoi(bai.tieuDe) || chuBai("tieuDe", "") || chuoi(cfg().tieuDeBai) || "Một Đời Người Trên Một Lá Số";
    var ten = chuoi(bai.ten).trim() || chuoi(laSo && laSo.input && laSo.input.ten).trim();
    if (ten.toLowerCase() === "bạn") { ten = ""; }
    var meta = [];
    if (bai.heThong) { meta.push(chuoi(bai.heThong)); }
    if (laSo) {
      if (laSo.canChiNam) { meta.push("tuổi " + chuoi(laSo.canChiNam)); }
      if (laSo.amDuong) { meta.push(chuoi(laSo.amDuong)); }
      if (chu(laSo.napAm)) { meta.push(chu(laSo.napAm)); }
    }
    var the = ds(bai.the).filter(function (t) { return laDoiTuong(t) && (t.nhan || t.gt); });
    var p = ["<header class=\"vb-bia\"><div class=\"vb-bia-nen\">" + vongBia() + "</div><div class=\"vb-bia-than\">"];
    p.push(conDau("vb-dau vb-bia-dau"));
    p.push("<p class=\"vb-bia-nhan\">" + esc(hoa(brand())) + " · BẢN LUẬN GIẢI TRỌN ĐỜI</p>");
    if (cd && cd.ten) { p.push("<p class=\"vb-bia-hm\">" + esc(hoa(cd.ten)) + "</p>"); }
    p.push("<h1 class=\"vb-bia-td\">" + esc(tieuDe) + "</h1>");
    p.push("<p class=\"vb-bia-ten\">" + (ten ? "Lá số của <b>" + esc(ten) + "</b>" : "Viết riêng cho bạn") + "</p>");
    if (meta.length) { p.push("<p class=\"vb-bia-meta\">" + esc(meta.join(" · ")) + "</p>"); }
    if (the.length) {
      p.push("<div class=\"vb-bia-the\">" + the.map(function (t) {
        return "<div class=\"vb-chiso\"><p class=\"vb-chiso-nhan\">" + esc(t.nhan) + "</p><p class=\"vb-chiso-gt\">" + md(t.gt) + "</p></div>";
      }).join("") + "</div>");
    }
    p.push("</div></header>");
    return p.join("");
  }

  function hinhMauSec(bai) {
    var a = VE.chanDungTheHtml(bai.chanDung);
    var b = VE.chanDungTheHtml(bai.chanDungBT);
    if (!a && !b) { return ""; }
    return "<section class=\"vb-sec vb-sec-hm\" id=\"vb-hinh-mau\" aria-label=\"Hình mẫu của bạn\"><div class=\"vb-hm-ds" + (a && b ? " vb-hm-hai" : "") + "\">" + a + b + "</div></section>";
  }

  function thongTinHtml(tt) {
    var a = ds(tt).map(function (r) {
      if (Array.isArray(r)) { return [chuoi(r[0]), chuoi(r[1])]; }
      if (laDoiTuong(r)) { return [chuoi(r.nhan || r.ten), chuoi(r.gt || r.moTa)]; }
      return null;
    }).filter(function (r) { return r && (r[0] || r[1]); });
    if (!a.length) { return ""; }
    return "<dl class=\"vb-ttin\">" + a.map(function (r) { return "<div><dt>" + esc(r[0]) + "</dt><dd>" + md(r[1]) + "</dd></div>"; }).join("") + "</dl>";
  }

  function docNhanhHtml(bai, mucMap) {
    var theoMa = {};
    Object.keys(mucMap).forEach(function (k) { var ma = chuoi(mucMap[k].muc.ma); if (ma && theoMa[ma] == null) { theoMa[ma] = +k; } });
    var daCo = {};
    var a = ds(bai.docNhanh).map(function (x) {
      var v = laDoiTuong(x) ? (x.so != null ? x.so : x.ma) : x;
      var n = so(v);
      return n != null ? n : (theoMa[chuoi(v)] != null ? theoMa[chuoi(v)] : null);
    }).filter(function (n) {
      if (n == null || !mucMap[n] || daCo[n]) { return false; }
      daCo[n] = true;
      return true;
    });
    if (!a.length) { return ""; }
    return "<ol class=\"vb-dn\">" + a.map(function (n) {
      var m = mucMap[n].muc, ph = mucMap[n].phan;
      var phTen = chuoi(ph.ten);
      return "<li><a href=\"#vb-muc-" + n + "\" data-cuon=\"vb-muc-" + n + "\"><span class=\"vb-dn-so\">" + dem2(n) + "</span>" +
        "<span class=\"vb-dn-chu\"><span class=\"vb-dn-td\">" + esc(boToken(m.tieuDe)) + "</span>" +
        "<span class=\"vb-dn-phan\">Phần " + esc(mucMap[n].soPhan) + (phTen ? " · " + esc(phTen) : "") + "</span></span></a></li>";
    }).join("") + "</ol>";
  }

  function cungLienQuanHtml(a) {
    a = ds(a).filter(laDoiTuong);
    if (!a.length) { return ""; }
    var p = ["<div class=\"vb-pc\"><p class=\"vb-nhan\">NHỮNG CUNG NÓI VỀ PHẦN NÀY</p><div class=\"vb-cuon-ngang\"><table class=\"vb-bang\"><thead><tr>" +
      "<th scope=\"col\">Cung</th><th scope=\"col\">Sao chủ</th><th scope=\"col\">Điểm</th><th scope=\"col\">Nhận định</th></tr></thead><tbody>"];
    a.forEach(function (c) {
      var sao = dsSao(c.saoChu != null ? c.saoChu : c.sao);
      var d = so(c.diem);
      p.push("<tr><th scope=\"row\"><b>" + esc(c.ten || tenCungTheoKey(null, c.key)) + "</b>" + (c.chu ? "<small>" + esc(c.chu) + "</small>" : "") + "</th>" +
        "<td>" + (sao.length ? sao.map(function (s) { return saoSpan(s); }).join(", ") : "<span class=\"vb-mo\">vô chính diệu</span>") + "</td>" +
        "<td class=\"vb-bang-so\">" + (d != null ? "<b class=\"" + lopDiem(d) + "\">" + d + "</b>" : "") + "</td>" +
        "<td>" + chip(c.nhan, d) + (c.tt ? " " + theTT(c.tt) : "") + "</td></tr>");
    });
    p.push("</tbody></table></div></div>");
    return p.join("");
  }

  function tamPhuongPhanHtml(tp, laSo) {
    var h = tamPhuongHtml(tp, laSo);
    if (!h) { return ""; }
    var ban = tpO(tp.ban, laSo);
    return "<div class=\"vb-ptp\"><p class=\"vb-nhan\">TAM PHƯƠNG CỦA CUNG " + esc(hoa(ban && ban.ten)) + "</p>" + h +
      "<p class=\"vb-ghi\">Bản cung là nơi đang bàn; hai cung tam hợp đứng cùng phe nâng đỡ, cung xung chiếu soi từ phía đối diện.</p></div>";
  }

  function diemNguonHtml(dn, laSo) {
    if (!laDoiTuong(dn)) { return ""; }
    var tro = so(dn.tro), ep = so(dn.ep), d = so(dn.diem);
    if (tro == null && ep == null && d == null) { return ""; }
    tro = tro || 0; ep = ep || 0;
    var tho = 50 + 7 * (tro - ep);
    if (d == null) { d = kep(tho, 22, 88); }
    var key = chuoi(dn.key) || "menh";
    var cung = null;
    if (laSo && Array.isArray(laSo.cung)) { laSo.cung.forEach(function (c) { if (c && c.key === key) { cung = c; } }); }
    var tenC = cung ? chuoi(cung.ten) : (tenCungTheoKey(laSo, key) || "Mệnh");
    function chips(a, lop) {
      a = dsSao(a);
      return a.length ? a.map(function (s) { return "<span class=\"vb-sao-chip " + lop + "\">" + esc(saoChu(s)) + "</span>"; }).join(" ") : "<span class=\"vb-mo\">không có</span>";
    }
    return "<div class=\"vb-dng\"><p class=\"vb-nhan\">ĐIỂM CUNG " + esc(hoa(tenC)) + " ĐẾN TỪ ĐÂU</p>" +
      "<div class=\"vb-dng-ct\" role=\"img\" aria-label=\"" + esc("50 cộng 7 nhân " + tro + " trừ 7 nhân " + ep + " bằng " + d) + "\">" +
      "<span class=\"vb-dng-o\"><b>50</b><small>điểm gốc</small></span><span class=\"vb-dng-dau\">+</span>" +
      "<span class=\"vb-dng-o vb-dng-tot\"><b>7 × " + tro + "</b><small>sao tốt</small></span><span class=\"vb-dng-dau\">−</span>" +
      "<span class=\"vb-dng-o vb-dng-xau\"><b>7 × " + ep + "</b><small>sao xấu</small></span><span class=\"vb-dng-dau\">=</span>" +
      "<span class=\"vb-dng-o vb-dng-kq\"><b>" + d + "</b><small>" + esc(nhanTheoDiem(d)) + "</small></span></div>" +
      (cung ? "<div class=\"vb-dng-sao\"><p><span>Lực đỡ:</span> " + chips(cung.saoTot, "vb-sao-tot") + "</p><p><span>Lực cản:</span> " + chips(cung.saoXau, "vb-sao-xau") + "</p></div>" : "") +
      "<p class=\"vb-ghi\">Chính tinh và vòng Tràng sinh không cộng trừ vào điểm" + (tho !== d ? "; tổng thô " + tho + " được giữ lại trong khoảng 22 đến 88" : "; điểm luôn nằm trong khoảng 22 đến 88") + ".</p></div>";
  }

  function vanHtml(v) {
    if (typeof v === "string") { return v; }                    // HTML do LUAN dựng sẵn
    if (Array.isArray(v)) { return v.map(function (x) { return mdP(x); }).join(""); }
    return "";
  }

  function mucHtml(m, idx, ctx) {
    var n = so(m.so);
    if (n == null) { n = idx; }
    var id = "vb-muc-" + n;
    var p = ["<section class=\"vb-muc\" id=\"" + id + "\" aria-labelledby=\"" + id + "-td\"" + (m.ma ? " data-ma=\"" + esc(m.ma) + "\"" : "") + ">"];
    p.push("<header class=\"vb-muc-dau\"><span class=\"vb-muc-so\" aria-hidden=\"true\">" + dem2(n) + "</span>" +
      "<h3 class=\"vb-muc-td\" id=\"" + id + "-td\" tabindex=\"-1\"><span class=\"vb-an-chu\">Mục " + n + ". </span>" + esc(boToken(m.tieuDe) || ("Mục " + n)) + "</h3></header>");
    if (m.moc) { p.push("<blockquote class=\"vb-moc\"><p>" + md(m.moc) + "</p></blockquote>"); }
    if (m.tomTat) { p.push("<p class=\"vb-tomtat\">" + md(m.tomTat) + "</p>"); }
    var v = vanHtml(m.van);
    if (v) { p.push("<div class=\"vb-van\">" + v + "</div>"); }
    p.push(visualHtml(m.visual, ctx));
    p.push("</section>");
    return p.join("");
  }

  function phanHtml(ph, i, ctx) {
    var soP = chuoi(ph.so) || LA_MA[i] || String(i + 1);
    var id = "vb-phan-" + soP;
    var phu = chuoi(ph.phu) || chuBaiMang("phuDePhan", i);
    var p = ["<section class=\"vb-phan\" id=\"" + esc(id) + "\" aria-labelledby=\"" + esc(id) + "-td\">"];
    p.push("<header class=\"vb-phan-dau\"><p class=\"vb-phan-so\">PHẦN " + esc(soP) + "</p>" +
      "<h2 class=\"vb-phan-td\" id=\"" + esc(id) + "-td\" tabindex=\"-1\">" + esc(ph.ten || ("Phần " + soP)) + "</h2>" +
      (ph.tenPhu ? "<p class=\"vb-phan-tenphu\">" + esc(ph.tenPhu) + "</p>" : "") +
      (phu ? "<p class=\"vb-phan-phu\">" + md(phu) + "</p>" : "") + "</header>");
    p.push(cungLienQuanHtml(ph.cungLienQuan));
    p.push(tamPhuongPhanHtml(ph.tamPhuong, ctx.laSo));
    p.push(diemNguonHtml(ph.diemNguon, ctx.laSo));
    ds(ph.muc).forEach(function (m, j) { if (laDoiTuong(m)) { p.push(mucHtml(m, ctx.demMuc + j + 1, ctx)); } });
    ctx.demMuc += ds(ph.muc).length;
    var nghi = chuoi(ph.nghi) || chuBaiMang("nghiNhip", i);
    p.push("<aside class=\"vb-nghi\" aria-label=\"Nghỉ một nhịp\"><p class=\"vb-nghi-nhan\">" + esc(hoa(chuBai("nghiNhan", "Nghỉ một nhịp"))) +
      " <span>— Hết Phần " + esc(soP) + "</span></p>" + (nghi ? "<p class=\"vb-nghi-cau\">" + md(nghi) + "</p>" : "") + "</aside>");
    p.push("</section>");
    return p.join("");
  }

  function loiKetHtml(lk) {
    if (typeof lk === "string") { return mdP(lk); }
    if (Array.isArray(lk)) { return lk.map(function (x) { return mdP(chu(x)); }).join(""); }
    if (laDoiTuong(lk)) {
      var p = [];
      if (lk.tieuDe) { p.push("<p class=\"vb-loiket-td\">" + md(lk.tieuDe) + "</p>"); }
      var thuTu = ["khongQuyet", "van", "doan", "loi"];
      thuTu.forEach(function (k) { if (typeof lk[k] === "string") { p.push(mdP(lk[k])); } });
      Object.keys(lk).forEach(function (k) {
        if (k !== "tieuDe" && thuTu.indexOf(k) < 0 && typeof lk[k] === "string") { p.push(mdP(lk[k])); }
        if (Array.isArray(lk[k])) { p.push(lk[k].map(function (x) { return mdP(chu(x)); }).join("")); }
      });
      return p.join("");
    }
    return "";
  }

  var ICON = {
    mucluc: "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M4 6h16M4 12h16M4 18h10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"/></svg>",
    pdf: "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M7 3h7l4 4v14H7zM14 3v4h4M10 13l2 2 2-2M12 10v5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></svg>",
    laso: "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M3 3h18v18H3zM3 9h18M3 15h18M9 3v18M15 3v18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><rect x=\"9\" y=\"9\" width=\"6\" height=\"6\" fill=\"currentColor\" opacity=\".25\"/></svg>"
  };

  function congCuHtml(coLaSo) {
    return "<nav class=\"vb-congcu\" aria-label=\"Công cụ bài luận\">" +
      "<button type=\"button\" class=\"vb-cc-nut\" data-ve=\"mucluc\" aria-controls=\"vb-mucluc\" aria-expanded=\"false\" title=\"" + esc(chuBai("nutMucLuc", "Mục lục")) + "\">" + ICON.mucluc + "<span>" + esc(chuBai("nutMucLuc", "Mục lục")) + "</span></button>" +
      "<button type=\"button\" class=\"vb-cc-nut\" data-ve=\"pdf\" title=\"" + esc(chuBai("nutPdf", "Lưu PDF")) + "\">" + ICON.pdf + "<span>" + esc(chuBai("nutPdf", "Lưu PDF")) + "</span></button>" +
      (coLaSo ? "<button type=\"button\" class=\"vb-cc-nut\" data-ve=\"laso\" title=\"" + esc(chuBai("nutLaSo", "Xem lá số")) + "\">" + ICON.laso + "<span>" + esc(chuBai("nutLaSo", "Xem lá số")) + "</span></button>" : "") +
      "</nav>";
  }

  function mucLucHtml(phan, coMuc) {
    var tongMuc = 0;
    var p = ["<div class=\"vb-mucluc-man\" data-ve=\"dong-mucluc\" aria-hidden=\"true\"></div>",
      "<aside class=\"vb-mucluc\" id=\"vb-mucluc\" aria-label=\"Mục lục bài luận\" aria-hidden=\"true\" tabindex=\"-1\">"];
    var than = [];
    var nhanh = coMuc.map(function (x) { return "<li><a href=\"#" + x[0] + "\" data-cuon=\"" + x[0] + "\">" + esc(x[1]) + "</a></li>"; });
    var demChay = 0;
    phan.forEach(function (ph, i) {
      var soP = chuoi(ph.so) || LA_MA[i] || String(i + 1);
      var muc = ds(ph.muc).filter(laDoiTuong);
      tongMuc += muc.length;
      than.push("<li><a class=\"vb-ml-phan\" href=\"#vb-phan-" + esc(soP) + "\" data-cuon=\"vb-phan-" + esc(soP) + "\"><span>PHẦN " + esc(soP) + "</span>" + esc(ph.ten) + "</a>" +
        (muc.length ? "<ol class=\"vb-ml-muc\">" + ds(ph.muc).map(function (m, j) {
          if (!laDoiTuong(m)) { return ""; }
          var n = so(m.so);
          if (n == null) { n = demChay + j + 1; }
          return "<li><a href=\"#vb-muc-" + n + "\" data-cuon=\"vb-muc-" + n + "\"><span>" + n + "</span>" + esc(boToken(m.tieuDe) || ("Mục " + n)) + "</a></li>";
        }).join("") + "</ol>" : "") + "</li>");
      demChay += ds(ph.muc).length;
    });
    p.push("<div class=\"vb-mucluc-dau\"><div><p class=\"vb-kicker\">MỤC LỤC</p><p class=\"vb-mucluc-td\">" +
      (tongMuc ? tongMuc + " mục · " + phan.length + " phần" : "Các phần của bài") + "</p></div>" +
      "<button type=\"button\" class=\"vb-mucluc-dong\" data-ve=\"dong-mucluc\" aria-label=\"Đóng mục lục\">×</button></div>");
    p.push("<nav class=\"vb-mucluc-than\" aria-label=\"Danh sách mục\">" +
      (nhanh.length ? "<ul class=\"vb-ml-nhanh\">" + nhanh.join("") + "</ul>" : "") +
      (than.length ? "<ol class=\"vb-ml-ds\">" + than.join("") + "</ol>" : "") + "</nav></aside>");
    return p.join("");
  }

  VE.baiHtml = function (bai, laSo, batTu) {
    bai = laDoiTuong(bai) ? bai : {};
    laSo = (laDoiTuong(laSo) && Array.isArray(laSo.cung)) ? laSo : null;
    batTu = laDoiTuong(batTu) ? batTu : null;
    var ctx = { laSo: laSo, batTu: batTu, demMuc: 0 };
    var phan = ds(bai.phan).filter(laDoiTuong);
    var mucMap = {};
    var dem = 0;
    phan.forEach(function (ph, i) {
      var soP = chuoi(ph.so) || LA_MA[i] || String(i + 1);
      ds(ph.muc).forEach(function (m, j) {
        if (!laDoiTuong(m)) { return; }
        var n = so(m.so);
        if (n == null) { n = dem + j + 1; }
        if (!mucMap[n]) { mucMap[n] = { muc: m, phan: ph, soPhan: soP }; }
      });
      dem += ds(ph.muc).length;
    });
    var p = ["<article class=\"vb-bai\" data-theme=\"b\" id=\"vb-dau\">"];
    var lienKet = [];

    p.push(biaHtml(bai, laSo));
    p.push(hinhMauSec(bai));

    var dh = sec("vb-do-hiem", "ĐỘ HIẾM", "Lá số của bạn hiếm đến đâu",
      "Mỗi con số là tỷ lệ người mang cùng nét ấy, tính trên mọi ngày giờ sinh trong một vòng sáu mươi năm. Số càng nhỏ, nét ấy càng ít gặp.",
      doHiemHtml(bai.doHiem));
    if (dh) { p.push(dh); lienKet.push(["vb-do-hiem", "Độ hiếm"]); }

    var ls = (laSo ? VE.laSoHtml(laSo, laSo.namXem) : "");
    var ttHtml = thongTinHtml(bai.thongTin);
    var lsSec = sec("vb-la-so", "LÁ SỐ 12 CUNG", chuBai("banDoTieuDe", "Tấm bản đồ của bạn"),
      chuBai("banDoGiai", "Mười hai ô quanh khung là mười hai cung xếp theo địa chi, ô giữa ghi thông tin chung. Chọn năm trên thước bên dưới để thấy sao lưu và nhãn vận đổi chỗ."),
      (ttHtml ? "<div class=\"vb-ttin-khung\"><p class=\"vb-nhan\">THÔNG TIN LÁ SỐ</p>" + ttHtml + "</div>" : "") + ls, "vb-sec-ls");
    if (lsSec) { p.push(lsSec); lienKet.push(["vb-la-so", "Lá số 12 cung"]); }

    var dn = sec("vb-doc-nhanh", "ĐỌC NHANH", "Đọc nhanh trong mười phút",
      chuBai("docNhanh", "Nếu chỉ có mười phút, hãy bắt đầu từ những mục dưới đây. Bấm vào tên mục để tới thẳng chỗ đó."),
      docNhanhHtml(bai, mucMap));
    if (dn) { p.push(dn); lienKet.push(["vb-doc-nhanh", "Đọc nhanh"]); }

    var dcData = ds(bai.diemCung).length ? bai.diemCung : diemCungTuLaSo(laSo);
    var dcHtml = diemCungHtml(dcData, false);
    var dc = sec("vb-diem-cung", "ĐIỂM CUNG", chuBai("diemTieuDe", "Mười hai cung theo điểm"),
      chuBai("diemGiai", "Mỗi cung khởi từ 50 điểm, cộng 7 cho mỗi sao tốt, trừ 7 cho mỗi sao xấu. Điểm thấp chỉ là chỗ cần đi chậm hơn, không phải điều xấu."),
      dcHtml ? dcHtml + "<p class=\"vb-dc-chu\"><span><i class=\"vb-d-vang\"></i>từ 50 trở lên: có lực đỡ</span><span><i class=\"vb-d-son\"></i>dưới 50: có lực cản</span>" +
        "<span><span class=\"vb-tt\">TUẦN</span> <span class=\"vb-tt\">TRIỆT</span> cung bị chắn</span><span><span class=\"vb-tt vb-tt-than\">THÂN</span> nơi cung Thân đóng</span></p>" : "");
    if (dc) { p.push(dc); lienKet.push(["vb-diem-cung", "Mười hai cung theo điểm"]); }

    var thData = laDoiTuong(bai.tuHoaMap) && Object.keys(bai.tuHoaMap).length ? bai.tuHoaMap : tuHoaTuLaSo(laSo);
    var th = sec("vb-tu-hoa", "TỨ HÓA", chuBai("tuHoaTieuDe", "Bản đồ tứ hóa"),
      chuBai("tuHoaGiai", "Can năm sinh gửi bốn luồng khí vào bốn ngôi sao; nơi chúng rơi xuống cho biết chỗ thuận, chỗ cầm lái, chỗ được ghi nhận và chỗ hay vướng bận."),
      tuHoaHtml(thData, laSo));
    if (th) { p.push(th); lienKet.push(["vb-tu-hoa", "Bản đồ tứ hóa"]); }

    phan.forEach(function (ph, i) { p.push(phanHtml(ph, i, ctx)); });

    var btHtml = batTu ? VE.batTuHtml(batTu) : "";
    var bt = sec("vb-bat-tu", "BÁT TỰ · TỨ TRỤ", "Tứ trụ Bát Tự",
      "Bát Tự đọc cùng một người theo lối khác: bốn trụ năm, tháng, ngày, giờ, mỗi trụ một thiên can và một địa chi. Can ngày là nhật chủ, tức chính bạn; mọi thứ còn lại được đo bằng quan hệ với nó.",
      btHtml, "vb-sec-bt");
    p.push(bt);

    var lk = loiKetHtml(bai.loiKet);
    var lkSec = sec("vb-loi-ket", "LỜI KẾT", "Lời kết", "", lk ? "<div class=\"vb-loiket\">" + lk + "</div>" : "", "vb-sec-lk");
    p.push(lkSec);

    p.push("<footer class=\"vb-chan\">" + conDau("vb-dau vb-chan-dau") +
      "<p class=\"vb-chan-het\">" + md(chuBai("hetBai", "Hết bài đọc. Bạn có thể mở lại lá số này trong Thư phòng bất cứ lúc nào.")) + "</p>" +
      "<p class=\"vb-chan-ghi\">Bài đọc này là tấm bản đồ, không phải lời phán: nó chỉ ra chỗ đường êm và chỗ lắm đá, còn bước đi thế nào vẫn do bạn chọn.</p>" +
      "<p class=\"vb-chan-brand\">" + esc(hoa(brand())) + (cfg().tagline ? " · " + esc(hoa(cfg().tagline)) : "") + "</p>" +
      "<p><a class=\"vb-chan-len\" href=\"#vb-dau\" data-cuon=\"vb-dau\">Lên đầu bài ↑</a></p></footer>");

    if (bt) { lienKet.push(["vb-bat-tu", "Tứ trụ Bát Tự"]); }
    if (lkSec) { lienKet.push(["vb-loi-ket", "Lời kết"]); }
    p.push(congCuHtml(!!ls));
    p.push(mucLucHtml(phan, lienKet));
    p.push("</article>");
    return p.join("");
  };

  /* =====================================================================
     8. GẮN SỰ KIỆN (chỉ trình duyệt)
     ===================================================================== */
  var _phimToanCuc = null, _truocIn = null;

  function giamChuyenDong() {
    try { return !!(g.matchMedia && g.matchMedia("(prefers-reduced-motion: reduce)").matches); } catch (e) { return false; }
  }
  function cuonToi(id, root) {
    var doc = (root && root.ownerDocument) || g.document;
    var el = doc && doc.getElementById(id);
    if (!el) { return; }
    try { el.scrollIntoView({ behavior: giamChuyenDong() ? "auto" : "smooth", block: "start" }); } catch (e) { el.scrollIntoView(true); }
    var dich = (el.matches && el.matches("[tabindex]")) ? el : (el.querySelector && el.querySelector("h1[tabindex],h2[tabindex],h3[tabindex]"));
    if (dich && dich.focus) { try { dich.focus({ preventScroll: true }); } catch (e2) { /* bỏ qua */ } }
  }

  function moMucLuc(root, nut) {
    var ml = root.querySelector(".vb-mucluc"), man = root.querySelector(".vb-mucluc-man");
    if (!ml) { return; }
    root.__vbNutMo = nut || root.querySelector("[data-ve='mucluc']");
    ml.classList.add("vb-dang-mo");
    ml.setAttribute("aria-hidden", "false");
    if (man) { man.classList.add("vb-dang-mo"); }
    var nm = root.querySelector("[data-ve='mucluc']");
    if (nm) { nm.setAttribute("aria-expanded", "true"); }
    var dong = ml.querySelector(".vb-mucluc-dong");
    if (dong) { try { dong.focus({ preventScroll: true }); } catch (e) { dong.focus(); } }
  }
  function dongMucLuc(root, khongTraFocus) {
    var ml = root.querySelector(".vb-mucluc"), man = root.querySelector(".vb-mucluc-man");
    if (!ml || !ml.classList.contains("vb-dang-mo")) { return; }
    ml.classList.remove("vb-dang-mo");
    ml.setAttribute("aria-hidden", "true");
    if (man) { man.classList.remove("vb-dang-mo"); }
    var nm = root.querySelector("[data-ve='mucluc']");
    if (nm) { nm.setAttribute("aria-expanded", "false"); }
    if (!khongTraFocus && root.__vbNutMo && root.__vbNutMo.focus) { try { root.__vbNutMo.focus({ preventScroll: true }); } catch (e) { /* bỏ qua */ } }
  }

  // Vẽ lại lớp lưu của một khung lá số theo năm.
  function capNhatLuu(ls, nam, laSo) {
    var luu = layLuu(laSo, nam);
    if (!luu) { return false; }
    ls.setAttribute("data-ls-nam", String(nam));
    var thChi = so(luu.tieuHanChi), dvChi = luu.daiVan ? so(luu.daiVan.chi) : null;
    var o = ls.querySelectorAll(".vb-o[data-chi]");
    for (var i = 0; i < o.length; i++) {
      var chi = +o[i].getAttribute("data-chi");
      var l = o[i].querySelector(".vb-o-luu"), c = o[i].querySelector(".vb-o-chan");
      if (l) { l.innerHTML = saoLuuHtml(luu, chi); }
      if (c) { c.innerHTML = chanOHtml(laSo, luu, chi); }
      o[i].classList.toggle("vb-o-th", thChi === chi);
      o[i].classList.toggle("vb-o-dv", dvChi === chi);
    }
    var nx = ls.querySelector("[data-ls-namxem]");
    if (nx) { nx.textContent = namXemChu(laSo, luu, nam); }
    var ghi = ls.querySelector("[data-ls-ghi]");
    if (ghi) { ghi.innerHTML = ghiNamHtml(laSo, luu, nam); }
    var dau = so(ls.getAttribute("data-ls-dau"));
    if (dau == null || nam < dau || nam > dau + 7) {
      dau = nam - 1;
      ls.setAttribute("data-ls-dau", String(dau));
      var dsn = ls.querySelector(".vb-thuoc-ds");
      if (dsn) { dsn.innerHTML = thuocNutHtml(laSo, dau, nam); }
    } else {
      var nut = ls.querySelectorAll("[data-nam-xem]");
      for (var j = 0; j < nut.length; j++) { nut[j].setAttribute("aria-pressed", +nut[j].getAttribute("data-nam-xem") === nam ? "true" : "false"); }
    }
    return true;
  }
  function dichThuoc(ls, delta, laSo) {
    var dau = so(ls.getAttribute("data-ls-dau"));
    var nam = so(ls.getAttribute("data-ls-nam"));
    if (dau == null) { dau = (nam || new Date().getFullYear()) - 1; }
    dau += delta;
    ls.setAttribute("data-ls-dau", String(dau));
    var dsn = ls.querySelector(".vb-thuoc-ds");
    if (dsn) { dsn.innerHTML = thuocNutHtml(laSo, dau, nam); }
  }

  VE.ganSuKien = function (rootEl, ctx) {
    if (!rootEl || typeof rootEl.addEventListener !== "function" || typeof rootEl.querySelector !== "function") { return; }
    rootEl.__vbCtx = ctx || {};
    var doc = rootEl.ownerDocument || g.document;

    if (rootEl.__vbClick) { rootEl.removeEventListener("click", rootEl.__vbClick); }
    rootEl.__vbClick = function (ev) {
      var t = ev.target;
      var el = t && t.closest ? t.closest("[data-nam-xem],[data-dich],[data-ve],[data-cuon]") : null;
      if (!el || !rootEl.contains(el)) { return; }
      var c = rootEl.__vbCtx || {};
      var laSo = c.laSo;
      if (el.hasAttribute("data-nam-xem")) {
        var ls = el.closest(".vb-ls");
        var nam = so(el.getAttribute("data-nam-xem"));
        if (ls && nam != null && capNhatLuu(ls, nam, laSo)) {
          var moi = ls.querySelector("[data-nam-xem=\"" + nam + "\"]");
          if (moi && moi !== doc.activeElement && moi.focus) { try { moi.focus({ preventScroll: true }); } catch (e) { /* bỏ qua */ } }
        }
        return;
      }
      if (el.hasAttribute("data-dich")) {
        var ls2 = el.closest(".vb-ls");
        if (ls2) { dichThuoc(ls2, so(el.getAttribute("data-dich")) || 0, laSo); }
        return;
      }
      var ve = el.getAttribute("data-ve");
      if (ve === "mucluc") {
        var ml = rootEl.querySelector(".vb-mucluc");
        if (ml && ml.classList.contains("vb-dang-mo")) { dongMucLuc(rootEl); } else { moMucLuc(rootEl, el); }
        return;
      }
      if (ve === "dong-mucluc") { dongMucLuc(rootEl); return; }
      if (ve === "pdf") {
        dongMucLuc(rootEl, true);
        if (typeof g.print === "function") { g.print(); }
        return;
      }
      if (ve === "laso") { dongMucLuc(rootEl, true); cuonToi("vb-la-so", rootEl); return; }
      var dich = el.getAttribute("data-cuon");
      if (dich) {
        ev.preventDefault();
        dongMucLuc(rootEl, true);
        cuonToi(dich, rootEl);
      }
    };
    rootEl.addEventListener("click", rootEl.__vbClick);

    // Phím mũi tên trên thước năm xem
    if (rootEl.__vbPhim) { rootEl.removeEventListener("keydown", rootEl.__vbPhim); }
    rootEl.__vbPhim = function (ev) {
      var t = ev.target;
      if (!t || !t.hasAttribute || !t.hasAttribute("data-nam-xem")) { return; }
      if (ev.key !== "ArrowLeft" && ev.key !== "ArrowRight") { return; }
      ev.preventDefault();
      var ls = t.closest(".vb-ls");
      var nam = (so(t.getAttribute("data-nam-xem")) || 0) + (ev.key === "ArrowRight" ? 1 : -1);
      var laSo = (rootEl.__vbCtx || {}).laSo;
      if (ls && capNhatLuu(ls, nam, laSo)) {
        var moi = ls.querySelector("[data-nam-xem=\"" + nam + "\"]");
        if (moi && moi.focus) { moi.focus(); }
      }
    };
    rootEl.addEventListener("keydown", rootEl.__vbPhim);

    // Esc đóng mục lục; Tab quẩn trong mục lục khi đang mở
    if (doc && typeof doc.addEventListener === "function") {
      if (_phimToanCuc && _phimToanCuc.doc) { _phimToanCuc.doc.removeEventListener("keydown", _phimToanCuc.fn); }
      var fn = function (ev) {
        var ml = rootEl.querySelector(".vb-mucluc");
        if (!ml || !ml.classList.contains("vb-dang-mo")) { return; }
        if (ev.key === "Escape" || ev.key === "Esc") { dongMucLuc(rootEl); return; }
        if (ev.key === "Tab") {
          var f = ml.querySelectorAll("a[href],button");
          if (!f.length) { return; }
          var dau = f[0], cuoi = f[f.length - 1];
          if (ev.shiftKey && (doc.activeElement === dau || !ml.contains(doc.activeElement))) { ev.preventDefault(); cuoi.focus(); }
          else if (!ev.shiftKey && (doc.activeElement === cuoi || !ml.contains(doc.activeElement))) { ev.preventDefault(); dau.focus(); }
        }
      };
      doc.addEventListener("keydown", fn);
      _phimToanCuc = { doc: doc, fn: fn };
    }

    // Trước khi in: đóng mục lục
    if (typeof g.addEventListener === "function") {
      if (_truocIn) { g.removeEventListener("beforeprint", _truocIn); }
      _truocIn = function () { dongMucLuc(rootEl, true); };
      g.addEventListener("beforeprint", _truocIn);
    }
  };

  // Tiện ích xuất cho file khác (tùy dùng)
  VE.esc = esc;
  VE.md = md;
  VE.mdP = mdP;
  VE.phienBan = "1.0.0";
})(typeof window !== "undefined" ? window : globalThis);
