/*
 * Thiên Bàn — lich.js (ENGINE-TV)
 * --------------------------------------------------------------------------
 * Âm lịch Việt Nam tính theo thuật toán thiên văn công bố của Hồ Ngọc Đức
 * (điểm Sóc, Trung khí, quy tắc tháng 11 chứa Đông chí, tháng nhuận là tháng
 * đầu tiên không chứa Trung khí), cố định múi giờ +7.
 *
 * API gắn vào TV.lich:
 *   jd(ngay, thang, nam)                 → số ngày Julius (nguyên, lịch Gregory/Julius)
 *   jdSangNgay(jd)                       → {ngay, thang, nam} dương lịch
 *   duongSangAm(ngay, thang, nam)        → {ngay, thang, nam, nhuan:boolean}
 *   amTuJd(jd)                           → như trên nhưng nhận thẳng số ngày Julius
 *   amSangDuong(ngay, thang, nam, nhuan) → {ngay, thang, nam} | null nếu ngày âm không tồn tại
 *   thangNhuan(namAm)                    → số tháng nhuận của năm âm lịch đó (0 nếu không nhuận)
 *   canChiNgay(jd)                       → {can, chi}  (can = (jd+9)%10, chi = (jd+1)%12)
 *   canChiNam(namAm)                     → {can, chi}
 *   canChiThang(thangAm, canNam)         → {can, chi}  (tháng nhuận dùng can chi của tháng chính cùng số)
 *   kinhDoMatTroi(jdThuc)                → kinh độ biểu kiến Mặt Trời, độ (0–360); jdThuc là JD thực (giờ UT)
 *   tietKhi(jd)                          → chỉ số tiết khí 0..23 tại đầu ngày (0 = Xuân phân, 21 = Lập Xuân)
 *   TEN_TIET_KHI                         → tên 24 tiết khí theo chỉ số trên
 * --------------------------------------------------------------------------
 */
(function (g) {
  "use strict";
  var TV = g.TV = g.TV || {};

  var PI = Math.PI;
  var MUI_GIO = 7;

  function INT(d) { return Math.floor(d); }

  /* ---------- Ngày Julius ---------- */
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
    return {
      ngay: e - INT((153 * m + 2) / 5) + 1,
      thang: m + 3 - 12 * INT(m / 10),
      nam: b * 100 + d - 4800 + INT(m / 10)
    };
  }

  /* ---------- Điểm Sóc (trăng mới) thứ k kể từ 1/1/1900 ---------- */
  function newMoon(k) {
    var T = k / 1236.85;
    var T2 = T * T;
    var T3 = T2 * T;
    var dr = PI / 180;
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

  /* Kinh độ Mặt Trời (radian, 0..2π) tại thời điểm JD thực jdn (UT) — bản rút gọn dùng cho lịch */
  function sunLongitude(jdn) {
    var T = (jdn - 2451545.0) / 36525;
    var T2 = T * T;
    var dr = PI / 180;
    var M = 357.52910 + 35999.05030 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
    var L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
    var DL = (1.914600 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M);
    DL = DL + (0.019993 - 0.000101 * T) * Math.sin(dr * 2 * M) + 0.000290 * Math.sin(dr * 3 * M);
    var L = (L0 + DL) * dr;
    L = L - PI * 2 * (INT(L / (PI * 2)));
    return L;
  }

  /* Cung Trung khí (0..11, mỗi cung 30°) tại 0h giờ địa phương của ngày dayNumber */
  function getSunLongitude(dayNumber, timeZone) {
    return INT(sunLongitude(dayNumber - 0.5 - timeZone / 24) / PI * 6);
  }

  function getNewMoonDay(k, timeZone) {
    return INT(newMoon(k) + 0.5 + timeZone / 24);
  }

  var boNhoThang11 = {};
  function getLunarMonth11(yy, timeZone) {
    var khoa = yy + "|" + timeZone;
    if (boNhoThang11[khoa] !== undefined) { return boNhoThang11[khoa]; }
    var off = jdFromDate(31, 12, yy) - 2415021;
    var k = INT(off / 29.530588853);
    var nm = getNewMoonDay(k, timeZone);
    var sunLong = getSunLongitude(nm, timeZone);
    if (sunLong >= 9) {
      nm = getNewMoonDay(k - 1, timeZone);
    }
    boNhoThang11[khoa] = nm;
    return nm;
  }

  var boNhoNhuan = {};
  function getLeapMonthOffset(a11, timeZone) {
    var khoa = a11 + "|" + timeZone;
    if (boNhoNhuan[khoa] !== undefined) { return boNhoNhuan[khoa]; }
    var k = INT((a11 - 2415021.076998695) / 29.530588853 + 0.5);
    var last = 0;
    var i = 1;
    var arc = getSunLongitude(getNewMoonDay(k + i, timeZone), timeZone);
    do {
      last = arc;
      i++;
      arc = getSunLongitude(getNewMoonDay(k + i, timeZone), timeZone);
    } while (arc !== last && i < 14);
    boNhoNhuan[khoa] = i - 1;
    return i - 1;
  }

  /* ---------- Dương → Âm ---------- */
  function amTuJd(dayNumber) {
    var timeZone = MUI_GIO;
    var k = INT((dayNumber - 2415021.076998695) / 29.530588853);
    var monthStart = getNewMoonDay(k + 1, timeZone);
    if (monthStart > dayNumber) {
      monthStart = getNewMoonDay(k, timeZone);
    }
    var yy = jdToDate(dayNumber).nam;
    var a11 = getLunarMonth11(yy, timeZone);
    var b11 = a11;
    var lunarYear;
    if (a11 >= monthStart) {
      lunarYear = yy;
      a11 = getLunarMonth11(yy - 1, timeZone);
    } else {
      lunarYear = yy + 1;
      b11 = getLunarMonth11(yy + 1, timeZone);
    }
    var lunarDay = dayNumber - monthStart + 1;
    var diff = INT((monthStart - a11) / 29);
    var lunarLeap = false;
    var lunarMonth = diff + 11;
    if (b11 - a11 > 365) {
      var leapMonthDiff = getLeapMonthOffset(a11, timeZone);
      if (diff >= leapMonthDiff) {
        lunarMonth = diff + 10;
        if (diff === leapMonthDiff) {
          lunarLeap = true;
        }
      }
    }
    if (lunarMonth > 12) {
      lunarMonth = lunarMonth - 12;
    }
    if (lunarMonth >= 11 && diff < 4) {
      lunarYear -= 1;
    }
    return { ngay: lunarDay, thang: lunarMonth, nam: lunarYear, nhuan: lunarLeap };
  }

  function duongSangAm(ngay, thang, nam) {
    return amTuJd(jdFromDate(ngay, thang, nam));
  }

  /* ---------- Âm → Dương ---------- */
  function amSangJd(lunarDay, lunarMonth, lunarYear, lunarLeap) {
    var timeZone = MUI_GIO;
    var a11, b11;
    if (lunarMonth < 11) {
      a11 = getLunarMonth11(lunarYear - 1, timeZone);
      b11 = getLunarMonth11(lunarYear, timeZone);
    } else {
      a11 = getLunarMonth11(lunarYear, timeZone);
      b11 = getLunarMonth11(lunarYear + 1, timeZone);
    }
    var k = INT(0.5 + (a11 - 2415021.076998695) / 29.530588853);
    var off = lunarMonth - 11;
    if (off < 0) {
      off += 12;
    }
    if (b11 - a11 > 365) {
      var leapOff = getLeapMonthOffset(a11, timeZone);
      var leapMonth = leapOff - 2;
      if (leapMonth < 0) {
        leapMonth += 12;
      }
      if (lunarLeap && lunarMonth !== leapMonth) {
        return null;
      } else if (lunarLeap || off >= leapOff) {
        off += 1;
      }
    } else if (lunarLeap) {
      return null;
    }
    var monthStart = getNewMoonDay(k + off, timeZone);
    return monthStart + lunarDay - 1;
  }

  function amSangDuong(ngay, thang, nam, nhuan) {
    ngay = Number(ngay); thang = Number(thang); nam = Number(nam);
    nhuan = !!nhuan;
    if (!(ngay >= 1 && ngay <= 30 && thang >= 1 && thang <= 12) || ngay !== INT(ngay) || thang !== INT(thang) || nam !== INT(nam)) {
      return null;
    }
    var j = amSangJd(ngay, thang, nam, nhuan);
    if (j === null) { return null; }
    /* kiểm ngược: loại ngày 30 của tháng thiếu, tháng nhuận không có… */
    var lai = amTuJd(j);
    if (lai.ngay !== ngay || lai.thang !== thang || lai.nam !== nam || lai.nhuan !== nhuan) {
      return null;
    }
    return jdToDate(j);
  }

  function thangNhuan(namAm) {
    for (var t = 1; t <= 12; t++) {
      if (amSangDuong(1, t, namAm, true)) { return t; }
    }
    return 0;
  }

  /* ---------- Can chi ---------- */
  function canChiNgay(jd) {
    return { can: (((jd + 9) % 10) + 10) % 10, chi: (((jd + 1) % 12) + 12) % 12 };
  }

  function canChiNam(namAm) {
    return { can: (((namAm + 6) % 10) + 10) % 10, chi: (((namAm + 8) % 12) + 12) % 12 };
  }

  function canChiThang(thangAm, canNam) {
    var canDan = ((canNam % 5) * 2 + 2) % 10;
    return { can: (canDan + thangAm - 1) % 10, chi: (thangAm + 1) % 12 };
  }

  /* ---------- Mặt Trời ---------- */
  function kinhDoMatTroi(jdThuc) {
    var T = (jdThuc - 2451545.0) / 36525;
    var L = sunLongitude(jdThuc) * 180 / PI;
    /* hiệu chỉnh chương động + quang sai để ra kinh độ biểu kiến */
    var omega = 125.04 - 1934.136 * T;
    L = L - 0.00569 - 0.00478 * Math.sin(omega * PI / 180);
    L = L % 360;
    if (L < 0) { L += 360; }
    return L;
  }

  var TEN_TIET_KHI = [
    "Xuân phân", "Thanh minh", "Cốc vũ", "Lập hạ", "Tiểu mãn", "Mang chủng",
    "Hạ chí", "Tiểu thử", "Đại thử", "Lập thu", "Xử thử", "Bạch lộ",
    "Thu phân", "Hàn lộ", "Sương giáng", "Lập đông", "Tiểu tuyết", "Đại tuyết",
    "Đông chí", "Tiểu hàn", "Đại hàn", "Lập xuân", "Vũ thủy", "Kinh trập"
  ];

  function tietKhi(jd) {
    return INT(sunLongitude(jd - 0.5 - MUI_GIO / 24) / PI * 12);
  }

  var lich = TV.lich = TV.lich || {};
  lich.MUI_GIO = MUI_GIO;
  lich.jd = jdFromDate;
  lich.jdSangNgay = jdToDate;
  lich.duongSangAm = duongSangAm;
  lich.amTuJd = amTuJd;
  lich.amSangDuong = amSangDuong;
  lich.thangNhuan = thangNhuan;
  lich.canChiNgay = canChiNgay;
  lich.canChiNam = canChiNam;
  lich.canChiThang = canChiThang;
  lich.kinhDoMatTroi = kinhDoMatTroi;
  lich.tietKhi = tietKhi;
  lich.TEN_TIET_KHI = TEN_TIET_KHI;

  if (typeof module !== "undefined" && module.exports) { module.exports = lich; }
})(typeof window !== "undefined" ? window : globalThis);
