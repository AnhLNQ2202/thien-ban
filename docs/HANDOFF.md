# Bàn giao — trạng thái hiện tại

Cập nhật 04/12/2026. Các việc ghi ở bản bàn giao trước đã làm xong; không còn việc bắt buộc nào dang dở.

## Đã xong

1. **`assets/js/luan.js`** — bộ dựng bài đủ 7 phần / 81 mục theo §7 SPEC: câu neo, tóm tắt, thân bài, 17 kiểu hình minh họa, bìa, độ hiếm, bảng thông tin, đọc nhanh, bảng cung từng phần, lời kết. Thay token theo §4 STYLE, không lặp đoạn, có dự phòng cho mọi tra cứu.
2. **`tests/test-luan.js`** — 3.321 phép kiểm: cấu trúc, visual, token, chuỗi cấm, HTML an toàn, tính ổn định, quiz, vô chính diệu, đầu vào thiếu, vẽ bằng `VE.baiHtml`, quét 240 lá số ngẫu nhiên.
3. **`scripts/smoke.js`** — lập hai lá số mẫu → dựng bài → vẽ HTML → kiểm không còn token, không mục rỗng. Thêm `--xuat <thư mục>` để ghi `bai-A.html`, `bai-B.html` ra xem.
4. **Chạy thử trên trình duyệt** (Chrome, 1280px và 360px, mở bằng `file://` lẫn `http://`): trang chủ, quiz, lập lá số Tử Vi / Bát Tự, bài luận, lá số + thước năm xem, mục lục, thư phòng, hình mẫu, in PDF A4. Không có lỗi console.
   - Sửa một lỗi tìm thấy: trên điện thoại, trang bài luận bị rộng ra 497px (cả trang thu nhỏ lại) vì chữ ẩn trong bảng “năm × việc” thoát khỏi khung cuộn. Đã thêm `position: relative` cho `.vb-cuon-ngang` và `.vb-ls-cuon` trong `bai.css`.

## Bỏ, không làm

- **Chỗ cắm ảnh chân dung** (`anh/chan-dung/<mã>.jpg`): bỏ theo yêu cầu. Thẻ hình mẫu vẫn dùng huy hiệu vẽ từ `kyTu` + `mau` như cũ.

## Kiểm lại sau khi sửa gì đó

```
node tests/node-load.js
node tests/test-tuvi.js
node tests/test-battu.js
node tests/test-luan.js
node scripts/smoke.js
```

Sau đó mở `index.html`, lập một lá số và đọc lướt bài. Đẩy lên `main` thì GitHub Pages tự cập nhật: https://anhlnq2202.github.io/thien-ban/

## Chỗ khác với SPEC (cố ý)

- `Bai` có thêm vài trường: `namXem`, `tuoi`, `soMuc`, `loi` (danh sách lỗi khi dựng, bình thường rỗng); `phan[].diemNguon` có thêm `key`.
- `LUAN.kiemBai(bai)` là hàm phụ, trả về danh sách lỗi của một bài (dùng trong test và smoke).
- Tiêu đề mục 68, 69 kèm năm cụ thể, ví dụ “Năm nay: 2026 (Bính Ngọ)”.
- Ma trận mục 72 có thêm hàng “Mở rộng làm ăn” khi người xem chọn *làm chủ* hoặc *làm tự do* trong quiz; mặc định vẫn ba hàng như SPEC. Mục 39 và 48 dùng hai hàng riêng (mua / sửa nhà; cưới hỏi / gặp gỡ).
- Phần VI không có cung cố định nên bảng tam phương và “điểm đến từ đâu” lấy theo cung của chặng đại vận đang đi.
- Công thức xếp mức “thuận rõ / được / nên giữ” cho từng việc theo năm là tự định, ghi ngay trên hàm `mucViec` trong `luan.js`.

## Văn phong

Quy tắc ở `docs/STYLE.md`: giọng và cách luận theo hai trang tham khảo, câu chữ tự viết, từ ngữ dễ hiểu, thuật ngữ nào cũng giải thích ngắn ở lần đầu. Không chép câu chữ, tên hình mẫu, hình ảnh của trang khác; không tên thương hiệu khác.
