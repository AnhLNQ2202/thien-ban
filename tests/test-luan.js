/*
 * Thiên Bàn — tests/test-luan.js (LUAN)
 * Chạy: node tests/test-luan.js   (không cần thư viện ngoài)
 * Kiểm bộ dựng bài luận (assets/js/luan.js) theo docs/SPEC.md §7 và docs/STYLE.md:
 *   cấu trúc 7 phần / 81 mục, kiểu visual, token, chuỗi cấm, HTML an toàn, tính ổn định,
 *   cá nhân hóa theo quiz, vô chính diệu, đầu vào thiếu, và một lượt quét nhiều lá số ngẫu nhiên.
 */
"use strict";
var path = require("path");
var fs = require("fs");

var N = require("./node-load");
var TV = N.TV, BT = N.BT, ND = N.ND, LUAN = N.LUAN, VE = N.VE;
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
function nhom(ten, f) {
  var truoc = truot;
  try { f(); } catch (e) { kiem(false, ten + ": ném lỗi", e && e.stack ? e.stack.split("\n").slice(0, 3).join(" | ") : String(e)); }
  console.log((truot === truoc ? "✓ " : "✗ ") + ten);
}

/* ---------- tiện ích ---------- */
function dauVao(k, them) {
  var inp = {}, s = FX[k].sinh, x;
  for (x in s) { inp[x] = s[x]; }
  if (typeof inp.gioChi === "string") { delete inp.gioChi; }   // mẫu B ghi tên chi; engine tự suy từ giờ
  inp.namXem = 2026;
  for (x in (them || {})) { inp[x] = them[x]; }
  return inp;
}
var QUIZ = { quan_tam: "su_nghiep", nghe: "lam_cong", tinh: "co_doi", chang: "nga_re", nhan_xet: "nghi_sau", chanh_long: "chua_du", met_moi: "thu_minh" };
function dung(k, quiz, opts, them) {
  var inp = dauVao(k, them);
  var laSo = TV.lapLaSo(inp), batTu = BT.lapBatTu(inp);
  return { inp: inp, laSo: laSo, batTu: batTu, bai: LUAN.dungBai(laSo, batTu, quiz === undefined ? QUIZ : quiz, opts || { namXem: 2026, he: "tuvi", ten: inp.ten }) };
}
function dsMuc(bai) {
  var a = [];
  bai.phan.forEach(function (p) { p.muc.forEach(function (m) { a.push(m); }); });
  return a;
}
// Bỏ thẻ: thẻ trong dòng (strong) bỏ hẳn, thẻ khối đổi thành khoảng trắng.
function chu(html) { return String(html).replace(/<\/?strong>/g, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim(); }
function mucTheoMa(bai, ma) { return dsMuc(bai).filter(function (m) { return m.ma === ma; })[0]; }

// Kiểu visual SPEC §7 gán cho từng mục.
var VISUAL = {
  tong_the: "minilaso", menh_cuc: "canbang", phuc_duc: "thecung", can_luong: "thuoccan", do_hiem: "dohiem", hoa_ky: "tuhoa",
  quan_loc: "thecung", tam_hop: "tamphuong", no_boc: "thecung", thien_di: "thecung", phat_quan: "duongvan",
  tai_bach: "thecung", dien_trach: "thecung", an_cu: "matran",
  phu_the: "thecung", duyen_chin: "matran", tu_tuc: "thecung", phu_mau: "thecung", huynh_de: "thecung",
  tat_ach: "thecung", tang_phu: "nguhanh",
  ban_do_van: "duongvan", chang_nay: "doanvan", chang_toi: "doanvan", nam_nay: "luunien", nam_toi: "luunien",
  muoi_hai_thang: "nhiet", tam_nam: "luunien8", viec_lon: "matran",
  tu_hoa_mach: "tuhoa", manh_mong: "cancung", doi_chieu_bt: "battu", cam_tay: "camtay"
};
// Trường bắt buộc trong data của từng kiểu (đối tượng) hoặc của phần tử đầu (mảng).
var KHOA_VISUAL = {
  minilaso: ["menh", "than", "cuc", "napAm"], thecung: ["key", "ten", "chiTen", "chinhTinh", "tot", "xau", "diem", "nhan"],
  canbang: ["menh", "cuc", "loai"], thuoccan: ["tong", "moTa", "min", "max"], dohiem: ["gt", "giai"], tuhoa: ["loc", "quyen", "khoa", "ky"],
  tamphuong: ["ban", "tamHop", "xung"], duongvan: ["tuTuoi", "denTuoi", "cungTen", "sao", "diem", "hienTai"],
  doanvan: ["tuTuoi", "denTuoi", "cungTen", "sao", "diem", "nhan"], luunien: ["nam", "canChi", "tuoi", "cungTen", "diem", "nhan", "sao"],
  luunien8: ["nam", "canChi", "diem", "nhan"], nhiet: ["thang", "diem", "nhan"], matran: ["nam", "viec", "o"],
  cancung: ["ten", "diem", "nhan"], battu: ["tru", "nhatChu", "nguHanhPct", "ketLuan"], nguhanh: ["Kim", "Mộc", "Thủy", "Hỏa", "Thổ"],
  camtay: ["dong", "loiKhuyen"]
};

var A = dung("A"), B = dung("B");

/* ======================= 1. CẤU TRÚC ======================= */
nhom("Cấu trúc: 7 phần, 81 mục, đúng thứ tự và mã mục của SPEC §7", function () {
  [A, B].forEach(function (X, i) {
    var bai = X.bai, t = "mẫu " + "AB"[i] + ": ";
    bang(bai.phan.length, 7, t + "số phần");
    bang(bai.phan.map(function (p) { return p.so; }).join(","), "I,II,III,IV,V,VI,VII", t + "số La Mã của phần");
    var muc = dsMuc(bai);
    bang(muc.length, 81, t + "số mục");
    bang(muc.map(function (m) { return m.so; }).join(","), LUAN.DS_MUC.map(function (x) { return x.so; }).join(","), t + "số thứ tự mục 1..81");
    bang(muc.map(function (m) { return m.ma; }).join(","), LUAN.DS_MUC.map(function (x) { return x.ma; }).join(","), t + "mã mục");
    bang(bai.phan.map(function (p) { return p.muc.length; }).join(","), "17,14,10,12,9,11,8", t + "số mục mỗi phần");
    bai.phan.forEach(function (p) {
      kiem(!!p.ten && !!p.tenPhu && !!p.phu && !!p.nghi, t + "phần " + p.so + " đủ tên, tên phụ, phụ đề, câu nghỉ");
      kiem(Array.isArray(p.cungLienQuan) && p.cungLienQuan.length >= 2, t + "phần " + p.so + " có bảng cung liên quan", p.cungLienQuan && p.cungLienQuan.length);
      kiem(!!p.tamPhuong && !!p.tamPhuong.ban && p.tamPhuong.tamHop.length === 2 && !!p.tamPhuong.xung, t + "phần " + p.so + " có tam phương");
      kiem(!!p.diemNguon && p.diemNguon.diem === Math.max(22, Math.min(88, 50 + 7 * (p.diemNguon.tro - p.diemNguon.ep))), t + "phần " + p.so + ": điểm nguồn khớp công thức", p.diemNguon);
    });
    kiem(typeof bai.tieuDe === "string" && bai.tieuDe.length > 5, t + "có tiêu đề bài");
    bang(bai.heThong, "Tử Vi", t + "heThong");
    bang(bai.the.length, 3, t + "ba thẻ chỉ số");
    bang(bai.doHiem.length, 4, t + "bốn nét độ hiếm");
    kiem(bai.doHiem.every(function (x) { return typeof x.pct === "number" && x.pct > 0 && x.pct < 100 && x.gt && x.giai; }), t + "độ hiếm có tỷ lệ từ TK", bai.doHiem);
    kiem(bai.thongTin.length >= 9 && bai.thongTin.every(function (r) { return r.length === 2 && r[0] && r[1]; }), t + "bảng thông tin lá số");
    bang(bai.docNhanh.length, 8, t + "đọc nhanh 8 mục");
    kiem(bai.docNhanh.every(function (n) { return n >= 1 && n <= 81; }), t + "đọc nhanh trỏ tới mục có thật");
    bang(bai.diemCung.length, 12, t + "12 cung theo điểm");
    kiem(bai.diemCung.every(function (c, j) { return j === 0 || bai.diemCung[j - 1].diem >= c.diem; }), t + "điểm cung sắp giảm dần");
    kiem(["loc", "quyen", "khoa", "ky"].every(function (h) { return bai.tuHoaMap[h] && bai.tuHoaMap[h].sao && bai.tuHoaMap[h].cungTen; }), t + "bản đồ tứ hóa đủ bốn ngôi");
    kiem(!!bai.chanDung && !!bai.chanDung.ten && bai.chanDung.he === "Tử Vi", t + "có hình mẫu Tử Vi");
    kiem(!!bai.chanDungBT && bai.chanDungBT.he === "Bát Tự", t + "có hình mẫu Bát Tự");
    kiem(!!bai.loiKet && !!bai.loiKet.van, t + "có lời kết");
    bang(JSON.stringify(bai.loi), "[]", t + "không có lỗi khi dựng");
  });
  // khớp với lá số tham chiếu A
  bang(A.bai.the[0].gt, "Tham Lang", "A: thẻ chính tinh thủ Mệnh");
  kiem(/ĐỘ SÁNG H/.test(A.bai.the[0].nhan), "A: thẻ ghi độ sáng H", A.bai.the[0].nhan);
  kiem(/PHU THÊ/.test(A.bai.the[1].nhan), "A: Thân cư Phu Thê", A.bai.the[1].nhan);
  kiem(/3 LƯỢNG 8 CHỈ/.test(A.bai.the[2].nhan), "A: cân lượng 3 lượng 8 chỉ", A.bai.the[2].nhan);
  bang(A.bai.diemCung[0].ten + ":" + A.bai.diemCung[0].diem, "Tật Ách:88", "A: cung cao điểm nhất");
  bang(A.bai.chanDung.key, "tham_lang_ham", "A: hình mẫu theo Tham Lang hãm");
});

/* ======================= 2. TỪNG MỤC ======================= */
nhom("Mỗi mục đủ ba lớp moc / tomTat / van, không rỗng, không token, không chuỗi cấm", function () {
  [A, B].forEach(function (X, i) {
    var t = "mẫu " + "AB"[i] + " mục ";
    bang(JSON.stringify(LUAN.kiemBai(X.bai)), "[]", "mẫu " + "AB"[i] + ": LUAN.kiemBai sạch");
    dsMuc(X.bai).forEach(function (m) {
      var c = chu(m.van), soDoan = (m.van.match(/<p>|<li>/g) || []).length;
      kiem(typeof m.tieuDe === "string" && m.tieuDe.length > 3 && !/\{/.test(m.tieuDe), t + m.so + ": tiêu đề", m.tieuDe);
      kiem(m.moc.length >= 30 && m.moc.length <= 260, t + m.so + " (" + m.ma + "): câu neo dài vừa phải", m.moc.length);
      kiem(m.tomTat.length >= 40, t + m.so + " (" + m.ma + "): có tóm tắt", m.tomTat);
      kiem(c.length >= 500, t + m.so + " (" + m.ma + "): thân bài đủ dài", c.length);
      kiem(soDoan >= 3, t + m.so + " (" + m.ma + "): ít nhất 3 đoạn (hoặc dòng danh sách)", soDoan);
      kiem(/^<p>/.test(m.van) && !/<(?!\/?(p|strong|ol|ul|li)\b)/.test(m.van), t + m.so + ": van chỉ dùng thẻ p/strong/ol/ul/li", (m.van.match(/<(?!\/?(p|strong|ol|ul|li)\b)[^>]*>/) || [""])[0]);
      [m.moc, m.tomTat, m.van].forEach(function (s) {
        kiem(!/\{[A-Za-z0-9_]+\}/.test(s), t + m.so + ": không còn token", (s.match(/\{[A-Za-z0-9_]+\}/) || [""])[0]);
        kiem(!/undefined|NaN|\[object|\bnull\b/.test(s), t + m.so + ": không có undefined/NaN/null", (s.match(/.{0,30}(undefined|NaN|\[object|\bnull\b).{0,30}/) || [""])[0]);
      });
      kiem(!/\*\*/.test(m.van), t + m.so + ": ** đã đổi thành <strong>");
      kiem(!/ {2,}| ,| \.|\.\.|,,|\(\)/.test(c), t + m.so + ": không có dấu câu lỗi", (c.match(/.{0,30}( {2,}| ,| \.|\.\.|,,|\(\)).{0,30}/) || [""])[0]);
    });
  });
});

nhom("Kiểu visual đúng SPEC §7 và data đủ trường", function () {
  [A, B].forEach(function (X, i) {
    var t = "mẫu " + "AB"[i] + " ";
    dsMuc(X.bai).forEach(function (m) {
      var can = VISUAL[m.ma] || null;
      if (!can) { kiem(!m.visual, t + m.ma + ": không có visual"); return; }
      kiem(!!m.visual && m.visual.type === can, t + m.ma + ": visual = " + can, m.visual && m.visual.type);
      if (!m.visual) { return; }
      var d = m.visual.data, mau = Array.isArray(d) ? d[0] : d;
      kiem(mau != null && (!Array.isArray(d) || d.length > 0), t + m.ma + ": data không rỗng");
      (KHOA_VISUAL[can] || []).forEach(function (k) { kiem(mau != null && Object.prototype.hasOwnProperty.call(mau, k), t + m.ma + ": data có trường " + k); });
    });
    var mt = mucTheoMa(X.bai, "viec_lon").visual.data;
    bang(mt.nam.length, 8, t + "ma trận 8 năm");
    bang(mt.nam[0], 2026, t + "ma trận bắt đầu từ năm xem");
    kiem(mt.o.length === mt.viec.length && mt.o.every(function (r) { return r.length === 8 && r.every(function (v) { return v === 0 || v === 1 || v === 2; }); }), t + "ô ma trận ∈ {0,1,2}", mt.o);
    bang(mucTheoMa(X.bai, "muoi_hai_thang").visual.data.length, 12, t + "bảng nhiệt 12 tháng");
    bang(mucTheoMa(X.bai, "tam_nam").visual.data.length, 8, t + "luunien8 đủ 8 năm");
    bang(mucTheoMa(X.bai, "manh_mong").visual.data.length, 12, t + "cancung đủ 12 cung");
    bang(mucTheoMa(X.bai, "doi_chieu_bt").visual.data.tru.length, 4, t + "battu đủ 4 trụ");
    bang(mucTheoMa(X.bai, "cam_tay").visual.data.loiKhuyen.length, 3, t + "camtay có 3 lời khuyên");
    kiem(mucTheoMa(X.bai, "ban_do_van").visual.data.filter(function (v) { return v.hienTai; }).length === 1, t + "duongvan đánh dấu đúng một chặng đang đi");
    var nh = mucTheoMa(X.bai, "tang_phu").visual.data, tong = nh.Kim + nh["Mộc"] + nh["Thủy"] + nh["Hỏa"] + nh["Thổ"];
    kiem(tong >= 98 && tong <= 102, t + "ngũ hành cộng lại ≈ 100%", tong);
  });
  var tc = mucTheoMa(A.bai, "quan_loc").visual.data;
  bang(tc.chinhTinh.join(","), "Thất Sát (H)", "A: thẻ cung Quan Lộc có Thất Sát (H)");
  bang(tc.diem, 50, "A: điểm Quan Lộc = 50");
  var ln = mucTheoMa(A.bai, "nam_nay").visual.data, L = A.laSo.luu(2026);
  bang(ln.diem, L.diem, "A: điểm năm nay khớp laSo.luu");
  bang(ln.cungTen, A.laSo.cung[L.tieuHanChi].ten, "A: cung tiểu hạn khớp laSo.luu");
});

/* ======================= 3. NEO VÀO LÁ SỐ ======================= */
nhom("Nội dung neo đúng sao, cung, vận của lá số", function () {
  var a2 = chu(mucTheoMa(A.bai, "chinh_tinh_menh").van);
  kiem(/cung Mệnh/.test(a2) && /Tý/.test(a2) && /Tham Lang \(H\)/.test(a2), "A: mục 2 nêu Mệnh tại Tý, Tham Lang (H)");
  kiem(/<strong>Tham Lang \(H\)<\/strong>/.test(mucTheoMa(A.bai, "chinh_tinh_menh").van), "A: tên sao in đậm kèm độ sáng");
  kiem(/Thất Sát \(H\)/.test(chu(mucTheoMa(A.bai, "quan_loc").van)), "A: mục Quan Lộc nêu Thất Sát (H)");
  kiem(/Lộ Bàng Thổ/.test(chu(mucTheoMa(A.bai, "menh_cuc").van)) && /Thổ Ngũ Cục/.test(mucTheoMa(A.bai, "menh_cuc").tomTat), "A: mục Mệnh – Cục nêu nạp âm và cục");
  kiem(/3 lượng 8 chỉ/.test(chu(mucTheoMa(A.bai, "can_luong").van)), "A: mục cân lượng nêu 3 lượng 8 chỉ");
  kiem(/35 đến 44 tuổi/.test(chu(mucTheoMa(A.bai, "chang_nay").van)) && /Tử Tức/.test(chu(mucTheoMa(A.bai, "chang_nay").van)), "A: chặng đang đi 35–44 tuổi qua cung Tử Tức");
  kiem(/Năm 2026 là năm Bính Ngọ/.test(chu(mucTheoMa(A.bai, "nam_nay").van)), "A: năm nay 2026 Bính Ngọ");
  kiem(/2027/.test(mucTheoMa(A.bai, "nam_toi").tieuDe), "A: tiêu đề năm tới có năm", mucTheoMa(A.bai, "nam_toi").tieuDe);
  kiem(/Nguyễn Văn A/.test(chu(mucTheoMa(A.bai, "tong_the").van)), "A: gọi tên người xem");
  kiem(/Giáp/.test(chu(mucTheoMa(A.bai, "doi_chieu_bt").van)), "A: mục đối chiếu nêu nhật chủ Giáp");
  // Mẫu B: Tài Bạch và Phu Thê vô chính diệu → phải ghi rõ "mượn"
  var b32 = chu(mucTheoMa(B.bai, "tai_bach").van), b42 = chu(mucTheoMa(B.bai, "phu_the").van);
  kiem(/vô chính diệu/.test(b32) && /mượn/.test(b32), "B: cung Tài Bạch vô chính diệu, có ghi mượn sao");
  kiem(/vô chính diệu/.test(b42) && /mượn/.test(b42), "B: cung Phu Thê vô chính diệu, có ghi mượn sao");
  kiem(/sao mượn/.test(mucTheoMa(B.bai, "tai_bach").tomTat), "B: tóm tắt ghi 'sao mượn'", mucTheoMa(B.bai, "tai_bach").tomTat);
  bang(mucTheoMa(B.bai, "tai_bach").visual.data.chinhTinh.length, 0, "B: thẻ cung Tài Bạch không có chính tinh");
});

/* ======================= 4. KHÔNG LẶP, ỔN ĐỊNH ======================= */
nhom("Không lặp nguyên văn một đoạn; cùng đầu vào → cùng bài", function () {
  [A, B].forEach(function (X, i) {
    var da = {}, lap = [];
    dsMuc(X.bai).forEach(function (m) {
      m.van.split(/<\/p>|<\/li>/).forEach(function (p) {
        p = chu(p);
        if (p.length < 60) { return; }
        if (da[p]) { lap.push(m.so + "≈" + da[p] + ": " + p.slice(0, 50)); } else { da[p] = m.so; }
      });
    });
    bang(lap.length, 0, "mẫu " + "AB"[i] + ": không đoạn nào lặp lại");
    if (lap.length) { loiDs.push("   " + lap.slice(0, 3).join(" || ")); }
  });
  bang(JSON.stringify(dung("A").bai), JSON.stringify(A.bai), "A: dựng hai lần ra cùng một bài");
  kiem(JSON.stringify(A.bai) !== JSON.stringify(B.bai), "A và B ra hai bài khác nhau");
  kiem(JSON.parse(JSON.stringify(A.bai)).phan.length === 7, "bài là JSON thuần, tuần tự hóa được");
});

/* ======================= 5. CÁ NHÂN HÓA THEO QUIZ ======================= */
nhom("Quiz đổi thứ tự đọc nhanh và chèn đoạn cá nhân hóa", function () {
  var kq = dung("A", null), tinh = dung("A", { quan_tam: "tinh_duyen", tinh: "le_bong", nghe: "lam_chu" });
  bang(JSON.stringify(LUAN.kiemBai(kq.bai)), "[]", "không quiz: bài vẫn sạch");
  bang(JSON.stringify(LUAN.kiemBai(tinh.bai)), "[]", "quiz khác: bài vẫn sạch");
  kiem(A.bai.docNhanh[0] === 18 && tinh.bai.docNhanh[0] === 42 && kq.bai.docNhanh[0] === 1, "đọc nhanh ưu tiên theo điều bận tâm", [A.bai.docNhanh[0], tinh.bai.docNhanh[0], kq.bai.docNhanh[0]]);
  kiem(chu(mucTheoMa(A.bai, "nghe_hop").van).indexOf("đang làm công") >= 0, "làm công: mục nghề hợp có câu riêng");
  kiem(chu(mucTheoMa(tinh.bai, "ban_doi").van).indexOf("lẻ bóng") >= 0, "lẻ bóng: mục bạn đời có câu riêng");
  bang(mucTheoMa(tinh.bai, "viec_lon").visual.data.viec.length, 4, "làm chủ: ma trận thêm hàng Mở rộng làm ăn");
  bang(mucTheoMa(A.bai, "viec_lon").visual.data.viec.join("|"), "Cưới hỏi|Mua nhà đất|Đổi việc", "mặc định: ba việc theo SPEC");
  kiem(chu(mucTheoMa(kq.bai, "tong_the").van).length < chu(mucTheoMa(A.bai, "tong_the").van).length, "không quiz: mục 1 không có đoạn cá nhân hóa");
});

/* ======================= 6. TÊN GỌI, HTML AN TOÀN ======================= */
nhom("Tên gọi và escape HTML", function () {
  var kt = dung("A", QUIZ, { namXem: 2026, ten: "" }, { ten: "" });
  bang(kt.bai.ten, "", "không tên: bai.ten rỗng");
  bang(kt.bai.loiKet.tieuDe, "Gửi bạn", "không tên: lời kết gửi 'bạn'");
  kiem(!/Nguyễn Văn A/.test(JSON.stringify(kt.bai)), "không tên: bài không còn tên mẫu");
  bang(JSON.stringify(LUAN.kiemBai(kt.bai)), "[]", "không tên: bài sạch");
  var xau = dung("A", QUIZ, { namXem: 2026, ten: "<img src=x onerror=1> & \"A\"" }, { ten: "<img src=x onerror=1> & \"A\"" });
  var j = dsMuc(xau.bai).map(function (m) { return m.van; }).join("");
  kiem(j.indexOf("<img") < 0, "tên chứa thẻ HTML không lọt vào van");
  kiem(j.indexOf("&lt;img src=x onerror=1&gt; &amp;") >= 0, "tên được escape đúng");
  bang(LUAN.md("a < b & **c**"), "a &lt; b &amp; <strong>c</strong>", "LUAN.md: escape rồi mới in đậm");
});

/* ======================= 7. GIỌNG VĂN (STYLE §1, §6) ======================= */
nhom("Không dùng lời phán, không tên cấm", function () {
  var CAM = /sẽ chết|sẽ ly hôn|đại họa|định mệnh|số bạn phải|chắc chắn sẽ|tai họa/i;
  var TEN_CAM = ["Trụ Quốc", "Thuyết Khách", "Minh Chủ", "Quan Giữ Phép", "Nguyệt Chủ", "Mãnh Tướng", "Giám Định Quan", "Đại Tướng Quân", "Thủ Khố Đại Thần", "Tông Chủ", "Trạng Nguyên",
    "Phúc Vương", "Lãng Tử Kỳ Tài", "Thủy Sư Đô Đốc", "Quân Sư", "Quan Chấp Cân", "Thành Chủ", "Quan Coi Kho Lương", "Ngự Sử Đại Phu", "Thái Phó", "Tiên Phong Phá Trận"];
  [A, B].forEach(function (X, i) {
    var all = chu(JSON.stringify(X.bai));
    kiem(!CAM.test(all), "mẫu " + "AB"[i] + ": không có lời phán chết chóc, ly hôn, định mệnh", (all.match(new RegExp(".{0,40}(" + CAM.source + ").{0,40}", "i")) || [""])[0]);
    TEN_CAM.forEach(function (ten) { kiem(all.indexOf(ten) < 0, "mẫu " + "AB"[i] + ": không dùng danh xưng cấm “" + ten + "”"); });
    // Người viết không xưng "tôi"; chữ "tôi" chỉ được có trong lời trích “…” cụm danh từ "cái tôi", hoặc động từ "tôi rèn/tôi luyện".
    var than = chu(dsMuc(X.bai).map(function (m) { return m.van; }).join(" ")).replace(/“[^”]*”/g, "").replace(/cái tôi|tôi (rèn|luyện)/g, "");   // "tôi rèn", "tôi luyện" là động từ
    kiem(!/(^|[^A-Za-zÀ-ỹ])tôi([^A-Za-zÀ-ỹ]|$)/i.test(than), "mẫu " + "AB"[i] + ": thân bài không xưng “tôi”", (than.match(/.{0,40}(^|[^A-Za-zÀ-ỹ])tôi([^A-Za-zÀ-ỹ]|$).{0,30}/i) || [""])[0]);
  });
  kiem(/khám/.test(chu(mucTheoMa(A.bai, "tat_ach").van)), "mục Tật Ách nhắc khám định kỳ, không chẩn đoán");
});

/* ======================= 8. ĐẦU VÀO THIẾU ======================= */
nhom("Đầu vào thiếu: không Bát Tự, không rõ giờ, lá số đã qua JSON, sai kiểu", function () {
  var inp = dauVao("A");
  var khongBT = LUAN.dungBai(TV.lapLaSo(inp), null, null, {});
  bang(JSON.stringify(LUAN.kiemBai(khongBT)), "[]", "không Bát Tự: bài sạch");
  bang(khongBT.chanDungBT, null, "không Bát Tự: không có hình mẫu Bát Tự");
  kiem(!mucTheoMa(khongBT, "doi_chieu_bt").visual, "không Bát Tự: mục 76 không vẽ tứ trụ");
  kiem(mucTheoMa(khongBT, "tang_phu").visual.type === "nguhanh", "không Bát Tự: ngũ hành ước theo lá số");

  var inp2 = dauVao("A", { khongRoGio: true, gio: null, phut: null });
  var ls2 = TV.lapLaSo(inp2), bai2 = LUAN.dungBai(ls2, BT.lapBatTu(inp2), null, {});
  bang(JSON.stringify(LUAN.kiemBai(bai2)), "[]", "không rõ giờ: bài sạch");
  kiem(/chưa rõ giờ sinh/.test(chu(mucTheoMa(bai2, "tong_the").van)), "không rõ giờ: mục 1 có ghi chú");
  kiem(bai2.thongTin.some(function (r) { return r[0] === "Giờ" && /chưa rõ/.test(r[1]); }), "không rõ giờ: bảng thông tin ghi chú");

  var tron = JSON.parse(JSON.stringify(TV.lapLaSo(inp)));          // mất các hàm luu(), thangHan()…
  var bai3 = LUAN.dungBai(tron, null, null, { namXem: 2026 });
  bang(JSON.stringify(LUAN.kiemBai(bai3)), "[]", "lá số đã qua JSON: vẫn dựng đủ 81 mục sạch");

  var nho = dauVao("A", { nam: 2021 }), bai4 = LUAN.dungBai(TV.lapLaSo(nho), BT.lapBatTu(nho), null, {});
  bang(JSON.stringify(LUAN.kiemBai(bai4)), "[]", "trẻ nhỏ: bài sạch");
  kiem(/chưa tới lúc/.test(chu(mucTheoMa(bai4, "duyen_chin").van)), "trẻ nhỏ: mục duyên có ghi chú tuổi");

  var gia = dauVao("A", { nam: 1936 }), bai5 = LUAN.dungBai(TV.lapLaSo(gia), BT.lapBatTu(gia), null, {});
  bang(JSON.stringify(LUAN.kiemBai(bai5)), "[]", "người cao tuổi: bài sạch");

  var nem = 0;
  [null, undefined, {}, { cung: [] }, "x", 5].forEach(function (x) { try { LUAN.dungBai(x); } catch (e) { nem++; } });
  bang(nem, 6, "lá số sai kiểu → ném lỗi rõ ràng");

  var he = LUAN.dungBai(TV.lapLaSo(inp), BT.lapBatTu(inp), null, { he: "battu" });
  bang(he.heThong, "Tử Vi · Bát Tự", "chọn xem theo Bát Tự: heThong ghi cả hai hệ");
  var nx = LUAN.dungBai(TV.lapLaSo(dauVao("A", { namXem: 2030 })), null, null, { namXem: 2030 });
  bang(mucTheoMa(nx, "viec_lon").visual.data.nam[0], 2030, "opts.namXem đổi năm xem");
});

/* ======================= 9. VẼ BÀI ======================= */
nhom("VE.baiHtml vẽ được bài do LUAN dựng", function () {
  kiem(!!VE && typeof VE.baiHtml === "function", "ve-bai.js nạp được trong Node");
  if (!VE) { return; }
  [A, B].forEach(function (X, i) {
    var html = VE.baiHtml(X.bai, X.laSo, X.batTu), t = "mẫu " + "AB"[i] + ": ";
    kiem(html.length > 200000, t + "HTML đủ dài", html.length);
    for (var n = 1; n <= 81; n++) { kiem(html.indexOf("id=\"vb-muc-" + n + "\"") >= 0, t + "có mục " + n); }
    bang((html.match(/class="vb-phan"/g) || []).length, 7, t + "7 phần");
    kiem(!/undefined|NaN|\[object/.test(html), t + "HTML không có undefined/NaN", (html.match(/.{0,40}(undefined|NaN|\[object).{0,40}/) || [""])[0]);
    kiem(!/\{[a-zA-Z_]+\}/.test(html.replace(/<style[\s\S]*?<\/style>/g, "")), t + "HTML không còn token");
    dsMuc(X.bai).forEach(function (m) {
      if (m.visual) { kiem(VE.visualHtml(m.visual, { laSo: X.laSo, batTu: X.batTu }).length > 40, t + "vẽ được visual " + m.visual.type + " của mục " + m.so); }
    });
  });
});

/* ======================= 10. QUÉT NHIỀU LÁ SỐ ======================= */
nhom("Quét 240 lá số ngẫu nhiên (1930–2025, đủ giới, lịch, giờ, quiz): không lỗi", function () {
  var hat = 20261204;
  function rnd(n) { hat = (hat * 1103515245 + 12345) & 0x7fffffff; return hat % n; }
  var CHON = {};
  ND.quiz.buoc.forEach(function (b) { if (b.loai === "hoi") { CHON[b.ma] = b.chon.map(function (c) { return c.ma; }); } });
  var soBai = 0, loi = [], ngan = 1e9;
  for (var i = 0; i < 240; i++) {
    var inp = {
      ten: i % 3 ? "Lê Thị C" : "", gioiTinh: rnd(2) ? "nam" : "nu", lich: rnd(5) ? "duong" : "am", ngay: 1 + rnd(28), thang: 1 + rnd(12), nam: 1930 + rnd(96),
      nhuan: false, gio: rnd(24), phut: rnd(60), gioChi: null, khongRoGio: rnd(9) === 0, namXem: 2026 + rnd(3)
    };
    if (inp.khongRoGio) { inp.gio = null; inp.phut = null; }
    var laSo, batTu = null, quiz = null;
    try { laSo = TV.lapLaSo(inp); } catch (e) { continue; }           // ngày âm không tồn tại
    if (rnd(6)) { try { batTu = BT.lapBatTu(inp); } catch (e2) { batTu = null; } }
    if (rnd(4)) { quiz = {}; Object.keys(CHON).forEach(function (k) { quiz[k] = CHON[k][rnd(CHON[k].length)]; }); }
    try {
      var bai = LUAN.dungBai(laSo, batTu, quiz, { namXem: inp.namXem, he: rnd(2) ? "tuvi" : "battu", ten: inp.ten });
      soBai++;
      LUAN.kiemBai(bai).forEach(function (x) { if (loi.length < 5) { loi.push(x + " " + JSON.stringify(inp)); } });
      dsMuc(bai).forEach(function (m) { var l = chu(m.van).length; if (l < ngan) { ngan = l; } });
      if (VE && i % 8 === 0) {
        var html = VE.baiHtml(bai, laSo, batTu);
        if (html.indexOf("id=\"vb-muc-81\"") < 0 || /undefined|NaN|\[object/.test(html)) { loi.push("VE.baiHtml lỗi " + JSON.stringify(inp)); }
      }
    } catch (e3) {
      if (loi.length < 5) { loi.push("ném lỗi: " + e3.message + " " + JSON.stringify(inp)); }
    }
  }
  kiem(soBai >= 200, "dựng được ít nhất 200 bài", soBai);
  bang(loi.length, 0, "không bài nào lỗi");
  loi.forEach(function (x) { loiDs.push("   " + x); });
  kiem(ngan >= 500, "mục ngắn nhất trong cả lượt quét ≥ 500 ký tự", ngan);
});

/* ======================= TÓM TẮT ======================= */
console.log("");
if (truot === 0) {
  console.log("PASS — " + dat + " kiểm thử đạt, 0 trượt.");
} else {
  console.log("FAIL — " + dat + " đạt, " + truot + " trượt:");
  loiDs.slice(0, 60).forEach(function (x) { console.log("  ✗ " + x); });
  process.exitCode = 1;
}
