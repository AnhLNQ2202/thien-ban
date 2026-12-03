/*
 * Thiên Bàn — assets/js/battu.js  (ENGINE-BT)
 * ------------------------------------------------------------------
 * Bát Tự (Tứ Trụ): lập bốn trụ năm – tháng – ngày – giờ, tàng can, thập thần,
 * nạp âm, ngũ hành có trọng số, thân vượng/nhược, dụng thần, khởi vận,
 * 8 đại vận và lưu niên. Global: BT.
 *
 * TỰ CHỨA: không cần lich.js lúc chạy. Nếu trang đã nạp TV.lich (amSangDuong,
 * duongSangAm) thì dùng để đổi lịch; nếu không có (hoặc trả về sai dạng) thì dùng
 * bản cài đặt rút gọn thuật toán âm lịch Hồ Ngọc Đức ở mục 3 của file này.
 *
 * QUY ƯỚC VÀ CÔNG THỨC (ghi rõ để các phần khác đối chiếu)
 *  1. Giờ sinh là giờ đồng hồ theo múi +7 (đổi bằng input.muiGio). Không quy đổi
 *     sang giờ Mặt Trời thực.
 *  2. Kinh độ Mặt Trời: Meeus (chương 25/32), dùng chuỗi VSOP87 rút gọn của Phụ lục III
 *     cho kinh độ Trái Đất, cộng 180°, chuyển FK5, chương động 4 số hạng chính, quang sai
 *     −20,4898″/R; có hiệu chỉnh ΔT (đa thức Espenak–Meeus rút gọn). Đối chiếu các mốc
 *     phân/chí/Lập Xuân 2000–2025: lệch dưới 1 phút.
 *  3. Thời điểm tiết khí: lặp Newton trên λ(t) = góc đích, mỗi bước
 *     t += Δλ / 360 × 365,2422 ngày, dừng khi |Δλ| < 1e-7°.
 *  4. Trụ năm đổi ở Lập Xuân (λ = 315°). Trụ tháng theo 12 tiết; tháng Dần bắt đầu
 *     ở 315°, mỗi tháng 30°: k = floor(((λ − 315) mod 360) / 30), chi tháng = (k + 2) mod 12.
 *     Can tháng theo ngũ hổ độn: can tháng Dần = ((canNăm mod 5) × 2 + 2) mod 10, cộng k.
 *  5. Trụ ngày từ số ngày Julius (JDN) của ngày dương lịch: can = (JDN + 9) mod 10,
 *     chi = (JDN + 1) mod 12. Sinh từ 23:00 trở đi: giờ Tý muộn, trụ ngày tính sang ngày hôm sau.
 *  6. Trụ giờ theo ngũ thử độn: can giờ Tý = (canNgày mod 5) × 2; giờ chi c → can + c.
 *     Chi giờ = floor((giờ + 1) / 2) mod 12 (23h và 0h là Tý).
 *  7. Ngũ hành có trọng số: mỗi can lộ = 1,0; mỗi chi = 1,0 chia cho tàng can:
 *     1 tàng can → 1,0; 2 tàng can → 0,7 / 0,3; 3 tàng can → 0,6 / 0,3 / 0,1
 *     (chính khí / trung khí / dư khí). Riêng chi tháng (lệnh tháng) nhân hệ số 1,5.
 *  8. Thân vượng/nhược (xem hàm tinhThanVuong): bỏ riêng can ngày ra khỏi tổng lực;
 *       tro    = lực hành nhật chủ (Tỷ Kiếp) + lực hành sinh nhật chủ (Ấn)
 *       nghich = lực hành nhật chủ sinh (Thực Thương) + hành nhật chủ khắc (Tài)
 *                + hành khắc nhật chủ (Quan Sát)
 *       tyLe   = tro / (tro + nghich)
 *       lenh   = +10 vượng (cùng hành lệnh tháng) · +6 tướng (lệnh tháng sinh nhật chủ)
 *                −4 hưu (nhật chủ sinh lệnh tháng) · −7 tù (nhật chủ khắc lệnh tháng)
 *                −10 tử (lệnh tháng khắc nhật chủ); hành lệnh tháng = hành chính khí chi tháng
 *       diem   = clamp(round(50 + 80 × (tyLe − 0,38) + lenh), 5, 95)
 *       diem ≥ 56 → "vượng"; diem ≤ 44 → "nhược"; còn lại → "trung hòa".
 *  9. Dụng thần (phép phù ức rút gọn, có điều hậu khi trung hòa):
 *       nhược: Quan Sát nặng nhất hoặc Thực Thương nặng nhất → [Ấn, Tỷ Kiếp];
 *              Tài nặng nhất → [Tỷ Kiếp, Ấn]. Kỵ = hai hành nặng nhất phe khắc-tiết-hao.
 *       vượng: Ấn nhiều hơn Tỷ Kiếp → [Tài, Thực Thương]; ngược lại → [Quan Sát, Thực Thương].
 *              Kỵ = [Ấn, Tỷ Kiếp] (hành nặng hơn đứng trước).
 *       trung hòa: sinh mùa Hạ → ưu tiên Thủy; mùa Đông → ưu tiên Hỏa; còn lại hành mỏng nhất;
 *              hành thứ hai là hành mỏng nhất còn lại. Kỵ = hành dày nhất (nếu không nằm trong dụng).
 * 10. Khởi vận: Dương nam / Âm nữ đi thuận (đếm từ lúc sinh tới tiết kế), Âm nam / Dương nữ
 *     đi nghịch (đếm lùi về tiết trước). 3 ngày = 1 năm, 1 ngày = 4 tháng (làm tròn tới tháng).
 *     khoiVan = tuổi mụ ở năm bắt đầu vận = namBatDau − năm âm lịch sinh + 1
 *     (cùng cách tính tuổi với lá số Tử Vi của dự án). 8 đại vận, mỗi vận 10 năm, can chi đi
 *     thuận/nghịch từ trụ tháng.
 * 11. Lưu niên: k = (+1 nếu hành can năm thuộc dụng thần, −1 nếu thuộc kỵ thần)
 *                 + (tương tự cho hành chính khí chi năm) − (1 nếu chi năm xung chi ngày);
 *     diem = clamp(50 + 7k, 22, 88); nhãn theo cùng thang với TV.nhanDiem.
 * 12. Thập thần đếm (thapThanDem): mỗi can lộ của trụ năm/tháng/giờ tính 1, mỗi chi của
 *     bốn trụ tính 1 theo chính khí (tàng can đầu tiên). Can ngày là Nhật chủ, không đếm.
 */
(function (g) {
  "use strict";
  var BT = g.BT = g.BT || {};

  /* =================================================================
   * 1. HẰNG SỐ
   * ================================================================= */
  var CAN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
  var CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];

  // Năm hành xếp theo vòng tương sinh: Mộc → Hỏa → Thổ → Kim → Thủy → Mộc.
  // Với chỉ số i: i sinh (i+1), i khắc (i+2), bị (i+3) khắc, được (i+4) sinh.
  var HANH = ["Mộc", "Hỏa", "Thổ", "Kim", "Thủy"];
  // Thứ tự khóa khi xuất đối tượng ngũ hành (theo SPEC §5).
  var HANH_KHOA = ["Kim", "Mộc", "Thủy", "Hỏa", "Thổ"];
  var CAN_HANH = [0, 0, 1, 1, 2, 2, 3, 3, 4, 4];
  var CHI_HANH = [4, 2, 0, 0, 2, 1, 1, 2, 3, 3, 2, 4];

  // Tàng can 12 chi: [chính khí, trung khí, dư khí].
  var TANG_CAN = [
    [9],        // Tý: Quý
    [5, 9, 7],  // Sửu: Kỷ, Quý, Tân
    [0, 2, 4],  // Dần: Giáp, Bính, Mậu
    [1],        // Mão: Ất
    [4, 1, 9],  // Thìn: Mậu, Ất, Quý
    [2, 6, 4],  // Tỵ: Bính, Canh, Mậu
    [3, 5],     // Ngọ: Đinh, Kỷ
    [5, 3, 1],  // Mùi: Kỷ, Đinh, Ất
    [6, 8, 4],  // Thân: Canh, Nhâm, Mậu
    [7],        // Dậu: Tân
    [4, 7, 3],  // Tuất: Mậu, Tân, Đinh
    [8, 0]      // Hợi: Nhâm, Giáp
  ];
  var TRONG_SO_TANG = [null, [1], [0.7, 0.3], [0.6, 0.3, 0.1]];
  var HE_SO_LENH = 1.5;

  // Thập thần theo quan hệ hành (d = (hànhX − hànhNhậtChủ) mod 5) và cùng/khác âm dương.
  var THAP_THAN_BANG = [
    ["Tỷ Kiên", "Kiếp Tài"],     // d = 0: cùng hành
    ["Thực Thần", "Thương Quan"], // d = 1: nhật chủ sinh ra
    ["Thiên Tài", "Chính Tài"],   // d = 2: nhật chủ khắc
    ["Thất Sát", "Chính Quan"],   // d = 3: khắc nhật chủ
    ["Thiên Ấn", "Chính Ấn"]      // d = 4: sinh nhật chủ
  ];
  var THAP_THAN = ["Tỷ Kiên", "Kiếp Tài", "Thực Thần", "Thương Quan", "Chính Tài",
    "Thiên Tài", "Chính Quan", "Thất Sát", "Chính Ấn", "Thiên Ấn"];
  var NHOM_THAP_THAN = ["Tỷ Kiếp", "Thực Thương", "Tài", "Quan Sát", "Ấn"];

  // Nạp âm 30 cặp trong vòng 60 hoa giáp (chỉ số = floor(số60 / 2)).
  var NAP_AM = [
    ["Hải Trung Kim", "Kim"], ["Lư Trung Hỏa", "Hỏa"], ["Đại Lâm Mộc", "Mộc"],
    ["Lộ Bàng Thổ", "Thổ"], ["Kiếm Phong Kim", "Kim"], ["Sơn Đầu Hỏa", "Hỏa"],
    ["Giản Hạ Thủy", "Thủy"], ["Thành Đầu Thổ", "Thổ"], ["Bạch Lạp Kim", "Kim"],
    ["Dương Liễu Mộc", "Mộc"], ["Tuyền Trung Thủy", "Thủy"], ["Ốc Thượng Thổ", "Thổ"],
    ["Tích Lịch Hỏa", "Hỏa"], ["Tùng Bách Mộc", "Mộc"], ["Trường Lưu Thủy", "Thủy"],
    ["Sa Trung Kim", "Kim"], ["Sơn Hạ Hỏa", "Hỏa"], ["Bình Địa Mộc", "Mộc"],
    ["Bích Thượng Thổ", "Thổ"], ["Kim Bạch Kim", "Kim"], ["Phú Đăng Hỏa", "Hỏa"],
    ["Thiên Hà Thủy", "Thủy"], ["Đại Trạch Thổ", "Thổ"], ["Thoa Xuyến Kim", "Kim"],
    ["Tang Đố Mộc", "Mộc"], ["Đại Khê Thủy", "Thủy"], ["Sa Trung Thổ", "Thổ"],
    ["Thiên Thượng Hỏa", "Hỏa"], ["Thạch Lựu Mộc", "Mộc"], ["Đại Hải Thủy", "Thủy"]
  ];

  // 24 tiết khí, bắt đầu từ Lập Xuân. Vị trí chẵn là "tiết" (mở đầu tháng Bát Tự).
  var TIET_KHI = [
    ["Lập Xuân", 315], ["Vũ Thủy", 330], ["Kinh Trập", 345], ["Xuân Phân", 0],
    ["Thanh Minh", 15], ["Cốc Vũ", 30], ["Lập Hạ", 45], ["Tiểu Mãn", 60],
    ["Mang Chủng", 75], ["Hạ Chí", 90], ["Tiểu Thử", 105], ["Đại Thử", 120],
    ["Lập Thu", 135], ["Xử Thử", 150], ["Bạch Lộ", 165], ["Thu Phân", 180],
    ["Hàn Lộ", 195], ["Sương Giáng", 210], ["Lập Đông", 225], ["Tiểu Tuyết", 240],
    ["Đại Tuyết", 255], ["Đông Chí", 270], ["Tiểu Hàn", 285], ["Đại Hàn", 300]
  ];
  // 12 tiết mở tháng: TIET[k] mở tháng có chi (k + 2) mod 12.
  var TIET = [];
  for (var it = 0; it < 24; it += 2) TIET.push({ ten: TIET_KHI[it][0], kinhDo: TIET_KHI[it][1] });

  var MUA_CHI = ["Đông", "Đông", "Xuân", "Xuân", "Xuân", "Hạ", "Hạ", "Hạ", "Thu", "Thu", "Thu", "Đông"];

  /* =================================================================
   * 2. TIỆN ÍCH SỐ HỌC VÀ THIÊN VĂN
   * ================================================================= */
  function INT(x) { return Math.floor(x); }
  function mod(a, n) { var r = a % n; return r < 0 ? r + n : r; }
  function chuanGoc(x) { return mod(x, 360); }
  function lechGoc(x) { var y = chuanGoc(x); return y > 180 ? y - 360 : y; }
  function lam2(x) { return Math.round(x * 100) / 100; }
  function kep(x, a, b) { return x < a ? a : (x > b ? b : x); }

  // Số ngày Julius (JDN, mốc trưa) của một ngày dương lịch (Gregory từ 15/10/1582, Julius trước đó).
  function jdFromDate(dd, mm, yy) {
    var a = INT((14 - mm) / 12);
    var y = yy + 4800 - a;
    var m = mm + 12 * a - 3;
    var jd = dd + INT((153 * m + 2) / 5) + 365 * y + INT(y / 4) - INT(y / 100) + INT(y / 400) - 32045;
    if (jd < 2299161) {
      jd = dd + INT((153 * m + 2) / 5) + 365 * y + INT(y / 4) - 32083;
    }
    return jd;
  }

  function jdToDate(jd) {
    var a, b, c, d, e, m;
    if (jd > 2299160) {
      a = jd + 32044;
      b = INT((4 * a + 3) / 146097);
      c = a - INT((b * 146097) / 4);
    } else {
      b = 0;
      c = jd + 32082;
    }
    d = INT((4 * c + 3) / 1461);
    e = c - INT((1461 * d) / 4);
    m = INT((5 * e + 2) / 153);
    return [e - INT((153 * m + 2) / 5) + 1, m + 3 - 12 * INT(m / 10), b * 100 + d - 4800 + INT(m / 10)];
  }

  function ngayDuongHopLe(d, m, y) {
    if (!(d >= 1 && d <= 31 && m >= 1 && m <= 12 && y >= 1)) return false;
    var r = jdToDate(jdFromDate(d, m, y));
    return r[0] === d && r[1] === m && r[2] === y;
  }

  // ΔT = TT − UT (giây), đa thức Espenak–Meeus rút gọn cho 1800–2150, ngoài khoảng dùng parabol dài hạn.
  function deltaT(nam) {
    var t, u;
    if (nam >= 2005 && nam < 2050) { t = nam - 2000; return 62.92 + 0.32217 * t + 0.005589 * t * t; }
    if (nam >= 1986 && nam < 2005) {
      t = nam - 2000;
      return 63.86 + 0.3345 * t - 0.060374 * t * t + 0.0017275 * t * t * t +
        0.000651814 * t * t * t * t + 0.00002373599 * t * t * t * t * t;
    }
    if (nam >= 1961 && nam < 1986) { t = nam - 1975; return 45.45 + 1.067 * t - t * t / 260 - t * t * t / 718; }
    if (nam >= 1941 && nam < 1961) { t = nam - 1950; return 29.07 + 0.407 * t - t * t / 233 + t * t * t / 2547; }
    if (nam >= 1920 && nam < 1941) { t = nam - 1920; return 21.20 + 0.84493 * t - 0.0761 * t * t + 0.0020936 * t * t * t; }
    if (nam >= 1900 && nam < 1920) {
      t = nam - 1900;
      return -2.79 + 1.494119 * t - 0.0598939 * t * t + 0.0061966 * t * t * t - 0.000197 * t * t * t * t;
    }
    if (nam >= 1860 && nam < 1900) {
      t = nam - 1860;
      return 7.62 + 0.5737 * t - 0.251754 * t * t + 0.01680668 * t * t * t -
        0.0004473624 * t * t * t * t + t * t * t * t * t / 233174;
    }
    if (nam >= 1800 && nam < 1860) {
      t = nam - 1800;
      return 13.72 - 0.332447 * t + 0.0068612 * t * t + 0.0041116 * t * t * t - 0.00037436 * t * t * t * t +
        0.0000121272 * t * t * t * t * t - 0.0000001699 * t * t * t * t * t * t + 0.000000000875 * t * t * t * t * t * t * t;
    }
    if (nam >= 2050 && nam < 2150) { u = (nam - 1820) / 100; return -20 + 32 * u * u - 0.5628 * (2150 - nam); }
    u = (nam - 1820) / 100;
    return -20 + 32 * u * u;
  }

  // Chuỗi VSOP87 rút gọn cho kinh độ nhật tâm của Trái Đất (Meeus, Phụ lục III):
  // mỗi số hạng [A, B, C] → A·cos(B + C·τ), τ tính bằng nghìn năm Julius từ J2000; đơn vị 1e-8 rad.
  var VSOP_L = [
    [[175347046, 0, 0], [3341656, 4.6692568, 6283.07585], [34894, 4.6261, 12566.1517], [3497, 2.7441, 5753.3849],
      [3418, 2.8289, 3.5231], [3136, 3.6277, 77713.7715], [2676, 4.4181, 7860.4194], [2343, 6.1352, 3930.2097],
      [1324, 0.7425, 11506.7698], [1273, 2.0371, 529.691], [1199, 1.1096, 1577.3435], [990, 5.233, 5884.927],
      [902, 2.045, 26.298], [857, 3.508, 398.149], [780, 1.179, 5223.694], [753, 2.533, 5507.553],
      [505, 4.583, 18849.228], [492, 4.205, 775.523], [357, 2.92, 0.067], [317, 5.849, 11790.629],
      [284, 1.899, 796.298], [271, 0.315, 10977.079], [243, 0.345, 5486.778], [206, 4.806, 2544.314],
      [205, 1.869, 5573.143], [202, 2.458, 6069.777], [156, 0.833, 213.299], [132, 3.411, 2942.463],
      [126, 1.083, 20.775], [115, 0.645, 0.98], [103, 0.636, 4694.003], [102, 0.976, 15720.839],
      [102, 4.267, 7.114], [99, 6.21, 2146.17], [98, 0.68, 155.42], [86, 5.98, 161000.69],
      [85, 1.3, 6275.96], [85, 3.67, 71430.7], [80, 1.81, 17260.15], [79, 3.04, 12036.46],
      [75, 1.76, 5088.63], [74, 3.5, 3154.69], [74, 4.68, 801.82], [70, 0.83, 9437.76],
      [62, 3.98, 8827.39], [61, 1.82, 7084.9], [57, 2.78, 6286.6], [56, 4.39, 14143.5],
      [56, 3.47, 6279.55], [52, 0.19, 12139.55], [52, 1.33, 1748.02], [51, 0.28, 5856.48],
      [49, 0.49, 1194.45], [41, 5.37, 8429.24], [41, 2.4, 19651.05], [39, 6.17, 10447.39],
      [37, 6.04, 10213.29], [37, 2.57, 1059.38], [36, 1.71, 2352.87], [36, 1.78, 6812.77],
      [33, 0.59, 17789.85], [30, 0.44, 83996.85], [30, 2.74, 1349.87], [25, 3.16, 4690.48]],
    [[628331966747, 0, 0], [206059, 2.678235, 6283.07585], [4303, 2.6351, 12566.1517], [425, 1.59, 3.523],
      [119, 5.796, 26.298], [109, 2.966, 1577.344], [93, 2.59, 18849.23], [72, 1.14, 529.69],
      [68, 1.87, 398.15], [67, 4.41, 5507.55], [59, 2.89, 5223.69], [56, 2.17, 155.42],
      [45, 0.4, 796.3], [36, 0.47, 775.52], [29, 2.65, 7.11], [21, 5.34, 0.98],
      [19, 1.85, 5486.78], [19, 4.97, 213.3], [17, 2.99, 6275.96], [16, 0.03, 2544.31],
      [16, 1.43, 2146.17], [15, 1.21, 10977.08], [12, 2.83, 1748.02], [12, 3.26, 5088.63],
      [12, 5.27, 1194.45], [12, 2.08, 4694], [11, 0.77, 553.57], [10, 1.3, 6286.6],
      [10, 4.24, 1349.87], [9, 2.7, 242.73], [9, 5.64, 951.72], [8, 5.3, 2352.87],
      [6, 2.65, 9437.76], [6, 4.67, 4690.48]],
    [[52919, 0, 0], [8720, 1.0721, 6283.0758], [309, 0.867, 12566.152], [27, 0.05, 3.52],
      [16, 5.19, 26.3], [16, 3.68, 155.42], [10, 0.76, 18849.23], [9, 2.06, 77713.77],
      [7, 0.83, 775.52], [5, 4.66, 1577.34], [4, 1.03, 7.11], [4, 3.44, 5573.14],
      [3, 5.14, 796.3], [3, 6.05, 5507.55], [3, 1.19, 242.73], [3, 6.12, 529.69],
      [3, 0.31, 398.15], [3, 2.28, 553.57], [2, 4.38, 5223.69], [2, 3.75, 0.98]],
    [[289, 5.844, 6283.076], [35, 0, 0], [17, 5.49, 12566.15], [3, 5.2, 155.42],
      [1, 4.72, 3.52], [1, 5.3, 18849.23], [1, 5.97, 242.73]],
    [[114, 3.142, 0], [8, 4.13, 6283.08], [1, 3.84, 12566.15]],
    [[1, 3.14, 0]]
  ];

  // Kinh độ biểu kiến của Mặt Trời (độ, 0–360) tại thời điểm JDE (giờ TT):
  // VSOP87 rút gọn + 180°, chuyển hệ FK5 (−0,09033″), chương động 4 số hạng chính, quang sai −20,4898″/R.
  function kinhDoMatTroiTT(jde) {
    var r = Math.PI / 180;
    var tau = (jde - 2451545.0) / 365250, T = tau * 10;
    var L = 0, mu = 1;
    for (var i = 0; i < VSOP_L.length; i++) {
      var tong = 0, ds = VSOP_L[i];
      for (var j = 0; j < ds.length; j++) tong += ds[j][0] * Math.cos(ds[j][1] + ds[j][2] * tau);
      L += tong * mu;
      mu *= tau;
    }
    var theta = L / 1e8 / r + 180 - 0.09033 / 3600;
    var omega = 125.04452 - 1934.136261 * T;
    var lMatTroi = 280.4665 + 36000.7698 * T, lMatTrang = 218.3165 + 481267.8813 * T;
    var dPsi = (-17.20 * Math.sin(omega * r) - 1.32 * Math.sin(2 * lMatTroi * r) -
      0.23 * Math.sin(2 * lMatTrang * r) + 0.21 * Math.sin(2 * omega * r)) / 3600;
    var M = 357.52911 + 35999.05029 * T;
    var R = 1.000140 - 0.016708 * Math.cos(M * r) - 0.000139 * Math.cos(2 * M * r);
    return chuanGoc(theta + dPsi - 20.4898 / R / 3600);
  }

  // Kinh độ biểu kiến của Mặt Trời tại thời điểm Julius thực jdUT (giờ quốc tế UT).
  function kinhDoMatTroi(jdUT) {
    var nam = 2000 + (jdUT - 2451545.0) / 365.25;
    return kinhDoMatTroiTT(jdUT + deltaT(nam) / 86400);
  }

  // Thời điểm (jd UT) Mặt Trời đạt kinh độ gocDich, bắt đầu dò từ jdUocLuong.
  function timThoiDiem(gocDich, jdUocLuong) {
    var t = jdUocLuong;
    for (var i = 0; i < 20; i++) {
      var d = lechGoc(gocDich - kinhDoMatTroi(t));
      t += d / 360 * 365.2422;
      if (Math.abs(d) < 1e-7) break;
    }
    return t;
  }

  // Đổi jd UT sang ngày giờ địa phương theo múi giờ tz.
  function jdSangDiaPhuong(jdUT, tz) {
    var x = jdUT + 0.5 + tz / 24;
    var jdn = INT(x);
    var phutTong = Math.round((x - jdn) * 1440);
    if (phutTong >= 1440) { jdn += 1; phutTong -= 1440; }
    var d = jdToDate(jdn);
    return { ngay: d[0], thang: d[1], nam: d[2], gio: INT(phutTong / 60), phut: phutTong % 60, jd: jdUT };
  }

  // Thời điểm Mặt Trời đạt kinh độ kinhDo trong năm dương lịch nam (giờ địa phương).
  function thoiDiemTiet(nam, kinhDo, muiGio) {
    var tz = isFinite(muiGio) ? +muiGio : 7;
    var uoc = jdFromDate(1, 1, nam) - 0.5 - tz / 24 + chuanGoc(kinhDo - 280.5) / 0.98565;
    return jdSangDiaPhuong(timThoiDiem(kinhDo, uoc), tz);
  }

  // Bảng 24 tiết khí của một năm dương lịch, xếp theo thời gian.
  function tietKhiNam(nam, muiGio) {
    var ds = [];
    for (var i = 0; i < 24; i++) {
      var t = thoiDiemTiet(nam, TIET_KHI[i][1], muiGio);
      t.ten = TIET_KHI[i][0];
      t.kinhDo = TIET_KHI[i][1];
      t.laTiet = i % 2 === 0;
      ds.push(t);
    }
    ds.sort(function (a, b) { return a.jd - b.jd; });
    return ds;
  }

  /* =================================================================
   * 3. ÂM LỊCH (rút gọn thuật toán Hồ Ngọc Đức) — chỉ dùng khi không có TV.lich
   * ================================================================= */
  function hndNewMoon(k) {
    var T = k / 1236.85, T2 = T * T, T3 = T2 * T, dr = Math.PI / 180;
    var Jd1 = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3;
    Jd1 = Jd1 + 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr);
    var M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;
    var Mpr = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;
    var F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;
    var C1 = (0.1734 - 0.000393 * T) * Math.sin(M * dr) + 0.0021 * Math.sin(2 * dr * M);
    C1 = C1 - 0.4068 * Math.sin(Mpr * dr) + 0.0161 * Math.sin(dr * 2 * Mpr);
    C1 = C1 - 0.0004 * Math.sin(dr * 3 * Mpr);
    C1 = C1 + 0.0104 * Math.sin(dr * 2 * F) - 0.0051 * Math.sin(dr * (M + Mpr));
    C1 = C1 - 0.0074 * Math.sin(dr * (M - Mpr)) + 0.0004 * Math.sin(dr * (2 * F + M));
    C1 = C1 - 0.0004 * Math.sin(dr * (2 * F - M)) - 0.0006 * Math.sin(dr * (2 * F + Mpr));
    C1 = C1 + 0.0010 * Math.sin(dr * (2 * F - Mpr)) + 0.0005 * Math.sin(dr * (2 * Mpr + M));
    var deltat;
    if (T < -11) {
      deltat = 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3;
    } else {
      deltat = -0.000278 + 0.000265 * T + 0.000262 * T2;
    }
    return Jd1 + C1 - deltat;
  }

  function hndSunLongitude(jdn) {
    var T = (jdn - 2451545.0) / 36525, T2 = T * T, dr = Math.PI / 180;
    var M = 357.52910 + 35999.05030 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
    var L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
    var DL = (1.914600 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M);
    DL = DL + (0.019993 - 0.000101 * T) * Math.sin(dr * 2 * M) + 0.000290 * Math.sin(dr * 3 * M);
    var L = (L0 + DL) * dr;
    return L - Math.PI * 2 * INT(L / (Math.PI * 2));
  }

  function hndSunSector(dayNumber, tz) {
    return INT(hndSunLongitude(dayNumber - 0.5 - tz / 24) / Math.PI * 6);
  }

  function hndNewMoonDay(k, tz) {
    return INT(hndNewMoon(k) + 0.5 + tz / 24);
  }

  function hndLunarMonth11(yy, tz) {
    var off = jdFromDate(31, 12, yy) - 2415021;
    var k = INT(off / 29.530588853);
    var nm = hndNewMoonDay(k, tz);
    if (hndSunSector(nm, tz) >= 9) nm = hndNewMoonDay(k - 1, tz);
    return nm;
  }

  function hndLeapMonthOffset(a11, tz) {
    var k = INT((a11 - 2415021.076998695) / 29.530588853 + 0.5);
    var last, i = 1;
    var arc = hndSunSector(hndNewMoonDay(k + i, tz), tz);
    do {
      last = arc;
      i++;
      arc = hndSunSector(hndNewMoonDay(k + i, tz), tz);
    } while (arc !== last && i < 14);
    return i - 1;
  }

  function hndSolar2Lunar(dd, mm, yy, tz) {
    var dayNumber = jdFromDate(dd, mm, yy);
    var k = INT((dayNumber - 2415021.076998695) / 29.530588853);
    var monthStart = hndNewMoonDay(k + 1, tz);
    if (monthStart > dayNumber) monthStart = hndNewMoonDay(k, tz);
    var a11 = hndLunarMonth11(yy, tz), b11 = a11, lunarYear;
    if (a11 >= monthStart) {
      lunarYear = yy;
      a11 = hndLunarMonth11(yy - 1, tz);
    } else {
      lunarYear = yy + 1;
      b11 = hndLunarMonth11(yy + 1, tz);
    }
    var lunarDay = dayNumber - monthStart + 1;
    var diff = INT((monthStart - a11) / 29);
    var lunarLeap = false;
    var lunarMonth = diff + 11;
    if (b11 - a11 > 365) {
      var leapMonthDiff = hndLeapMonthOffset(a11, tz);
      if (diff >= leapMonthDiff) {
        lunarMonth = diff + 10;
        if (diff === leapMonthDiff) lunarLeap = true;
      }
    }
    if (lunarMonth > 12) lunarMonth = lunarMonth - 12;
    if (lunarMonth >= 11 && diff < 4) lunarYear -= 1;
    return { ngay: lunarDay, thang: lunarMonth, nam: lunarYear, nhuan: lunarLeap };
  }

  function hndLunar2Solar(lunarDay, lunarMonth, lunarYear, lunarLeap, tz) {
    var a11, b11;
    if (lunarMonth < 11) {
      a11 = hndLunarMonth11(lunarYear - 1, tz);
      b11 = hndLunarMonth11(lunarYear, tz);
    } else {
      a11 = hndLunarMonth11(lunarYear, tz);
      b11 = hndLunarMonth11(lunarYear + 1, tz);
    }
    var k = INT(0.5 + (a11 - 2415021.076998695) / 29.530588853);
    var off = lunarMonth - 11;
    if (off < 0) off += 12;
    if (b11 - a11 > 365) {
      var leapOff = hndLeapMonthOffset(a11, tz);
      var leapMonth = leapOff - 2;
      if (leapMonth < 0) leapMonth += 12;
      if (lunarLeap && lunarMonth !== leapMonth) return null;
      if (lunarLeap || off >= leapOff) off += 1;
    } else if (lunarLeap) {
      return null;
    }
    var monthStart = hndNewMoonDay(k + off, tz);
    var d = jdToDate(monthStart + lunarDay - 1);
    return { ngay: d[0], thang: d[1], nam: d[2] };
  }

  // Âm → dương bằng bản nội bộ; null nếu ngày âm không tồn tại (tháng nhuận sai, ngày 30 của tháng thiếu…).
  function amSangDuongNoi(d, m, y, nhuan) {
    if (!(d >= 1 && d <= 30 && m >= 1 && m <= 12)) return null;
    var r = hndLunar2Solar(d, m, y, !!nhuan, 7);
    if (!r) return null;
    var nguoc = hndSolar2Lunar(r.ngay, r.thang, r.nam, 7);
    if (nguoc.ngay !== d || nguoc.thang !== m || nguoc.nam !== y || nguoc.nhuan !== !!nhuan) return null;
    return r;
  }

  function duongSangAmNoi(d, m, y) {
    return hndSolar2Lunar(d, m, y, 7);
  }

  function laNgayHopLe(r) {
    return r && isFinite(r.ngay) && isFinite(r.thang) && isFinite(r.nam) && +r.ngay > 0 && +r.thang > 0;
  }

  // Ưu tiên TV.lich (nếu có và trả đúng dạng), không thì dùng bản nội bộ.
  function amSangDuong(d, m, y, nhuan) {
    var lich = g.TV && g.TV.lich;
    if (lich && typeof lich.amSangDuong === "function") {
      try {
        var r = lich.amSangDuong(d, m, y, !!nhuan);
        if (laNgayHopLe(r)) return { ngay: +r.ngay, thang: +r.thang, nam: +r.nam };
      } catch (e) { /* rơi về bản nội bộ */ }
    }
    return amSangDuongNoi(d, m, y, nhuan);
  }

  function duongSangAm(d, m, y) {
    var lich = g.TV && g.TV.lich;
    if (lich && typeof lich.duongSangAm === "function") {
      try {
        var r = lich.duongSangAm(d, m, y);
        if (laNgayHopLe(r)) return { ngay: +r.ngay, thang: +r.thang, nam: +r.nam, nhuan: !!r.nhuan };
      } catch (e) { /* rơi về bản nội bộ */ }
    }
    return duongSangAmNoi(d, m, y);
  }

  /* =================================================================
   * 4. CAN CHI, THẬP THẦN, NẠP ÂM, TRỤ
   * ================================================================= */
  // Số thứ tự trong vòng 60 hoa giáp (Giáp Tý = 0). Can và chi phải cùng tính chẵn lẻ.
  function soLucThap(can, chi) { return mod(6 * can - 5 * chi, 60); }

  // Nạp âm dạng {ten, hanh}; String(napAm) cho ra tên (toString không liệt kê, JSON vẫn gọn).
  function napAm(can, chi) {
    var x = NAP_AM[INT(soLucThap(can, chi) / 2)];
    var o = { ten: x[0], hanh: x[1] };
    Object.defineProperty(o, "toString", {
      value: function () { return this.ten; }, enumerable: false, writable: true, configurable: true
    });
    return o;
  }

  function chiSoCan(x) {
    if (typeof x === "string") return CAN.indexOf(x.trim());
    return mod(INT(+x), 10);
  }

  function chiSoChi(x) {
    if (typeof x === "string") return CHI.indexOf(x.trim());
    return mod(INT(+x), 12);
  }

  // Thập thần của canX so với can nhật chủ.
  function thapThan(canNhatChu, canX) {
    var d = mod(CAN_HANH[canX] - CAN_HANH[canNhatChu], 5);
    return THAP_THAN_BANG[d][(canX % 2) === (canNhatChu % 2) ? 0 : 1];
  }

  function canChiNam(nam) {
    var c = mod(nam + 6, 10), ch = mod(nam + 8, 12);
    return { can: c, chi: ch, canTen: CAN[c], chiTen: CHI[ch], canChi: CAN[c] + " " + CHI[ch] };
  }

  function taoTru(nhan, can, chi, canNC) {
    var tang = TANG_CAN[chi], ts = TRONG_SO_TANG[tang.length];
    var tangCan = [];
    for (var i = 0; i < tang.length; i++) {
      tangCan.push({
        can: tang[i],
        canTen: CAN[tang[i]],
        hanh: HANH[CAN_HANH[tang[i]]],
        thapThan: thapThan(canNC, tang[i]),
        trongSo: ts[i],
        loai: i === 0 ? "chính khí" : (i === 1 ? "trung khí" : "dư khí")
      });
    }
    return {
      nhan: nhan,
      can: can,
      chi: chi,
      canTen: CAN[can],
      chiTen: CHI[chi],
      canChi: CAN[can] + " " + CHI[chi],
      napAm: napAm(can, chi),
      hanhCan: HANH[CAN_HANH[can]],
      hanhChi: HANH[CHI_HANH[chi]],
      amDuong: can % 2 === 0 ? "Dương" : "Âm",
      tangCan: tangCan,
      thapThan: nhan === "Ngày" ? "Nhật chủ" : thapThan(canNC, can),
      thapThanChi: thapThan(canNC, tang[0])          // theo chính khí của chi
    };
  }

  /* =================================================================
   * 5. NGŨ HÀNH CÓ TRỌNG SỐ
   * ================================================================= */
  function demNguHanh(dsTru) {
    var w = [0, 0, 0, 0, 0];
    for (var i = 0; i < dsTru.length; i++) {
      var t = dsTru[i];
      if (!t) continue;
      w[CAN_HANH[t.can]] += 1;
      var heSo = t.nhan === "Tháng" ? HE_SO_LENH : 1;
      for (var j = 0; j < t.tangCan.length; j++) {
        w[CAN_HANH[t.tangCan[j].can]] += t.tangCan[j].trongSo * heSo;
      }
    }
    return w;
  }

  // Phần trăm nguyên, tổng đúng 100 (chia phần dư lớn nhất).
  function phanTram(w) {
    var tong = 0, i;
    for (i = 0; i < 5; i++) tong += w[i];
    if (tong <= 0) return [0, 0, 0, 0, 0];
    var tho = [], nguyen = [], du = 0;
    for (i = 0; i < 5; i++) {
      tho.push(w[i] / tong * 100);
      nguyen.push(INT(tho[i]));
      du += nguyen[i];
    }
    var thuTu = [0, 1, 2, 3, 4].sort(function (a, b) { return (tho[b] - nguyen[b]) - (tho[a] - nguyen[a]) || a - b; });
    for (i = 0; i < 100 - du; i++) nguyen[thuTu[i % 5]] += 1;
    return nguyen;
  }

  // Đổi mảng theo chỉ số HANH thành đối tượng khóa theo HANH_KHOA.
  function theoKhoa(mang, fn) {
    var o = {};
    for (var i = 0; i < HANH_KHOA.length; i++) {
      var v = mang[HANH.indexOf(HANH_KHOA[i])];
      o[HANH_KHOA[i]] = fn ? fn(v) : v;
    }
    return o;
  }

  function demThapThan(tru) {
    var dem = {}, i;
    for (i = 0; i < THAP_THAN.length; i++) dem[THAP_THAN[i]] = 0;
    var khoa = ["nam", "thang", "ngay", "gio"];
    for (i = 0; i < khoa.length; i++) {
      var t = tru[khoa[i]];
      if (!t) continue;
      if (khoa[i] !== "ngay") dem[t.thapThan] += 1;
      dem[t.thapThanChi] += 1;
    }
    return dem;
  }

  /* =================================================================
   * 6. THÂN VƯỢNG / NHƯỢC
   * ================================================================= */
  // Chỉ số theo rel = (hànhNhậtChủ − hànhLệnhTháng) mod 5.
  var LENH = [
    { ten: "vượng", diem: 10, moTa: "đúng mùa của chính nó, hành nhật chủ đang cầm lệnh tháng" },
    { ten: "tướng", diem: 6, moTa: "được mùa nâng đỡ, lệnh tháng sinh ra hành của nhật chủ" },
    { ten: "tử", diem: -10, moTa: "ở thế yếu nhất, lệnh tháng khắc thẳng vào hành của nhật chủ" },
    { ten: "tù", diem: -7, moTa: "bị giữ chân, hành nhật chủ phải tốn sức khắc lệnh tháng" },
    { ten: "hưu", diem: -4, moTa: "đang ở thế nghỉ, hành nhật chủ phải nhả sức nuôi lệnh tháng" }
  ];
  var TAM_TRO = 0.38;  // tỉ lệ phe nâng đỡ được coi là "cân" (gần 2/5 hành, chỉnh để trung vị ≈ 50)
  var NGUONG_VUONG = 56, NGUONG_NHUOC = 44;

  var KET_LUAN_CAU = {
    "vượng": "nghiêng về **thân vượng**: gốc dày, gánh được việc nặng; điều cần là lối xả và chỗ dùng sức cho đúng.",
    "nhược": "nghiêng về **thân nhược**: gốc mỏng hơn sức đè quanh nó, nên cần chỗ dựa và nhịp nghỉ. Đây là cấu trúc của lá số, không phải điểm trừ.",
    "trung hòa": "ở mức **trung hòa**: hai phe gần cân nhau; điều cần là giữ cán cân, đừng để một hành nào kéo lệch quá xa."
  };

  function tinhThanVuong(w, canNC, chiThang, soTru) {
    var H = CAN_HANH[canNC];
    var W = w.slice();
    W[H] -= 1;   // bỏ riêng can ngày
    // nhom: [Tỷ Kiếp, Thực Thương, Tài, Quan Sát, Ấn]
    var nhom = [W[H], W[(H + 1) % 5], W[(H + 2) % 5], W[(H + 3) % 5], W[(H + 4) % 5]];
    var tro = nhom[0] + nhom[4];
    var nghich = nhom[1] + nhom[2] + nhom[3];
    var tyLe = (tro + nghich) > 0 ? tro / (tro + nghich) : TAM_TRO;
    var M = CAN_HANH[TANG_CAN[chiThang][0]];
    var lenh = LENH[mod(H - M, 5)];
    var diem = kep(Math.round(50 + 80 * (tyLe - TAM_TRO) + lenh.diem), 5, 95);
    var ketLuan = diem >= NGUONG_VUONG ? "vượng" : (diem <= NGUONG_NHUOC ? "nhược" : "trung hòa");
    var pctTro = Math.round(tyLe * 100);

    var lyDo = "Nhật chủ là **" + CAN[canNC] + "** (" + HANH[H] + " " + (canNC % 2 === 0 ? "dương" : "âm") +
      "), sinh tháng **" + CHI[chiThang] + "** thuộc mùa " + MUA_CHI[chiThang] + ", lúc " + HANH[M] +
      " cầm lệnh. Với " + HANH[H] + ", đó là thế **" + lenh.ten + "**: " + lenh.moTa + ". " +
      "Cân lực cả " + (soTru === 4 ? "bốn" : "ba") + " trụ (tính tàng can, chi tháng nhân 1,5): phe nâng đỡ gồm " +
      HANH[H] + " đồng hành và " + HANH[(H + 4) % 5] + " sinh cho " + HANH[H] + " chiếm khoảng " + pctTro +
      "%; phe khắc, tiết, hao gồm " + HANH[(H + 1) % 5] + ", " + HANH[(H + 2) % 5] + ", " + HANH[(H + 3) % 5] +
      " chiếm khoảng " + (100 - pctTro) + "%. Gộp lại, điểm thân được **" + diem + "/100**, " + KET_LUAN_CAU[ketLuan];

    return {
      diem: diem,
      ketLuan: ketLuan,
      lyDo: lyDo,
      lenh: lenh.ten,
      tro: lam2(tro),
      nghich: lam2(nghich),
      tyLeTro: lam2(tyLe),
      nhom: {
        "Tỷ Kiếp": lam2(nhom[0]), "Thực Thương": lam2(nhom[1]), "Tài": lam2(nhom[2]),
        "Quan Sát": lam2(nhom[3]), "Ấn": lam2(nhom[4])
      },
      _nhom: nhom
    };
  }

  /* =================================================================
   * 7. DỤNG THẦN (phép phù ức rút gọn, điều hậu khi trung hòa)
   * ================================================================= */
  var DUOI_DUNG_THAN = " Đây là dụng thần theo phép rút gọn — nên đọc như hướng để cân lại lá số, không phải công thức cứng.";

  function chonDungThan(tv, w, canNC, mua) {
    var H = CAN_HANH[canNC];
    var iTy = H, iThuc = (H + 1) % 5, iTai = (H + 2) % 5, iQuan = (H + 3) % 5, iAn = (H + 4) % 5;
    var n = tv._nhom;   // [Tỷ Kiếp, Thực Thương, Tài, Quan Sát, Ấn]
    var dung, ky, phep, lyDo;
    var T = function (i) { return HANH[i]; };

    if (tv.ketLuan === "nhược") {
      phep = "phù ức";
      // nhóm nặng nhất trong phe khắc – tiết – hao
      var phe = [[iThuc, n[1], "thuc"], [iTai, n[2], "tai"], [iQuan, n[3], "quan"]];
      phe.sort(function (a, b) { return b[1] - a[1]; });
      var nang = phe[0][2];
      if (nang === "tai") {
        dung = [iTy, iAn];
        lyDo = "Thân nhược, và phần hao nhiều nhất là " + T(iTai) + " (Tài — hành nhật chủ phải khắc). " +
          "Của nhiều mà sức giữ mỏng, nên trước hết cần " + T(iTy) + " (Tỷ Kiếp) đứng cùng cho đủ tay, sau đó là " +
          T(iAn) + " (Ấn) bồi lại gốc.";
      } else if (nang === "quan") {
        dung = [iAn, iTy];
        lyDo = "Thân nhược, và sức ép nặng nhất đến từ " + T(iQuan) + " (Quan Sát — hành khắc nhật chủ). " +
          "Cách gỡ quen dùng là lấy " + T(iAn) + " (Ấn) làm cầu nối: " + T(iAn) + " hút bớt lực của " + T(iQuan) +
          " rồi chuyển thành sức sinh cho " + T(iTy) + ". Đứng thứ hai là " + T(iTy) + " (Tỷ Kiếp), thêm người cùng gánh.";
      } else {
        dung = [iAn, iTy];
        lyDo = "Thân nhược, và lực bị rút nhiều nhất qua " + T(iThuc) + " (Thực Thương — hành nhật chủ sinh ra). " +
          "Lấy " + T(iAn) + " (Ấn) để vừa chặn bớt dòng chảy ra, vừa nuôi lại gốc; " + T(iTy) + " (Tỷ Kiếp) đứng thứ hai.";
      }
      ky = [phe[0][0], phe[1][0]];
    } else if (tv.ketLuan === "vượng") {
      phep = "phù ức";
      if (n[4] > n[0]) {
        dung = [iTai, iThuc];
        lyDo = "Thân vượng, phần dư chủ yếu do " + T(iAn) + " (Ấn) nuôi quá tay. Dùng " + T(iTai) +
          " (Tài) để tiết chế nguồn Ấn, kèm " + T(iThuc) + " (Thực Thương) làm lối xả cho sức dư thành việc.";
        ky = [iAn, iTy];
      } else {
        dung = [iQuan, iThuc];
        lyDo = "Thân vượng vì " + T(iTy) + " đồng hành (Tỷ Kiếp) quá dày. Dùng " + T(iQuan) +
          " (Quan Sát) để sức mạnh có khuôn phép, kèm " + T(iThuc) + " (Thực Thương) để phần dư có chỗ chảy thành việc.";
        ky = [iTy, iAn];
      }
    } else {
      var thuTu = [0, 1, 2, 3, 4].sort(function (a, b) { return w[a] - w[b] || a - b; });
      var dau, hai, moDau = "Hai phe gần cân nhau nên không cần nâng hay ép mạnh. ";
      if (mua === "Hạ" || mua === "Đông") {
        phep = "điều hậu";
        dau = mua === "Hạ" ? 4 : 1;
        hai = thuTu[0] === dau ? thuTu[1] : thuTu[0];
        lyDo = moDau + "Sinh vào mùa " + mua + ", khí hậu của lá số dễ " +
          (mua === "Hạ" ? "nóng và khô" : "lạnh và đọng") + ", nên ưu tiên " + T(dau) +
          " để điều hậu (" + (mua === "Hạ" ? "làm dịu" : "sưởi ấm") + " cả cục); kế đến là " + T(hai) +
          ", hành còn mỏng trong trụ.";
      } else {
        phep = "bổ khuyết";
        dau = thuTu[0];
        hai = thuTu[1];
        lyDo = moDau + "Hướng dùng là bổ khuyết: ưu tiên " + T(dau) + ", hành đang mỏng nhất trong trụ, rồi đến " +
          T(hai) + ".";
      }
      dung = [dau, hai];
      ky = [];
      for (var j = 4; j >= 0 && ky.length < 1; j--) {
        if (dung.indexOf(thuTu[j]) < 0) ky.push(thuTu[j]);
      }
    }
    return {
      hanh: [T(dung[0]), T(dung[1])],
      ky: ky.map(T),
      phep: phep,
      lyDo: lyDo + DUOI_DUNG_THAN
    };
  }

  // Thang nhãn chung với TV.nhanDiem (giá trị 50 ± 7k).
  function nhanDiem(d) {
    if (d >= 71) return "thuận rõ";
    if (d >= 57) return "nghiêng thuận";
    if (d >= 44) return "cân bằng";
    if (d >= 36) return "có lực cản";
    return "lực cản lớn";
  }

  /* =================================================================
   * 8. ĐẠI VẬN, LƯU NIÊN — chấm theo dụng thần / kỵ thần
   * ================================================================= */
  var CAU_LUU_NIEN = {
    "2": "Cả can lẫn chi của năm đều chở hành mà lá số đang cần, nên đây là năm dễ mở việc và dễ gặp người đỡ một tay.",
    "1": "Năm có một tầng chở đúng hành lá số cần — đủ để nhích lên, miễn là bạn dồn sức vào một hai việc chính.",
    "0": "Lực của năm không nghiêng hẳn về phía nào; được nhiều hay ít nằm ở nhịp làm việc của chính bạn.",
    "-1": "Năm mang thêm hành mà lá số đang kỵ, nên việc lớn cần chuẩn bị kỹ hơn thường lệ.",
    "-2": "Cả hai tầng của năm đều đẩy về phía kỵ thần; hợp để giữ nhịp và củng cố hơn là mở rộng."
  };
  var CAU_XUNG_NGAY = " Chi năm lại xung với chi ngày (chỗ Bát Tự vẫn xem là cung của người bạn đời và nếp nhà), " +
    "nên để ý nhịp sinh hoạt và cách nói chuyện với người gần mình.";

  function diemHanh(hanhIdx, dung, ky) {
    var ten = HANH[hanhIdx];
    if (dung.indexOf(ten) >= 0) return 1;
    if (ky.indexOf(ten) >= 0) return -1;
    return 0;
  }

  function soThapPhan(x) { return String(Math.round(x * 10) / 10).replace(".", ","); }

  /* =================================================================
   * 9. LẬP BÁT TỰ
   * ================================================================= */
  function loi(msg, code) {
    var e = new Error(msg);
    e.code = code || "BT_DAU_VAO";
    return e;
  }

  function soHoacNull(x) {
    if (x === null || x === undefined || x === "" || typeof x === "boolean") return null;
    var n = Number(x);
    return isFinite(n) ? n : null;
  }

  function docGioChi(x) {
    if (x === null || x === undefined || x === "") return null;
    if (typeof x === "string" && CHI.indexOf(x.trim()) >= 0) return CHI.indexOf(x.trim());
    var n = soHoacNull(x);
    return (n !== null && n >= 0 && n <= 11) ? INT(n) : null;
  }

  function lapBatTu(input) {
    input = input || {};
    var tz = soHoacNull(input.muiGio);
    if (tz === null) tz = 7;
    var gioiTinh = (input.gioiTinh === "nu" || input.gioiTinh === "nữ") ? "nu" : "nam";
    var laNam = gioiTinh === "nam";
    var lich = input.lich === "am" ? "am" : "duong";
    var ngay = soHoacNull(input.ngay), thang = soHoacNull(input.thang), nam = soHoacNull(input.nam);
    if (ngay === null || thang === null || nam === null) throw loi("Thiếu ngày, tháng hoặc năm sinh.", "BT_THIEU_NGAY");
    ngay = INT(ngay); thang = INT(thang); nam = INT(nam);
    var namXem = soHoacNull(input.namXem);
    namXem = namXem === null ? new Date().getFullYear() : INT(namXem);
    var canhBao = [];

    // --- Ngày dương / âm ---
    var duong, am;
    if (lich === "am") {
      duong = amSangDuong(ngay, thang, nam, !!input.nhuan);
      if (!duong) {
        throw loi("Ngày " + ngay + "/" + thang + (input.nhuan ? " (nhuận)" : "") + "/" + nam +
          " âm lịch không có trên lịch. Bạn xem lại tháng nhuận hoặc ngày 30 của tháng thiếu.", "BT_NGAY_AM");
      }
      am = { ngay: ngay, thang: thang, nam: nam, nhuan: !!input.nhuan };
    } else {
      if (!ngayDuongHopLe(ngay, thang, nam)) {
        throw loi("Ngày " + ngay + "/" + thang + "/" + nam + " dương lịch không hợp lệ.", "BT_NGAY_DUONG");
      }
      duong = { ngay: ngay, thang: thang, nam: nam };
      am = duongSangAm(ngay, thang, nam);
    }
    var namAm = am && isFinite(am.nam) ? am.nam : duong.nam;

    // --- Giờ ---
    var gio = soHoacNull(input.gio), phut = soHoacNull(input.phut);
    var gioChiVao = docGioChi(input.gioChi);
    var khongRoGio = !!input.khongRoGio;
    var theoGioChi = false;
    if (!khongRoGio && gio === null && gioChiVao !== null) {
      gio = (gioChiVao * 2) % 24;    // lấy giữa khung giờ; Tý → 0h (Tý sớm của chính ngày đó)
      phut = 0;
      theoGioChi = true;
    }
    if (!khongRoGio && gio !== null && (gio < 0 || gio >= 24)) {
      throw loi("Giờ sinh phải nằm trong khoảng 0–23.", "BT_GIO");
    }
    if (gio === null) khongRoGio = true;
    if (phut === null || phut < 0 || phut >= 60) phut = 0;
    var gioTinh = khongRoGio ? 12 : INT(gio);
    var phutTinh = khongRoGio ? 0 : INT(phut);

    var jdn = jdFromDate(duong.ngay, duong.thang, duong.nam);
    var jdUT = jdn - 0.5 + (gioTinh + phutTinh / 60 - tz) / 24;

    // --- Trụ năm (đổi ở Lập Xuân) ---
    var lapXuan = timThoiDiem(315, jdFromDate(4, 2, duong.nam) - 0.5 - tz / 24);
    var namBT = jdUT >= lapXuan ? duong.nam : duong.nam - 1;
    var canNam = mod(namBT + 6, 10), chiNam = mod(namBT + 8, 12);

    // --- Trụ tháng (theo 12 tiết) ---
    var lambda = kinhDoMatTroi(jdUT);
    var k = INT(chuanGoc(lambda - 315) / 30);
    // Giữ trụ tháng khớp trụ năm ngay sát mốc Lập Xuân (sai số làm tròn cỡ phần trăm giây).
    if (k === 11 && jdUT >= lapXuan && duong.thang <= 3) k = 0;
    if (k === 0 && jdUT < lapXuan && duong.thang <= 3) k = 11;
    var chiThang = (k + 2) % 12;
    var canThang = mod((canNam % 5) * 2 + 2 + k, 10);

    // --- Trụ ngày (23h trở đi tính sang ngày hôm sau) ---
    var tyMuon = !khongRoGio && gioTinh >= 23;
    var jdnNgay = jdn + (tyMuon ? 1 : 0);
    var canNgay = mod(jdnNgay + 9, 10), chiNgay = mod(jdnNgay + 1, 12);

    // --- Trụ giờ (ngũ thử độn) ---
    var chiGio = null, canGio = null;
    if (!khongRoGio) {
      chiGio = gioChiVao !== null ? gioChiVao : INT((gioTinh + 1) / 2) % 12;
      canGio = mod((canNgay % 5) * 2 + chiGio, 10);
    }

    var tru = {
      nam: taoTru("Năm", canNam, chiNam, canNgay),
      thang: taoTru("Tháng", canThang, chiThang, canNgay),
      ngay: taoTru("Ngày", canNgay, chiNgay, canNgay),
      gio: khongRoGio ? null : taoTru("Giờ", canGio, chiGio, canNgay)
    };

    if (khongRoGio) {
      canhBao.push("Chưa có giờ sinh nên bỏ trụ giờ; ngũ hành, thân vượng nhược và dụng thần chỉ tính trên ba trụ năm, tháng, ngày.");
      var dauNgay = jdn - 0.5 - tz / 24, cuoiNgay = dauNgay + 1 - 1 / 1440;
      var k0 = INT(chuanGoc(kinhDoMatTroi(dauNgay) - 315) / 30);
      var k1 = INT(chuanGoc(kinhDoMatTroi(cuoiNgay) - 315) / 30);
      if (k0 !== k1) {
        canhBao.push("Ngày sinh trùng ngày giao tiết " + TIET[k1].ten + ", nên khi chưa biết giờ, trụ tháng" +
          (k1 === 0 ? " và trụ năm" : "") + " có thể lệch sang tháng liền kề. Có giờ sinh sẽ chốt được.");
      }
    }
    if (tyMuon) canhBao.push("Sinh từ 23 giờ: theo lệ giờ Tý muộn, trụ ngày và trụ giờ tính sang ngày hôm sau.");
    if (theoGioChi) canhBao.push("Chỉ có khung giờ (giờ " + CHI[gioChiVao] + "), nên mốc tiết khí được so ở giữa khung giờ đó.");

    // --- Ngũ hành ---
    var dsTru = [tru.nam, tru.thang, tru.ngay, tru.gio];
    var w = demNguHanh(dsTru);
    var pct = phanTram(w);
    var thuTuGiam = [0, 1, 2, 3, 4].sort(function (a, b) { return w[b] - w[a] || a - b; });
    var vuong = [], thieu = [], i;
    for (i = 0; i < 5; i++) if (pct[thuTuGiam[i]] >= 28) vuong.push(thuTuGiam[i]);
    if (!vuong.length) vuong.push(thuTuGiam[0]);
    for (i = 4; i >= 0; i--) if (pct[thuTuGiam[i]] <= 10 && vuong.indexOf(thuTuGiam[i]) < 0) thieu.push(thuTuGiam[i]);
    // vuong: hành chiếm ≥ 28% (không có thì lấy hành dày nhất);
    // thieu: hành chiếm ≤ 10% (không có thì lấy hành mỏng nhất không nằm trong vuong).
    for (i = 4; i >= 0 && !thieu.length; i--) if (vuong.indexOf(thuTuGiam[i]) < 0) thieu.push(thuTuGiam[i]);

    // --- Thân vượng, dụng thần ---
    var mua = MUA_CHI[chiThang];
    var thanVuong = tinhThanVuong(w, canNgay, chiThang, khongRoGio ? 3 : 4);
    var dungThan = chonDungThan(thanVuong, w, canNgay, mua);
    delete thanVuong._nhom;

    // --- Khởi vận ---
    var duongCan = canNam % 2 === 0;
    var thuan = duongCan === laNam;
    var kSau = (k + 1) % 12;
    var tTruoc = timThoiDiem(TIET[k].kinhDo, jdUT - chuanGoc(lambda - TIET[k].kinhDo) / 0.98565);
    var tSau = timThoiDiem(TIET[kSau].kinhDo, jdUT + chuanGoc(TIET[kSau].kinhDo - lambda) / 0.98565);
    var soNgay = thuan ? tSau - jdUT : jdUT - tTruoc;
    if (soNgay < 0) soNgay = 0;
    var tongThang = Math.round(soNgay * 4);
    var kvNam = INT(tongThang / 12), kvThang = tongThang % 12;
    var thangBatDau = duong.thang + kvThang, namBatDau = duong.nam + kvNam;
    if (thangBatDau > 12) { thangBatDau -= 12; namBatDau += 1; }
    var khoiVan = namBatDau - namAm + 1;
    var tietMoc = thuan ? TIET[kSau].ten : TIET[k].ten;

    var khoiVanChiTiet = {
      soNgay: lam2(soNgay),
      nam: kvNam,
      thang: kvThang,
      huong: thuan ? "thuận" : "nghịch",
      tiet: tietMoc,
      namBatDau: namBatDau,
      thangBatDau: thangBatDau,
      tuoiThuc: lam2(tongThang / 12),
      moTa: "Sinh năm can " + CAN[canNam] + " (can " + (duongCan ? "dương" : "âm") + "), " + (laNam ? "nam" : "nữ") +
        " mệnh nên đại vận đi " + (thuan ? "thuận" : "nghịch") + ": " +
        (thuan ? "đếm từ lúc sinh tới tiết " : "đếm lùi từ lúc sinh về tiết ") + tietMoc + " được " + soThapPhan(soNgay) +
        " ngày, quy ra " + kvNam + " năm " + kvThang + " tháng (ba ngày tính một năm). Vận đầu bắt đầu khoảng tháng " +
        thangBatDau + "/" + namBatDau + ", năm " + khoiVan + " tuổi mụ."
    };

    // --- Đại vận ---
    var goc60 = soLucThap(canThang, chiThang), buoc = thuan ? 1 : -1;
    var daiVan = [], daiVanHienTai = null;
    for (i = 0; i < 8; i++) {
      var n60 = mod(goc60 + buoc * (i + 1), 60), c = n60 % 10, ch = n60 % 12;
      var kv = diemHanh(CAN_HANH[c], dungThan.hanh, dungThan.ky) + diemHanh(CHI_HANH[ch], dungThan.hanh, dungThan.ky);
      var dv = {
        thu: i + 1,
        tuTuoi: khoiVan + 10 * i,
        denTuoi: khoiVan + 10 * i + 9,
        namTu: namBatDau + 10 * i,
        namDen: namBatDau + 10 * i + 9,
        canChi: CAN[c] + " " + CHI[ch],
        can: c,
        chi: ch,
        canTen: CAN[c],
        chiTen: CHI[ch],
        napAm: napAm(c, ch),
        hanhCan: HANH[CAN_HANH[c]],
        hanhChi: HANH[CHI_HANH[ch]],
        thapThan: thapThan(canNgay, c),
        thapThanChi: thapThan(canNgay, TANG_CAN[ch][0]),
        diem: kep(50 + 7 * kv, 22, 88),
        nhan: nhanDiem(kep(50 + 7 * kv, 22, 88)),
        hienTai: false
      };
      if (namXem >= dv.namTu && namXem <= dv.namDen) { dv.hienTai = true; daiVanHienTai = dv; }
      daiVan.push(dv);
    }

    function daiVanCuaNam(x) {
      for (var j = 0; j < daiVan.length; j++) {
        if (x >= daiVan[j].namTu && x <= daiVan[j].namDen) return daiVan[j];
      }
      return null;
    }

    // --- Lưu niên ---
    function luuNien(namX) {
      var x = soHoacNull(namX);
      x = x === null ? namXem : INT(x);
      var cc = canChiNam(x);
      var kCan = diemHanh(CAN_HANH[cc.can], dungThan.hanh, dungThan.ky);
      var kChi = diemHanh(CHI_HANH[cc.chi], dungThan.hanh, dungThan.ky);
      var xung = mod(cc.chi - chiNgay, 12) === 6;
      var diem = kep(50 + 7 * (kCan + kChi - (xung ? 1 : 0)), 22, 88);
      var ttCan = thapThan(canNgay, cc.can), ttChi = thapThan(canNgay, TANG_CAN[cc.chi][0]);
      var dvn = daiVanCuaNam(x);
      return {
        nam: x,
        canChi: cc.canChi,
        can: cc.can,
        chi: cc.chi,
        canTen: cc.canTen,
        chiTen: cc.chiTen,
        tuoi: x - namAm + 1,
        napAm: napAm(cc.can, cc.chi),
        hanhCan: HANH[CAN_HANH[cc.can]],
        hanhChi: HANH[CHI_HANH[cc.chi]],
        thapThanCan: ttCan,
        thapThanChi: ttChi,
        xungNgay: xung,
        diem: diem,
        nhan: nhanDiem(diem),
        daiVan: dvn ? { canChi: dvn.canChi, tuTuoi: dvn.tuTuoi, denTuoi: dvn.denTuoi, thapThan: dvn.thapThan } : null,
        moTa: "Năm " + cc.canChi + ": can " + cc.canTen + " là **" + ttCan + "**, chi " + cc.chiTen + " mang khí **" +
          ttChi + "**. " + CAU_LUU_NIEN[String(kCan + kChi)] + (xung ? CAU_XUNG_NGAY : "")
      };
    }

    var tietTruoc = jdSangDiaPhuong(tTruoc, tz);
    tietTruoc.ten = TIET[k].ten; tietTruoc.kinhDo = TIET[k].kinhDo;
    var tietSau = jdSangDiaPhuong(tSau, tz);
    tietSau.ten = TIET[kSau].ten; tietSau.kinhDo = TIET[kSau].kinhDo;
    var tietLapXuan = jdSangDiaPhuong(lapXuan, tz);
    tietLapXuan.ten = "Lập Xuân"; tietLapXuan.kinhDo = 315;

    var banSao = {};
    for (var khoa in input) {
      if (Object.prototype.hasOwnProperty.call(input, khoa) && typeof input[khoa] !== "function") banSao[khoa] = input[khoa];
    }

    var kq = {
      heThong: "Bát Tự",
      input: banSao,
      ten: input.ten || "",
      gioiTinh: gioiTinh,
      duong: { ngay: duong.ngay, thang: duong.thang, nam: duong.nam,
        gio: khongRoGio ? null : gioTinh, phut: khongRoGio ? null : phutTinh },
      am: am ? { ngay: am.ngay, thang: am.thang, nam: am.nam, nhuan: !!am.nhuan } : null,
      muiGio: tz,
      khongRoGio: khongRoGio,
      namBatTu: namBT,
      amDuong: (duongCan ? "Dương" : "Âm") + " " + (laNam ? "Nam" : "Nữ"),
      thuan: thuan,
      tru: tru,
      nhatChu: {
        can: canNgay,
        canTen: CAN[canNgay],
        hanh: HANH[CAN_HANH[canNgay]],
        amDuong: canNgay % 2 === 0 ? "Dương" : "Âm"
      },
      nguHanh: theoKhoa(w, lam2),
      nguHanhPct: theoKhoa(pct),
      vuong: vuong.map(function (x) { return HANH[x]; }),
      thieu: thieu.map(function (x) { return HANH[x]; }),
      thanVuong: thanVuong,
      dungThan: dungThan,
      mua: mua,
      lenhThang: CHI[chiThang],
      thapThanDem: demThapThan(tru),
      tiet: { truoc: tietTruoc, sau: tietSau, lapXuan: tietLapXuan },
      khoiVan: khoiVan,
      khoiVanChiTiet: khoiVanChiTiet,
      daiVan: daiVan,
      daiVanHienTai: daiVanHienTai,
      namXem: namXem,
      tuoi: namXem - namAm + 1,
      canhBao: canhBao
    };
    kq.luuNien = luuNien;
    return kq;
  }

  /* =================================================================
   * 10. XUẤT
   * ================================================================= */
  var CONG_THUC = {
    nguHanh: "Mỗi can lộ tính 1,0; mỗi chi tính 1,0 chia cho tàng can (1 tàng can: 1,0 · 2 tàng can: 0,7/0,3 · 3 tàng can: 0,6/0,3/0,1); chi tháng nhân 1,5 vì là lệnh tháng.",
    thanVuong: "Bỏ can ngày ra; tro = Tỷ Kiếp + Ấn, nghịch = Thực Thương + Tài + Quan Sát; điểm = 50 + 80 × (tro/(tro+nghịch) − 0,38) + lệnh (vượng +10, tướng +6, hưu −4, tù −7, tử −10), kẹp 5–95; ≥ 56 vượng, ≤ 44 nhược, còn lại trung hòa.",
    dungThan: "Phù ức rút gọn: thân nhược lấy Ấn và Tỷ Kiếp (Tài nặng nhất thì Tỷ Kiếp trước), thân vượng lấy Tài + Thực Thương (khi Ấn dày) hoặc Quan Sát + Thực Thương (khi Tỷ Kiếp dày); trung hòa thì điều hậu (mùa Hạ Thủy, mùa Đông Hỏa) hoặc bổ khuyết hành mỏng nhất.",
    khoiVan: "Dương nam, Âm nữ đi thuận, đếm tới tiết kế; Âm nam, Dương nữ đi nghịch, đếm lùi về tiết trước; 3 ngày = 1 năm, 1 ngày = 4 tháng; tuổi khởi vận tính theo tuổi mụ.",
    luuNien: "k = (+1 nếu hành can năm thuộc dụng thần, −1 nếu thuộc kỵ thần) + (tương tự cho chi năm) − 1 nếu chi năm xung chi ngày; điểm = 50 + 7k, kẹp 22–88."
  };

  BT.phienBan = "1.0.0";
  BT.CAN = CAN.slice();
  BT.CHI = CHI.slice();
  BT.HANH = HANH_KHOA.slice();
  BT.HANH_SINH = HANH.slice();
  BT.HANH_CAN = CAN_HANH.map(function (x) { return HANH[x]; });
  BT.HANH_CHI = CHI_HANH.map(function (x) { return HANH[x]; });
  BT.TANG_CAN = TANG_CAN.map(function (ds) { return ds.map(function (c) { return CAN[c]; }); });
  BT.TRONG_SO_TANG = TRONG_SO_TANG.slice(1);
  BT.THAP_THAN = THAP_THAN.slice();
  BT.NHOM_THAP_THAN = NHOM_THAP_THAN.slice();
  BT.NAP_AM = NAP_AM.map(function (x) { return { ten: x[0], hanh: x[1] }; });
  BT.TIET = TIET.map(function (x) { return { ten: x.ten, kinhDo: x.kinhDo }; });
  BT.TIET_KHI = TIET_KHI.map(function (x) { return { ten: x[0], kinhDo: x[1] }; });
  BT.MUA_CHI = MUA_CHI.slice();
  BT.CONG_THUC = CONG_THUC;

  BT.jd = jdFromDate;
  BT.jdSangNgay = function (jd) { var d = jdToDate(jd); return { ngay: d[0], thang: d[1], nam: d[2] }; };
  BT.kinhDoMatTroi = kinhDoMatTroi;
  BT.thoiDiemTiet = thoiDiemTiet;
  BT.tietKhiNam = tietKhiNam;
  BT.lapXuan = function (nam, muiGio) { return thoiDiemTiet(nam, 315, muiGio); };
  BT.thapThan = function (canNhatChu, canX) { return thapThan(chiSoCan(canNhatChu), chiSoCan(canX)); };
  BT.napAm = function (can, chi) { return napAm(chiSoCan(can), chiSoChi(chi)); };
  BT.canChiNam = canChiNam;
  BT.canChiNgay = function (ngay, thang, nam) {
    var j = jdFromDate(ngay, thang, nam), c = mod(j + 9, 10), ch = mod(j + 1, 12);
    return { can: c, chi: ch, canTen: CAN[c], chiTen: CHI[ch], canChi: CAN[c] + " " + CHI[ch] };
  };
  BT.amSangDuong = amSangDuong;
  BT.duongSangAm = duongSangAm;
  BT.nhanDiem = nhanDiem;
  BT.lapBatTu = lapBatTu;

  // Hàm nội bộ để kiểm thử (không dùng ở giao diện).
  BT._noi = {
    jdFromDate: jdFromDate,
    jdToDate: jdToDate,
    deltaT: deltaT,
    kinhDoMatTroiTT: kinhDoMatTroiTT,
    timThoiDiem: timThoiDiem,
    amSangDuongNoi: amSangDuongNoi,
    duongSangAmNoi: duongSangAmNoi,
    soLucThap: soLucThap
  };
})(typeof window !== "undefined" ? window : globalThis);
