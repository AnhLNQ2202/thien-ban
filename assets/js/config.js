/* Thiên Bàn — cấu hình chung (UI)
 * Đổi thương hiệu, năm xem mặc định, khóa lưu trữ… tại đây; mọi file khác đọc qua global CONFIG.
 * Chạy được cả trên trình duyệt (file://) lẫn Node (require).
 */
(function (g) {
  "use strict";
  var CONFIG = g.CONFIG = g.CONFIG || {};

  // Năm hiện tại theo đồng hồ máy người dùng (dùng làm năm xem mặc định cho lưu niên).
  var namNay = new Date().getFullYear();

  function dat(khoa, giaTri) {
    // Không ghi đè nếu trang khác đã đặt trước (cho phép tùy biến từ ngoài).
    if (CONFIG[khoa] === undefined) { CONFIG[khoa] = giaTri; }
  }

  /* ---------- Thương hiệu ---------- */
  dat("brand", "Thiên Bàn");
  dat("brandHan", "天盤");                       // hai chữ trên con dấu
  dat("tagline", "Tử Vi · Bát Tự · Hai hệ");
  dat("moTa", "Lập lá số Tử Vi 12 cung và tứ trụ Bát Tự ngay trên trình duyệt, kèm bài luận bảy phần viết bằng tiếng Việt.");
  dat("tieuDeBai", "Một Đời Người Trên Một Lá Số");

  /* ---------- Năm, giới hạn nhập ---------- */
  dat("namXemMacDinh", namNay);                  // năm xem lưu niên khi mở bài
  dat("namMin", 1900);                            // năm sinh nhỏ nhất cho phép nhập
  dat("namMax", namNay);                          // năm sinh lớn nhất cho phép nhập
  dat("tenToiDa", 40);                            // số ký tự tối đa của tên gọi

  /* ---------- Lưu trữ trên trình duyệt ---------- */
  dat("khoaHoSo", "thienban.hoso");               // localStorage: mảng {id, input, quiz, taoLuc}
  dat("khoaQuiz", "thienban.quiz");               // sessionStorage: nháp câu trả lời quiz
  dat("khoaFormNhap", "thienban.form");           // sessionStorage: nháp form lập lá số
  dat("soHoSoToiDa", 60);                         // giữ tối đa bấy nhiêu hồ sơ, bỏ hồ sơ cũ nhất

  /* ---------- Nhịp giao diện ---------- */
  dat("thoiGianLoading", 3500);                   // mili giây cho màn "đang an sao"
  dat("treChuyenCau", 220);                       // trễ nhỏ sau khi chọn đáp án quiz
  dat("soChanDungTrangChu", 12);                  // số thẻ hình mẫu ở dải cuộn trang chủ

  dat("phienBan", "1.0.0");
})(typeof window !== "undefined" ? window : globalThis);
