/*
 * Thiên Bàn — tuvi.js (ENGINE-TV)
 * ==========================================================================
 * Bộ an sao Tử Vi chạy thuần trên trình duyệt và Node. Cần lich.js nạp trước
 * (trong Node, file này tự require("./lich.js") nếu chưa có TV.lich).
 *
 * QUY ƯỚC ĐÃ CHỌN (ghi rõ để mọi phần khác đọc cùng một cách):
 *
 * 1. Năm âm lịch đổi ở Tết (mùng 1 tháng Giêng), không đổi ở Lập Xuân.
 *    Âm lịch theo thuật toán Hồ Ngọc Đức, múi giờ +7 (xem lich.js).
 *
 * 2. Tháng nhuận: an sao như tháng chính cùng số (tháng 2 nhuận = tháng 2).
 *    Can chi tháng nhuận cũng lấy theo tháng chính cùng số.
 *
 * 3. Giờ Tý muộn: nếu biết giờ đồng hồ và giờ ≥ 23 thì giờ sinh là giờ Tý của
 *    NGÀY HÔM SAU — ngày âm lịch, can chi ngày, can chi giờ đều lấy theo ngày
 *    kế tiếp (nếu ngày kế tiếp là mùng 1 Tết thì năm cũng đổi theo).
 *    Nếu chỉ chọn khung giờ Tý (gioChi = 0) mà không có giờ đồng hồ thì hiểu
 *    là Tý sớm (0h–1h) của chính ngày đã nhập. laSo.duong luôn là ngày dương
 *    lịch người dùng sinh ra theo đồng hồ; laSo.gioTyMuon = true khi đã chuyển.
 *
 * 4. Không rõ giờ (khongRoGio, hoặc không có cả gio lẫn gioChi): tạm an theo
 *    giờ Ngọ, đặt laSo.gioUocLuong = true.
 *
 * 5. Tiểu hạn (LN.MỆNH): khởi tuổi 1 theo tam hợp chi năm sinh — Dần Ngọ Tuất
 *    ở Thìn, Thân Tý Thìn ở Tuất, Tỵ Dậu Sửu ở Mùi, Hợi Mão Mùi ở Sửu; nam đi
 *    thuận, nữ đi nghịch, mỗi tuổi một cung. Tuổi = tuổi mụ = năm xem − năm
 *    âm lịch sinh + 1.
 *
 * 6. Nguyệt hạn (Th.1…12): từ cung tiểu hạn đếm NGHỊCH đến tháng sinh (cung
 *    tiểu hạn là tháng 1), rồi từ đó đếm THUẬN đến giờ sinh (cung vừa dừng là
 *    giờ Tý); cung dừng cuối cùng là tháng Giêng, các tháng sau đi thuận.
 *    Công thức: chiThangGieng = tieuHan − (thángSinh − 1) + gioChi (mod 12).
 *
 * 7. Đại vận: cung Mệnh bắt đầu từ tuổi = số cục; Dương Nam/Âm Nữ đi thuận,
 *    Âm Nam/Dương Nữ đi nghịch; mỗi vận 10 năm. Trước tuổi = số cục, luu()
 *    coi như đang ở vận cung Mệnh; quá vận cuối thì giữ vận cuối.
 *
 * 8. Điểm cung (gốc): k = số sao tốt − số sao xấu trong cung (chỉ đếm saoTot,
 *    saoXau; không đếm chính tinh, Tràng sinh, sao lưu);
 *    diem = clamp(50 + 7k, 22, 88).
 *
 * 9. Điểm đại vận (daiVanList[].diem):
 *    kDV = k(cung vận) + r( (k(tam hợp 1) + k(tam hợp 2) + k(xung chiếu)) / 6 )
 *    diem = clamp(50 + 7·kDV, 22, 88).
 *    r() là làm tròn đối xứng (−1.5 → −2, 1.5 → 2).
 *
 * 10. Điểm năm (luu(nam).diem): gọi t = cung tiểu hạn, n(c) = số sao lưu tốt −
 *    số sao lưu xấu tại cung c (tốt/xấu theo SPEC §3).
 *    kNam = n(t)                                      (sao lưu ngay cung tiểu hạn, trọng số đủ)
 *         + r( (n(t+4) + n(t+8) + n(t+6)) / 4 )       (tam phương tứ chính, trọng số 1/4 — vì
 *                                                      tiểu hạn luôn cùng tam hợp với L.Tang Môn
 *                                                      nên đếm đủ sẽ lệch hẳn về phía xấu)
 *         + r( k(t) / 2 )                             (nền của cung gốc)
 *         + r( (điểm đại vận đang đi − 50) / 21 )     (chặng 10 năm kéo lên hoặc ghìm xuống)
 *         − 1 nếu phạm Thái Tuế hoặc xung Thái Tuế
 *         − 1 nếu năm tam tai
 *    diem = clamp(50 + 7·kNam, 22, 88).  (Phân bố thử 36 000 năm-lá số: trung bình ≈ 49.)
 *    Phạm Thái Tuế = chi năm xem trùng chi năm sinh; xung Thái Tuế = chi năm
 *    xem đối xung chi năm sinh. Tam tai: Thân Tý Thìn gặp Dần Mão Thìn; Dần Ngọ
 *    Tuất gặp Thân Dậu Tuất; Hợi Mão Mùi gặp Tỵ Ngọ Mùi; Tỵ Dậu Sửu gặp Hợi Tý Sửu.
 *
 * 11. Điểm tháng (thangHan(nam)[i].diem): tháng m đóng ở cung c (theo quy ước 6).
 *    kThang = n(c) + r( k(c) / 3 ) + r( kNam / 2 )
 *    (sao lưu của năm tại cung tháng + một phần ba nền cung gốc + nửa thế của cả năm)
 *    diem = clamp(50 + 7·kThang, 22, 88).
 *    Mọi điểm đều có dạng 50 ± 7k nên luôn khớp nhãn TV.nhanDiem.
 *
 * 12. Lai nhân cung: xét các cung từ Tý đến Hợi, cung đầu tiên có thiên can
 *    trùng can năm sinh (khi Tý/Sửu trùng can với Dần/Mão thì lấy Tý/Sửu — khớp
 *    mẫu B: năm Nhâm → Tý → Phụ Mẫu).
 *
 * 13. Mệnh chủ, Thân chủ theo CHI NĂM sinh. Thân chủ Tý/Ngọ = Hỏa Tinh.
 *
 * 14. Độ sáng phụ tinh: chỉ ghi ở những vị trí đã chắc (lệ phổ biến + đối chiếu
 *    mẫu A); chỗ không chắc để sang = null, không suy diễn.
 *    - Kình Dương, Đà La: đắc ở Thìn Tuất Sửu Mùi, hãm ở các cung khác.
 *    - Hỏa Tinh, Linh Tinh: đắc ở Dần Mão Thìn Tỵ Ngọ, hãm ở các cung khác.
 *    - Địa Không, Địa Kiếp: đắc ở Dần Thân Tỵ Hợi, hãm ở Tý Ngọ Mão Dậu,
 *      Thìn Tuất Sửu Mùi để trống (mẫu A không ghi độ sáng Địa Kiếp ở Thìn).
 *    - Thiên Hình: đắc ở Dần Mão Thân Dậu, hãm ở các cung khác.
 *    - Thiên Diêu: đắc ở Dần Mão Dậu Tuất, hãm ở các cung khác.
 *    - Thiên Khốc, Thiên Hư: đắc ở Tý Ngọ Mão Dậu, hãm ở các cung khác.
 *    - Thiên Mã: đắc ở Dần, Tỵ; Thân, Hợi để trống.
 *    - Văn Xương: chỉ ghi đắc ở Tỵ (mẫu A); Lộc Tồn: chỉ ghi bình ở Dậu (mẫu A);
 *      Văn Khúc để trống toàn bộ (mẫu A không ghi).
 *
 * 15. Sao lưu: tốt = Lộc Tồn, Thiên Mã, Hóa Lộc/Quyền/Khoa, Khôi, Việt, Văn
 *    Xương, Văn Khúc, Hồng Loan, Đào Hoa, Thiên Hỷ; còn lại là xấu. Tứ hóa lưu
 *    bám vào vị trí GỐC của sao được hóa. Lưu Văn Xương = Lưu Lộc Tồn + 3,
 *    Lưu Văn Khúc đối xứng Văn Xương qua trục Sửu–Dần (Khúc = 14 − Xương).
 *    luu() đặt đủ 21 sao lưu của SPEC §3 (kể cả L.Đà La, L.Thiên Hỷ — mẫu A
 *    không hiển thị hai sao này).
 *
 * Nguồn hành của phụ tinh (trường hanh): theo mã màu hành của lá số mẫu A.
 * ==========================================================================
 */
(function (g) {
  "use strict";
  var TV = g.TV = g.TV || {};

  if (!TV.lich && typeof require === "function" && typeof module !== "undefined") {
    try { require("./lich.js"); } catch (e) { /* để lapLaSo báo lỗi khi cần */ }
  }

  /* ======================= HẰNG SỐ CHUNG ======================= */
  var CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
  var CAN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
  var CAN_NGAN = ["G", "Ấ", "B", "Đ", "M", "K", "C", "T", "N", "Q"];
  var HANH_CHI = ["Thủy", "Thổ", "Mộc", "Mộc", "Thổ", "Hỏa", "Hỏa", "Thổ", "Kim", "Kim", "Thổ", "Thủy"];
  var HANH_CAN = ["Mộc", "Mộc", "Hỏa", "Hỏa", "Thổ", "Thổ", "Kim", "Kim", "Thủy", "Thủy"];
  var CUNG_KEYS = ["menh", "phu_mau", "phuc_duc", "dien_trach", "quan_loc", "no_boc",
    "thien_di", "tat_ach", "tai_bach", "tu_tuc", "phu_the", "huynh_de"];
  var CUNG_TEN = ["Mệnh", "Phụ Mẫu", "Phúc Đức", "Điền Trạch", "Quan Lộc", "Nô Bộc",
    "Thiên Di", "Tật Ách", "Tài Bạch", "Tử Tức", "Phu Thê", "Huynh Đệ"];
  /* nhãn ngắn cho lớp ĐV.* / LN.* */
  var CUNG_NHAN = ["MỆNH", "PHỤ", "PHÚC", "ĐIỀN", "QUAN", "NÔ", "DI", "TẬT", "TÀI", "TỬ", "PHỐI", "BÀO"];
  var GIO_KHOANG = ["23h–1h", "1h–3h", "3h–5h", "5h–7h", "7h–9h", "9h–11h",
    "11h–13h", "13h–15h", "15h–17h", "17h–19h", "19h–21h", "21h–23h"];
  var SANG_CHU = { "M": "miếu địa", "V": "vượng địa", "Đ": "đắc địa", "B": "bình hòa", "H": "hãm địa" };
  var HANH_MA = { K: "Kim", M: "Mộc", T: "Thủy", H: "Hỏa", O: "Thổ" };

  /* 30 nạp âm theo cặp hoa giáp (chỉ số = floor(lucThapHoaGiap / 2)) */
  var NAP_AM = [
    ["Hải Trung Kim", "Kim"], ["Lư Trung Hỏa", "Hỏa"], ["Đại Lâm Mộc", "Mộc"],
    ["Lộ Bàng Thổ", "Thổ"], ["Kiếm Phong Kim", "Kim"], ["Sơn Đầu Hỏa", "Hỏa"],
    ["Giản Hạ Thủy", "Thủy"], ["Thành Đầu Thổ", "Thổ"], ["Bạch Lạp Kim", "Kim"],
    ["Dương Liễu Mộc", "Mộc"], ["Tuyền Trung Thủy", "Thủy"], ["Ốc Thượng Thổ", "Thổ"],
    ["Tích Lịch Hỏa", "Hỏa"], ["Tùng Bách Mộc", "Mộc"], ["Trường Lưu Thủy", "Thủy"],
    ["Sa Trung Kim", "Kim"], ["Sơn Hạ Hỏa", "Hỏa"], ["Bình Địa Mộc", "Mộc"],
    ["Bích Thượng Thổ", "Thổ"], ["Kim Bạch Kim", "Kim"], ["Phú Đăng Hỏa", "Hỏa"],
    ["Thiên Hà Thủy", "Thủy"], ["Đại Dịch Thổ", "Thổ"], ["Thoa Xuyến Kim", "Kim"],
    ["Tang Đố Mộc", "Mộc"], ["Đại Khê Thủy", "Thủy"], ["Sa Trung Thổ", "Thổ"],
    ["Thiên Thượng Hỏa", "Hỏa"], ["Thạch Lựu Mộc", "Mộc"], ["Đại Hải Thủy", "Thủy"]
  ];
  var CUC_SO = { "Thủy": 2, "Mộc": 3, "Kim": 4, "Thổ": 5, "Hỏa": 6 };
  var CUC_TEN = { 2: "Thủy Nhị Cục", 3: "Mộc Tam Cục", 4: "Kim Tứ Cục", 5: "Thổ Ngũ Cục", 6: "Hỏa Lục Cục" };
  var HANH_SINH = { "Mộc": "Hỏa", "Hỏa": "Thổ", "Thổ": "Kim", "Kim": "Thủy", "Thủy": "Mộc" };
  var HANH_KHAC = { "Mộc": "Thổ", "Thổ": "Thủy", "Thủy": "Hỏa", "Hỏa": "Kim", "Kim": "Mộc" };

  /* ======================= DANH MỤC SAO ======================= */
  /* [key, tên, loại, mã hành, dấu âm dương (chính tinh)] */
  var DS_CHINH = [
    ["tu_vi", "Tử Vi", "O", "+"], ["thien_co", "Thiên Cơ", "M", "-"],
    ["thai_duong", "Thái Dương", "H", "+"], ["vu_khuc", "Vũ Khúc", "K", "-"],
    ["thien_dong", "Thiên Đồng", "T", "+"], ["liem_trinh", "Liêm Trinh", "H", "-"],
    ["thien_phu", "Thiên Phủ", "O", "-"], ["thai_am", "Thái Âm", "T", "-"],
    ["tham_lang", "Tham Lang", "T", "-"], ["cu_mon", "Cự Môn", "T", "-"],
    ["thien_tuong", "Thiên Tướng", "T", "+"], ["thien_luong", "Thiên Lương", "M", "+"],
    ["that_sat", "Thất Sát", "K", "+"], ["pha_quan", "Phá Quân", "T", "-"]
  ];
  var DS_TOT = [
    ["ta_phu", "Tả Phù", "O"], ["huu_bat", "Hữu Bật", "T"], ["van_xuong", "Văn Xương", "K"],
    ["van_khuc", "Văn Khúc", "T"], ["thien_khoi", "Thiên Khôi", "H"], ["thien_viet", "Thiên Việt", "H"],
    ["loc_ton", "Lộc Tồn", "O"], ["thien_ma", "Thiên Mã", "H"], ["hoa_loc", "Hóa Lộc", "M"],
    ["hoa_quyen", "Hóa Quyền", "T"], ["hoa_khoa", "Hóa Khoa", "T"], ["long_tri", "Long Trì", "T"],
    ["phuong_cac", "Phượng Các", "O"], ["giai_than", "Giải Thần", "M"], ["tam_thai", "Tam Thai", "T"],
    ["bat_toa", "Bát Tọa", "M"], ["an_quang", "Ân Quang", "M"], ["thien_quy", "Thiên Quý", "O"],
    ["thien_duc", "Thiên Đức", "O"], ["nguyet_duc", "Nguyệt Đức", "H"], ["long_duc", "Long Đức", "T"],
    ["sao_phuc_duc", "Phúc Đức", "O"], ["hong_loan", "Hồng Loan", "T"], ["thien_hy", "Thiên Hỷ", "T"],
    ["dao_hoa", "Đào Hoa", "M"], ["thien_tai", "Thiên Tài", "O"], ["thien_tho", "Thiên Thọ", "O"],
    ["thien_quan", "Thiên Quan", "H"], ["thien_phuc", "Thiên Phúc", "O"], ["thien_tru", "Thiên Trù", "O"],
    ["quoc_an", "Quốc Ấn", "O"], ["duong_phu", "Đường Phù", "M"], ["van_tinh", "Văn Tinh", "H"],
    ["thai_phu", "Thai Phụ", "K"], ["phong_cao", "Phong Cáo", "O"], ["thien_giai", "Thiên Giải", "H"],
    ["dia_giai", "Địa Giải", "O"], ["thien_y", "Thiên Y", "T"], ["hoa_cai", "Hoa Cái", "K"],
    ["bac_si", "Bác Sỹ", "T"], ["luc_si", "Lực Sỹ", "T"], ["thanh_long", "Thanh Long", "T"],
    ["tau_thu", "Tấu Thư", "K"], ["hy_than", "Hỷ Thần", "H"], ["thieu_duong", "Thiếu Dương", "H"],
    ["thieu_am", "Thiếu Âm", "T"]
  ];
  var DS_XAU = [
    ["kinh_duong", "Kình Dương", "K"], ["da_la", "Đà La", "K"], ["hoa_tinh", "Hỏa Tinh", "H"],
    ["linh_tinh", "Linh Tinh", "H"], ["dia_khong", "Địa Không", "H"], ["dia_kiep", "Địa Kiếp", "H"],
    ["hoa_ky", "Hóa Kỵ", "T"], ["thien_hinh", "Thiên Hình", "H"], ["thien_dieu", "Thiên Diêu", "T"],
    ["thien_khoc", "Thiên Khốc", "T"], ["thien_hu", "Thiên Hư", "T"], ["co_than", "Cô Thần", "O"],
    ["qua_tu", "Quả Tú", "O"], ["kiep_sat", "Kiếp Sát", "H"], ["pha_toai", "Phá Toái", "H"],
    ["thien_khong", "Thiên Không", "H"], ["thien_la", "Thiên La", "K"], ["dia_vong", "Địa Võng", "K"],
    ["thien_thuong", "Thiên Thương", "O"], ["thien_su", "Thiên Sứ", "T"], ["luu_ha", "Lưu Hà", "T"],
    ["dau_quan", "Đẩu Quân", "H"], ["tieu_hao", "Tiểu Hao", "H"], ["dai_hao", "Đại Hao", "H"],
    ["tuong_quan", "Tướng Quân", "M"], ["phi_liem", "Phi Liêm", "H"], ["benh_phu", "Bệnh Phù", "O"],
    ["phuc_binh", "Phục Binh", "H"], ["quan_phu_bs", "Quan Phủ", "H"], ["thai_tue", "Thái Tuế", "H"],
    ["tang_mon", "Tang Môn", "M"], ["quan_phu_tt", "Quan Phù", "H"], ["tu_phu", "Tử Phù", "K"],
    ["tue_pha", "Tuế Phá", "H"], ["bach_ho", "Bạch Hổ", "K"], ["dieu_khach", "Điếu Khách", "H"],
    ["truc_phu", "Trực Phù", "K"]
  ];
  var DS_TRANG_SINH = [
    ["trang_sinh", "Tràng Sinh"], ["moc_duc", "Mộc Dục"], ["quan_doi", "Quan Đới"],
    ["lam_quan", "Lâm Quan"], ["de_vuong", "Đế Vượng"], ["suy", "Suy"], ["benh", "Bệnh"],
    ["tu", "Tử"], ["mo", "Mộ"], ["tuyet", "Tuyệt"], ["thai", "Thai"], ["duong", "Dưỡng"]
  ];
  /* sao lưu: [key, key sao gốc, tốt?] — thứ tự cũng là thứ tự hiển thị trong ô */
  var DS_LUU = [
    ["luu_loc_ton", "loc_ton", true], ["luu_van_xuong", "van_xuong", true],
    ["luu_van_khuc", "van_khuc", true], ["luu_kinh_duong", "kinh_duong", false],
    ["luu_da_la", "da_la", false], ["luu_thien_khoi", "thien_khoi", true],
    ["luu_thien_viet", "thien_viet", true], ["luu_thien_ma", "thien_ma", true],
    ["luu_hoa_loc", "hoa_loc", true], ["luu_hoa_quyen", "hoa_quyen", true],
    ["luu_hoa_khoa", "hoa_khoa", true], ["luu_hoa_ky", "hoa_ky", false],
    ["luu_hong_loan", "hong_loan", true], ["luu_thien_hy", "thien_hy", true],
    ["luu_dao_hoa", "dao_hoa", true], ["luu_kiep_sat", "kiep_sat", false],
    ["luu_thien_hu", "thien_hu", false], ["luu_thien_khoc", "thien_khoc", false],
    ["luu_thai_tue", "thai_tue", false], ["luu_tang_mon", "tang_mon", false],
    ["luu_bach_ho", "bach_ho", false]
  ];

  /* Thứ tự hiển thị trong ô (vòng Bác Sỹ, vòng Thái Tuế đứng trước, tứ hóa đứng cuối) */
  var THU_TU_TOT = ["loc_ton", "bac_si", "luc_si", "thanh_long", "tau_thu", "hy_than",
    "thieu_duong", "thieu_am", "long_duc", "sao_phuc_duc",
    "ta_phu", "huu_bat", "van_xuong", "van_khuc", "thien_khoi", "thien_viet", "long_tri",
    "phuong_cac", "giai_than", "tam_thai", "bat_toa", "thien_duc", "nguyet_duc", "an_quang",
    "thien_quy", "hong_loan", "thien_hy", "thien_tai", "thien_tho", "thien_quan", "thien_phuc",
    "thien_tru", "quoc_an", "duong_phu", "van_tinh", "thai_phu", "phong_cao", "thien_giai",
    "dia_giai", "thien_y", "hoa_cai", "dao_hoa", "thien_ma",
    "hoa_loc", "hoa_quyen", "hoa_khoa"];
  var THU_TU_XAU = ["tieu_hao", "tuong_quan", "phi_liem", "benh_phu", "dai_hao", "phuc_binh",
    "quan_phu_bs", "thai_tue", "tang_mon", "quan_phu_tt", "tu_phu", "tue_pha", "bach_ho",
    "dieu_khach", "truc_phu", "thien_khong", "kinh_duong", "da_la", "dia_kiep", "dia_khong",
    "hoa_tinh", "linh_tinh", "thien_hinh", "thien_dieu", "thien_khoc", "thien_hu", "co_than",
    "qua_tu", "kiep_sat", "pha_toai", "thien_la", "dia_vong", "thien_thuong", "thien_su",
    "luu_ha", "dau_quan", "hoa_ky"];

  /* Nhóm (tiện cho LUAN chọn sao nổi bật) */
  var NHOM = {
    tu_hoa: ["hoa_loc", "hoa_quyen", "hoa_khoa", "hoa_ky"],
    luc_cat: ["ta_phu", "huu_bat", "van_xuong", "van_khuc", "thien_khoi", "thien_viet"],
    luc_sat: ["kinh_duong", "da_la", "hoa_tinh", "linh_tinh", "dia_khong", "dia_kiep"],
    loc_ma: ["loc_ton", "thien_ma"],
    dao_hoa: ["dao_hoa", "hong_loan", "thien_hy", "thien_dieu", "moc_duc"],
    vong_bac_si: ["bac_si", "luc_si", "thanh_long", "tieu_hao", "tuong_quan", "tau_thu",
      "phi_liem", "hy_than", "benh_phu", "dai_hao", "phuc_binh", "quan_phu_bs"],
    vong_thai_tue: ["thai_tue", "thieu_duong", "tang_mon", "thieu_am", "quan_phu_tt", "tu_phu",
      "tue_pha", "long_duc", "bach_ho", "sao_phuc_duc", "dieu_khach", "truc_phu"]
  };

  /* ======================= ĐỘ SÁNG ======================= */
  /* chuỗi 12 ký tự theo chi Tý..Hợi; "-" = không ghi (null) */
  var SANG_BANG = {
    tu_vi:       "BĐMBVMMĐMBVB",
    thien_co:    "ĐĐHMMVĐĐVMMH",
    thai_duong:  "HĐVVVMMĐHHHH",
    vu_khuc:     "VMVĐMHVMVĐMH",
    thien_dong:  "VHMĐHĐHHMHHĐ",
    liem_trinh:  "VĐVHMHVĐVHMH",
    thien_phu:   "MBMBVĐMĐMBVĐ",
    thai_am:     "VĐHHHHHĐVMMM",
    tham_lang:   "HMĐHVHHMĐHVH",
    cu_mon:      "VHVMHHVHĐMHĐ",
    thien_tuong: "VĐMHVĐVĐMHVĐ",
    thien_luong: "VĐVVMHMĐVHMH",
    that_sat:    "MĐMHHVMĐMHHV",
    pha_quan:    "MVHHĐHMVHHĐH",
    kinh_duong:  "HĐHHĐHHĐHHĐH",
    da_la:       "HĐHHĐHHĐHHĐH",
    hoa_tinh:    "HHĐĐĐĐĐHHHHH",
    linh_tinh:   "HHĐĐĐĐĐHHHHH",
    dia_khong:   "H-ĐH-ĐH-ĐH-Đ",
    dia_kiep:    "H-ĐH-ĐH-ĐH-Đ",
    thien_hinh:  "HHĐĐHHHHĐĐHH",
    thien_dieu:  "HHĐĐHHHHHĐĐH",
    thien_khoc:  "ĐHHĐHHĐHHĐHH",
    thien_hu:    "ĐHHĐHHĐHHĐHH",
    thien_ma:    "--Đ--Đ------",
    van_xuong:   "-----Đ------",
    loc_ton:     "---------B--"
  };
  function doSang(key, chi) {
    var b = SANG_BANG[key];
    if (!b) { return null; }
    var ch = b.charAt(chi);
    return (ch === "-" || ch === "") ? null : ch;
  }

  /* ======================= REGISTRY TV.SAO ======================= */
  var SAO = {};
  var THU_TU = {};
  (function () {
    var i;
    for (i = 0; i < DS_CHINH.length; i++) {
      SAO[DS_CHINH[i][0]] = { ten: DS_CHINH[i][1], loai: "chinh", hanh: HANH_MA[DS_CHINH[i][2]], dau: DS_CHINH[i][3] };
      THU_TU[DS_CHINH[i][0]] = i;
    }
    for (i = 0; i < DS_TOT.length; i++) {
      SAO[DS_TOT[i][0]] = { ten: DS_TOT[i][1], loai: "tot", hanh: HANH_MA[DS_TOT[i][2]] };
    }
    for (i = 0; i < DS_XAU.length; i++) {
      SAO[DS_XAU[i][0]] = { ten: DS_XAU[i][1], loai: "xau", hanh: HANH_MA[DS_XAU[i][2]] };
    }
    for (i = 0; i < DS_TRANG_SINH.length; i++) {
      SAO[DS_TRANG_SINH[i][0]] = { ten: DS_TRANG_SINH[i][1], loai: "trangsinh", hanh: null };
      THU_TU[DS_TRANG_SINH[i][0]] = i;
    }
    for (i = 0; i < DS_LUU.length; i++) {
      var goc = SAO[DS_LUU[i][1]];
      SAO[DS_LUU[i][0]] = { ten: "L." + goc.ten, loai: "luu", hanh: goc.hanh, tot: DS_LUU[i][2], goc: DS_LUU[i][1] };
      THU_TU[DS_LUU[i][0]] = i;
    }
    for (i = 0; i < THU_TU_TOT.length; i++) { THU_TU[THU_TU_TOT[i]] = i; }
    for (i = 0; i < THU_TU_XAU.length; i++) { THU_TU[THU_TU_XAU[i]] = i; }
    for (var nhom in NHOM) {
      if (Object.prototype.hasOwnProperty.call(NHOM, nhom)) {
        for (i = 0; i < NHOM[nhom].length; i++) {
          var s = SAO[NHOM[nhom][i]];
          if (s) { s.nhom = s.nhom || []; s.nhom.push(nhom); }
        }
      }
    }
    for (var k in SAO) {
      if (Object.prototype.hasOwnProperty.call(SAO, k)) {
        SAO[k].thuTu = THU_TU[k] !== undefined ? THU_TU[k] : 99;
        SAO[k].coDoSang = !!SANG_BANG[k];
      }
    }
  })();

  var KEY_CHINH = DS_CHINH.map(function (x) { return x[0]; });
  var KEY_TOT = THU_TU_TOT.slice();
  var KEY_XAU = THU_TU_XAU.slice();
  var KEY_TRANG_SINH = DS_TRANG_SINH.map(function (x) { return x[0]; });

  /* ======================= BẢNG TRA THEO CAN / CHI ======================= */
  var LOC_TON = [2, 3, 5, 6, 5, 6, 8, 9, 11, 0];           // theo can năm
  var KHOI = [1, 0, 11, 11, 1, 0, 6, 6, 3, 3];
  var VIET = [7, 8, 9, 9, 7, 8, 2, 2, 5, 5];
  var THIEN_QUAN = [7, 4, 5, 2, 3, 9, 11, 9, 10, 6];
  var THIEN_PHUC = [9, 8, 0, 11, 3, 2, 6, 5, 6, 5];
  var THIEN_TRU = [5, 6, 0, 5, 6, 8, 2, 6, 9, 10];
  var LUU_HA = [9, 10, 7, 8, 5, 6, 4, 3, 11, 2];
  var TRIET_DAU = [8, 6, 4, 2, 0];                          // theo can % 5
  /* tứ hóa theo can năm: [Lộc, Quyền, Khoa, Kỵ] */
  var TU_HOA = [
    ["liem_trinh", "pha_quan", "vu_khuc", "thai_duong"],
    ["thien_co", "thien_luong", "tu_vi", "thai_am"],
    ["thien_dong", "thien_co", "van_xuong", "liem_trinh"],
    ["thai_am", "thien_dong", "thien_co", "cu_mon"],
    ["tham_lang", "thai_am", "huu_bat", "thien_co"],
    ["vu_khuc", "tham_lang", "thien_luong", "van_khuc"],
    ["thai_duong", "vu_khuc", "thien_dong", "thai_am"],
    ["cu_mon", "thai_duong", "van_khuc", "van_xuong"],
    ["thien_luong", "tu_vi", "thien_phu", "vu_khuc"],
    ["pha_quan", "cu_mon", "thai_am", "tham_lang"]
  ];
  var HOA_KEYS = ["loc", "quyen", "khoa", "ky"];
  var HOA_SAO = ["hoa_loc", "hoa_quyen", "hoa_khoa", "hoa_ky"];
  /* theo tam hợp chi năm (chi % 4): 0 Thân Tý Thìn, 1 Tỵ Dậu Sửu, 2 Dần Ngọ Tuất, 3 Hợi Mão Mùi */
  var THIEN_MA = [2, 11, 8, 5];
  var DAO_HOA = [9, 6, 3, 0];
  var HOA_CAI = [4, 1, 10, 7];
  var KIEP_SAT = [5, 2, 11, 8];
  var HOA_TINH_DAU = [2, 3, 1, 9];
  var LINH_TINH_DAU = [10, 10, 3, 10];
  var TIEU_HAN_DAU = [10, 7, 4, 1];
  var TAM_TAI = [[2, 3, 4], [11, 0, 1], [8, 9, 10], [5, 6, 7]];
  /* theo phương (floor((chi+1)%12 / 3)): Hợi Tý Sửu, Dần Mão Thìn, Tỵ Ngọ Mùi, Thân Dậu Tuất */
  var CO_THAN = [2, 5, 8, 11];
  var QUA_TU = [10, 1, 4, 7];
  var PHA_TOAI = [5, 1, 9];                                 // theo chi % 3
  var TRANG_SINH_DAU = { "Thủy": 8, "Thổ": 8, "Mộc": 11, "Kim": 5, "Hỏa": 2 };
  var MENH_CHU = ["tham_lang", "cu_mon", "loc_ton", "van_khuc", "liem_trinh", "vu_khuc",
    "pha_quan", "vu_khuc", "liem_trinh", "van_khuc", "loc_ton", "cu_mon"];
  var THAN_CHU = ["hoa_tinh", "thien_tuong", "thien_luong", "thien_dong", "van_xuong", "thien_co",
    "hoa_tinh", "thien_tuong", "thien_luong", "thien_dong", "van_xuong", "thien_co"];
  var VONG_BAC_SI = NHOM.vong_bac_si;
  var VONG_THAI_TUE = NHOM.vong_thai_tue;

  /* Cân lượng (đơn vị chỉ; 10 chỉ = 1 lượng) */
  var CL_NAM = [12, 9, 6, 7, 12, 5, 9, 8, 7, 8, 15, 9, 16, 8, 8, 19, 12, 6, 8, 7,
    5, 15, 6, 16, 15, 7, 9, 12, 10, 7, 15, 6, 5, 14, 14, 9, 7, 7, 9, 12,
    8, 7, 13, 5, 14, 5, 9, 17, 5, 7, 12, 8, 8, 6, 19, 6, 8, 16, 10, 6];
  var CL_THANG = [6, 7, 18, 9, 5, 16, 9, 15, 18, 8, 9, 5];
  var CL_NGAY = [5, 10, 8, 15, 16, 15, 8, 16, 8, 16, 9, 17, 8, 17, 10, 8, 9, 18, 5, 15,
    10, 9, 8, 9, 15, 18, 7, 8, 16, 6];
  var CL_GIO = [16, 6, 7, 10, 9, 16, 10, 8, 8, 9, 6, 6];

  /* ======================= TIỆN ÍCH SỐ ======================= */
  function md(x) { return ((x % 12) + 12) % 12; }
  function md10(x) { return ((x % 10) + 10) % 10; }
  function clamp(x, a, b) { return x < a ? a : (x > b ? b : x); }
  function rnd(x) { return x < 0 ? -Math.round(-x) : Math.round(x); }
  function diemTuK(k) { return clamp(50 + 7 * k, 22, 88); }
  function lucThapHoaGiap(can, chi) { return ((6 * can - 5 * chi) % 60 + 60) % 60; }
  function napAmCanChi(can, chi) {
    var n = NAP_AM[Math.floor(lucThapHoaGiap(can, chi) / 2)];
    return { ten: n[0], hanh: n[1] };
  }
  function canDanCua(canNam) { return ((canNam % 5) * 2 + 2) % 10; }
  function canCung(canNam, chi) { return (canDanCua(canNam) + md(chi - 2)) % 10; }

  function nhanDiem(d) {
    if (d >= 68) { return "thuận rõ"; }
    if (d >= 54) { return "nghiêng thuận"; }
    if (d >= 47) { return "cân bằng"; }
    if (d >= 33) { return "có lực cản"; }
    return "lực cản lớn";
  }

  function viTriTuVi(ngay, cuc) {
    var q = Math.ceil(ngay / cuc);
    var x = q * cuc - ngay;
    var pos = (x % 2 === 0) ? (2 + (q - 1) + x) : (2 + (q - 1) - x);
    return md(pos);
  }

  /* ======================= LÕI AN SAO =======================
   * p = {canNam, chiNam, thang (1..12, tháng nhuận đã quy về tháng chính), ngay (1..30),
   *      gio (chi giờ 0..11), thuan (Dương Nam / Âm Nữ)}
   * → {menh, than, cucSo, cucHanh, menhCan, vt:{key → chi}, tuan:[a,b], triet:[a,b]}
   * Chỉ tính vị trí, không dựng chuỗi — dùng chung cho lapLaSo và scripts/tao-thongke.js.
   */
  function anSaoLoi(p) {
    var canNam = p.canNam, chiNam = p.chiNam, thang = p.thang, ngay = p.ngay, gio = p.gio;
    var thuan = !!p.thuan;
    var huong = thuan ? 1 : -1;
    var vt = {};
    var i;

    var menh = md(2 + (thang - 1) - gio);
    var than = md(2 + (thang - 1) + gio);
    var menhCan = canCung(canNam, menh);
    var cucHanh = NAP_AM[Math.floor(lucThapHoaGiap(menhCan, menh) / 2)][1];
    var cucSo = CUC_SO[cucHanh];

    /* --- 14 chính tinh --- */
    var tv = viTriTuVi(ngay, cucSo);
    var tp = md(4 - tv);
    vt.tu_vi = tv;
    vt.thien_co = md(tv - 1);
    vt.thai_duong = md(tv - 3);
    vt.vu_khuc = md(tv - 4);
    vt.thien_dong = md(tv - 5);
    vt.liem_trinh = md(tv - 8);
    vt.thien_phu = tp;
    vt.thai_am = md(tp + 1);
    vt.tham_lang = md(tp + 2);
    vt.cu_mon = md(tp + 3);
    vt.thien_tuong = md(tp + 4);
    vt.thien_luong = md(tp + 5);
    vt.that_sat = md(tp + 6);
    vt.pha_quan = md(tp + 10);

    /* --- Lộc Tồn, Kình, Đà, vòng Bác Sỹ --- */
    var loc = LOC_TON[canNam];
    vt.loc_ton = loc;
    vt.kinh_duong = md(loc + 1);
    vt.da_la = md(loc - 1);
    for (i = 0; i < 12; i++) { vt[VONG_BAC_SI[i]] = md(loc + huong * i); }

    /* --- vòng Thái Tuế (luôn thuận) --- */
    for (i = 0; i < 12; i++) { vt[VONG_THAI_TUE[i]] = md(chiNam + i); }
    vt.thien_khong = md(chiNam + 1);

    /* --- vòng Tràng sinh --- */
    var ts = TRANG_SINH_DAU[cucHanh];
    for (i = 0; i < 12; i++) { vt[KEY_TRANG_SINH[i]] = md(ts + huong * i); }

    /* --- theo tháng --- */
    vt.ta_phu = md(4 + thang - 1);
    vt.huu_bat = md(10 - (thang - 1));
    vt.thien_giai = md(8 + thang - 1);
    vt.dia_giai = md(7 + thang - 1);
    vt.thien_y = md(1 + thang - 1);
    vt.thien_dieu = vt.thien_y;
    vt.thien_hinh = md(9 + thang - 1);

    /* --- theo giờ --- */
    vt.van_xuong = md(10 - gio);
    vt.van_khuc = md(4 + gio);
    vt.thai_phu = md(6 + gio);
    vt.phong_cao = md(2 + gio);
    vt.dia_kiep = md(11 + gio);
    vt.dia_khong = md(11 - gio);

    /* --- theo ngày (bám Tả Hữu, Xương Khúc) --- */
    vt.tam_thai = md(vt.ta_phu + ngay - 1);
    vt.bat_toa = md(vt.huu_bat - (ngay - 1));
    vt.an_quang = md(vt.van_xuong + ngay - 2);
    vt.thien_quy = md(vt.van_khuc - ngay + 2);

    /* --- theo can năm --- */
    vt.thien_khoi = KHOI[canNam];
    vt.thien_viet = VIET[canNam];
    vt.thien_quan = THIEN_QUAN[canNam];
    vt.thien_phuc = THIEN_PHUC[canNam];
    vt.thien_tru = THIEN_TRU[canNam];
    vt.luu_ha = LUU_HA[canNam];
    vt.quoc_an = md(loc + 8);
    vt.duong_phu = md(loc - 7);
    vt.van_tinh = md(loc + 3);

    /* --- theo chi năm --- */
    var tamHop = chiNam % 4;
    var phuong = Math.floor(md(chiNam + 1) / 3);
    vt.thien_ma = THIEN_MA[tamHop];
    vt.dao_hoa = DAO_HOA[tamHop];
    vt.hoa_cai = HOA_CAI[tamHop];
    vt.kiep_sat = KIEP_SAT[tamHop];
    vt.co_than = CO_THAN[phuong];
    vt.qua_tu = QUA_TU[phuong];
    vt.pha_toai = PHA_TOAI[chiNam % 3];
    vt.long_tri = md(4 + chiNam);
    vt.phuong_cac = md(10 - chiNam);
    vt.giai_than = vt.phuong_cac;
    vt.thien_duc = md(9 + chiNam);
    vt.nguyet_duc = md(5 + chiNam);
    vt.hong_loan = md(3 - chiNam);
    vt.thien_hy = md(vt.hong_loan + 6);
    vt.thien_khoc = md(6 - chiNam);
    vt.thien_hu = md(6 + chiNam);
    vt.thien_tai = md(menh + chiNam);
    vt.thien_tho = md(than + chiNam);
    vt.dau_quan = md(chiNam - (thang - 1) + gio);

    /* --- Hỏa, Linh --- */
    var hDau = HOA_TINH_DAU[tamHop], lDau = LINH_TINH_DAU[tamHop];
    if (thuan) {
      vt.hoa_tinh = md(hDau + gio);
      vt.linh_tinh = md(lDau - gio);
    } else {
      vt.hoa_tinh = md(hDau - gio);
      vt.linh_tinh = md(lDau + gio);
    }

    /* --- cố định / theo cung --- */
    vt.thien_la = 4;
    vt.dia_vong = 10;
    vt.thien_thuong = md(menh + 5);
    vt.thien_su = md(menh + 7);

    /* --- tứ hóa năm sinh --- */
    var th = TU_HOA[canNam];
    for (i = 0; i < 4; i++) { vt[HOA_SAO[i]] = vt[th[i]]; }

    /* --- Tuần, Triệt --- */
    var tuan0 = md(chiNam - canNam + 10);
    var triet0 = TRIET_DAU[canNam % 5];

    return {
      menh: menh, than: than, menhCan: menhCan, cucSo: cucSo, cucHanh: cucHanh,
      vt: vt, tuan: [tuan0, md(tuan0 + 1)], triet: [triet0, triet0 + 1]
    };
  }

  /* Đếm số sao tốt − xấu (k) cho 12 cung từ bảng vị trí */
  function demK(vt) {
    var k = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    var i;
    for (i = 0; i < KEY_TOT.length; i++) { k[vt[KEY_TOT[i]]]++; }
    for (i = 0; i < KEY_XAU.length; i++) { k[vt[KEY_XAU[i]]]--; }
    return k;
  }

  function canLuongTinh(canNam, chiNam, thang, ngay, gio) {
    var tong = CL_NAM[lucThapHoaGiap(canNam, chiNam)] + CL_THANG[thang - 1] + CL_NGAY[ngay - 1] + CL_GIO[gio];
    var luong = Math.floor(tong / 10), chi = tong % 10;
    return { tong: tong, luong: luong, chi: chi, moTa: luong + " lượng" + (chi ? " " + chi + " chỉ" : "") };
  }

  /* Vị trí sao lưu của một năm (can, chi) dựa trên vị trí gốc vt */
  function anSaoLuu(canX, chiX, vt) {
    var l = {};
    var loc = LOC_TON[canX];
    l.luu_loc_ton = loc;
    l.luu_kinh_duong = md(loc + 1);
    l.luu_da_la = md(loc - 1);
    l.luu_van_xuong = md(loc + 3);
    l.luu_van_khuc = md(14 - l.luu_van_xuong);
    l.luu_thien_khoi = KHOI[canX];
    l.luu_thien_viet = VIET[canX];
    l.luu_thien_ma = THIEN_MA[chiX % 4];
    var th = TU_HOA[canX];
    l.luu_hoa_loc = vt[th[0]];
    l.luu_hoa_quyen = vt[th[1]];
    l.luu_hoa_khoa = vt[th[2]];
    l.luu_hoa_ky = vt[th[3]];
    l.luu_hong_loan = md(3 - chiX);
    l.luu_thien_hy = md(l.luu_hong_loan + 6);
    l.luu_dao_hoa = DAO_HOA[chiX % 4];
    l.luu_kiep_sat = KIEP_SAT[chiX % 4];
    l.luu_thien_hu = md(6 + chiX);
    l.luu_thien_khoc = md(6 - chiX);
    l.luu_thai_tue = chiX;
    l.luu_tang_mon = md(chiX + 2);
    l.luu_bach_ho = md(chiX + 8);
    return l;
  }

  /* ======================= CHUẨN HÓA ĐẦU VÀO ======================= */
  function taoLoi(thongDiep, ma) {
    var e = new Error(thongDiep);
    e.ma = ma;
    return e;
  }

  function soHoacNull(x) {
    if (x === null || x === undefined || x === "") { return null; }
    var n = Number(x);
    return isFinite(n) ? Math.floor(n) : null;
  }

  function chiTuGiaTri(x) {
    if (x === null || x === undefined || x === "") { return null; }
    if (typeof x === "number") { return isFinite(x) ? md(Math.floor(x)) : null; }
    var s = String(x).trim();
    if (/^\d+$/.test(s)) { return md(parseInt(s, 10)); }
    var thuong = s.toLowerCase();
    if (thuong === "tí") { thuong = "tý"; }
    if (thuong === "tị") { thuong = "tỵ"; }
    for (var i = 0; i < 12; i++) {
      if (CHI[i].toLowerCase() === thuong) { return i; }
    }
    return null;
  }

  function chuanHoaInput(input) {
    input = input || {};
    var gt = String(input.gioiTinh || "nam").toLowerCase();
    var gio = soHoacNull(input.gio);
    if (gio !== null && (gio < 0 || gio > 23)) { gio = null; }
    var phut = soHoacNull(input.phut);
    if (phut !== null && (phut < 0 || phut > 59)) { phut = null; }
    var namXem = soHoacNull(input.namXem);
    if (namXem === null) { namXem = new Date().getFullYear(); }
    return {
      ten: input.ten ? String(input.ten) : "",
      gioiTinh: (gt === "nu" || gt === "nữ") ? "nu" : "nam",
      lich: input.lich === "am" ? "am" : "duong",
      ngay: soHoacNull(input.ngay),
      thang: soHoacNull(input.thang),
      nam: soHoacNull(input.nam),
      nhuan: !!input.nhuan,
      gio: gio,
      phut: phut,
      gioChi: chiTuGiaTri(input.gioChi),
      khongRoGio: !!input.khongRoGio,
      namXem: namXem
    };
  }

  /* ======================= TIỆN ÍCH TRÊN LÁ SỐ ======================= */
  /* Mọi hàm dưới đây chỉ đọc dữ liệu đã tuần tự hóa của laSo, nên gắn lại được
     sau khi JSON.parse (xem TV.ganTienIch). */
  function vtTuLaSo(laSo) {
    var vt = {};
    for (var c = 0; c < 12; c++) {
      var o = laSo.cung[c];
      var ds = o.chinhTinh.concat(o.saoTot, o.saoXau);
      for (var i = 0; i < ds.length; i++) { vt[ds[i].key] = c; }
      if (o.trangSinh) { vt[o.trangSinh.key] = c; }
    }
    return vt;
  }

  function kTuLaSo(laSo) {
    var k = [];
    for (var c = 0; c < 12; c++) { k.push(laSo.cung[c].saoTot.length - laSo.cung[c].saoXau.length); }
    return k;
  }

  function daiVanTheoTuoi(laSo, tuoi) {
    var ds = laSo.daiVanList;
    var chon = ds[0];
    for (var i = 0; i < ds.length; i++) {
      if (tuoi >= ds[i].tuTuoi) { chon = ds[i]; }
    }
    return { chi: chon.chi, key: chon.key, tuTuoi: chon.tuTuoi, denTuoi: chon.denTuoi };
  }

  function tinhLuu(laSo, namX) {
    namX = Math.floor(Number(namX));
    if (!isFinite(namX)) { namX = laSo.namXem; }
    var canX = md10(namX + 6), chiX = md(namX + 8);
    var tuoi = namX - laSo.am.nam + 1;
    var nu = laSo.input && laSo.input.gioiTinh === "nu";
    var t = md(TIEU_HAN_DAU[laSo.chiNam % 4] + (nu ? -1 : 1) * (tuoi - 1));
    var dv = daiVanTheoTuoi(laSo, tuoi);
    var thangGieng = md(t - (laSo.am.thang - 1) + laSo.gioChi);
    var vt = vtTuLaSo(laSo);
    var kGoc = kTuLaSo(laSo);
    var l = anSaoLuu(canX, chiX, vt);

    var sao = [], n = [], dvNhan = [], lnNhan = [], thang = [];
    var c, i;
    for (c = 0; c < 12; c++) {
      sao.push([]); n.push(0);
      dvNhan.push(CUNG_NHAN[md(c - dv.chi)]);
      lnNhan.push(CUNG_NHAN[md(c - t)]);
      thang.push(md(c - thangGieng) + 1);
    }
    for (i = 0; i < DS_LUU.length; i++) {
      var key = DS_LUU[i][0], tot = DS_LUU[i][2];
      c = l[key];
      sao[c].push({ key: key, ten: SAO[key].ten, tot: tot });
      n[c] += tot ? 1 : -1;
    }
    var tamTai = TAM_TAI[laSo.chiNam % 4].indexOf(chiX) >= 0;
    var pham = chiX === laSo.chiNam;
    var xung = chiX === md(laSo.chiNam + 6);
    var diemDV = 50;
    for (i = 0; i < laSo.daiVanList.length; i++) {
      if (laSo.daiVanList[i].chi === dv.chi) { diemDV = laSo.daiVanList[i].diem; }
    }
    var kNam = n[t] + rnd((n[md(t + 4)] + n[md(t + 8)] + n[md(t + 6)]) / 4) + rnd(kGoc[t] / 2)
      + rnd((diemDV - 50) / 21) - ((pham || xung) ? 1 : 0) - (tamTai ? 1 : 0);
    var diem = diemTuK(kNam);
    return {
      nam: namX, can: canX, chi: chiX, canChi: CAN[canX] + " " + CHI[chiX], tuoi: tuoi,
      thaiTueChi: chiX, tieuHanChi: t, tieuHanKey: laSo.cung[t].key,
      daiVan: dv, dvNhan: dvNhan, lnNhan: lnNhan,
      thang: thang, thangGiengChi: thangGieng,
      sao: sao, demLuu: n,
      tamTai: tamTai, phamThaiTue: pham, xungThaiTue: xung,
      k: kNam, diem: diem, nhan: nhanDiem(diem),
      _kGoc: kGoc
    };
  }

  function luuCua(laSo, namX) {
    var r = tinhLuu(laSo, namX);
    delete r._kGoc;
    return r;
  }

  function thangHanCua(laSo, namX) {
    var L = tinhLuu(laSo, namX);
    var n = L.demLuu, kGoc = L._kGoc;
    var ds = [];
    for (var m = 1; m <= 12; m++) {
      var c = md(L.thangGiengChi + m - 1);
      var k = n[c] + rnd(kGoc[c] / 3) + rnd(L.k / 2);
      var d = diemTuK(k);
      ds.push({ thang: m, chi: c, diem: d, nhan: nhanDiem(d) });
    }
    return ds;
  }

  function chiCuaKhoa(laSo, key) {
    if (typeof key === "number") { return md(key); }
    for (var c = 0; c < 12; c++) {
      if (laSo.cung[c].key === key) { return c; }
    }
    return -1;
  }

  function ganTienIch(laSo) {
    if (!laSo || !laSo.cung) { return laSo; }
    laSo.cungTheoKey = function (key) {
      var c = chiCuaKhoa(laSo, key);
      return c < 0 ? null : laSo.cung[c];
    };
    laSo.viTri = function (saoKey) {
      for (var c = 0; c < 12; c++) {
        var o = laSo.cung[c];
        var ds = o.chinhTinh.concat(o.saoTot, o.saoXau);
        for (var i = 0; i < ds.length; i++) { if (ds[i].key === saoKey) { return c; } }
        if (o.trangSinh && o.trangSinh.key === saoKey) { return c; }
      }
      return -1;
    };
    laSo.tamPhuong = function (key) {
      var c = chiCuaKhoa(laSo, key);
      if (c < 0) { return null; }
      return { ban: c, tamHop: [md(c + 4), md(c + 8)], xung: md(c + 6) };
    };
    laSo.luu = function (nam) { return luuCua(laSo, nam); };
    laSo.thangHan = function (nam) { return thangHanCua(laSo, nam); };
    return laSo;
  }

  /* ======================= LẬP LÁ SỐ ======================= */
  function lapLaSo(input) {
    var lich = TV.lich;
    if (!lich) { throw taoLoi("Thiếu TV.lich: cần nạp assets/js/lich.js trước tuvi.js.", "thieu_lich"); }
    var inp = chuanHoaInput(input);
    var ghiChu = [];
    if (inp.ngay === null || inp.thang === null || inp.nam === null) {
      throw taoLoi("Thiếu ngày, tháng hoặc năm sinh.", "thieu_ngay");
    }

    /* --- giờ sinh --- */
    var gioChi, uocLuong = false;
    if (inp.khongRoGio) { gioChi = 6; uocLuong = true; }
    else if (inp.gioChi !== null) { gioChi = inp.gioChi; }
    else if (inp.gio !== null) { gioChi = Math.floor((inp.gio + 1) / 2) % 12; }
    else { gioChi = 6; uocLuong = true; }
    var tyMuon = !uocLuong && gioChi === 0 && inp.gio !== null && inp.gio >= 23;

    /* --- ngày dương lịch theo đồng hồ --- */
    var duong;
    if (inp.lich === "am") {
      var s = lich.amSangDuong(inp.ngay, inp.thang, inp.nam, inp.nhuan);
      if (!s && inp.nhuan) {
        s = lich.amSangDuong(inp.ngay, inp.thang, inp.nam, false);
        if (s) { ghiChu.push("Năm " + inp.nam + " không có tháng " + inp.thang + " nhuận, đã tính như tháng " + inp.thang + " thường."); }
      }
      if (!s) {
        throw taoLoi("Ngày " + inp.ngay + " tháng " + inp.thang + (inp.nhuan ? " nhuận" : "") + " năm " + inp.nam + " âm lịch không tồn tại.", "ngay_am_khong_ton_tai");
      }
      duong = s;
    } else {
      var kiem = lich.jdSangNgay(lich.jd(inp.ngay, inp.thang, inp.nam));
      if (kiem.ngay !== inp.ngay || kiem.thang !== inp.thang || kiem.nam !== inp.nam) {
        throw taoLoi("Ngày " + inp.ngay + "/" + inp.thang + "/" + inp.nam + " dương lịch không tồn tại.", "ngay_duong_khong_ton_tai");
      }
      duong = { ngay: inp.ngay, thang: inp.thang, nam: inp.nam };
    }
    var jdSinh = lich.jd(duong.ngay, duong.thang, duong.nam);
    var jdAn = jdSinh + (tyMuon ? 1 : 0);
    var am = lich.amTuJd(jdAn);
    if (tyMuon) { ghiChu.push("Sinh sau 23h: an sao theo giờ Tý của ngày hôm sau (" + am.ngay + "/" + am.thang + " âm lịch)."); }
    if (am.nhuan) { ghiChu.push("Sinh trong tháng " + am.thang + " nhuận: an sao như tháng " + am.thang + "."); }

    /* --- can chi --- */
    var ccNam = lich.canChiNam(am.nam);
    var canNam = ccNam.can, chiNam = ccNam.chi;
    var ccThang = lich.canChiThang(am.thang, canNam);
    var ccNgay = lich.canChiNgay(jdAn);
    var canGio = ((ccNgay.can % 5) * 2 + gioChi) % 10;
    var laNam = inp.gioiTinh !== "nu";
    var namDuong = canNam % 2 === 0;
    var thuan = (namDuong && laNam) || (!namDuong && !laNam);
    var huong = thuan ? 1 : -1;

    /* --- an sao --- */
    var loi = anSaoLoi({ canNam: canNam, chiNam: chiNam, thang: am.thang, ngay: am.ngay, gio: gioChi, thuan: thuan });
    var vt = loi.vt;
    var menh = loi.menh, than = loi.than;
    var k = demK(vt);
    var napAm = napAmCanChi(canNam, chiNam);
    var cuc = { so: loi.cucSo, ten: CUC_TEN[loi.cucSo], hanh: loi.cucHanh };

    var hC = cuc.hanh, hM = napAm.hanh, sinhKhac;
    if (hC === hM) { sinhKhac = { loai: "binh_hoa", moTa: "Cục " + hC + " Mệnh " + hM + " bình hòa" }; }
    else if (HANH_SINH[hC] === hM) { sinhKhac = { loai: "cuc_sinh_menh", moTa: "Cục " + hC + " sinh Mệnh " + hM }; }
    else if (HANH_SINH[hM] === hC) { sinhKhac = { loai: "menh_sinh_cuc", moTa: "Mệnh " + hM + " sinh Cục " + hC }; }
    else if (HANH_KHAC[hC] === hM) { sinhKhac = { loai: "cuc_khac_menh", moTa: "Cục " + hC + " khắc Mệnh " + hM }; }
    else { sinhKhac = { loai: "menh_khac_cuc", moTa: "Mệnh " + hM + " khắc Cục " + hC }; }

    /* --- tứ hóa --- */
    var tuHoa = {};
    var th = TU_HOA[canNam];
    var i, c;
    for (i = 0; i < 4; i++) { tuHoa[HOA_KEYS[i]] = { sao: th[i], chi: vt[th[i]] }; }

    /* --- 12 cung --- */
    var cung = [];
    for (c = 0; c < 12; c++) {
      var thuTu = md(c - menh);
      var canC = canCung(canNam, c);
      var buoc = thuan ? md(c - menh) : md(menh - c);
      var diem = diemTuK(k[c]);
      cung.push({
        chi: c, chiTen: CHI[c], can: canC, canTen: CAN[canC],
        canChiNgan: CAN_NGAN[canC] + "." + CHI[c],
        hanhCung: HANH_CHI[c], dau: c % 2 === 0 ? "+" : "-",
        key: CUNG_KEYS[thuTu], ten: CUNG_TEN[thuTu], laThan: c === than,
        chinhTinh: [], saoTot: [], saoXau: [], trangSinh: null,
        tuan: c === loi.tuan[0] || c === loi.tuan[1],
        triet: c === loi.triet[0] || c === loi.triet[1],
        daiVan: { tuTuoi: cuc.so + 10 * buoc, denTuoi: cuc.so + 10 * buoc + 9 },
        hoa: [], diem: diem, nhanDiem: nhanDiem(diem), vcd: false
      });
    }
    function saoMuc(key, chi) {
      var s = SAO[key];
      return { key: key, ten: s.ten, sang: doSang(key, chi), hanh: s.hanh };
    }
    for (i = 0; i < KEY_CHINH.length; i++) { c = vt[KEY_CHINH[i]]; cung[c].chinhTinh.push(saoMuc(KEY_CHINH[i], c)); }
    for (i = 0; i < KEY_TOT.length; i++) { c = vt[KEY_TOT[i]]; cung[c].saoTot.push(saoMuc(KEY_TOT[i], c)); }
    for (i = 0; i < KEY_XAU.length; i++) { c = vt[KEY_XAU[i]]; cung[c].saoXau.push(saoMuc(KEY_XAU[i], c)); }
    for (i = 0; i < KEY_TRANG_SINH.length; i++) {
      c = vt[KEY_TRANG_SINH[i]];
      cung[c].trangSinh = { key: KEY_TRANG_SINH[i], ten: SAO[KEY_TRANG_SINH[i]].ten };
    }
    for (i = 0; i < 4; i++) { cung[tuHoa[HOA_KEYS[i]].chi].hoa.push(HOA_KEYS[i]); }
    for (c = 0; c < 12; c++) { cung[c].vcd = cung[c].chinhTinh.length === 0; }

    /* --- đại vận --- */
    var daiVanList = [];
    for (i = 0; i < 12; i++) {
      c = md(menh + huong * i);
      var kDV = k[c] + rnd((k[md(c + 4)] + k[md(c + 8)] + k[md(c + 6)]) / 6);
      daiVanList.push({
        chi: c, key: cung[c].key,
        tuTuoi: cung[c].daiVan.tuTuoi, denTuoi: cung[c].daiVan.denTuoi,
        namTu: am.nam + cung[c].daiVan.tuTuoi - 1, namDen: am.nam + cung[c].daiVan.denTuoi - 1,
        diem: diemTuK(kDV)
      });
    }

    /* --- lai nhân --- */
    var laiNhan = null;
    for (c = 0; c < 12; c++) { if (cung[c].can === canNam) { laiNhan = cung[c].key; break; } }

    /* --- hiệu cung --- */
    var hieuCung = {};
    for (c = 0; c < 12; c++) {
      hieuCung[cung[c].key] = {
        tot: cung[c].saoTot.map(function (s) { return s.ten; }),
        xau: cung[c].saoXau.map(function (s) { return s.ten; }),
        diem: cung[c].diem, nhan: cung[c].nhanDiem
      };
    }

    var tuoi = inp.namXem - am.nam + 1;
    var laSo = {
      input: inp,
      duong: { ngay: duong.ngay, thang: duong.thang, nam: duong.nam },
      am: { ngay: am.ngay, thang: am.thang, nam: am.nam, nhuan: am.nhuan },
      gioChi: gioChi, gioTen: CHI[gioChi], gioKhoang: GIO_KHOANG[gioChi],
      gioUocLuong: uocLuong, gioTyMuon: tyMuon,
      canNam: canNam, chiNam: chiNam, canChiNam: CAN[canNam] + " " + CHI[chiNam],
      canThang: ccThang.can, chiThang: ccThang.chi, canChiThang: CAN[ccThang.can] + " " + CHI[ccThang.chi],
      canNgay: ccNgay.can, chiNgay: ccNgay.chi, canChiNgay: CAN[ccNgay.can] + " " + CHI[ccNgay.chi],
      canGio: canGio, canChiGio: CAN[canGio] + " " + CHI[gioChi],
      amDuong: (namDuong ? "Dương" : "Âm") + " " + (laNam ? "Nam" : "Nữ"), thuan: thuan,
      napAm: napAm, cuc: cuc, sinhKhac: sinhKhac,
      menhChi: menh, thanChi: than, thanCu: cung[than].key,
      menhChu: SAO[MENH_CHU[chiNam]].ten, thanChu: SAO[THAN_CHU[chiNam]].ten,
      laiNhan: laiNhan,
      canLuong: canLuongTinh(canNam, chiNam, am.thang, am.ngay, gioChi),
      tuan: loi.tuan.slice(), triet: loi.triet.slice(),
      cung: cung, tuHoa: tuHoa,
      namXem: inp.namXem, tuoi: tuoi,
      daiVanList: daiVanList.slice().sort(function (a, b) { return a.tuTuoi - b.tuTuoi; }),
      daiVanHienTai: null,
      hieuCung: hieuCung,
      ghiChu: ghiChu
    };
    laSo.daiVanHienTai = daiVanTheoTuoi(laSo, tuoi);
    return ganTienIch(laSo);
  }

  /* ======================= XUẤT ======================= */
  TV.CHI = CHI;
  TV.CAN = CAN;
  TV.CAN_NGAN = CAN_NGAN;
  TV.HANH_CHI = HANH_CHI;
  TV.HANH_CAN = HANH_CAN;
  TV.CUNG_KEYS = CUNG_KEYS;
  TV.CUNG_TEN = CUNG_TEN;
  TV.CUNG_NHAN = CUNG_NHAN;
  TV.GIO_KHOANG = GIO_KHOANG;
  TV.SAO = SAO;
  TV.SANG_CHU = SANG_CHU;
  TV.SANG_BANG = SANG_BANG;
  TV.NHOM = NHOM;
  TV.NAP_AM = NAP_AM.map(function (x) { return { ten: x[0], hanh: x[1] }; });
  TV.CUC_TEN = CUC_TEN;
  TV.TU_HOA = TU_HOA;
  TV.DS = { chinh: KEY_CHINH, tot: KEY_TOT, xau: KEY_XAU, trangSinh: KEY_TRANG_SINH,
    luu: DS_LUU.map(function (x) { return x[0]; }) };
  TV.nhanDiem = nhanDiem;
  TV.doSang = doSang;
  TV.napAm = napAmCanChi;
  TV.canLuong = canLuongTinh;
  TV.anSaoLoi = anSaoLoi;
  TV.demK = demK;
  TV.anSaoLuu = anSaoLuu;
  TV.ganTienIch = ganTienIch;
  TV.lapLaSo = lapLaSo;

  if (typeof module !== "undefined" && module.exports) { module.exports = TV; }
})(typeof window !== "undefined" ? window : globalThis);
