/* Thiên Bàn — app.js (UI)
 * Định tuyến hash, trang chủ, quiz, form ngày giờ sinh, màn "đang an sao",
 * thư phòng, bộ sưu tập hình mẫu. KHÔNG tự vẽ bài/lá số: chỉ gọi VE.* (SPEC §1).
 * Chạy được trong Node (require) để kiểm thử: chỉ khởi động khi có document.
 */
(function (g) {
  "use strict";
  var APP = g.APP = g.APP || {};

  /* =================================================================
     1. Tiện ích chung
     ================================================================= */

  // Đọc cấu hình an toàn (config.js có thể chưa nạp).
  function cfg(khoa, macDinh) {
    var c = g.CONFIG;
    return (c && c[khoa] !== undefined && c[khoa] !== null) ? c[khoa] : macDinh;
  }

  function namNay() { return new Date().getFullYear(); }

  // Thoát ký tự HTML.
  function esc(s) {
    if (s === null || s === undefined) { return ""; }
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Một dòng chữ: thoát HTML rồi đổi **đậm** → <strong>.
  function dong(s) {
    return esc(s).replace(/\*\*([^*]+?)\*\*/g, "<strong>$1</strong>");
  }

  // Văn bản nhiều đoạn (tách bằng dòng trống) → các thẻ <p>.
  function vanHtml(s, lop) {
    if (!s) { return ""; }
    var mo = lop ? '<p class="' + esc(lop) + '">' : "<p>";
    return String(s).split(/\n\s*\n/).map(function (d) {
      d = d.trim();
      return d ? mo + dong(d).replace(/\n/g, "<br>") + "</p>" : "";
    }).join("");
  }

  // Lấy giá trị theo đường dẫn "a.b.c" từ một gốc; thiếu thì trả mặc định.
  function lay(goc, duong, macDinh) {
    var cur = goc;
    var phan = String(duong).split(".");
    for (var i = 0; i < phan.length; i++) {
      if (cur === null || cur === undefined) { return macDinh; }
      cur = cur[phan[i]];
    }
    if (cur === undefined || cur === null || cur === "") { return macDinh; }
    return cur;
  }

  // Chữ từ nội dung ND (có chữ dự phòng nếu tệp nội dung chưa nạp).
  function nd(duong, macDinh) { return lay(g.ND, duong, macDinh); }

  function laMang(x) { return Object.prototype.toString.call(x) === "[object Array]"; }

  function soNguyen(x) {
    if (x === null || x === undefined) { return null; }
    var s = String(x).trim();
    if (!/^-?\d+$/.test(s)) { return null; }
    return parseInt(s, 10);
  }

  function hai(n) { return (n < 10 ? "0" : "") + n; }

  // Màu an toàn cho thuộc tính SVG.
  function mauAnToan(m, macDinh) {
    return (typeof m === "string" && /^#[0-9a-fA-F]{3,8}$/.test(m)) ? m : macDinh;
  }

  function taoId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  }

  /* =================================================================
     2. Lưu trữ (mọi đọc/ghi bọc try/catch — SPEC §8)
     ================================================================= */

  function khoLay(loai) {
    try { return g[loai] || null; } catch (e) { return null; }   // truy cập có thể bị chặn
  }

  function docKho(loai, khoa, macDinh) {
    try {
      var kho = khoLay(loai);
      if (!kho) { return macDinh; }
      var s = kho.getItem(khoa);
      if (s === null || s === undefined) { return macDinh; }
      var v = JSON.parse(s);
      return (v === null || v === undefined) ? macDinh : v;
    } catch (e) { return macDinh; }
  }

  function ghiKho(loai, khoa, giaTri) {
    try {
      var kho = khoLay(loai);
      if (!kho) { return false; }
      kho.setItem(khoa, JSON.stringify(giaTri));
      return true;
    } catch (e) { return false; }
  }

  function xoaKho(loai, khoa) {
    try { var kho = khoLay(loai); if (kho) { kho.removeItem(khoa); } } catch (e) { /* bỏ qua */ }
  }

  // Hồ sơ đã lập: {id, input, quiz, taoLuc, he}. Bản tạm trong bộ nhớ khi trình duyệt chặn lưu.
  var boNhoTam = {};

  function dsHoSo() {
    var ds = docKho("localStorage", cfg("khoaHoSo", "thienban.hoso"), []);
    if (!laMang(ds)) { ds = []; }
    ds = ds.filter(function (h) { return h && typeof h.id === "string" && h.input && typeof h.input === "object"; });
    Object.keys(boNhoTam).forEach(function (id) {
      if (!ds.some(function (h) { return h.id === id; })) { ds.unshift(boNhoTam[id]); }
    });
    return ds;
  }

  function luuHoSo(hs) {
    var khoa = cfg("khoaHoSo", "thienban.hoso");
    var toiDa = cfg("soHoSoToiDa", 60);
    var ds = docKho("localStorage", khoa, []);
    if (!laMang(ds)) { ds = []; }
    ds = ds.filter(function (h) { return h && h.id !== hs.id; });
    ds.unshift(hs);
    if (ds.length > toiDa) { ds = ds.slice(0, toiDa); }
    // Đầy bộ nhớ: bỏ dần hồ sơ cũ nhất rồi thử lại.
    while (ds.length) {
      if (ghiKho("localStorage", khoa, ds)) { delete boNhoTam[hs.id]; return true; }
      if (ds.length === 1) { break; }
      ds.pop();
    }
    boNhoTam[hs.id] = hs;
    return false;
  }

  function timHoSo(id) {
    if (boNhoTam[id]) { return boNhoTam[id]; }
    var ds = dsHoSo();
    for (var i = 0; i < ds.length; i++) { if (ds[i].id === id) { return ds[i]; } }
    return null;
  }

  function xoaHoSo(id) {
    var khoa = cfg("khoaHoSo", "thienban.hoso");
    var ds = docKho("localStorage", khoa, []);
    if (laMang(ds)) { ghiKho("localStorage", khoa, ds.filter(function (h) { return h && h.id !== id; })); }
    delete boNhoTam[id];
    delete boDem[id];
    delete tomTatDem[id];
  }

  /* =================================================================
     3. Nối với engine (TV, BT), bộ dựng bài (LUAN) và bộ vẽ (VE)
     ================================================================= */

  function coTV() { return !!(g.TV && typeof g.TV.lapLaSo === "function"); }
  function coBT() { return !!(g.BT && typeof g.BT.lapBatTu === "function"); }
  function coLUAN() { return !!(g.LUAN && typeof g.LUAN.dungBai === "function"); }
  function coVE(ham) { return !!(g.VE && typeof g.VE[ham] === "function"); }

  // Danh sách bộ phận còn thiếu (để báo thân thiện thay vì trang trắng).
  var TEN_BO_PHAN = {
    TV: "Bộ an sao Tử Vi (lich.js, tuvi.js)",
    BT: "Bộ dựng tứ trụ Bát Tự (battu.js)",
    LUAN: "Bộ ghép bài luận (luan.js)",
    VE: "Bộ vẽ bài và lá số (ve-bai.js)",
    ND: "Kho nội dung luận giải (thư mục nd/)"
  };

  function thieuBoPhan(can) {
    var thieu = [];
    can.forEach(function (k) {
      var co = k === "TV" ? coTV() : k === "BT" ? coBT() : k === "LUAN" ? coLUAN() :
        k === "ND" ? !!g.ND : k.indexOf("VE.") === 0 ? coVE(k.slice(3)) : true;
      var ten = TEN_BO_PHAN[k.indexOf("VE.") === 0 ? "VE" : k];
      if (!co && thieu.indexOf(ten) < 0) { thieu.push(ten); }
    });
    return thieu;
  }

  // Chuẩn hóa input trước khi đưa cho engine (SPEC §4.2).
  function chuanInput(inp, namXem) {
    inp = inp || {};
    return {
      ten: typeof inp.ten === "string" ? inp.ten : "",
      gioiTinh: inp.gioiTinh === "nu" ? "nu" : "nam",
      lich: inp.lich === "am" ? "am" : "duong",
      ngay: inp.ngay, thang: inp.thang, nam: inp.nam,
      nhuan: !!inp.nhuan,
      gio: (inp.gio === null || inp.gio === undefined) ? null : inp.gio,
      phut: (inp.phut === null || inp.phut === undefined) ? null : inp.phut,
      gioChi: (inp.gioChi === null || inp.gioChi === undefined) ? null : inp.gioChi,
      khongRoGio: !!inp.khongRoGio,
      namXem: namXem || cfg("namXemMacDinh", namNay())
    };
  }

  // Bộ đệm kết quả dựng trong phiên (chuyển qua lại bài ↔ lá số không phải dựng lại).
  var boDem = {};
  var tomTatDem = {};

  // Dựng lại toàn bộ từ hồ sơ: lá số → tứ trụ → bài (bài có thể null nếu thiếu LUAN).
  function dungTuHoSo(hs) {
    if (boDem[hs.id]) { return boDem[hs.id]; }
    var namXem = cfg("namXemMacDinh", namNay());
    var input = chuanInput(hs.input, namXem);
    var laSo = g.TV.lapLaSo(input);
    var batTu = null;
    if (coBT()) {
      try { batTu = g.BT.lapBatTu(input); } catch (e) { batTu = null; }
    }
    var bai = null;
    if (coLUAN()) {
      bai = g.LUAN.dungBai(laSo, batTu, hs.quiz || null, { namXem: namXem, he: hs.he || "tuvi", ten: input.ten });
    }
    var kq = { laSo: laSo, batTu: batTu, bai: bai, namXem: namXem };
    boDem[hs.id] = kq;
    return kq;
  }

  /* =================================================================
     4. Hình vẽ SVG tự làm (vòng can chi, con dấu, huy hiệu)
     ================================================================= */

  var CHI_TEN = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
  var CAN_TEN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
  var KHUNG_GIO = ["23h – 1h", "1h – 3h", "3h – 5h", "5h – 7h", "7h – 9h", "9h – 11h",
    "11h – 13h", "13h – 15h", "15h – 17h", "17h – 19h", "19h – 21h", "21h – 23h"];

  function diem(r, doGoc) {
    var a = doGoc * Math.PI / 180;
    return { x: +(200 + r * Math.sin(a)).toFixed(2), y: +(200 - r * Math.cos(a)).toFixed(2) };
  }

  // Vòng 12 chi (ngoài) + 10 can (trong) + 14 chấm sao ở lõi.
  function vongSvg(lop) {
    var s = '<svg class="tb-vong ' + (lop || "") + '" viewBox="0 0 400 400" aria-hidden="true" focusable="false">';
    s += '<g class="tb-vong-ngoai">';
    s += '<circle class="tb-vong-net" cx="200" cy="200" r="197" stroke-width="1.4"/>';
    s += '<circle class="tb-vong-net" cx="200" cy="200" r="190" stroke-width=".6"/>';
    s += '<circle class="tb-vong-net" cx="200" cy="200" r="164" stroke-width="1"/>';
    for (var i = 0; i < 12; i++) {
      var p = diem(177, i * 30);
      s += '<text class="tb-vong-chi" x="' + p.x + '" y="' + p.y + '" text-anchor="middle" dominant-baseline="central" transform="rotate(' + (i * 30) + " " + p.x + " " + p.y + ')">' + CHI_TEN[i] + "</text>";
      var a1 = diem(164, i * 30 + 15), a2 = diem(190, i * 30 + 15);
      s += '<line class="tb-vong-net" x1="' + a1.x + '" y1="' + a1.y + '" x2="' + a2.x + '" y2="' + a2.y + '" stroke-width=".8"/>';
    }
    s += "</g>";
    s += '<g class="tb-vong-trong">';
    s += '<circle class="tb-vong-net" cx="200" cy="200" r="150" stroke-width=".8" stroke-dasharray="2 4"/>';
    s += '<circle class="tb-vong-net" cx="200" cy="200" r="116" stroke-width="1"/>';
    for (var j = 0; j < 10; j++) {
      var q = diem(133, j * 36);
      s += '<text class="tb-vong-can" x="' + q.x + '" y="' + q.y + '" text-anchor="middle" dominant-baseline="central" transform="rotate(' + (j * 36) + " " + q.x + " " + q.y + ')">' + CAN_TEN[j] + "</text>";
      var b1 = diem(116, j * 36 + 18), b2 = diem(150, j * 36 + 18);
      s += '<line class="tb-vong-net" x1="' + b1.x + '" y1="' + b1.y + '" x2="' + b2.x + '" y2="' + b2.y + '" stroke-width=".6"/>';
    }
    s += "</g>";
    // 14 chấm tượng trưng 14 chính tinh, xếp lệch nhẹ cho tự nhiên.
    s += '<circle class="tb-vong-net" cx="200" cy="200" r="58" stroke-width=".8"/>';
    for (var k = 0; k < 14; k++) {
      var r = 76 + (k % 3) * 11;
      var c = diem(r, k * (360 / 14) + (k % 2 ? 7 : -5));
      s += '<circle class="tb-vong-sao" cx="' + c.x + '" cy="' + c.y + '" r="' + (k % 4 === 0 ? 4 : 3) + '" style="animation-delay:' + (k * 0.2).toFixed(1) + 's"/>';
    }
    s += "</svg>";
    return s;
  }

  // Con dấu son nhỏ (logo).
  function conDau(lop) {
    return '<svg class="' + (lop || "tb-logo-dau") + '" viewBox="0 0 64 64" aria-hidden="true" focusable="false">' +
      '<rect x="3" y="3" width="58" height="58" rx="10" fill="#9A3526"/>' +
      '<rect x="9" y="9" width="46" height="46" rx="6" fill="none" stroke="#FBF7EC" stroke-width="2.6"/>' +
      '<circle cx="32" cy="32" r="12" fill="none" stroke="#FBF7EC" stroke-width="2.6"/>' +
      '<circle cx="32" cy="32" r="3.2" fill="#FBF7EC"/>' +
      '<path d="M32 9v8M32 47v8M9 32h8M47 32h8" stroke="#FBF7EC" stroke-width="2.2"/>' +
      "</svg>";
  }

  // Huy hiệu hình mẫu từ kyTu + mau.
  function huyHieu(cd, lop) {
    var mau = mauAnToan(cd && cd.mau, "#9A3526");
    var ky = String((cd && cd.kyTu) || "命").slice(0, 3);
    var co = ky.length > 1 ? 19 : 28;
    return '<svg class="' + (lop || "tb-cd-huy") + '" viewBox="0 0 64 64" aria-hidden="true" focusable="false">' +
      '<circle cx="32" cy="32" r="31" fill="' + mau + '"/>' +
      '<circle cx="32" cy="32" r="26" fill="none" stroke="#FBF7EC" stroke-opacity=".8" stroke-width="1.2" stroke-dasharray="2.2 2.6"/>' +
      '<text x="32" y="33" text-anchor="middle" dominant-baseline="central" fill="#FBF7EC" font-size="' + co + '">' + esc(ky) + "</text>" +
      "</svg>";
  }

  var BIEU_TUONG_KHOA = '<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><rect x="4" y="9" width="12" height="9" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M7 9V6.5a3 3 0 0 1 6 0V9" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';

  /* =================================================================
     5. Khung trang: chủ đề màu, đầu trang, chân trang
     ================================================================= */

  var elApp = null, elDau = null, elChan = null;
  var donDep = [];            // việc dọn (hẹn giờ…) trước khi vẽ trang mới

  function chayDonDep() {
    while (donDep.length) {
      try { donDep.pop()(); } catch (e) { /* bỏ qua */ }
    }
  }

  function henGio(fn, ms) {
    var id = setTimeout(fn, ms);
    donDep.push(function () { clearTimeout(id); });
    return id;
  }

  function datChuDe(t) {
    var html = document.documentElement;
    html.setAttribute("data-theme", t);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) { meta.setAttribute("content", t === "a" ? "#1E1814" : "#E8DCC1"); }
  }

  var DIEU_HUONG = [
    { href: "#/lap-la-so", chu: "Lập lá số", ma: "lap-la-so" },
    { href: "#/chan-dung", chu: "Hình mẫu", ma: "chan-dung" },
    { href: "#/thu-phong", chu: "Thư phòng", ma: "thu-phong" },
    { href: "#/quiz", chu: "Trả lời vài câu", ma: "quiz", nut: true }
  ];

  // Đầu trang giấy (bộ b).
  function dauTrangB(maHienTai) {
    var brand = esc(cfg("brand", "Thiên Bàn"));
    var li = DIEU_HUONG.map(function (d) {
      var hien = d.ma === maHienTai ? ' aria-current="page"' : "";
      return '<li' + (d.nut ? ' class="tb-dieu-huong-nut"' : "") + '><a href="' + d.href + '"' + hien + ">" + esc(d.chu) + "</a></li>";
    }).join("");
    return '<div class="tb-khung"><div class="tb-dau">' +
      '<a class="tb-logo" href="#/" aria-label="' + brand + ' — về trang chủ">' + conDau() +
      '<span><span class="tb-logo-chu">' + brand + '</span><span class="tb-logo-phu">' + esc(cfg("tagline", "Tử Vi · Bát Tự · Hai hệ")) + "</span></span></a>" +
      '<nav class="tb-dieu-huong" aria-label="Điều hướng chính">' +
      '<button type="button" class="tb-nut-menu" aria-expanded="false" aria-controls="tb-ds-dieu-huong"><span class="tb-nut-menu-vach" aria-hidden="true"></span><span>Menu</span></button>' +
      '<ul class="tb-dieu-huong-ds" id="tb-ds-dieu-huong">' + li + "</ul></nav>" +
      "</div></div>";
  }

  // Đầu trang tối của quiz (bộ a).
  function dauTrangA() {
    return '<div class="tb-q-dau"><div class="tb-q-dau-trong">' +
      '<a class="tb-q-logo" href="#/">' + conDau() + "<span>" + esc(cfg("brand", "Thiên Bàn")) + "</span></a>" +
      '<a class="tb-q-thu-phong" href="#/thu-phong">Thư phòng</a>' +
      "</div></div>";
  }

  function veDau(kieu, ma) {
    if (!elDau) { return; }
    elDau.innerHTML = kieu === "a" ? dauTrangA() : kieu === "b" ? dauTrangB(ma) : "";
    var nut = elDau.querySelector(".tb-nut-menu");
    var ds = elDau.querySelector(".tb-dieu-huong-ds");
    if (nut && ds) {
      nut.addEventListener("click", function () {
        var mo = nut.getAttribute("aria-expanded") !== "true";
        nut.setAttribute("aria-expanded", mo ? "true" : "false");
        ds.classList.toggle("tb-mo", mo);
      });
      ds.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
          nut.setAttribute("aria-expanded", "false");
          ds.classList.remove("tb-mo");
          nut.focus();
        }
      });
    }
  }

  function veChan(hien) {
    if (!elChan) { return; }
    if (!hien) { elChan.innerHTML = ""; return; }
    var brand = esc(cfg("brand", "Thiên Bàn"));
    var chu = nd("trang.home.chanTrang", brand + " — nội dung để tham khảo và suy ngẫm. Mọi lá số được tính và lưu ngay trong trình duyệt của bạn.");
    elChan.innerHTML = '<div class="tb-chan"><div class="tb-khung">' +
      '<div class="tb-chan-trong">' +
      '<div class="tb-chan-thuong-hieu"><a class="tb-logo" href="#/">' + conDau() + '<span class="tb-logo-chu">' + brand + "</span></a>" +
      '<p class="tb-chan-chu">' + dong(chu) + "</p></div>" +
      '<nav aria-label="Liên kết chân trang"><ul class="tb-chan-ds">' +
      '<li><a href="#/lap-la-so">Lập lá số Tử Vi</a></li>' +
      '<li><a href="#/lap-la-so?he=battu">Xem Tứ Trụ Bát Tự</a></li>' +
      '<li><a href="#/quiz">Trả lời vài câu hỏi</a></li>' +
      '<li><a href="#/chan-dung">Bộ sưu tập hình mẫu</a></li>' +
      '<li><a href="#/thu-phong">Thư phòng</a></li>' +
      '<li><a href="#/">Trang chủ</a></li>' +
      "</ul></nav></div>" +
      '<div class="tb-chan-day"><span>© ' + namNay() + " " + brand + " · " + esc(cfg("tagline", "Tử Vi · Bát Tự · Hai hệ")) + "</span>" +
      "<span>Không máy chủ, không tài khoản, không email.</span></div>" +
      "</div></div>";
  }

  // Ghi nội dung chính, đặt tiêu đề tab, đưa về đầu trang, chuyển tiêu điểm.
  function veTrang(html, tieuDe, oTieuDiem) {
    elApp.innerHTML = html;
    document.title = tieuDe ? tieuDe + " — " + cfg("brand", "Thiên Bàn") : cfg("brand", "Thiên Bàn") + " — Tử Vi & Bát Tự";
    try { g.scrollTo(0, 0); } catch (e) { /* bỏ qua */ }
    var dich = oTieuDiem ? elApp.querySelector(oTieuDiem) : null;
    if (!dich) { dich = elApp; }
    if (dich !== elApp && !dich.hasAttribute("tabindex")) { dich.setAttribute("tabindex", "-1"); }
    try { dich.focus({ preventScroll: true }); } catch (e2) { try { dich.focus(); } catch (e3) { /* bỏ qua */ } }
  }

  /* ---------- Thông báo thân thiện ---------- */
  function baoHtml(o) {
    var s = '<div class="tb-khung"><section class="tb-bao" role="' + (o.vaiTro || "alert") + '">';
    if (o.nhan) { s += '<span class="tb-nhan">' + esc(o.nhan) + "</span>"; }
    s += '<h1 class="tb-bao-tieu-de">' + esc(o.tieuDe) + "</h1>";
    if (o.van) { s += vanHtml(o.van); }
    if (o.ds && o.ds.length) { s += "<ul>" + o.ds.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>"; }
    if (o.ky) { s += '<p class="tb-bao-ky">' + esc(o.ky) + "</p>"; }
    s += '<div class="tb-bao-nut">' + (o.nut || "") + "</div></section></div>";
    return s;
  }

  var NUT_TAI_LAI = '<button type="button" class="tb-nut tb-nut--chinh" data-tb-tai-lai>Tải lại trang</button>';
  var NUT_VE_CHU = '<a class="tb-nut tb-nut--phu" href="#/">Về trang chủ</a>';

  function ganNutTaiLai() {
    var nut = elApp.querySelector("[data-tb-tai-lai]");
    if (nut) { nut.addEventListener("click", function () { try { g.location.reload(); } catch (e) { /* bỏ qua */ } }); }
  }

  function veBaoThieu(thieu, tieuDeTab) {
    veTrang(baoHtml({
      nhan: "CHƯA SẴN SÀNG",
      tieuDe: "Một phần của Thiên Bàn chưa nạp được",
      van: "Trang vẫn mở bình thường, nhưng để làm việc này cần đủ các bộ phận dưới đây. Thường chỉ cần tải lại trang là xong. Nếu vẫn vậy, có thể một tệp trong thư mục assets/js đang thiếu hoặc bị lỗi; lá số bạn đã lập vẫn được giữ nguyên trong thư phòng.",
      ds: thieu,
      nut: NUT_TAI_LAI + NUT_VE_CHU
    }), tieuDeTab || "Chưa sẵn sàng", ".tb-bao-tieu-de");
    ganNutTaiLai();
  }

  function veBaoLoi(e, tieuDeTab) {
    if (g.console && g.console.error) { g.console.error("[Thiên Bàn]", e); }
    veTrang(baoHtml({
      nhan: "CÓ CHỖ VƯỚNG",
      tieuDe: "Trang này chưa dựng xong được",
      van: "Có một bước tính toán bị vướng giữa chừng. Dữ liệu của bạn không mất: hãy thử tải lại trang, hoặc mở lại lá số từ thư phòng. Nếu lỗi lặp lại, dòng kỹ thuật bên dưới sẽ giúp người sửa lỗi tìm ra nguyên nhân.",
      ky: e && e.message ? e.message : String(e),
      nut: NUT_TAI_LAI + '<a class="tb-nut tb-nut--phu" href="#/thu-phong">Mở thư phòng</a>'
    }), tieuDeTab || "Có chỗ vướng", ".tb-bao-tieu-de");
    ganNutTaiLai();
  }

  /* =================================================================
     6. Định tuyến hash
     ================================================================= */

  var tuyenHienTai = null;
  var daVeLanDau = false;

  function phanTichHash(hash) {
    var h = String(hash || "").replace(/^#/, "");
    if (h === "" || h === "/") { return { duong: "/", truyVan: {}, chuoi: "/" }; }
    if (h.charAt(0) !== "/") { return null; }          // neo trong trang (vd. #muc-12), không phải tuyến
    var i = h.indexOf("?");
    var duong = i >= 0 ? h.slice(0, i) : h;
    var tv = {};
    if (i >= 0) {
      h.slice(i + 1).split("&").forEach(function (cap) {
        if (!cap) { return; }
        var j = cap.indexOf("=");
        var k = j >= 0 ? cap.slice(0, j) : cap;
        var v = j >= 0 ? cap.slice(j + 1) : "";
        try { tv[decodeURIComponent(k)] = decodeURIComponent(v); } catch (e) { tv[k] = v; }
      });
    }
    if (duong.length > 1) { duong = duong.replace(/\/+$/, ""); }
    return { duong: duong, truyVan: tv, chuoi: h };
  }

  var BANG_TUYEN = [
    { mau: /^\/$/, ham: function (m, tv) { trangChu(tv); } },
    { mau: /^\/quiz$/, ham: function (m, tv) { trangQuiz(tv); } },
    { mau: /^\/lap-la-so$/, ham: function (m, tv) { trangLapLaSo(tv); } },
    { mau: /^\/bai\/([^\/]+)$/, ham: function (m) { trangBai(giaiMa(m[1])); } },
    { mau: /^\/la-so\/([^\/]+)$/, ham: function (m) { trangLaSo(giaiMa(m[1])); } },
    { mau: /^\/thu-phong$/, ham: function () { trangThuPhong(); } },
    { mau: /^\/chan-dung$/, ham: function (m, tv) { trangChanDung(tv); } },
    { mau: /^\/chan-dung\/([^\/]+)$/, ham: function (m) { trangChanDungMot(giaiMa(m[1])); } }
  ];

  function giaiMa(s) { try { return decodeURIComponent(s); } catch (e) { return s; } }

  function dinhTuyen(batBuoc) {
    var r = phanTichHash(g.location.hash);
    if (!r) {
      if (daVeLanDau) { return; }                 // để trình duyệt tự cuộn tới neo
      r = { duong: "/", truyVan: {}, chuoi: "/" };
    }
    if (!batBuoc && r.chuoi === tuyenHienTai) { return; }
    tuyenHienTai = r.chuoi;
    daVeLanDau = true;
    chayDonDep();
    for (var i = 0; i < BANG_TUYEN.length; i++) {
      var m = r.duong.match(BANG_TUYEN[i].mau);
      if (m) {
        try { BANG_TUYEN[i].ham(m, r.truyVan); } catch (e) { datChuDe("b"); veDau("b", ""); veChan(true); veBaoLoi(e); }
        return;
      }
    }
    trangKhongCo();
  }

  function denTuyen(hash) {
    if (g.location.hash === hash) { dinhTuyen(true); } else { g.location.hash = hash; }
  }

  function trangKhongCo() {
    datChuDe("b"); veDau("b", ""); veChan(true);
    veTrang(baoHtml({
      vaiTro: "region",
      nhan: "LẠC LỐI MỘT CHÚT",
      tieuDe: "Không tìm thấy trang này",
      van: "Đường dẫn có thể đã gõ nhầm, hoặc lá số từng ở đây đã bị xóa khỏi thư phòng. Bạn có thể quay về trang chủ hoặc lập một lá số mới.",
      nut: '<a class="tb-nut tb-nut--chinh" href="#/lap-la-so">Lập lá số</a>' + NUT_VE_CHU
    }), "Không tìm thấy", ".tb-bao-tieu-de");
  }

  /* =================================================================
     7. Trang chủ (bộ b — "sách cổ")
     ================================================================= */

  // Chữ dự phòng khi nd/quiz-trang.js chưa nạp (tự viết, ngắn gọn).
  var HOME_DU_PHONG = {
    heroNhan: "TỬ VI · BÁT TỰ · HAI HỆ",
    heroTieuDe: "Một lá số là tấm bản đồ, còn con đường vẫn do bạn bước.",
    heroChu: "Nhập ngày giờ sinh để an sao Tử Vi, dựng tứ trụ Bát Tự và nhận một bài đọc bảy phần về cốt cách, nghề, tiền, tình duyên, sức khỏe và các chặng vận.",
    nutChinh: "Lập lá số của bạn",
    nutPhu: "Trả lời vài câu trước",
    sachNhan: "QUYỂN CỦA RIÊNG BẠN",
    sachTieuDe: "Một Đời Người Trên Một Lá Số",
    sachPhu: "Bảy phần · lá số mười hai cung",
    canGi: {
      tieuDe: "Hôm nay bạn cần gì?",
      the: [
        { nhan: "BẮT ĐẦU NHẸ", tieuDe: "Trả lời vài câu hỏi", moTa: "Vài câu ngắn để bài đọc nói đúng điều bạn đang bận lòng.", link: "#/quiz" },
        { nhan: "TỬ VI", tieuDe: "Lập lá số Tử Vi", moTa: "Mười hai cung, chính tinh, phụ tinh và các chặng đại vận.", link: "#/lap-la-so" },
        { nhan: "BÁT TỰ", tieuDe: "Xem Tứ Trụ Bát Tự", moTa: "Bốn trụ can chi và cán cân ngũ hành của bạn.", link: "#/lap-la-so?he=battu" }
      ]
    },
    chanDung: { nhan: "BỘ SƯU TẬP HÌNH MẪU", tieuDe: "Những gương mặt trong hai hệ", phu: "Mỗi hình mẫu là một cách đứng giữa đời, có chỗ mạnh và chỗ cần giữ riêng." },
    thienDiaNhan: {
      nhan: "THIÊN · ĐỊA · NHÂN",
      tieuDe: "Lá số chỉ kể một phần câu chuyện",
      van: "Thời trời cho, thế đất đỡ, còn sức người thì tự mình vun. Lá số ghi lại phần trời; hai phần còn lại nằm trong tay bạn.",
      cot: [
        { chu: "Thiên", nhan: "hạt giống", moTa: "Ngày giờ sinh và các sao trên lá số." },
        { chu: "Địa", nhan: "thửa đất", moTa: "Gia đình, nơi chốn, thời thế." },
        { chu: "Nhân", nhan: "bàn tay vun", moTa: "Lựa chọn và thói quen mỗi ngày." }
      ]
    },
    hoiDap: [
      { hoi: "Dữ liệu của tôi nằm ở đâu?", dap: "Chỉ trong trình duyệt bạn đang dùng. Không có máy chủ nào nhận ngày sinh của bạn." }
    ]
  };

  var HAN_TDN = { "Thiên": "天", "Địa": "地", "Nhân": "人" };

  // Chỉ nhận liên kết nội bộ dạng "#/…".
  function lienKetNoiBo(s, macDinh) {
    return (typeof s === "string" && /^#\/[\w\-\/?=&.%]*$/.test(s)) ? s : macDinh;
  }

  // Tách tiêu đề ở dấu phẩy đầu: vế sau in nghiêng màu son.
  function tieuDeHero(s) {
    var i = s.indexOf(", ");
    if (i > 12 && i < s.length - 10) {
      return dong(s.slice(0, i + 1)) + " <em>" + dong(s.slice(i + 2)) + "</em>";
    }
    return dong(s);
  }

  // Sách mở dựng bằng CSS: trang trái là lá số thu nhỏ, trang phải là bìa lót.
  function sachMoHtml(h) {
    var o = "";
    for (var i = 0; i < 12; i++) {
      o += '<span class="tb-sach-o' + (i === 6 ? " tb-sach-o--menh" : "") + '"></span>';
    }
    return '<div class="tb-sach">' +
      '<div class="tb-sach-bia-sau"></div>' +
      '<div class="tb-sach-trang tb-sach-trai"><div class="tb-sach-luoi"><span class="tb-sach-giua">命</span>' + o + "</div>" +
      '<div class="tb-sach-dong"></div></div>' +
      '<div class="tb-sach-trang tb-sach-phai"><div class="tb-sach-vien">' +
      '<span class="tb-sach-nhan">' + esc(h.sachNhan) + "</span>" +
      '<span class="tb-sach-tieu-de">' + esc(h.sachTieuDe) + "</span>" +
      '<span class="tb-hoa-van"><span></span></span>' +
      '<span class="tb-sach-ten">Tên của bạn</span>' +
      '<span class="tb-sach-phu">' + esc(h.sachPhu) + "</span>" +
      conDau("tb-sach-dau") +
      "</div></div></div>";
  }

  function trangChu() {
    datChuDe("b"); veDau("b", "trang-chu"); veChan(true);
    var h = {};
    var goc = nd("trang.home", {});
    Object.keys(HOME_DU_PHONG).forEach(function (k) {
      var v = goc[k];
      h[k] = (v === undefined || v === null || v === "") ? HOME_DU_PHONG[k] : v;
    });
    if (!h.sachTieuDe) { h.sachTieuDe = cfg("tieuDeBai", HOME_DU_PHONG.sachTieuDe); }

    var s = '<div class="tb-trang-chu">';

    /* Hero */
    s += '<section class="tb-hero" aria-labelledby="tb-hero-td"><div class="tb-khung tb-hero-luoi">' +
      '<div class="tb-hero-chu">' +
      (typeof goc.uuDai === "string" && goc.uuDai ? '<span class="tb-uu-dai">' + dong(goc.uuDai) + "</span>" : "") +
      '<span class="tb-nhan">' + esc(h.heroNhan) + "</span>" +
      '<h1 class="tb-hero-tieu-de" id="tb-hero-td">' + tieuDeHero(String(h.heroTieuDe)) + "</h1>" +
      '<p class="tb-hero-doan">' + dong(h.heroChu) + "</p>" +
      '<div class="tb-hero-nut">' +
      '<a class="tb-nut tb-nut--chinh" href="#/lap-la-so">' + esc(h.nutChinh) + ' <span class="tb-mui-ten" aria-hidden="true">→</span></a>' +
      '<a class="tb-nut tb-nut--phu" href="#/quiz">' + esc(h.nutPhu) + "</a>" +
      "</div>" +
      '<ul class="tb-hero-diem"><li>Tính ngay trên trình duyệt</li><li>Không cần email hay tài khoản</li><li>Bảy phần, tám mươi mốt mục</li></ul>' +
      "</div>" +
      '<div class="tb-hero-hinh" aria-hidden="true"><div class="tb-vong-nen">' + vongSvg() + "</div>" + sachMoHtml(h) + "</div>" +
      "</div></section>";

    /* Hôm nay bạn cần gì */
    var the = laMang(h.canGi.the) ? h.canGi.the : HOME_DU_PHONG.canGi.the;
    s += '<section class="tb-muc" aria-labelledby="tb-can-gi-td"><div class="tb-khung">' +
      '<div class="tb-muc-dau"><span class="tb-nhan">LỐI VÀO</span>' +
      '<h2 class="tb-muc-tieu-de" id="tb-can-gi-td">' + esc(h.canGi.tieuDe || HOME_DU_PHONG.canGi.tieuDe) + "</h2></div>" +
      '<div class="tb-luoi-the">' +
      the.map(function (t, i) {
        return '<a class="tb-the-can" href="' + esc(lienKetNoiBo(t.link, "#/lap-la-so")) + '">' +
          '<span class="tb-the-can-so" aria-hidden="true">' + hai(i + 1) + "</span>" +
          '<span class="tb-nhan">' + esc(t.nhan) + "</span>" +
          '<h3 class="tb-the-can-tieu-de">' + esc(t.tieuDe) + "</h3>" +
          '<p class="tb-the-can-mo-ta">' + dong(t.moTa) + "</p>" +
          '<span class="tb-the-can-di" aria-hidden="true">Bắt đầu <span class="tb-mui-ten">→</span></span>' +
          "</a>";
      }).join("") +
      "</div></div></section>";

    /* Dải hình mẫu */
    s += dai_ChanDungHtml(h.chanDung);

    /* Thiên – Địa – Nhân */
    var tdn = h.thienDiaNhan;
    var cot = laMang(tdn.cot) ? tdn.cot : HOME_DU_PHONG.thienDiaNhan.cot;
    s += '<section class="tb-muc" aria-labelledby="tb-tdn-td"><div class="tb-khung"><div class="tb-tdn">' +
      '<div class="tb-tdn-chu"><span class="tb-nhan">' + esc(tdn.nhan) + "</span>" +
      '<h2 class="tb-muc-tieu-de" id="tb-tdn-td">' + esc(tdn.tieuDe) + "</h2>" + vanHtml(tdn.van, "tb-doan") + "</div>" +
      '<ul class="tb-tdn-cot">' +
      cot.map(function (c) {
        return '<li class="tb-tdn-o"><span class="tb-tdn-han" aria-hidden="true">' + esc(HAN_TDN[c.chu] || "·") + "</span>" +
          '<span class="tb-tdn-ten">' + esc(c.chu) + "</span>" +
          '<span class="tb-tdn-nhan">' + esc(c.nhan) + "</span>" +
          (c.moTa ? '<p class="tb-tdn-mo-ta">' + dong(c.moTa) + "</p>" : "") + "</li>";
      }).join("") +
      "</ul></div></div></section>";

    /* Hỏi đáp */
    var hd = laMang(h.hoiDap) ? h.hoiDap : HOME_DU_PHONG.hoiDap;
    s += '<section class="tb-muc" aria-labelledby="tb-hd-td"><div class="tb-khung tb-hoi-dap">' +
      '<div class="tb-muc-dau"><span class="tb-nhan">HỎI ĐÁP</span>' +
      '<h2 class="tb-muc-tieu-de" id="tb-hd-td">Những điều hay được hỏi</h2>' +
      '<p class="tb-muc-phu">Trước khi lập lá số, có lẽ bạn cũng đang băn khoăn vài điều dưới đây.</p>' +
      '<p><a class="tb-nut tb-nut--nhat tb-nut--nho" href="#/lap-la-so">Lập lá số ngay</a></p></div>' +
      '<div class="tb-hoi-ds">' +
      hd.map(function (x) {
        return '<details class="tb-hoi"><summary>' + esc(x.hoi) + '</summary><div class="tb-hoi-noi">' + vanHtml(x.dap) + "</div></details>";
      }).join("") +
      "</div></div></section>";

    s += "</div>";
    veTrang(s, "", null);
    ganDai();
  }

  /* =================================================================
     8. Hình mẫu (chân dung): dải trang chủ, lưới 50 thẻ, trang riêng
     ================================================================= */

  function dsChanDung() {
    var ds = nd("chanDung", []);
    if (!laMang(ds)) { return []; }
    return ds.filter(function (cd) { return cd && typeof cd.key === "string" && cd.ten; });
  }

  function linkChanDung(cd) { return "#/chan-dung/" + encodeURIComponent(cd.key); }

  // Thẻ gọn tự vẽ (dùng ở lưới, và ở dải khi VE chưa có).
  function theGon(cd, capTieuDe) {
    var h = capTieuDe || "h3";
    return '<a class="tb-cd-the" href="' + linkChanDung(cd) + '">' +
      '<div class="tb-cd-dau">' + huyHieu(cd) + "<div>" +
      '<span class="tb-cd-he">' + esc(cd.he || "") + "</span>" +
      "<" + h + ' class="tb-cd-ten">' + esc(cd.ten) + "</" + h + ">" +
      "</div></div>" +
      (cd.phu ? '<p class="tb-cd-phu">' + dong(cd.phu) + "</p>" : "") +
      '<span class="tb-cd-xem" aria-hidden="true">Xem chi tiết <span class="tb-mui-ten">→</span></span>' +
      "</a>";
  }

  // Thẻ của VE nếu có (gon = bản rút gọn cho dải cuộn), lỗi thì trả null để dùng thẻ tự vẽ.
  function theVE(cd, gon) {
    if (!coVE("chanDungTheHtml")) { return null; }
    try {
      var nhan = "HÌNH MẪU " + String(cd.he || "").toUpperCase();
      var html = g.VE.chanDungTheHtml(cd, { gon: !!gon, kicker: nhan.trim() });
      return (typeof html === "string" && html) ? html : null;
    } catch (e) { return null; }
  }

  // Chọn một dải đa dạng: xen kẽ hai hình mẫu Tử Vi với một hình mẫu Bát Tự.
  function chonDai(ds, n) {
    var tv = ds.filter(function (x) { return x.he !== "Bát Tự"; });
    var bt = ds.filter(function (x) { return x.he === "Bát Tự"; });
    var chanTV = tv.filter(function (x, i) { return i % 2 === 0; }).concat(tv.filter(function (x, i) { return i % 2 === 1; }));
    var chanBT = bt.filter(function (x, i) { return i % 2 === 0; }).concat(bt.filter(function (x, i) { return i % 2 === 1; }));
    var kq = [], a = 0, b = 0;
    while (kq.length < n && (a < chanTV.length || b < chanBT.length)) {
      if (a < chanTV.length) { kq.push(chanTV[a++]); }
      if (kq.length < n && a < chanTV.length) { kq.push(chanTV[a++]); }
      if (kq.length < n && b < chanBT.length) { kq.push(chanBT[b++]); }
    }
    return kq;
  }

  function dai_ChanDungHtml(chu) {
    chu = chu || HOME_DU_PHONG.chanDung;
    var ds = dsChanDung();
    var s = '<section class="tb-muc" aria-labelledby="tb-cd-td"><div class="tb-khung">' +
      '<div class="tb-muc-dau"><span class="tb-nhan">' + esc(chu.nhan || HOME_DU_PHONG.chanDung.nhan) + "</span>" +
      '<h2 class="tb-muc-tieu-de" id="tb-cd-td">' + esc(chu.tieuDe || HOME_DU_PHONG.chanDung.tieuDe) + "</h2>" +
      (chu.phu ? '<p class="tb-muc-phu">' + dong(chu.phu) + "</p>" : "") + "</div>";
    if (!ds.length) {
      s += '<p class="tb-phu">Bộ sưu tập đang được soạn và sẽ hiện ở đây khi tệp nội dung hình mẫu nạp xong.</p>';
      return s + "</div></section>";
    }
    var chon = chonDai(ds, cfg("soChanDungTrangChu", 12));
    s += '<div class="tb-dai-khung"><ul class="tb-dai" id="tb-dai" tabindex="0" aria-label="Một số hình mẫu, cuộn ngang để xem thêm">' +
      chon.map(function (cd) {
        var ve = theVE(cd, true);
        if (ve) {
          return '<li class="tb-dai-o"><div>' + ve + '</div><a class="tb-cd-xem" href="' + linkChanDung(cd) + '">Xem kỹ ' + esc(cd.ten) + ' <span class="tb-mui-ten" aria-hidden="true">→</span></a></li>';
        }
        return '<li class="tb-dai-o">' + theGon(cd) + "</li>";
      }).join("") +
      "</ul>" +
      '<div class="tb-dai-dieu">' +
      '<div class="tb-dai-nut"><button type="button" class="tb-nut-tron" data-tb-dai="-1" aria-label="Cuộn về trước">←</button>' +
      '<button type="button" class="tb-nut-tron" data-tb-dai="1" aria-label="Cuộn tới sau">→</button></div>' +
      '<a class="tb-nut tb-nut--nhat tb-nut--nho" href="#/chan-dung">Xem đủ ' + ds.length + " hình mẫu</a>" +
      "</div></div>";
    return s + "</div></section>";
  }

  function ganDai() {
    var dai = elApp.querySelector("#tb-dai");
    if (!dai) { return; }
    Array.prototype.forEach.call(elApp.querySelectorAll("[data-tb-dai]"), function (nut) {
      nut.addEventListener("click", function () {
        var huong = parseInt(nut.getAttribute("data-tb-dai"), 10) || 1;
        var buoc = Math.max(240, dai.clientWidth * 0.8) * huong;
        try { dai.scrollBy({ left: buoc, behavior: "smooth" }); } catch (e) { dai.scrollLeft += buoc; }
      });
    });
  }

  var LOC_HE = { tuvi: "Tử Vi", battu: "Bát Tự" };

  function trangChanDung(tv) {
    datChuDe("b"); veDau("b", "chan-dung"); veChan(true);
    var chu = nd("trang.home.chanDung", HOME_DU_PHONG.chanDung);
    var ds = dsChanDung();
    var dau = '<div class="tb-khung"><header class="tb-trang-dau">' +
      '<span class="tb-nhan">' + esc(chu.nhan || "BỘ SƯU TẬP HÌNH MẪU") + "</span>" +
      '<h1 class="tb-trang-tieu-de">' + esc(chu.tieuDe || "Bộ sưu tập hình mẫu") + "</h1>" +
      (chu.phu ? '<p class="tb-muc-phu">' + dong(chu.phu) + "</p>" : "") + "</header>";
    if (!ds.length) {
      veTrang(dau + "</div>" + baoHtml({
        vaiTro: "status", nhan: "ĐANG SOẠN",
        tieuDe: "Bộ sưu tập chưa nạp được",
        van: "Tệp nội dung hình mẫu chưa có mặt hoặc chưa nạp xong. Bạn vẫn có thể lập lá số; khi bộ sưu tập sẵn sàng, hình mẫu của bạn sẽ hiện trong bài đọc.",
        nut: '<a class="tb-nut tb-nut--chinh" href="#/lap-la-so">Lập lá số</a>' + NUT_VE_CHU
      }), "Hình mẫu", "h1");
      return;
    }
    var loc = LOC_HE[tv && tv.he] || "";
    var dsLoc = loc ? ds.filter(function (x) { return x.he === loc; }) : ds;
    var dem = function (he) { return ds.filter(function (x) { return x.he === he; }).length; };
    var nutLoc = [
      { href: "#/chan-dung", chu: "Tất cả", so: ds.length, hien: !loc },
      { href: "#/chan-dung?he=tuvi", chu: "Tử Vi", so: dem("Tử Vi"), hien: loc === "Tử Vi" },
      { href: "#/chan-dung?he=battu", chu: "Bát Tự", so: dem("Bát Tự"), hien: loc === "Bát Tự" }
    ].map(function (n) {
      return '<li><a href="' + n.href + '"' + (n.hien ? ' aria-current="page"' : "") + ">" + n.chu + ' <span class="tb-loc-so">' + n.so + "</span></a></li>";
    }).join("");
    var s = dau + '<nav aria-label="Lọc theo hệ"><ul class="tb-loc">' + nutLoc + "</ul></nav>" +
      '<ul class="tb-cd-luoi">' + dsLoc.map(function (cd) { return "<li>" + theGon(cd, "h2") + "</li>"; }).join("") + "</ul>" +
      "</div>";
    veTrang(s, "Hình mẫu", "h1");
  }

  // Trang riêng một hình mẫu (dự phòng khi VE chưa có).
  function chiTietDuPhong(cd) {
    var net = laMang(cd.net) ? cd.net.filter(function (n) { return laMang(n) && n.length >= 2; }) : [];
    return '<article class="tb-cd-ct-the">' +
      '<div class="tb-cd-ct-dau">' + huyHieu(cd) + "<div>" +
      '<span class="tb-cd-he">Hình mẫu ' + esc(cd.he || "") + "</span>" +
      '<h1 class="tb-cd-ct-ten">' + esc(cd.ten) + "</h1>" +
      (cd.phu ? '<p class="tb-cd-phu">' + dong(cd.phu) + "</p>" : "") +
      "</div></div>" +
      '<div class="tb-cd-ct-van">' +
      vanHtml(cd.cau) +
      (cd.luu ? "<h2>Mặt trái cần giữ</h2>" + vanHtml(cd.luu) : "") +
      (cd.bienThe ? "<h2>Khi thế sao đổi khác</h2>" + vanHtml(cd.bienThe) : "") +
      (net.length ? '<h2>Bốn nét nhận diện</h2><dl class="tb-cd-net">' + net.map(function (n) {
        return "<div><dt>" + esc(n[0]) + "</dt><dd>" + dong(n[1]) + "</dd></div>";
      }).join("") + "</dl>" : "") +
      (cd.neo ? '<p class="tb-cd-neo">' + dong(cd.neo) + "</p>" : "") +
      "</div></article>";
  }

  function trangChanDungMot(key) {
    datChuDe("b"); veDau("b", "chan-dung"); veChan(true);
    var ds = dsChanDung();
    var i = -1;
    for (var k = 0; k < ds.length; k++) { if (ds[k].key === key) { i = k; break; } }
    if (i < 0) {
      veTrang(baoHtml({
        vaiTro: "region", nhan: "HÌNH MẪU",
        tieuDe: "Không tìm thấy hình mẫu này",
        van: "Có thể đường dẫn đã cũ, hoặc bộ sưu tập chưa nạp xong. Hãy mở lại bộ sưu tập để chọn một hình mẫu khác.",
        nut: '<a class="tb-nut tb-nut--chinh" href="#/chan-dung">Mở bộ sưu tập</a>' + NUT_VE_CHU
      }), "Hình mẫu", ".tb-bao-tieu-de");
      return;
    }
    var cd = ds[i];
    var truoc = ds[(i - 1 + ds.length) % ds.length], sau = ds[(i + 1) % ds.length];
    var ve = theVE(cd);
    var s = '<div class="tb-khung">' +
      '<div class="tb-bai-thanh"><a class="tb-nut tb-nut--chu" href="#/chan-dung"><span aria-hidden="true">←</span> Bộ sưu tập</a></div>' +
      '<div class="tb-cd-ct">' +
      (ve ? '<h1 class="tb-an-chu">Hình mẫu ' + esc(cd.ten) + "</h1>" + ve : chiTietDuPhong(cd)) +
      '<nav class="tb-cd-ct-dieu" aria-label="Hình mẫu khác">' +
      '<a class="tb-nut tb-nut--nhat tb-nut--nho" href="' + linkChanDung(truoc) + '"><span aria-hidden="true">←</span> ' + esc(truoc.ten) + "</a>" +
      '<a class="tb-nut tb-nut--nhat tb-nut--nho" href="' + linkChanDung(sau) + '">' + esc(sau.ten) + ' <span aria-hidden="true">→</span></a>' +
      "</nav>" +
      '<section class="tb-bao tb-bao--kim" aria-label="Lập lá số">' +
      '<span class="tb-nhan">HÌNH MẪU CỦA BẠN</span>' +
      '<p class="tb-bao-tieu-de">Bạn gần với hình mẫu nào?</p>' +
      "<p>Hình mẫu Tử Vi được chọn theo chính tinh thủ Mệnh, hình mẫu Bát Tự theo nhật chủ. Lập lá số để biết hai gương mặt của riêng bạn.</p>" +
      '<div class="tb-bao-nut"><a class="tb-nut tb-nut--chinh" href="#/lap-la-so">Lập lá số</a><a class="tb-nut tb-nut--phu" href="#/quiz">Trả lời vài câu trước</a></div>' +
      "</section>" +
      "</div></div>";
    veTrang(s, cd.ten, "h1");
  }

  /* =================================================================
     9. Biểu mẫu ngày giờ sinh (dùng chung cho quiz và trang lập lá số)
     ================================================================= */

  var GOI_Y_LICH = {
    duong: "Theo lịch dương, như trên giấy khai sinh hoặc căn cước.",
    am: "Theo lịch âm. Nếu bạn sinh vào tháng nhuận, đánh dấu ô “Sinh vào tháng nhuận”."
  };
  var GOI_Y_GIO_NGAN = "Chỉ cần chọn khung giờ. Nếu biết giờ đồng hồ, nhập thêm để hệ thống tự xử lý trường hợp sinh sau 23 giờ.";
  var GOI_Y_GIO_DAI = "Giờ sinh quyết định cung Mệnh nên quan trọng nhất. Sinh từ 23 giờ trở đi được tính là giờ Tý của ngày hôm sau. Không nhớ giờ thì chọn “Tôi không nhớ giờ sinh”: lá số tạm dùng giờ Ngọ và chỉ mang tính ước lượng.";
  var GHI_CHU_RIENG = "Thông tin chỉ được tính và lưu trong trình duyệt của bạn, không gửi đi đâu cả.";

  // Giờ đồng hồ → chỉ số chi của canh giờ (23h và 0h là Tý).
  function chiCuaGio(h) {
    if (h === 23 || h === 0) { return 0; }
    return Math.floor((h + 1) / 2);
  }

  function oSo(p, ten, nhan, min, max, goiY) {
    return '<label class="tb-o-nho" for="' + p + "-" + ten + '"><span>' + nhan + "</span>" +
      '<input class="tb-o" type="number" inputmode="numeric" id="' + p + "-" + ten + '" name="' + ten + '" min="' + min + '" max="' + max + '" placeholder="' + esc(goiY) + '" aria-describedby="' + p + '-ngay-loi"></label>';
  }

  var PHAN_FORM = {
    he: function (p) {
      var he = nd("trang.lapLaSo.he", {});
      var muc = [
        { ma: "tuvi", ten: lay(he, "tuvi.ten", "Tử Vi"), phu: lay(he, "tuvi.phu", "Mười hai cung, chính tinh, phụ tinh, đại vận và lưu niên.") },
        { ma: "battu", ten: lay(he, "battu.ten", "Bát Tự"), phu: lay(he, "battu.phu", "Bốn trụ can chi và cán cân ngũ hành.") }
      ];
      return '<fieldset class="tb-truong"><legend>Xem theo</legend><div class="tb-he-chon">' +
        muc.map(function (m, i) {
          return '<input type="radio" name="he" id="' + p + "-he-" + m.ma + '" value="' + m.ma + '"' + (i === 0 ? " checked" : "") + ">" +
            '<label for="' + p + "-he-" + m.ma + '"><strong>' + esc(m.ten) + "</strong><span>" + esc(m.phu) + "</span></label>";
        }).join("") +
        "</div></fieldset>";
    },
    ten: function (p) {
      return '<div class="tb-truong"><label class="tb-nhan-o" for="' + p + '-ten">Tên gọi <span class="tb-tuy-chon">(không bắt buộc)</span></label>' +
        '<input class="tb-o" type="text" id="' + p + '-ten" name="ten" maxlength="' + cfg("tenToiDa", 40) + '" autocomplete="nickname" placeholder="Bài đọc sẽ gọi bạn bằng tên này" aria-describedby="' + p + '-ten-loi">' +
        '<p class="tb-loi-o" id="' + p + '-ten-loi"></p></div>';
    },
    gioi: function (p) {
      return '<fieldset class="tb-truong" aria-describedby="' + p + '-gioi-loi"><legend>Giới tính</legend>' +
        '<div class="tb-phan-doan">' +
        '<input type="radio" name="gioiTinh" id="' + p + '-gt-nam" value="nam"><label for="' + p + '-gt-nam">Nam</label>' +
        '<input type="radio" name="gioiTinh" id="' + p + '-gt-nu" value="nu"><label for="' + p + '-gt-nu">Nữ</label>' +
        "</div>" +
        '<p class="tb-goi-y">Dùng để xác định chiều đi thuận hay nghịch của các chặng đại vận.</p>' +
        '<p class="tb-loi-o" id="' + p + '-gioi-loi"></p></fieldset>';
    },
    ngay: function (p) {
      return '<fieldset class="tb-truong"><legend>Ngày sinh</legend>' +
        '<div class="tb-phan-doan">' +
        '<input type="radio" name="lich" id="' + p + '-lich-duong" value="duong" checked><label for="' + p + '-lich-duong">Dương lịch</label>' +
        '<input type="radio" name="lich" id="' + p + '-lich-am" value="am"><label for="' + p + '-lich-am">Âm lịch</label>' +
        "</div>" +
        '<div class="tb-ba-o">' +
        oSo(p, "ngay", "Ngày", 1, 31, "1–31") +
        oSo(p, "thang", "Tháng", 1, 12, "1–12") +
        oSo(p, "nam", "Năm", cfg("namMin", 1900), cfg("namMax", namNay()), "vd. 1990") +
        "</div>" +
        '<label class="tb-hop-kiem" id="' + p + '-nhuan-khung" hidden><input type="checkbox" name="nhuan" id="' + p + '-nhuan"> Sinh vào tháng nhuận</label>' +
        '<p class="tb-goi-y" id="' + p + '-lich-goi-y">' + esc(GOI_Y_LICH.duong) + "</p>" +
        '<p class="tb-loi-o" id="' + p + '-ngay-loi"></p></fieldset>';
    },
    gio: function (p, o) {
      var opt = '<option value="">Chọn khung giờ…</option>';
      for (var i = 0; i < 12; i++) {
        opt += '<option value="' + i + '">Giờ ' + CHI_TEN[i] + " (" + KHUNG_GIO[i] + ")</option>";
      }
      opt += '<option value="khong_nho">Tôi không nhớ giờ sinh</option>';
      return '<fieldset class="tb-truong"><legend>Giờ sinh</legend>' +
        '<div class="tb-gio-luoi">' +
        '<label class="tb-o-nho" for="' + p + '-khung"><span>Khung giờ (canh giờ)</span>' +
        '<select class="tb-o" id="' + p + '-khung" name="khung" aria-describedby="' + p + "-gio-loi " + p + '-gio-goi-y">' + opt + "</select></label>" +
        '<div class="tb-o-nho"><span id="' + p + '-gcx">Giờ đồng hồ <span class="tb-tuy-chon">(nếu biết)</span></span>' +
        '<div class="tb-gio-chinh" role="group" aria-labelledby="' + p + '-gcx">' +
        '<input class="tb-o" type="number" inputmode="numeric" id="' + p + '-gio" name="gio" min="0" max="23" placeholder="giờ" aria-label="Giờ, từ 0 đến 23">' +
        '<b aria-hidden="true">:</b>' +
        '<input class="tb-o" type="number" inputmode="numeric" id="' + p + '-phut" name="phut" min="0" max="59" placeholder="phút" aria-label="Phút, từ 0 đến 59">' +
        "</div></div></div>" +
        '<p class="tb-goi-y" id="' + p + '-gio-goi-y">' + dong(o.goiYGio || GOI_Y_GIO_NGAN) + "</p>" +
        '<p class="tb-loi-o" id="' + p + '-gio-loi"></p></fieldset>';
    }
  };

  // o: {thuTu:[…], nut, goiYGio}
  function formHtml(p, o) {
    var s = '<form class="tb-form" id="' + p + '-form" novalidate>' +
      '<div class="tb-loi-tong" id="' + p + '-loi" tabindex="-1" role="alert"></div>';
    (o.thuTu || ["ngay", "gioi", "gio", "ten"]).forEach(function (k) {
      if (PHAN_FORM[k]) { s += PHAN_FORM[k](p, o); }
    });
    s += '<div class="tb-form-chan"><button type="submit" class="tb-nut tb-nut--chinh">' + esc(o.nut || "An sao và dựng bài") +
      ' <span class="tb-mui-ten" aria-hidden="true">→</span></button>' +
      '<p class="tb-ghi-chu-rieng">' + BIEU_TUONG_KHOA + "<span>" + esc(nd("trang.lapLaSo.ghiChuRieng", GHI_CHU_RIENG)) + "</span></p></div>";
    return s + "</form>";
  }

  function chonRadio(form, ten) {
    var el = form.querySelector('input[name="' + ten + '"]:checked');
    return el ? el.value : "";
  }

  function giaTriO(form, ten) {
    var el = form.querySelector('[name="' + ten + '"]');
    return el ? String(el.value || "").trim() : "";
  }

  // Đọc dữ liệu thô của form (chuỗi), dùng để lưu nháp và kiểm.
  function docForm(form) {
    var nhuan = form.querySelector('input[name="nhuan"]');
    return {
      he: chonRadio(form, "he") || "tuvi",
      ten: giaTriO(form, "ten"),
      gioiTinh: chonRadio(form, "gioiTinh"),
      lich: chonRadio(form, "lich") || "duong",
      ngay: giaTriO(form, "ngay"),
      thang: giaTriO(form, "thang"),
      nam: giaTriO(form, "nam"),
      nhuan: !!(nhuan && nhuan.checked),
      khung: giaTriO(form, "khung"),
      gio: giaTriO(form, "gio"),
      phut: giaTriO(form, "phut")
    };
  }

  // Điền lại form từ bản nháp.
  function datForm(form, raw) {
    if (!raw || typeof raw !== "object") { return; }
    ["he", "gioiTinh", "lich"].forEach(function (k) {
      if (!raw[k]) { return; }
      var el = form.querySelector('input[name="' + k + '"][value="' + String(raw[k]).replace(/[^\w]/g, "") + '"]');
      if (el) { el.checked = true; }
    });
    ["ten", "ngay", "thang", "nam", "khung", "gio", "phut"].forEach(function (k) {
      var el = form.querySelector('[name="' + k + '"]');
      if (el && raw[k] !== undefined && raw[k] !== null) { el.value = String(raw[k]); }
    });
    var nhuan = form.querySelector('input[name="nhuan"]');
    if (nhuan) { nhuan.checked = !!raw.nhuan; }
  }

  function ngayDuongCo(d, m, y) {
    var t = new Date(Date.UTC(y, m - 1, d));
    return t.getUTCFullYear() === y && t.getUTCMonth() === m - 1 && t.getUTCDate() === d;
  }

  function sauHomNay(d, m, y) {
    var nay = new Date();
    var a = y * 10000 + m * 100 + d;
    var b = nay.getFullYear() * 10000 + (nay.getMonth() + 1) * 100 + nay.getDate();
    return a > b;
  }

  // Kiểm hợp lệ → {loi:{ten,gioi,ngay,gio}, input|null}. Hàm thuần, chạy được trong Node.
  function kiemForm(raw) {
    raw = raw || {};
    var loi = {};
    var namMin = cfg("namMin", 1900), namMax = cfg("namMax", namNay());
    var lich = raw.lich === "am" ? "am" : "duong";
    var nhuan = lich === "am" && !!raw.nhuan;

    /* Tên gọi */
    var ten = String(raw.ten || "").replace(/\s+/g, " ").trim();
    if (ten.length > cfg("tenToiDa", 40)) { loi.ten = "Tên gọi dài quá, hãy rút gọn còn tối đa " + cfg("tenToiDa", 40) + " ký tự."; }
    else if (/[<>{}]/.test(ten)) { loi.ten = "Tên gọi không nên chứa các ký tự < > { }."; }

    /* Giới tính */
    if (raw.gioiTinh !== "nam" && raw.gioiTinh !== "nu") {
      loi.gioi = "Hãy chọn Nam hoặc Nữ để an đại vận đúng chiều.";
    }

    /* Ngày sinh */
    var d = soNguyen(raw.ngay), m = soNguyen(raw.thang), y = soNguyen(raw.nam);
    if (d === null || m === null || y === null) {
      loi.ngay = "Hãy nhập đủ ngày, tháng và năm sinh (chỉ dùng chữ số).";
    } else if (y < namMin || y > namMax) {
      loi.ngay = "Năm sinh cần nằm trong khoảng " + namMin + " đến " + namMax + ".";
    } else if (m < 1 || m > 12) {
      loi.ngay = "Tháng sinh chỉ từ 1 đến 12.";
    } else if (lich === "duong") {
      if (d < 1 || d > 31 || !ngayDuongCo(d, m, y)) {
        loi.ngay = "Ngày " + d + "/" + m + "/" + y + " không có trên lịch dương. Bạn xem lại ngày hoặc tháng nhé.";
      } else if (sauHomNay(d, m, y)) {
        loi.ngay = "Ngày sinh đang ở sau hôm nay. Bạn xem lại năm sinh nhé.";
      }
    } else {
      var L = g.TV && g.TV.lich;
      if (d < 1 || d > 30) {
        loi.ngay = "Ngày âm lịch chỉ từ 1 đến 30.";
      } else if (L && typeof L.amSangDuong === "function") {
        var tn = typeof L.thangNhuan === "function" ? L.thangNhuan(y) : null;
        if (nhuan && tn !== null && tn !== m) {
          loi.ngay = "Năm " + y + " âm lịch " + (tn ? "chỉ nhuận tháng " + tn : "không có tháng nhuận") + ". Bạn bỏ dấu “tháng nhuận” hoặc sửa lại tháng.";
        } else {
          var dl = null;
          try { dl = L.amSangDuong(d, m, y, nhuan); } catch (e) { dl = null; }
          if (!dl) {
            loi.ngay = "Tháng " + m + (nhuan ? " nhuận" : "") + " năm " + y + " âm lịch không có ngày " + d + " (tháng thiếu chỉ có 29 ngày).";
          } else if (sauHomNay(dl.ngay, dl.thang, dl.nam)) {
            loi.ngay = "Ngày sinh này rơi vào sau hôm nay theo lịch dương. Bạn xem lại năm sinh nhé.";
          }
        }
      }
    }

    /* Giờ sinh */
    var khung = String(raw.khung || "");
    var coGio = String(raw.gio || "").trim() !== "";
    var coPhut = String(raw.phut || "").trim() !== "";
    var gio = coGio ? soNguyen(raw.gio) : null;
    var phut = coPhut ? soNguyen(raw.phut) : null;
    var khongNho = khung === "khong_nho";
    if (!khongNho) {
      if (coGio && (gio === null || gio < 0 || gio > 23)) {
        loi.gio = "Giờ đồng hồ chỉ từ 0 đến 23.";
      } else if (coPhut && (phut === null || phut < 0 || phut > 59)) {
        loi.gio = "Phút chỉ từ 0 đến 59.";
      } else if (coPhut && !coGio) {
        loi.gio = "Đã có phút thì cần thêm giờ, hoặc xóa ô phút đi.";
      } else if (!coGio && !/^(\d|1[01])$/.test(khung)) {
        loi.gio = "Hãy chọn khung giờ sinh, hoặc chọn “Tôi không nhớ giờ sinh”.";
      }
    }

    if (Object.keys(loi).length) { return { loi: loi, input: null }; }

    var input = {
      ten: ten,
      gioiTinh: raw.gioiTinh,
      lich: lich,
      ngay: d, thang: m, nam: y,
      nhuan: nhuan,
      gio: null, phut: null, gioChi: null,
      khongRoGio: false
    };
    if (khongNho) {
      input.khongRoGio = true;                       // engine tạm dùng giờ Ngọ
    } else if (coGio) {
      input.gio = gio;                               // giờ đồng hồ: engine tự suy canh giờ, tự xử lý 23h
      input.phut = coPhut ? phut : 0;
    } else {
      var c = parseInt(khung, 10);
      input.gioChi = c;
      input.gio = c === 0 ? 0 : c * 2;               // giờ giữa khung (Tý lấy 0h, cùng ngày)
    }
    return { loi: {}, input: input };
  }

  var O_THEO_LOI = { ten: ["ten"], gioi: ["gioiTinh"], ngay: ["ngay", "thang", "nam"], gio: ["khung", "gio", "phut"] };

  // Hiện lỗi từng ô + bảng tóm tắt; chuyển tiêu điểm tới ô sai đầu tiên.
  function hienLoi(form, p, loi, chuThem) {
    Object.keys(O_THEO_LOI).forEach(function (k) {
      var o = form.querySelector("#" + p + "-" + k + "-loi");
      if (o) { o.textContent = loi[k] || ""; }
      O_THEO_LOI[k].forEach(function (ten) {
        Array.prototype.forEach.call(form.querySelectorAll('[name="' + ten + '"]'), function (el) {
          if (loi[k]) { el.setAttribute("aria-invalid", "true"); }
          else { el.removeAttribute("aria-invalid"); }
        });
      });
    });
    var tong = form.querySelector("#" + p + "-loi");
    var ds = ["ngay", "gioi", "gio", "ten"].filter(function (k) { return loi[k]; }).map(function (k) { return loi[k]; });
    if (chuThem) { ds.unshift(chuThem); }
    if (tong) {
      tong.innerHTML = ds.length ?
        "<p>" + (chuThem && ds.length === 1 ? "Chưa dựng được lá số:" : "Còn " + ds.length + " chỗ cần xem lại trước khi an sao:") + "</p><ul>" +
        ds.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : "";
    }
    if (ds.length) {
      var dich = form.querySelector("[aria-invalid=\"true\"]") || tong;     // ô sai đầu tiên theo thứ tự hiển thị
      try { dich.focus(); } catch (e) { /* bỏ qua */ }
      if (dich && dich.scrollIntoView) { try { dich.scrollIntoView({ block: "center" }); } catch (e2) { /* bỏ qua */ } }
    }
  }

  // Gắn hành vi: đổi lịch, đồng bộ khung giờ ↔ giờ đồng hồ, lưu nháp, gửi.
  function ganForm(form, p, khiDoi, khiGui) {
    var nhuanKhung = form.querySelector("#" + p + "-nhuan-khung");
    var goiYLich = form.querySelector("#" + p + "-lich-goi-y");
    var khung = form.querySelector('[name="khung"]');
    var oGio = form.querySelector('[name="gio"]');
    var oPhut = form.querySelector('[name="phut"]');
    var oNam = form.querySelector('[name="nam"]');

    function capNhatLich() {
      var am = chonRadio(form, "lich") === "am";
      if (nhuanKhung) {
        nhuanKhung.hidden = !am;
        if (!am) { var cb = nhuanKhung.querySelector("input"); if (cb) { cb.checked = false; } }
      }
      if (goiYLich) {
        var chu = am ? GOI_Y_LICH.am : GOI_Y_LICH.duong;
        var y = soNguyen(oNam && oNam.value);
        var L = g.TV && g.TV.lich;
        if (am && y && L && typeof L.thangNhuan === "function" && y >= 1900 && y <= 2100) {
          var tn = 0;
          try { tn = L.thangNhuan(y); } catch (e) { tn = 0; }
          chu += tn ? " Năm " + y + " âm lịch có tháng " + tn + " nhuận." : " Năm " + y + " âm lịch không có tháng nhuận.";
        }
        goiYLich.textContent = chu;
      }
    }

    function capNhatGio() {
      var khongNho = khung && khung.value === "khong_nho";
      [oGio, oPhut].forEach(function (o) {
        if (!o) { return; }
        o.disabled = !!khongNho;
        if (khongNho) { o.value = ""; }
      });
    }

    if (khung) {
      khung.addEventListener("change", function () {
        // Khung giờ không khớp giờ đồng hồ đã nhập → xóa giờ đồng hồ cho khỏi mâu thuẫn.
        var h = soNguyen(oGio && oGio.value);
        if (h !== null && h >= 0 && h <= 23 && String(chiCuaGio(h)) !== khung.value) {
          oGio.value = ""; if (oPhut) { oPhut.value = ""; }
        }
        capNhatGio();
      });
    }
    if (oGio) {
      oGio.addEventListener("input", function () {
        var h = soNguyen(oGio.value);
        if (h !== null && h >= 0 && h <= 23 && khung) { khung.value = String(chiCuaGio(h)); }
      });
    }
    Array.prototype.forEach.call(form.querySelectorAll('input[name="lich"]'), function (r) {
      r.addEventListener("change", capNhatLich);
    });
    if (oNam) { oNam.addEventListener("input", capNhatLich); }

    form.addEventListener("input", function () { if (khiDoi) { khiDoi(docForm(form)); } });
    form.addEventListener("change", function () { if (khiDoi) { khiDoi(docForm(form)); } });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var raw = docForm(form);
      if (khiDoi) { khiDoi(raw); }
      var kq = kiemForm(raw);
      hienLoi(form, p, kq.loi);
      if (kq.input) { khiGui(kq.input, raw); }
    });

    capNhatLich();
    capNhatGio();
  }

  /* =================================================================
     10. Quiz (bộ a): đúng luồng ND.quiz.buoc, nháp trong sessionStorage
     ================================================================= */

  var qs = null;              // trạng thái quiz: {buoc, traLoi:{ma: maChon}, form:{…}}
  var dangChuyen = false;

  function docQuiz() {
    var q = docKho("sessionStorage", cfg("khoaQuiz", "thienban.quiz"), null);
    if (!q || typeof q !== "object") { q = {}; }
    if (typeof q.buoc !== "number" || q.buoc < 0) { q.buoc = 0; }
    if (!q.traLoi || typeof q.traLoi !== "object") { q.traLoi = {}; }
    if (!q.form || typeof q.form !== "object") { q.form = {}; }
    return q;
  }

  function ghiQuiz() { if (qs) { ghiKho("sessionStorage", cfg("khoaQuiz", "thienban.quiz"), qs); } }

  // Câu trả lời gửi cho LUAN: chỉ các câu "hoi" còn hợp lệ.
  function traLoiChoLuan(q) {
    var kq = {}, co = false;
    dsBuoc().forEach(function (b) {
      if (b.loai !== "hoi" || !b.ma || !q || !q.traLoi[b.ma]) { return; }
      var hopLe = laMang(b.chon) && b.chon.some(function (c) { return c.ma === q.traLoi[b.ma]; });
      if (hopLe) { kq[b.ma] = q.traLoi[b.ma]; co = true; }
    });
    return co ? kq : null;
  }

  function dsBuoc() {
    var b = nd("quiz.buoc", null);
    if (laMang(b) && b.length) { return b; }
    // Dự phòng: chỉ còn bước nhập ngày sinh.
    return [{ loai: "form", chuong: 1, tieuDe: "Bạn chào đời vào lúc nào?", phu: "Nhập ngày giờ sinh để an sao. Mọi thông tin chỉ nằm trong trình duyệt của bạn." }];
  }

  function trangQuiz() {
    datChuDe("a"); veDau("a"); veChan(false);
    qs = docQuiz();
    dangChuyen = false;
    veBuocQuiz();
  }

  function sangBuoc(n) {
    var ds = dsBuoc();
    qs.buoc = Math.max(0, Math.min(ds.length - 1, n));
    ghiQuiz();
    chayDonDep();
    dangChuyen = false;
    veBuocQuiz();
  }

  function veBuocQuiz(loiThem) {
    var ds = dsBuoc();
    var i = Math.max(0, Math.min(ds.length - 1, qs.buoc));
    qs.buoc = i;
    var b = ds[i] || {};
    var chuongs = nd("quiz.chuong", []);
    if (!laMang(chuongs)) { chuongs = []; }
    var soCh = chuongs.length;
    ds.forEach(function (x) { if (x.chuong > soCh) { soCh = x.chuong; } });
    soCh = Math.max(1, soCh);
    var c = null;
    chuongs.forEach(function (x) { if (x && x.so === b.chuong) { c = x; } });
    c = c || { so: b.chuong || 1, ten: "" };

    /* Thanh tiến trình theo chương */
    var thanh = "";
    for (var k = 1; k <= soCh; k++) {
      var trong = [];
      ds.forEach(function (x, j) { if (x.chuong === k) { trong.push(j); } });
      var pct = 0;
      if ((b.chuong || 1) > k) { pct = 100; }
      else if ((b.chuong || 1) === k && trong.length) { pct = Math.round((trong.indexOf(i) + 1) / trong.length * 100); }
      thanh += '<span class="tb-q-tien-doan"><span class="tb-q-tien-day" style="width:' + pct + '%"></span></span>';
    }
    var tong = Math.round((i + 1) / ds.length * 100);
    var conLai = nd("quiz.conLai", []);
    var nhanCon = laMang(conLai) && conLai[i] ? conLai[i] : (i === ds.length - 1 ? "bước cuối" : "");

    var s = '<div class="tb-q"><div class="tb-q-khung tb-hien">' +
      '<div class="tb-q-dong-nhan">' +
      '<span class="tb-q-chuong"><span class="tb-q-chuong-so">Chương ' + esc(c.so) + "</span>" +
      (c.ten ? '<span class="tb-q-chuong-ten">' + esc(c.ten) + "</span>" : "") + "</span>" +
      '<span class="tb-q-con">' + esc(nhanCon) + "</span></div>" +
      '<div class="tb-q-tien" role="progressbar" aria-label="Tiến trình trả lời" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + tong + '" aria-valuetext="Bước ' + (i + 1) + " trên " + ds.length + '"' +
      (soCh !== 3 ? ' style="grid-template-columns:repeat(' + soCh + ',minmax(0,1fr))"' : "") + ">" + thanh + "</div>";

    var nutLui = i > 0 ? '<button type="button" class="tb-nut tb-nut--chu" data-q="lui"><span aria-hidden="true">←</span> Quay lại</button>' : "<span></span>";

    if (b.loai === "hoi") {
      var daChon = qs.traLoi[b.ma];
      s += '<h1 class="tb-q-hoi" id="tb-q-hoi" tabindex="-1">' + esc(b.hoi) + "</h1>" +
        (b.phu ? '<p class="tb-q-phu">' + dong(b.phu) + "</p>" : "") +
        '<ul class="tb-q-ds" aria-labelledby="tb-q-hoi">' +
        (laMang(b.chon) ? b.chon : []).map(function (ch) {
          return '<li><button type="button" class="tb-q-the" data-ma="' + esc(ch.ma) + '" aria-pressed="' + (daChon === ch.ma ? "true" : "false") + '">' +
            '<span class="tb-q-the-dau" aria-hidden="true"></span>' +
            '<span class="tb-q-the-chu"><span class="tb-q-the-nhan">' + esc(ch.nhan) + "</span>" +
            (ch.phu ? '<span class="tb-q-the-phu">' + esc(ch.phu) + "</span>" : "") + "</span></button></li>";
        }).join("") + "</ul>" +
        '<div class="tb-q-chan">' + nutLui +
        (daChon ? '<button type="button" class="tb-nut tb-nut--chinh tb-nut--nho" data-q="tiep">Tiếp <span class="tb-mui-ten" aria-hidden="true">→</span></button>' : "") +
        "</div>";
    } else if (b.loai === "ghinhan" || b.loai === "chen") {
      var gn = b.loai === "ghinhan" ? nd("quiz.ghiNhan." + qs.traLoi.quan_tam, null) : null;
      var tieuDe = (gn && gn.tieuDe) || b.tieuDe || "";
      var van = (gn && gn.van) || b.van || "";
      var nhan = b.nhan || (b.loai === "ghinhan" ? "GHI NHẬN" : "");
      s += '<section class="tb-q-chen">' +
        '<span class="tb-nhan">' + esc(nhan) + "</span>" +
        (tieuDe ? '<h1 class="tb-q-chen-tieu-de" tabindex="-1">' + esc(tieuDe) + "</h1>" :
          '<h1 class="tb-an-chu" tabindex="-1">' + esc(nhan) + "</h1>") +
        (b.trich ? '<blockquote class="tb-q-trich"><p>' + dong(b.trich) + "</p></blockquote>" : "") +
        '<div class="tb-q-chen-van">' + vanHtml(van) + "</div>" +
        '<div class="tb-q-chen-nut"><button type="button" class="tb-nut tb-nut--chinh" data-q="tiep">Tiếp <span class="tb-mui-ten" aria-hidden="true">→</span></button>' +
        (i > 0 ? '<button type="button" class="tb-nut tb-nut--chu" data-q="lui">Quay lại</button>' : "") +
        "</div></section>";
    } else {
      /* Bước nhập ngày sinh */
      s += '<h1 class="tb-q-hoi" tabindex="-1">' + esc(b.tieuDe || "Bạn chào đời vào lúc nào?") + "</h1>" +
        (b.phu ? '<p class="tb-q-phu">' + dong(b.phu) + "</p>" : "") +
        '<div class="tb-q-form">' + formHtml("q", {
          thuTu: ["ngay", "gioi", "gio", "ten"],
          nut: "Dựng lá số của tôi",
          goiYGio: nd("trang.lapLaSo.ghiChuGio", GOI_Y_GIO_DAI)
        }) + "</div>" +
        '<div class="tb-q-chan">' + nutLui + "</div>";
    }
    if (i > 0) {
      s += '<p class="tb-q-dat-lai"><button type="button" class="tb-nut tb-nut--chu" data-q="dau">Làm lại từ đầu</button></p>';
    }
    s += "</div></div>";

    veTrang(s, "Vài câu hỏi trước khi an sao", "h1");
    ganBuocQuiz(b, i, loiThem);
  }

  function ganBuocQuiz(b, i, loiThem) {
    Array.prototype.forEach.call(elApp.querySelectorAll(".tb-q-the"), function (nut) {
      nut.addEventListener("click", function () {
        if (dangChuyen) { return; }
        dangChuyen = true;
        qs.traLoi[b.ma] = nut.getAttribute("data-ma");
        ghiQuiz();
        Array.prototype.forEach.call(elApp.querySelectorAll(".tb-q-the"), function (x) {
          x.setAttribute("aria-pressed", x === nut ? "true" : "false");
        });
        henGio(function () { sangBuoc(i + 1); }, cfg("treChuyenCau", 220));
      });
    });
    Array.prototype.forEach.call(elApp.querySelectorAll("[data-q]"), function (nut) {
      nut.addEventListener("click", function () {
        var viec = nut.getAttribute("data-q");
        if (viec === "tiep") { sangBuoc(i + 1); }
        else if (viec === "lui") { sangBuoc(i - 1); }
        else if (viec === "dau") {
          qs = { buoc: 0, traLoi: {}, form: qs.form || {} };
          sangBuoc(0);
        }
      });
    });
    var form = elApp.querySelector("#q-form");
    if (form) {
      datForm(form, qs.form);
      ganForm(form, "q", function (raw) { qs.form = raw; ghiQuiz(); }, function (input) {
        batDauDung(input, traLoiChoLuan(qs), "tuvi", function (loi) {
          // Quay lại bước form, giữ nguyên dữ liệu, báo lỗi.
          datChuDe("a"); veDau("a"); veChan(false);
          veBuocQuiz(loi);
        }, function () {
          qs.buoc = 0;                         // lần sau vào quiz bắt đầu lại, vẫn nhớ đáp án cũ
          ghiQuiz();
        });
      });
      if (loiThem) { hienLoi(form, "q", {}, chuLoi(loiThem)); }
    }
  }

  function chuLoi(e) {
    var m = e && e.message ? String(e.message) : "";
    return m || "Không dựng được lá số với ngày giờ này. Bạn kiểm tra lại giúp nhé.";
  }

  /* =================================================================
     11. Màn "đang an sao" → dựng → lưu hồ sơ → mở bài
     ================================================================= */

  var LOADING_DU_PHONG = [
    "Đổi ngày sinh sang âm lịch và tìm can chi…",
    "Định vị cung Mệnh, cung Thân…",
    "Xếp mười bốn chính tinh lên mười hai cung…",
    "Rải phụ tinh, tứ hóa, vòng Tràng sinh…",
    "Chấm điểm từng cung, chia các chặng đại vận…",
    "Ghép bài đọc bảy phần…"
  ];

  // khiLoi(e): vẽ lại form kèm lỗi. khiXong(): việc phụ sau khi lưu xong.
  function batDauDung(input, quiz, he, khiLoi, khiXong) {
    if (!coTV()) { veBaoThieu(thieuBoPhan(["TV"]), "Chưa sẵn sàng"); return; }
    chayDonDep();
    var buoc = nd("trang.loading.buoc", null);
    if (!laMang(buoc) || !buoc.length) { buoc = LOADING_DU_PHONG; }
    var tieuDe = nd("trang.loading.tieuDe", "Đang dựng lá số của bạn");
    var tongMs = Math.max(1200, cfg("thoiGianLoading", 3500));

    var html = '<section class="tb-tai"><div class="tb-tai-trong">' +
      '<div class="tb-tai-vong" aria-hidden="true">' + vongSvg() + '<span class="tb-tai-giua">命</span></div>' +
      '<h1 class="tb-tai-tieu-de" tabindex="-1">' + esc(tieuDe) + "</h1>" +
      '<div class="tb-tai-thanh" aria-hidden="true"><span></span></div>' +
      '<ol class="tb-tai-ds">' + buoc.map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("") + "</ol>" +
      '<p class="tb-an-chu" aria-live="polite" id="tb-tai-doc"></p>' +
      "</div></section>";
    veTrang(html, "Đang an sao", ".tb-tai-tieu-de");

    var li = elApp.querySelectorAll(".tb-tai-ds li");
    var thanh = elApp.querySelector(".tb-tai-thanh > span");
    var doc = elApp.querySelector("#tb-tai-doc");
    function danhDau(k) {
      for (var j = 0; j < li.length; j++) {
        li[j].classList.toggle("tb-xong", j < k);
        li[j].classList.toggle("tb-dang", j === k);
      }
      if (thanh) { thanh.style.width = Math.min(100, Math.round((k + 1) / buoc.length * 100)) + "%"; }
      if (doc && buoc[k]) { doc.textContent = buoc[k]; }
    }
    danhDau(0);
    var moi = tongMs / buoc.length;
    for (var k = 1; k < buoc.length; k++) {
      (function (k2) { henGio(function () { danhDau(k2); }, Math.round(moi * k2)); })(k);
    }

    var t0 = Date.now();
    var hs = { id: taoId(), input: input, quiz: quiz || null, taoLuc: new Date().toISOString(), he: he === "battu" ? "battu" : "tuvi" };
    henGio(function () {
      var loi = null;
      try { dungTuHoSo(hs); } catch (e) { loi = e; delete boDem[hs.id]; }
      if (loi) {
        if (g.console && g.console.warn) { g.console.warn("[Thiên Bàn] Không dựng được lá số:", loi); }
        chayDonDep();
        khiLoi(loi);
        return;
      }
      luuHoSo(hs);
      if (khiXong) { try { khiXong(hs); } catch (e2) { /* bỏ qua */ } }
      var conLai = Math.max(0, tongMs - (Date.now() - t0));
      henGio(function () {
        danhDau(buoc.length);
        henGio(function () { denTuyen("#/bai/" + encodeURIComponent(hs.id)); }, 260);
      }, conLai);
    }, 60);
  }

  /* =================================================================
     12. Trang lập lá số (bộ b, khung giấy kẻ dòng)
     ================================================================= */

  function trangLapLaSo(tv, loiThem) {
    datChuDe("b"); veDau("b", "lap-la-so"); veChan(true);
    var L = nd("trang.lapLaSo", {});
    var khoaNhap = cfg("khoaFormNhap", "thienban.form");
    var nhap = docKho("sessionStorage", khoaNhap, {});
    if (!nhap || typeof nhap !== "object") { nhap = {}; }
    if (tv && (tv.he === "battu" || tv.he === "tuvi")) { nhap.he = tv.he; }
    var namXem = cfg("namXemMacDinh", namNay());

    var s = '<div class="tb-khung"><div class="tb-lap">' +
      '<div class="tb-lap-gioi">' +
      '<span class="tb-nhan">' + esc(lay(L, "nhan", "LẬP LÁ SỐ")) + "</span>" +
      '<h1 class="tb-lap-tieu-de">' + esc(lay(L, "tieuDe", "Mở lá số của riêng bạn")) + "</h1>" +
      '<p class="tb-lap-phu">' + dong(lay(L, "phu", "Chọn hệ Tử Vi hoặc Bát Tự rồi nhập ngày giờ sinh theo dương lịch hay âm lịch. Tên gọi có thể bỏ trống.")) + "</p>" +
      '<p class="tb-lap-ghi"><strong>Về giờ sinh.</strong> ' + dong(lay(L, "ghiChuGio", GOI_Y_GIO_DAI)) + "</p>" +
      '<p class="tb-lap-ghi">Muốn bài đọc xoáy vào điều bạn đang bận lòng? <a href="#/quiz">Trả lời vài câu hỏi</a> trước, chỉ mất chừng hai phút.</p>' +
      '<div class="tb-lap-vong" aria-hidden="true">' + vongSvg() + "</div>" +
      "</div>" +
      '<div class="tb-giay">' +
      '<div class="tb-giay-dau"><h2 class="tb-giay-tieu-de">Phiếu lập lá số</h2><span class="tb-giay-so">Năm xem ' + esc(namXem) + "</span></div>" +
      formHtml("l", { thuTu: ["he", "ten", "gioi", "ngay", "gio"], nut: lay(L, "nut", "An sao và dựng bài"), goiYGio: GOI_Y_GIO_NGAN }) +
      "</div></div></div>";
    veTrang(s, "Lập lá số", "h1");

    var form = elApp.querySelector("#l-form");
    if (!form) { return; }
    datForm(form, nhap);
    ganForm(form, "l", function (raw) { ghiKho("sessionStorage", khoaNhap, raw); }, function (input, raw) {
      batDauDung(input, traLoiChoLuan(docQuiz()), raw.he, function (loi) {
        trangLapLaSo({ he: raw.he }, loi);
      });
    });
    if (loiThem) { hienLoi(form, "l", {}, chuLoi(loiThem)); }
  }

  /* =================================================================
     13. Bài luận, lá số riêng (chỉ gọi VE.*)
     ================================================================= */

  function tenHoSo(hs) {
    var t = hs && hs.input && typeof hs.input.ten === "string" ? hs.input.ten.trim() : "";
    return t;
  }

  function chuNgaySinh(inp) {
    if (!inp) { return ""; }
    return inp.ngay + "/" + inp.thang + "/" + inp.nam +
      (inp.lich === "am" ? " âm lịch" + (inp.nhuan ? " (tháng nhuận)" : "") : " dương lịch");
  }

  function chuGioSinh(inp) {
    if (!inp) { return ""; }
    if (inp.khongRoGio) { return "Không rõ giờ sinh"; }
    if (typeof inp.gio === "number" && (inp.gioChi === null || inp.gioChi === undefined)) {
      return hai(inp.gio) + ":" + hai(inp.phut || 0) + " (giờ " + CHI_TEN[chiCuaGio(inp.gio)] + ")";
    }
    if (typeof inp.gioChi === "number" && CHI_TEN[inp.gioChi]) {
      return "Giờ " + CHI_TEN[inp.gioChi] + " (" + KHUNG_GIO[inp.gioChi] + ")";
    }
    return "";
  }

  function thanhCongCu(hs, trang) {
    var id = encodeURIComponent(hs.id);
    return '<div class="tb-khung"><div class="tb-bai-thanh">' +
      '<div class="tb-bai-thanh-trai"><a class="tb-nut tb-nut--chu" href="#/thu-phong"><span aria-hidden="true">←</span> Thư phòng</a></div>' +
      '<div class="tb-bai-thanh-phai">' +
      (trang === "bai" ?
        '<a class="tb-nut tb-nut--nhat tb-nut--nho" href="#/la-so/' + id + '">Xem riêng lá số</a>' :
        '<a class="tb-nut tb-nut--nhat tb-nut--nho" href="#/bai/' + id + '">Đọc bài luận</a>') +
      '<a class="tb-nut tb-nut--nhat tb-nut--nho" href="#/lap-la-so">Lập lá số khác</a>' +
      "</div></div></div>";
  }

  function veKhongCoHoSo() {
    veTrang(baoHtml({
      vaiTro: "region",
      nhan: "THƯ PHÒNG",
      tieuDe: "Không tìm thấy lá số này",
      van: "Lá số được cất trong bộ nhớ của trình duyệt đã lập ra nó. Nếu bạn mở đường dẫn trên máy khác, trình duyệt khác, hoặc đã xóa dữ liệu duyệt web, lá số sẽ không còn ở đây. Lập lại chỉ mất chừng một phút.",
      nut: '<a class="tb-nut tb-nut--chinh" href="#/lap-la-so">Lập lại lá số</a><a class="tb-nut tb-nut--phu" href="#/thu-phong">Mở thư phòng</a>'
    }), "Không tìm thấy lá số", ".tb-bao-tieu-de");
  }

  function ganSuKienVE(goc, kq) {
    if (!goc || !coVE("ganSuKien")) { return; }
    try {
      g.VE.ganSuKien(goc, { laSo: kq.laSo, batTu: kq.batTu, bai: kq.bai || null });
    } catch (e) {
      if (g.console && g.console.warn) { g.console.warn("[Thiên Bàn] VE.ganSuKien lỗi:", e); }
    }
  }

  function trangBai(id) {
    datChuDe("b"); veDau("b", ""); veChan(true);
    var hs = timHoSo(id);
    if (!hs) { veKhongCoHoSo(); return; }
    var thieu = thieuBoPhan(["TV", "LUAN", "VE.baiHtml"]);
    if (thieu.length) { veBaoThieu(thieu, "Bài đọc"); return; }
    var kq;
    try {
      kq = dungTuHoSo(hs);
      if (!kq.bai) { delete boDem[hs.id]; kq = dungTuHoSo(hs); }   // lần trước dựng khi LUAN chưa có
    } catch (e) { veBaoLoi(e, "Bài đọc"); return; }
    var html;
    try { html = g.VE.baiHtml(kq.bai, kq.laSo, kq.batTu); } catch (e2) { veBaoLoi(e2, "Bài đọc"); return; }

    // Chọn xem theo Bát Tự: đặt tứ trụ lên đầu, bài đầy đủ ở dưới.
    var dauBT = "";
    if (hs.he === "battu" && kq.batTu && coVE("batTuHtml")) {
      try {
        dauBT = '<section class="tb-khung tb-la-so-noi" aria-label="Tứ trụ Bát Tự">' +
          '<p class="tb-bai-ghi">Bạn chọn xem theo Bát Tự: tứ trụ được đặt lên đầu, bài đọc đầy đủ theo lá số Tử Vi nằm ngay bên dưới.</p>' +
          g.VE.batTuHtml(kq.batTu) + "</section>";
      } catch (e3) { dauBT = ""; }
    }
    var ten = tenHoSo(hs);
    // Gốc riêng cho mỗi lần vẽ: sự kiện VE gắn vào đây và mất theo khi rời trang.
    veTrang(thanhCongCu(hs, "bai") + '<div id="tb-bai-goc">' + dauBT + '<div class="tb-bai-noi" id="tb-bai-noi">' + (html || "") + "</div></div>",
      ten ? "Bài đọc của " + ten : "Bài đọc lá số", null);
    ganSuKienVE(elApp.querySelector("#tb-bai-goc"), kq);
  }

  function trangLaSo(id) {
    datChuDe("b"); veDau("b", ""); veChan(true);
    var hs = timHoSo(id);
    if (!hs) { veKhongCoHoSo(); return; }
    var thieu = thieuBoPhan(["TV", "VE.laSoHtml"]);
    if (thieu.length) { veBaoThieu(thieu, "Lá số"); return; }
    var kq, html;
    try { kq = dungTuHoSo(hs); } catch (e) { veBaoLoi(e, "Lá số"); return; }
    try { html = g.VE.laSoHtml(kq.laSo, kq.namXem); } catch (e2) { veBaoLoi(e2, "Lá số"); return; }
    var ls = kq.laSo || {};
    var ten = tenHoSo(hs);
    var thong = [chuNgaySinh(hs.input), chuGioSinh(hs.input), ls.canChiNam ? "Năm " + ls.canChiNam : "", ls.amDuong || ""]
      .filter(function (x) { return x; });
    var bt = "";
    if (kq.batTu && coVE("batTuHtml")) {
      try {
        bt = '<section class="tb-la-so-noi" aria-labelledby="tb-bt-td"><h2 class="tb-muc-tieu-de" id="tb-bt-td">Tứ trụ Bát Tự</h2>' +
          g.VE.batTuHtml(kq.batTu) + "</section>";
      } catch (e3) { bt = ""; }
    }
    var s = thanhCongCu(hs, "la-so") +
      '<div class="tb-khung" id="tb-la-so-goc">' +
      '<header class="tb-trang-dau"><span class="tb-nhan">LÁ SỐ TỬ VI</span>' +
      '<h1 class="tb-trang-tieu-de">' + (ten ? "Lá số của " + esc(ten) : "Lá số của bạn") + "</h1>" +
      '<p class="tb-phu">' + esc(thong.join(" · ")) + "</p>" +
      (ls.gioUocLuong ? '<p class="tb-bai-ghi">Chưa rõ giờ sinh nên lá số tạm dùng giờ Ngọ. Vị trí cung Mệnh, cung Thân và các cung khác chỉ là ước lượng.</p>' : "") +
      "</header>" +
      '<div class="tb-la-so-noi">' + (html || "") + "</div>" + bt +
      "</div>";
    veTrang(s, ten ? "Lá số của " + ten : "Lá số", "h1");
    ganSuKienVE(elApp.querySelector("#tb-la-so-goc"), kq);
  }

  /* =================================================================
     14. Thư phòng: danh sách hồ sơ đã lưu
     ================================================================= */

  // Tóm tắt nhanh để liệt kê (chính tinh thủ Mệnh), dựng lại từ input.
  function tomTatHoSo(hs) {
    if (tomTatDem[hs.id]) { return tomTatDem[hs.id]; }
    var tt = { menh: "" };
    if (coTV()) {
      try {
        var ls = boDem[hs.id] ? boDem[hs.id].laSo : g.TV.lapLaSo(chuanInput(hs.input));
        var c = ls && ls.cung ? ls.cung[ls.menhChi] : null;
        if (c) {
          tt.menh = (c.chinhTinh && c.chinhTinh.length) ?
            c.chinhTinh.map(function (x) { return x.ten + (x.sang ? " (" + x.sang + ")" : ""); }).join(", ") :
            "Vô chính diệu";
        }
      } catch (e) { tt.menh = ""; }
    }
    tomTatDem[hs.id] = tt;
    return tt;
  }

  function kyTuDau(ten) {
    var ds = String(ten || "").trim().split(/\s+/);
    var cuoi = ds[ds.length - 1] || "";
    return cuoi ? cuoi.charAt(0).toUpperCase() : "命";
  }

  function chuNgayTao(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) { return ""; }
    return d.getDate() + "/" + (d.getMonth() + 1) + "/" + d.getFullYear();
  }

  function trangThuPhong() {
    datChuDe("b"); veDau("b", "thu-phong"); veChan(true);
    var T = nd("trang.thuPhong", {});
    var ds = dsHoSo();
    var s = '<div class="tb-khung tb-khung--vua">' +
      '<header class="tb-trang-dau"><span class="tb-nhan">LÁ SỐ ĐÃ LẬP</span>' +
      '<h1 class="tb-trang-tieu-de">' + esc(lay(T, "tieuDe", "Thư phòng")) + "</h1>" +
      '<p class="tb-muc-phu">' + dong(lay(T, "phu", "Những lá số bạn đã lập trên trình duyệt này.")) + "</p></header>";
    if (!ds.length) {
      s += '<div class="tb-tp-rong">' + conDau("tb-cd-huy") +
        "<p>" + dong(lay(T, "rong", "Thư phòng còn trống. Lá số bạn lập sẽ được cất ở đây, chỉ trên trình duyệt này.")) + "</p>" +
        '<div class="tb-bao-nut"><a class="tb-nut tb-nut--chinh" href="#/lap-la-so">' + esc(lay(T, "nut", "Lập lá số đầu tiên")) + "</a>" +
        '<a class="tb-nut tb-nut--phu" href="#/quiz">Trả lời vài câu hỏi</a></div></div>';
    } else {
      var nutMo = lay(T, "nutMo", "Mở bài đọc"), nutXoa = lay(T, "nutXoa", "Xóa");
      s += '<ul class="tb-tp-ds">' + ds.map(function (hs) {
        var ten = tenHoSo(hs);
        var tenHien = ten || "Lá số chưa đặt tên";
        var tt = tomTatHoSo(hs);
        var id = encodeURIComponent(hs.id);
        var thong = [
          "<li>Sinh <strong>" + esc(chuNgaySinh(hs.input)) + "</strong></li>",
          chuGioSinh(hs.input) ? "<li>" + esc(chuGioSinh(hs.input)) + "</li>" : "",
          tt.menh ? "<li>Mệnh: <strong>" + esc(tt.menh) + "</strong></li>" : "",
          "<li>" + (hs.he === "battu" ? "Xem theo Bát Tự" : "Xem theo Tử Vi") + "</li>",
          chuNgayTao(hs.taoLuc) ? "<li>Lập ngày " + esc(chuNgayTao(hs.taoLuc)) + "</li>" : ""
        ].join("");
        return '<li class="tb-tp-the">' +
          '<span class="tb-tp-huy" aria-hidden="true">' + esc(kyTuDau(ten)) + "</span>" +
          '<div><h2 class="tb-tp-ten">' + esc(tenHien) + '</h2><ul class="tb-tp-thong">' + thong + "</ul></div>" +
          '<div class="tb-tp-nut">' +
          '<a class="tb-nut tb-nut--chinh tb-nut--nho" href="#/bai/' + id + '" aria-label="' + esc(nutMo + ": " + tenHien) + '">' + esc(nutMo) + "</a>" +
          '<a class="tb-nut tb-nut--nhat tb-nut--nho" href="#/la-so/' + id + '" aria-label="' + esc("Lá số: " + tenHien) + '">Lá số</a>' +
          '<button type="button" class="tb-nut tb-nut--chu" data-xoa="' + esc(hs.id) + '" data-ten="' + esc(tenHien) + '" aria-label="' + esc(nutXoa + " " + tenHien) + '">' + esc(nutXoa) + "</button>" +
          "</div></li>";
      }).join("") + "</ul>";
      s += '<p class="tb-goi-y tb-tp-ghi">Lá số chỉ lưu trên trình duyệt này. Nếu xóa dữ liệu duyệt web, thư phòng cũng trống theo.' +
        (Object.keys(boNhoTam).length ? " Trình duyệt đang chặn bộ nhớ lâu dài, nên các lá số mới chỉ được giữ tới khi bạn đóng trang." : "") + "</p>";
    }
    s += "</div>";
    veTrang(s, "Thư phòng", "h1");

    Array.prototype.forEach.call(elApp.querySelectorAll("[data-xoa]"), function (nut) {
      nut.addEventListener("click", function () {
        var ten = nut.getAttribute("data-ten") || "này";
        var dongY = true;
        try { dongY = g.confirm("Xóa lá số “" + ten + "” khỏi thư phòng? Việc này không hoàn tác được."); } catch (e) { dongY = true; }
        if (!dongY) { return; }
        xoaHoSo(nut.getAttribute("data-xoa"));
        trangThuPhong();
      });
    });
  }

  /* =================================================================
     15. Khởi động (chỉ khi có trình duyệt) và xuất hàm cho kiểm thử
     ================================================================= */

  function khoiDong() {
    elApp = document.getElementById("app");
    if (!elApp) {
      elApp = document.createElement("main");
      elApp.id = "app";
      elApp.setAttribute("tabindex", "-1");
      document.body.appendChild(elApp);
    }
    elDau = document.getElementById("dau-trang");
    if (!elDau) {
      elDau = document.createElement("header");
      elDau.id = "dau-trang";
      elDau.className = "tb-dau-khung";
      elApp.parentNode.insertBefore(elDau, elApp);
    }
    elChan = document.getElementById("chan-trang");
    if (!elChan) {
      elChan = document.createElement("footer");
      elChan.id = "chan-trang";
      elChan.className = "tb-chan-khung";
      elApp.parentNode.insertBefore(elChan, elApp.nextSibling);
    }

    // Liên kết "bỏ qua": không đổi hash (tránh lẫn với định tuyến).
    var boQua = document.querySelector(".bo-qua");
    if (boQua) {
      boQua.addEventListener("click", function (e) {
        e.preventDefault();
        try { elApp.focus(); elApp.scrollIntoView(); } catch (x) { /* bỏ qua */ }
      });
    }

    // Bấm ra ngoài thì đóng menu điều hướng trên điện thoại.
    document.addEventListener("click", function (e) {
      var ds = elDau && elDau.querySelector(".tb-dieu-huong-ds.tb-mo");
      if (!ds || (e.target && e.target.closest && e.target.closest(".tb-dieu-huong"))) { return; }
      ds.classList.remove("tb-mo");
      var nut = elDau.querySelector(".tb-nut-menu");
      if (nut) { nut.setAttribute("aria-expanded", "false"); }
    });

    g.addEventListener("hashchange", function () { dinhTuyen(false); });
    // Tab khác thêm/xóa lá số → làm mới thư phòng đang mở.
    g.addEventListener("storage", function (e) {
      if (e && e.key === cfg("khoaHoSo", "thienban.hoso") && tuyenHienTai === "/thu-phong") { dinhTuyen(true); }
    });
    dinhTuyen(true);
  }

  APP.esc = esc;
  APP.dong = dong;
  APP.vanHtml = vanHtml;
  APP.kiemForm = kiemForm;
  APP.chiCuaGio = chiCuaGio;
  APP.phanTichHash = phanTichHash;
  APP.chuanInput = chuanInput;
  APP.vongSvg = vongSvg;
  APP.huyHieu = huyHieu;
  APP.dsHoSo = dsHoSo;
  APP.dungTuHoSo = dungTuHoSo;
  APP.lamMoi = function () { if (elApp) { dinhTuyen(true); } };

  if (typeof document !== "undefined" && document && typeof document.getElementById === "function") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", khoiDong);
    } else {
      khoiDong();
    }
  }
})(typeof window !== "undefined" ? window : globalThis);
