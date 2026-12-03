# Bàn giao — việc còn lại

Trạng thái lúc chuyển phiên (04/12/2026):

**Đã xong** (theo `docs/SPEC.md`): bộ máy Bát Tự (`assets/js/battu.js`, 284/284 phép kiểm), bộ máy Tử Vi (`tuvi.js`, `lich.js`, `thongke.js`), toàn bộ nội dung `assets/js/nd/*` (14 chính tinh, phụ tinh, cung, mở bài, vận hạn, 50 hình mẫu, Bát Tự, quiz/trang chủ), khung giao diện (`index.html`, `app.js`, `site.css`), giao diện bài (`ve-bai.js`, `bai.css`).

**Đang dở / chưa làm:**

1. `assets/js/luan.js` — bộ dựng bài (LUAN): ghép nội dung `ND.*` thành `Bai` 7 phần / 81 mục theo §7 SPEC, thay token theo §4 STYLE. Có thể đang là bản dở — đọc lại, viết cho đủ. Kèm `tests/test-luan.js`.
2. Ghép nối: chạy `node tests/node-load.js`, `node tests/test-tuvi.js`, `node tests/test-battu.js`, `node tests/test-luan.js`; viết `scripts/smoke.js` (lập lá số 2 mẫu trong `tests/fixtures.json` → dựng bài → kiểm không còn token `{…}`, không mục rỗng). Sửa chỗ lệch tên hàm giữa các file so với SPEC.
3. Chỗ cắm ảnh chân dung: trong `VE.chanDungTheHtml` hiện `<img src="anh/chan-dung/<mã>.jpg">`, `onerror` thì quay về hình vẽ (kyTu + mau). Tạo thư mục `anh/chan-dung/` kèm README ngắn.
4. Mở `index.html` trong trình duyệt, đi hết: trang chủ, quiz, lập lá số Tử Vi/Bát Tự, bài luận, lá số + thanh năm xem, thư phòng, chân dung, in. Sửa lỗi console.
5. Commit + push lên `main` — GitHub Pages tự cập nhật: https://anhlnq2202.github.io/thien-ban/

Quy tắc văn phong: `docs/STYLE.md`. Không chép câu chữ, tên hình mẫu, hình ảnh của trang khác; không tên thương hiệu khác.
