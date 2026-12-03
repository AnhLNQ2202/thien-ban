# Thiên Bàn — Đặc tả kỹ thuật chung

Website tĩnh (mở được trực tiếp bằng `index.html`, không cần server, không build) gộp hai trải nghiệm:

1. **Luồng quiz** (giống trang tham khảo thứ nhất): 3 chương câu hỏi → nhập ngày giờ sinh → màn "đang an sao" → bài luận.
2. **Trang chủ + lập lá số + bài luận + chân dung + thư phòng** (giống trang tham khảo thứ hai): trang chủ kiểu sách cổ, form "lập lá số" (xem theo Tử Vi / Bát Tự), bài luận 7 phần có lá số 12 cung đầy đủ sao, điểm cung, tứ hóa, đại vận, lưu niên, đối chiếu Bát Tự, hình mẫu (chân dung).

Toàn bộ an sao chạy trên trình duyệt. Toàn bộ chữ do ta tự viết (xem `docs/STYLE.md`). **Không** dùng tên, logo, ảnh, câu chữ của trang khác. Thương hiệu: `Thiên Bàn` (đặt trong `assets/js/config.js`, đổi được).

## 0. Quy ước chung cho MỌI file JS

- JavaScript thuần chạy được cả trên trình duyệt (thẻ `<script src>`, file://) lẫn Node (`require`). **Không** dùng `import/export`, không dùng thư viện ngoài.
- Mỗi file bọc trong:
  ```js
  (function (g) {
    "use strict";
    var ND = g.ND = g.ND || {};          // hoặc TV / BT / TK / LUAN / APP / CONFIG
    // ...
  })(typeof window !== "undefined" ? window : globalThis);
  ```
- Chuỗi tiếng Việt có dấu, mã hóa UTF-8. Trong chuỗi dùng nháy kép thẳng `"` làm dấu bao chuỗi JS; nếu cần trích dẫn trong câu thì dùng ngoặc kép cong “ ”. Đoạn văn tách bằng `\n\n`. In đậm bằng `**…**` (bộ dựng bài chuyển sang `<strong>`).
- Sau khi viết, tự kiểm cú pháp: `node -e "require('./assets/js/<file>.js')"` (chạy ở thư mục `thien-ban`).

## 1. Cây thư mục và người phụ trách

```
thien-ban/
  index.html                 UI
  assets/css/site.css        UI
  assets/js/config.js        UI
  assets/js/lich.js          ENGINE-TV   (âm lịch, can chi, tiết khí cơ bản)
  assets/js/tuvi.js          ENGINE-TV   (an sao Tử Vi, điểm cung, đại vận, lưu niên)
  assets/js/thongke.js       ENGINE-TV   (sinh tự động bởi scripts/tao-thongke.js)
  assets/js/battu.js         ENGINE-BT   (Bát Tự / Tứ Trụ; tự chứa phần thiên văn cần thiết)
  assets/js/nd/chinhtinh-1.js  ND-CT1  (Tử Vi, Thiên Cơ)        + cặp tu_vi+thien_phu, tu_vi+thien_tuong, tu_vi+that_sat, tu_vi+pha_quan, tu_vi+tham_lang
  assets/js/nd/chinhtinh-2.js  ND-CT2  (Thái Dương, Vũ Khúc)    + cặp thai_duong+thai_am, thai_duong+cu_mon, thai_duong+thien_luong, vu_khuc+thien_phu
  assets/js/nd/chinhtinh-3.js  ND-CT3  (Thiên Đồng, Liêm Trinh) + cặp thien_dong+thai_am, thien_dong+cu_mon, thien_dong+thien_luong, liem_trinh+thien_phu
  assets/js/nd/chinhtinh-4.js  ND-CT4  (Thiên Phủ, Thái Âm)     + cặp thien_co+thai_am, liem_trinh+thien_tuong, vu_khuc+thien_tuong
  assets/js/nd/chinhtinh-5.js  ND-CT5  (Tham Lang, Cự Môn)      + cặp vu_khuc+tham_lang, liem_trinh+tham_lang, thien_co+cu_mon
  assets/js/nd/chinhtinh-6.js  ND-CT6  (Thiên Tướng, Thiên Lương) + cặp thien_co+thien_luong, vu_khuc+that_sat
  assets/js/nd/chinhtinh-7.js  ND-CT7  (Thất Sát, Phá Quân)     + cặp liem_trinh+that_sat, liem_trinh+pha_quan, vu_khuc+pha_quan
  assets/js/nd/phutinh-1.js    ND-PT1  (phụ tinh quan trọng, viết đủ trường)
  assets/js/nd/phutinh-2.js    ND-PT2  (phụ tinh còn lại, viết gọn)
  assets/js/nd/cung.js         ND-CUNG (12 cung, vô chính diệu, tứ hóa theo cung, Thân cư, sinh khắc, nạp âm, Tuần Triệt…)
  assets/js/nd/mobai.js        ND-MO   (câu mở bài + câu khép cho 81 mục)
  assets/js/nd/vanhan.js       ND-VAN  (đại vận, lưu niên, tháng, việc lớn theo năm, cân lượng 51 bậc, cải mệnh)
  assets/js/nd/chandung.js     ND-CD   (hình mẫu: 30 Tử Vi + 20 Bát Tự)
  assets/js/nd/battu.js        ND-BT   (nội dung Bát Tự)
  assets/js/nd/quiz-trang.js   ND-QZ   (câu hỏi quiz, màn chen, đoạn cá nhân hóa theo câu trả lời, chữ trang chủ, hỏi đáp, chữ giao diện)
  assets/js/luan.js            LUAN    (bộ dựng bài luận từ lá số + nội dung + quiz)
  assets/js/app.js             UI      (định tuyến, trang chủ, quiz, form, loading, thư phòng, bộ sưu tập chân dung)
  assets/js/ve-bai.js          UI-BAI  (vẽ bài luận, lá số 12 cung, mọi kiểu visual, khối Bát Tự) → global VE
  assets/css/bai.css           UI-BAI  (CSS riêng cho bài luận + lá số + CSS in A4)
  tests/fixtures.json          (có sẵn) hai lá số tham chiếu A, B
  tests/test-tuvi.js           ENGINE-TV
  tests/test-battu.js          ENGINE-BT
  tests/test-luan.js           LUAN
  tests/node-load.js           LUAN    (nạp mọi file như trình duyệt, dùng chung cho test)
  scripts/tao-thongke.js       ENGINE-TV
  docs/SPEC.md, docs/STYLE.md  (có sẵn)
```

Thứ tự nạp trong `index.html`: `config.js, lich.js, tuvi.js, battu.js, thongke.js, nd/*.js (thứ tự bất kỳ), luan.js, ve-bai.js, app.js`. CSS: `site.css` rồi `bai.css`.

Giao tiếp UI ↔ UI-BAI (global `VE`):
- `VE.baiHtml(bai, laSo, batTu)` → chuỗi HTML trọn bài luận (bìa → 7 phần → lời kết), gồm cả lá số và khối Bát Tự.
- `VE.laSoHtml(laSo, namXem)` → chuỗi HTML lá số 12 cung (có thước năm xem).
- `VE.batTuHtml(batTu)` → chuỗi HTML tứ trụ + ngũ hành + đại vận Bát Tự.
- `VE.chanDungTheHtml(cd)` → thẻ hình mẫu (dùng cả ở bài và ở `#/chan-dung`).
- `VE.ganSuKien(rootEl, ctx)` → gắn sự kiện sau khi chèn HTML (thước năm xem đổi lớp lưu bằng `laSo.luu(nam)`, mục lục nổi, nút PDF, cuộn tới mục). `ctx = {laSo, batTu, bai}`.
- `app.js` chỉ gọi các hàm trên; không tự vẽ bài/lá số.

**Mỗi agent chỉ được ghi vào file của mình.** Muốn đổi giao diện dữ liệu chung → không tự đổi; làm theo đặc tả và ghi chú lệch (nếu có) vào cuối báo cáo.

## 2. Chỉ số và tên chuẩn

- `CHI` (0–11): Tý, Sửu, Dần, Mão, Thìn, Tỵ, Ngọ, Mùi, Thân, Dậu, Tuất, Hợi.
- `CAN` (0–9): Giáp, Ất, Bính, Đinh, Mậu, Kỷ, Canh, Tân, Nhâm, Quý.
- Hành: `"Kim" | "Mộc" | "Thủy" | "Hỏa" | "Thổ"`.
- 12 cung, theo thứ tự đi THUẬN (chi tăng dần) từ cung Mệnh:

| # | key | tên |
|---|---|---|
| 0 | `menh` | Mệnh |
| 1 | `phu_mau` | Phụ Mẫu |
| 2 | `phuc_duc` | Phúc Đức |
| 3 | `dien_trach` | Điền Trạch |
| 4 | `quan_loc` | Quan Lộc |
| 5 | `no_boc` | Nô Bộc |
| 6 | `thien_di` | Thiên Di |
| 7 | `tat_ach` | Tật Ách |
| 8 | `tai_bach` | Tài Bạch |
| 9 | `tu_tuc` | Tử Tức |
| 10 | `phu_the` | Phu Thê |
| 11 | `huynh_de` | Huynh Đệ |

  Cung ở chi `c` có thứ tự `(c - menhChi + 12) % 12` trong bảng trên.
- Độ sáng: `"M" | "V" | "Đ" | "B" | "H"`. Bậc: `M,V,Đ → "sang"`, `B → "binh"`, `H → "ham"`. Nội dung có hai biến thể `sang` và `ham`; `binh` dùng `sang` kèm câu rào nhẹ.
- Tam phương của cung ở chi `c`: tam hợp `c+4`, `c+8`; xung chiếu `c+6` (mod 12).

## 3. Danh mục sao (key dùng chung cho engine và nội dung)

**Chính tinh (14)** — `tu_vi` Tử Vi (Thổ), `thien_co` Thiên Cơ (Mộc), `thai_duong` Thái Dương (Hỏa), `vu_khuc` Vũ Khúc (Kim), `thien_dong` Thiên Đồng (Thủy), `liem_trinh` Liêm Trinh (Hỏa), `thien_phu` Thiên Phủ (Thổ), `thai_am` Thái Âm (Thủy), `tham_lang` Tham Lang (Thủy), `cu_mon` Cự Môn (Thủy), `thien_tuong` Thiên Tướng (Thủy), `thien_luong` Thiên Lương (Mộc), `that_sat` Thất Sát (Kim), `pha_quan` Phá Quân (Thủy).

**Sao tốt (đếm +)** — `ta_phu` Tả Phù, `huu_bat` Hữu Bật, `van_xuong` Văn Xương, `van_khuc` Văn Khúc, `thien_khoi` Thiên Khôi, `thien_viet` Thiên Việt, `loc_ton` Lộc Tồn, `thien_ma` Thiên Mã, `hoa_loc` Hóa Lộc, `hoa_quyen` Hóa Quyền, `hoa_khoa` Hóa Khoa, `long_tri` Long Trì, `phuong_cac` Phượng Các, `giai_than` Giải Thần, `tam_thai` Tam Thai, `bat_toa` Bát Tọa, `an_quang` Ân Quang, `thien_quy` Thiên Quý, `thien_duc` Thiên Đức, `nguyet_duc` Nguyệt Đức, `long_duc` Long Đức, `sao_phuc_duc` Phúc Đức (sao vòng Thái Tuế), `hong_loan` Hồng Loan, `thien_hy` Thiên Hỷ, `dao_hoa` Đào Hoa, `thien_tai` Thiên Tài, `thien_tho` Thiên Thọ, `thien_quan` Thiên Quan, `thien_phuc` Thiên Phúc, `thien_tru` Thiên Trù, `quoc_an` Quốc Ấn, `duong_phu` Đường Phù, `van_tinh` Văn Tinh, `thai_phu` Thai Phụ, `phong_cao` Phong Cáo, `thien_giai` Thiên Giải, `dia_giai` Địa Giải, `thien_y` Thiên Y, `hoa_cai` Hoa Cái, `bac_si` Bác Sỹ, `luc_si` Lực Sỹ, `thanh_long` Thanh Long, `tau_thu` Tấu Thư, `hy_than` Hỷ Thần, `thieu_duong` Thiếu Dương, `thieu_am` Thiếu Âm.

**Sao xấu (đếm −)** — `kinh_duong` Kình Dương, `da_la` Đà La, `hoa_tinh` Hỏa Tinh, `linh_tinh` Linh Tinh, `dia_khong` Địa Không, `dia_kiep` Địa Kiếp, `hoa_ky` Hóa Kỵ, `thien_hinh` Thiên Hình, `thien_dieu` Thiên Diêu, `thien_khoc` Thiên Khốc, `thien_hu` Thiên Hư, `co_than` Cô Thần, `qua_tu` Quả Tú, `kiep_sat` Kiếp Sát, `pha_toai` Phá Toái, `thien_khong` Thiên Không, `thien_la` Thiên La, `dia_vong` Địa Võng, `thien_thuong` Thiên Thương, `thien_su` Thiên Sứ, `luu_ha` Lưu Hà, `dau_quan` Đẩu Quân, `tieu_hao` Tiểu Hao, `dai_hao` Đại Hao, `tuong_quan` Tướng Quân, `phi_liem` Phi Liêm, `benh_phu` Bệnh Phù, `phuc_binh` Phục Binh, `quan_phu_bs` Quan Phủ (vòng Bác Sỹ), `thai_tue` Thái Tuế, `tang_mon` Tang Môn, `quan_phu_tt` Quan Phù (vòng Thái Tuế), `tu_phu` Tử Phù, `tue_pha` Tuế Phá, `bach_ho` Bạch Hổ, `dieu_khach` Điếu Khách, `truc_phu` Trực Phù.

**Vòng Tràng sinh (không đếm điểm)** — `trang_sinh` Tràng Sinh, `moc_duc` Mộc Dục, `quan_doi` Quan Đới, `lam_quan` Lâm Quan, `de_vuong` Đế Vượng, `suy` Suy, `benh` Bệnh, `tu` Tử, `mo` Mộ, `tuyet` Tuyệt, `thai` Thai, `duong` Dưỡng.

**Sao lưu (theo năm xem, không đếm điểm gốc)** — `luu_thai_tue`, `luu_tang_mon`, `luu_bach_ho`, `luu_thien_khoc`, `luu_thien_hu`, `luu_loc_ton`, `luu_kinh_duong`, `luu_da_la`, `luu_thien_ma`, `luu_hoa_loc`, `luu_hoa_quyen`, `luu_hoa_khoa`, `luu_hoa_ky`, `luu_thien_khoi`, `luu_thien_viet`, `luu_van_xuong`, `luu_van_khuc`, `luu_hong_loan`, `luu_dao_hoa`, `luu_thien_hy`, `luu_kiep_sat`. Tên hiển thị dạng `L.Thái Tuế`.

**Tuần, Triệt**: không phải sao, là dấu chắn trên hai cung kề nhau.

Tốt/xấu của sao lưu: tốt = Lộc Tồn, Thiên Mã, Hóa Lộc/Quyền/Khoa, Khôi, Việt, Văn Xương, Văn Khúc, Hồng Loan, Đào Hoa, Thiên Hỷ; xấu = còn lại.

## 4. ENGINE-TV — `TV` (lich.js + tuvi.js)

### 4.1 Lịch (`TV.lich`)
- `jd(ngay, thang, nam)` → số ngày Julius (theo thuật toán Hồ Ngọc Đức, múi giờ +7).
- `duongSangAm(ngay, thang, nam)` → `{ngay, thang, nam, nhuan:boolean}`.
- `amSangDuong(ngay, thang, nam, nhuan)` → `{ngay, thang, nam}` hoặc `null` nếu không tồn tại.
- `canChiNgay(jd)` → `{can, chi}` (can = (jd+9)%10, chi = (jd+1)%12).
- `kinhDoMatTroi(jdThuc)` → độ (0–360) — dùng cho Bát Tự nếu cần.

### 4.2 `TV.lapLaSo(input)` → `LaSo`
`input = { ten, gioiTinh: "nam"|"nu", lich: "duong"|"am", ngay, thang, nam, nhuan:false, gio: 0..23|null, phut: 0..59|null, gioChi: 0..11|null, khongRoGio:false, namXem: number }`
- `gioChi` nếu có thì dùng thẳng; không thì suy từ `gio` (23h và 0h = Tý; 1–2h Sửu; …; 21–22h Hợi).
- Sinh từ 23h00 trở đi: giờ Tý **của ngày hôm sau** (ngày âm lịch dùng để an sao = ngày kế tiếp).
- `khongRoGio = true` → tạm dùng giờ Ngọ, đặt `laSo.gioUocLuong = true`.
- Tháng nhuận: tính như tháng chính cùng số (ghi chú trong code).
- Năm âm lịch xác định theo Tết (không theo Lập Xuân).

`LaSo` (đối tượng thuần, tuần tự hóa JSON được, trừ các hàm tiện ích):
```
{
  input,
  duong:{ngay,thang,nam}, am:{ngay,thang,nam,nhuan},
  gioChi, gioTen:"Tỵ", gioKhoang:"9h–11h", gioUocLuong:false,
  canNam, chiNam, canChiNam:"Tân Mùi",
  canChiThang:"Quý Tỵ", canChiNgay:"Giáp Thân", canChiGio:"Kỷ Tỵ",
  amDuong:"Âm Nam", thuan:false,        // thuan=true nếu Dương Nam hoặc Âm Nữ
  napAm:{ten:"Lộ Bàng Thổ", hanh:"Thổ"},
  cuc:{so:5, ten:"Thổ Ngũ Cục", hanh:"Thổ"},
  sinhKhac:{loai:"binh_hoa"|"cuc_sinh_menh"|"menh_sinh_cuc"|"cuc_khac_menh"|"menh_khac_cuc", moTa:"Cục Thổ Mệnh Thổ bình hòa"},
  menhChi, thanChi, thanCu:"phu_the",
  menhChu:"Vũ Khúc", thanChu:"Thiên Tướng",     // Mệnh chủ & Thân chủ theo CHI NĂM sinh
  laiNhan:"phu_mau",                             // cung có can trùng can năm (bỏ qua Tý/Sửu khi trùng can với Dần/Mão? → theo lệ phổ biến: xét các cung Dần..Sửu, cung đầu tiên có can = can năm)
  canLuong:{tong:38, luong:3, chi:8, moTa:"3 lượng 8 chỉ"},  // tong tính bằng chỉ (2.1 lượng = 21)
  tuan:[chi,chi], triet:[chi,chi],
  cung:[ 12 phần tử, CHỈ SỐ = CHI ] mỗi phần tử:
    { chi, chiTen, can, canTen, canChiNgan:"C.Tý", hanhCung:"Thủy", dau:"+"|"-",
      key:"menh", ten:"Mệnh", laThan:false,
      chinhTinh:[{key,ten,sang,hanh}],
      saoTot:[{key,ten,sang|null,hanh}], saoXau:[{key,ten,sang|null,hanh}],
      trangSinh:{key,ten},
      tuan:false, triet:false,
      daiVan:{tuTuoi, denTuoi},
      hoa:["loc"|"quyen"|"khoa"|"ky"],           // tứ hóa năm sinh rơi vào cung này
      diem:50, nhanDiem:"cân bằng",
      vcd:false }                                 // vô chính diệu
  tuHoa:{ loc:{sao:"cu_mon", chi:1}, quyen:{…}, khoa:{…}, ky:{…} },
  namXem, tuoi,                                   // tuổi mụ = namXem - am.nam + 1
  daiVanList:[{chi, key, tuTuoi, denTuoi, namTu, namDen, diem}],
  daiVanHienTai:{chi, key, tuTuoi, denTuoi},
  hieuCung: { menh:{tot:[…ten], xau:[…ten], diem, nhan} … }     // tiện cho LUAN
}
```
Hàm tiện ích gắn kèm (không tuần tự hóa): `laSo.cungTheoKey(key)`, `laSo.viTri(saoKey)` → chi | -1, `laSo.tamPhuong(key)` → `{ban, tamHop:[chi,chi], xung}`, `laSo.luu(nam)`, `laSo.thangHan(nam)`.

`laSo.luu(nam)` →
```
{ nam, canChi:"Bính Ngọ", tuoi, thaiTueChi,
  tieuHanChi,                         // LN.MỆNH = TIỂU HẠN (mẫu B: tuổi 35, Thân năm → cung Thân)
  daiVan:{chi,key,tuTuoi,denTuoi},
  dvNhan:[12 chuỗi "MỆNH","PHỤ",…] theo chi (ĐV.*),
  lnNhan:[12 chuỗi] theo chi (LN.*),
  thang:[12 số tháng âm] theo chi (Th.1…12, nguyệt hạn — dùng quy tắc phổ biến: từ cung tiểu hạn… ghi rõ quy tắc đã chọn),
  sao:[12 mảng {key,ten,tot}] theo chi,
  tamTai:boolean, phamThaiTue:boolean, xungThaiTue:boolean,
  diem: 22..88,                        // điểm năm: clamp(50 + 7*(sao lưu tốt − sao lưu xấu) tại cung tiểu hạn và tam phương + điều chỉnh Kỵ/Thái Tuế), ghi rõ công thức
  nhan }
```
`laSo.thangHan(nam)` → mảng 12 `{thang, chi, diem, nhan}` (điểm tháng tự định, ổn định, ghi rõ công thức).

### 4.3 Quy tắc an sao chính (đã đối chiếu với `tests/fixtures.json`)
- Mệnh = `(2 + (thangAm-1) - gioChi) mod 12`; Thân = `(2 + (thangAm-1) + gioChi) mod 12`.
- Can cung Dần = `((canNam % 5) * 2 + 2) % 10`; can cung chi c = `(canDan + (c - 2 + 12) % 12) % 10`.
- Cục theo nạp âm can-chi cung Mệnh (Thủy 2, Mộc 3, Kim 4, Thổ 5, Hỏa 6).
- Tử Vi theo ngày âm + cục (thuật toán x/q chuẩn); Thiên Phủ = `(4 - tuVi + 12) % 12`.
- Nhóm Tử Vi: Thiên Cơ −1, Thái Dương −3, Vũ Khúc −4, Thiên Đồng −5, Liêm Trinh −8. Nhóm Thiên Phủ: Thái Âm +1, Tham Lang +2, Cự Môn +3, Thiên Tướng +4, Thiên Lương +5, Thất Sát +6, Phá Quân +10.
- Độ sáng 14 chính tinh: bảng miếu/vượng/đắc/bình/hãm phổ biến của Tử Vi Việt Nam (đã khớp toàn bộ hai mẫu).
- Tứ hóa (Lộc, Quyền, Khoa, Kỵ): Giáp: Liêm, Phá, Vũ, Dương · Ất: Cơ, Lương, Tử, Âm · Bính: Đồng, Cơ, Xương, Liêm · Đinh: Âm, Đồng, Cơ, Cự · Mậu: Tham, Âm, Hữu Bật, Cơ · Kỷ: Vũ, Tham, Lương, Khúc · Canh: Dương, Vũ, Đồng, Âm · Tân: Cự, Dương, Khúc, Xương · Nhâm: Lương, Tử, Phủ, Vũ · Quý: Phá, Cự, Âm, Tham.
- Hỏa/Linh: nhóm chi năm Dần Ngọ Tuất (Hỏa từ Sửu, Linh từ Mão), Thân Tý Thìn (Dần, Tuất), Tỵ Dậu Sửu (Mão, Tuất), Hợi Mão Mùi (Dậu, Tuất); Dương Nam/Âm Nữ: Hỏa thuận Linh nghịch; Âm Nam/Dương Nữ: Hỏa nghịch Linh thuận (mẫu A khớp).
- Địa Kiếp = Hợi + giờ (thuận), Địa Không = Hợi − giờ (nghịch).
- Vòng Bác Sỹ khởi tại Lộc Tồn, đi theo `thuan`. Vòng Thái Tuế khởi tại chi năm, luôn thuận. Vòng Tràng sinh khởi theo hành cục (Thủy/Thổ: Thân, Mộc: Hợi, Kim: Tỵ, Hỏa: Dần), đi theo `thuan`.
- Đại vận: cung Mệnh bắt đầu từ tuổi = số cục; `thuan` → đi thuận, ngược lại đi nghịch; mỗi vận 10 năm.
- Tiểu hạn: khởi theo nhóm chi năm (Dần Ngọ Tuất → Thìn, Thân Tý Thìn → Tuất, Tỵ Dậu Sửu → Mùi, Hợi Mão Mùi → Sửu) ứng tuổi 1; nam thuận, nữ nghịch.
- Các sao còn lại: tự xác định theo lệ phổ biến, **bắt buộc khớp toàn bộ danh sách sao tốt/xấu của mẫu A** (từng cung) và các chính tinh/cục/thân/đại vận/tiểu hạn của mẫu B.
- Điểm cung: `clamp(50 + 7 × (số sao tốt − số sao xấu), 22, 88)` — chỉ đếm `saoTot`/`saoXau` (khớp 12 điểm của mẫu A).
- Nhãn điểm (`TV.nhanDiem(d)`): `d ≥ 71` "thuận rõ"; `57 ≤ d ≤ 64` "nghiêng thuận"; `d = 50` "cân bằng"; `36 ≤ d ≤ 43` "có lực cản"; `d ≤ 29` "lực cản lớn". (Giá trị luôn là 50 ± 7k.)
- Cân lượng (cân xương): bảng năm (60 can chi), tháng âm, ngày âm, giờ chuẩn; mẫu A = 3 lượng 8 chỉ.

### 4.4 Hằng số export
`TV.CHI`, `TV.CAN`, `TV.HANH_CHI`, `TV.CUNG_KEYS`, `TV.CUNG_TEN`, `TV.SAO` (registry: key → `{ten, loai:"chinh"|"tot"|"xau"|"trangsinh"|"luu", hanh}`), `TV.SANG_CHU` (`{M:"miếu địa", V:"vượng địa", Đ:"đắc địa", B:"bình hòa", H:"hãm địa"}`), `TV.nhanDiem(d)`, `TV.lapLaSo`.

### 4.5 Thống kê (`TK`, file `assets/js/thongke.js` do `scripts/tao-thongke.js` sinh)
Quét MỌI ngày dương lịch trong một vòng 60 năm (vd. 1964-02-13 → 2024-02-09) × 12 giờ, giới tính nam (và nữ cho các chỉ số phụ thuộc giới):
```
TK = { tong, nam:[namTu,namDen],
  menhChinhTinh: { "tham_lang": pct, "tu_vi+thien_phu": pct, …, "vcd": pct },   // key = các key chính tinh tại Mệnh sắp theo thứ tự trong §3, nối "+"
  menhChinhTinhSang: { "tham_lang|H": pct, … },
  cuc: {"2":pct,…,"6":pct}, canLuong: {"21":pct,…,"71":pct},
  thanCu: {"menh":pct,…}, menhTuanTriet: pct, napAm: {"Lộ Bàng Thổ":pct,…},
  diemMenh: {"22":pct,…,"88":pct} }
```
pct là số phần trăm (vd 4.2).

## 5. ENGINE-BT — `BT` (battu.js)
`BT.lapBatTu({ten, gioiTinh, lich, ngay, thang, nam, nhuan, gio, phut, khongRoGio, namXem})` →
```
{ tru:{ nam:Tru, thang:Tru, ngay:Tru, gio:Tru|null },
  // Tru = {can, chi, canTen, chiTen, canChi, napAm, hanhCan, hanhChi, tangCan:[{can,canTen,hanh,thapThan}], thapThan /* của can, so với nhật chủ; trụ ngày = "Nhật chủ" */}
  nhatChu:{can, canTen, hanh, amDuong:"Dương"|"Âm"},
  nguHanh:{Kim,Mộc,Thủy,Hỏa,Thổ},  nguHanhPct:{…},   // có trọng số tàng can
  vuong:["Thủy"], thieu:["Hỏa"],
  thanVuong:{diem, ketLuan:"vượng"|"nhược"|"trung hòa", lyDo},
  dungThan:{hanh:["Mộc","Hỏa"], lyDo},
  mua:"Hạ", lenhThang:"Tỵ",
  thapThanDem:{ "Tỷ Kiên":n, … },
  khoiVan: tuổi, daiVan:[{tuTuoi, denTuoi, canChi, can, chi, thapThan}],
  luuNien:function(nam) → {nam, canChi, thapThanCan, thapThanChi, nhan} }
```
- Trụ năm đổi ở **Lập Xuân**, trụ tháng theo **tiết khí** (Dần bắt đầu ở Lập Xuân, kinh độ Mặt Trời 315°), trụ ngày từ JD (đổi ngày ở 23h theo giờ Tý muộn → thuộc ngày hôm sau), trụ giờ theo ngũ thử độn.
- Khớp `tests/fixtures.json` mục `batTu`.
- Không rõ giờ → `tru.gio = null`, các phép tính bỏ trụ giờ.

## 6. Nội dung — `ND` (assets/js/nd/*.js)

Mọi trường văn bản là chuỗi (có thể chứa `**đậm**`, `\n\n`, token ở STYLE §4). "đoạn" = 70–140 chữ; "câu" = 1 câu. Mọi trường `{sang, ham}` đều phải có cả hai.

### 6.1 Chính tinh — `ND.chinhTinh[key]` (ND-CT1..4)
```
{ ten, hanh, bieuTuong:"cụm hình ảnh ngắn", tuKhoa:[3–5 từ],
  nghia: đoạn ("Trong Tử Vi, … vốn là …"),
  menh_uu:{sang,ham}, menh_khuat:{sang,ham}, nang_khieu:{sang,ham}, chi_huong:{sang,ham},
  ngoai_hinh:{sang,ham}, cam_xuc:{sang,ham},            // phản ứng khi áp lực / mệt mỏi
  than_cu: đoạn,                                         // khi sao này ở cung Thân
  quan:{sang,ham}, phong_cach_lam:{sang,ham}, lam_chu: đoạn (làm thuê hay làm chủ),
  nghe_hop:[8–12 cụm nghề cụ thể], nghe_tranh:[4–6 cụm],
  tai:{sang,ham}, tien_vao:{sang,ham}, tien_ra:{sang,ham}, mao_hiem: đoạn,
  phu_the:{sang,ham},                                    // sao này ở Phu Thê: chân dung người bạn đời
  trong_tinh_cam: đoạn,                                  // sao này ở Mệnh: bạn trong một mối quan hệ
  hon_nhan_thu_thach:{sang,ham},
  tat_ach:{sang,ham}, tang:["gan","mật",…], an_uong: đoạn, van_dong: đoạn, giac_ngu: đoạn,
  phuc_duc:{sang,ham}, phu_mau:{sang,ham}, huynh_de:{sang,ham}, tu_tuc:{sang,ham},
  dien_trach:{sang,ham}, no_boc:{sang,ham}, thien_di:{sang,ham},
  dai_van:{sang,ham},                                    // một chặng 10 năm đi vào cung có sao này
  luu_nien: đoạn,                                        // năm tiểu hạn rơi vào cung có sao này
  moc:{ menh, quan, tai, phu_the, tat_ach, dai_van } }   // mỗi cái một câu neo
```
`ND.capChinhTinh["tu_vi+thien_phu"]` (key = hai key nối "+", theo thứ tự §3) →
`{ ten:"Tử Phủ", y: đoạn về thế đôi, menh: đoạn, quan: câu/đoạn ngắn, tai: câu, phu_the: câu }`.
24 cặp có thể cùng cung, chia cho ND-CT1..7 đúng như danh sách ở §1 (mỗi agent viết các cặp ghi cạnh file của mình).

### 6.2 Phụ tinh — `ND.phuTinh[key]` (ND-PT1, ND-PT2)
```
{ ten, loai:"tot"|"xau", hanh, nhan:"2–4 chữ (vd: quý nhân âm thầm)",
  nghia: 1–2 câu,
  menh: đoạn, quan: đoạn ngắn, tai: đoạn ngắn, phu_the: đoạn ngắn, tat_ach: đoạn ngắn,
  chung: 1–2 câu dùng cho cung bất kỳ, có token {cung} }
```
ND-PT1 (đủ trường, đoạn dài): ta_phu, huu_bat, van_xuong, van_khuc, thien_khoi, thien_viet, loc_ton, thien_ma, hoa_loc, hoa_quyen, hoa_khoa, hoa_ky, kinh_duong, da_la, hoa_tinh, linh_tinh, dia_khong, dia_kiep, dao_hoa, hong_loan, thien_hy, thien_dieu, thien_hinh, thien_y, long_tri, phuong_cac, tam_thai, bat_toa, an_quang, thien_quy, thien_khoc, thien_hu, co_than, qua_tu, thien_quan, thien_phuc, hoa_cai, thien_tai, thien_tho, van_tinh.
ND-PT2 (gọn hơn: `nghia`, `menh` 2–3 câu, `chung`; các trường khác 1 câu): mọi key sao tốt/xấu còn lại ở §3 + `ND.saoLuu[key]` cho mọi sao lưu (`{ten, nghia:1 câu, nam: 1–2 câu khi gặp ở cung tiểu hạn}`) + `ND.trangSinh[key]` cho 12 sao vòng Tràng sinh (`{ten, nghia, menh: đoạn khi ở cung Mệnh, chung}`).

### 6.3 Cung & cấu trúc — `nd/cung.js` (ND-CUNG)
```
ND.cung[key] = { ten, chu:"cung về …", gioiThieu: đoạn, hoi:"câu hỏi cung này trả lời" }
ND.vcdChung = đoạn (vô chính diệu là gì, mượn sao cung đối)
ND.vcd[key] = đoạn (vô chính diệu tại cung này)
ND.tuHoaNghia = { loc, quyen, khoa, ky } (mỗi cái một đoạn)
ND.tuHoaCung = { loc:{menh:đoạn,…12}, quyen:{…12}, khoa:{…12}, ky:{…12} }   // 48 đoạn
ND.thanCu = { menh, phuc_duc, quan_loc, thien_di, tai_bach, phu_the }   // mỗi cái một đoạn
ND.sinhKhac = { binh_hoa, cuc_sinh_menh, menh_sinh_cuc, cuc_khac_menh, menh_khac_cuc }
ND.cucHanh = { Thủy, Mộc, Kim, Thổ, Hỏa }   // ý nghĩa cục (đoạn)
ND.hanhMenh = { Kim:{tinh, tang, mau, huong, so}, … }   // bản mệnh theo hành
ND.napAm = { "Hải Trung Kim": "hình ảnh 1–2 câu", … đủ 30 tên }
ND.menhChu = { "Tham Lang": câu, … }   ND.thanChu = { … }
ND.laiNhan = { menh:câu, … 12 }
ND.tuan = { nghia, menh, chung }   ND.triet = { nghia, menh, chung }
ND.diemNhan = { "thuận rõ":câu, "nghiêng thuận":câu, "cân bằng":câu, "có lực cản":câu, "lực cản lớn":câu }
ND.tamPhuongGiai = đoạn ("không cung nào đọc riêng một mình…")
```
File riêng `assets/js/nd/mobai.js` (agent ND-MO):
```
ND.moBai = { <mã mục>: [3–4 câu/đoạn mở đầu luân phiên, mở bằng cảnh đời] }   // đủ 81 mã mục ở §7
ND.ketMuc = { <mã mục>: [2–3 câu khép] }
ND.tieuDeTomTat = { <mã mục>: "mẫu câu tóm tắt có token, vd: Cung {cung} có {sao}: …" }  // tùy chọn
```

### 6.4 Vận hạn — `nd/vanhan.js` (ND-VAN)
```
ND.daiVan = { gioiThieu: đoạn (thời gian trong Tử Vi), chang:{ tho_au, lap_nghiep, tang_toc, chin_muoi, on_dinh, hau_van } (đoạn),
              theoCung:{ menh:đoạn,… 12 }, theoDiem:{ cao:câu, vua:câu, thap:câu }, dinhCao: đoạn }
ND.luuNien = { gioiThieu, theoCung:{12 đoạn khi tiểu hạn rơi vào cung đó}, tamTai: đoạn, phamThaiTue: đoạn, xungThaiTue: đoạn,
               theoDiem:{cao,vua,thap}, namToi: đoạn mẫu }
ND.thang = { gioiThieu, theoDiem:{cao:[3 câu], vua:[3], thap:[3]} }
ND.viecNam = { cuoi:{tieuChi:câu, hop:câu, chua:câu}, mua_nha:{…}, doi_viec:{…}, mo_rong:{…} }
ND.canLuong = [ 51 phần tử, từ 21 (2 lượng 1 chỉ) đến 71 (7 lượng 1 chỉ): {tong, moTa:"2 lượng 1 chỉ", nhan:"2–5 chữ", y: đoạn tự viết} ]
ND.caiMenh = { theoHanh:{ Kim:{mau:[…], huong:[…], gio:[…], vat:câu, doan}, … 5 }, nguoiHop: đoạn mẫu, giaiHan:[8–10 việc làm cụ thể], tuDuong:{Kim:đoạn,…} }
ND.loiKet = { khongQuyet: đoạn (điều lá số không quyết thay bạn), camTay: câu mở }
```

### 6.5 Hình mẫu — `ND.chanDung` (ND-CD)
Mảng 50 phần tử: 30 Tử Vi (14 chính tinh × {sang, ham} + vô chính diệu × {thường, có Tuần/Triệt}) và 20 Bát Tự (10 nhật chủ × {vượng, nhược}).
```
{ key:"tham_lang_ham" | "vcd_thuong" | "vcd_tt" | "bt_giap_vuong" …, he:"Tử Vi"|"Bát Tự",
  ten:"(danh xưng chức sắc cổ TỰ ĐẶT)", phu:"một câu định danh",
  cau: đoạn ẩn dụ (bạn giống như …), luu: đoạn mặt trái, bienThe: câu (biến thể khi sao hãm/vượng…),
  net:[["Phản xạ đầu","…"],["Sức bền","…"],["Điểm mù","…"],["Nơi hợp","…"]],
  neo: câu neo, kyTu:"1–2 chữ Hán hoặc ký hiệu cho huy hiệu", mau:"#hex" }
```
Danh xưng phải TỰ ĐẶT và **không trùng** danh sách cấm sau (tên của trang khác): Trụ Quốc, Thuyết Khách, Minh Chủ, Quan Giữ Phép, Nguyệt Chủ, Mãnh Tướng, Giám Định Quan, Đại Tướng Quân, Ẩn Sĩ, Thủ Khố Đại Thần, Tông Chủ, Trạng Nguyên, Phúc Vương, Lãng Tử Kỳ Tài, Tể Tướng, Thủy Sư Đô Đốc, Thái Y, Đế Vương, Quân Sư, Quan Chấp Cân, Thành Chủ, Quan Coi Kho Lương, Ngự Sử Đại Phu, Thái Phó, Tiên Phong Phá Trận.
`ND.chanDungChon(laSo, batTu)` → key Tử Vi (chính tinh thủ Mệnh mạnh nhất theo thứ tự §3; vô chính diệu → vcd_*), và key Bát Tự.

### 6.6 Bát Tự — `ND.batTu` (ND-BT)
```
ND.batTu = { gioiThieu: đoạn, nhatChu:{ Giáp:{hinhAnh:câu, tinhCach:đoạn, vuong:đoạn, nhuoc:đoạn, nghe:[…], tinh:đoạn}, … 10 },
  thapThan:{ "Tỷ Kiên":{nghia:câu, nhieu:câu, thieu:câu}, … 10 },
  hanhThua:{Kim:đoạn,…}, hanhThieu:{Kim:đoạn,…}, mua:{Xuân,Hạ,Thu,Đông}, dungThan:{Kim:đoạn,…},
  doiChieu:{ hop:đoạn, lech:đoạn, mo:câu }   // đối chiếu Tử Vi ↔ Bát Tự
  daiVanThapThan:{ "Tỷ Kiên":câu, … } }
```

### 6.7 Quiz & chữ giao diện — `nd/quiz-trang.js` (ND-QZ)
```
ND.quiz = {
  chuong:[{so:1, ten, phu}, {so:2,…}, {so:3,…}],
  buoc:[ // theo đúng thứ tự hiển thị
    {loai:"hoi", chuong:1, ma:"quan_tam", hoi, phu, chon:[{ma, nhan, phu}×5]},   // công việc, tiền, tình cảm, sức khỏe, hiểu mình
    {loai:"hoi", chuong:1, ma:"nghe", …×5},        // làm công, làm chủ, tự do, đi học/tạm nghỉ, nội trợ/nghỉ hưu
    {loai:"hoi", chuong:1, ma:"tinh", …×5},        // lẻ bóng, có đôi, đã cưới êm, đã cưới trục trặc, từng đổ vỡ
    {loai:"hoi", chuong:1, ma:"chang", …×4},       // ngã rẽ, dồn sức xây, kẹt lối cũ, vừa khép một chương
    {loai:"ghinhan", chuong:1},                    // nội dung lấy từ ND.quiz.ghiNhan[maQuanTam]
    {loai:"hoi", chuong:2, ma:"nhan_xet", …×4},
    {loai:"hoi", chuong:2, ma:"chanh_long", …×4},
    {loai:"chen", chuong:2, nhan:"CÓ THỂ BẠN CHƯA BIẾT", tieuDe, van},
    {loai:"hoi", chuong:2, ma:"met_moi", …×4},
    {loai:"chen", chuong:2, nhan:"MỘT NHỊP DỪNG", trich:"câu trích tự viết", van},
    {loai:"chen", chuong:3, nhan:"TRƯỚC KHI BẠN NHẬP NGÀY SINH", tieuDe, van},
    {loai:"form", chuong:3, tieuDe, phu} ],
  ghiNhan:{ <ma chon của quan_tam>: {tieuDe, van} },
  conLai:["còn ~1 phút","còn ~1 phút","sắp xong",…]   // nhãn góc phải theo bước
}
ND.quizCaNhan = {   // đoạn chèn vào bài theo câu trả lời; có thể dùng token {saoMenh} {saoQuan} {saoTai} {saoPhuThe} {saoTat}
  quan_tam:{<ma>:đoạn}, nghe:{<ma>:đoạn}, tinh:{<ma>:đoạn}, chang:{<ma>:đoạn},
  nhan_xet:{<ma>:đoạn}, chanh_long:{<ma>:đoạn}, met_moi:{<ma>:đoạn} }
ND.trang = {
  home:{ uuDai?:null, heroNhan:"TỬ VI · BÁT TỰ · HAI HỆ", heroTieuDe, heroChu, nutChinh, nutPhu, sachNhan, sachTieuDe, sachPhu,
         canGi:{tieuDe, the:[{nhan,tieuDe,moTa,link}×3–4]}, chanDung:{nhan, tieuDe, phu},
         thienDiaNhan:{nhan, tieuDe, van, cot:[{chu:"Thiên",nhan:"hạt giống"},…]}, hoiDap:[{hoi, dap}×6–8], chanTrang },
  lapLaSo:{ nhan, tieuDe, phu, ghiChuGio, ghiChuRieng, nut },
  loading:{ tieuDe, buoc:[6–8 câu trạng thái an sao] },
  bai:{ docNhanh, banDoGiai, diemGiai, tuHoaGiai, nghiNhip:[7 câu cho 7 phần], hetBai, nutPdf, nutLaSo, nutMucLuc },
  thuPhong:{ tieuDe, rong, nut } }
```
Toàn bộ là câu chữ TỰ VIẾT theo STYLE.md (giọng trang câu hỏi ở §5).

## 7. LUAN — bộ dựng bài (luan.js)

`LUAN.dungBai(laSo, batTu|null, quiz|null, opts)` → `Bai` (JSON thuần):
```
{ ten, tieuDe:"Một Đời Người Trên Một Lá Số" (đặt trong ND.trang hoặc config), heThong:"Tử Vi",
  chanDung:{…đối tượng ND.chanDung đã chọn…}, chanDungBT:{…}|null,
  the:[ {nhan:"CHÍNH TINH THỦ MỆNH · ĐỘ SÁNG H", gt:"Tham Lang"}, {nhan:"CUNG THÂN · …", gt}, {nhan:"MỆNH CỤC · CÂN LƯỢNG …", gt} ],
  doHiem:[ {pct, gt, giai} ×4 ],             // từ TK
  thongTin:[ ["Năm","1991 Tân Mùi"], … ],     // bảng thông tin lá số
  docNhanh:[ số mục ×8 ],                     // ưu tiên theo câu quan_tam
  diemCung:[ {key, ten, diem, nhan, tt:"TRIỆT"|"TUẦN"|"" , than:boolean} sắp giảm dần ],
  tuHoaMap:{ … }, 
  phan:[ { so:"I", ten, tenPhu:"(GỐC RỄ)", phu, cungLienQuan:[{key,ten,chu,saoChu,diem,nhan,tt}], tamPhuong:{ban,tamHop:[…],xung},
           diemNguon?:{tro:n, ep:n, diem},
           muc:[ { so, ma, tieuDe, moc, tomTat, van /* HTML <p>…</p> */, visual?:{type, data} } ],
           nghi:"…" } ],
  loiKet }
```
**Danh sách 7 phần / 81 mục** (mã mục dùng cho `ND.moBai`, `ND.ketMuc`; tiêu đề do ta đặt):

I. GỐC RỄ — Bản thể và cốt cách
1 `tong_the` Bức tranh tổng thể của lá số {minilaso} · 2 `chinh_tinh_menh` Chính tinh thủ Mệnh — phản xạ đầu tiên của bạn · 3 `ngoai_hinh` Dáng người và thần thái · 4 `the_manh` Thế mạnh cốt lõi · 5 `goc_khuat` Góc khuất tính cách · 6 `nang_khieu` Năng khiếu trời cho · 7 `chi_huong` Điều bạn thật sự muốn · 8 `menh_cuc` Mệnh và Cục: hai hành gặp nhau {canbang} · 9 `cung_than` Cung Thân — nơi nửa đời sau dồn sức · 10 `menh_chu` Mệnh chủ, Thân chủ và cung Lai nhân · 11 `phuc_duc` Phúc Đức — cái nền không nhìn thấy {thecung} · 12 `trang_sinh` Vòng Tràng sinh ở cung Mệnh · 13 `tuan_triet` Tuần, Triệt chặn ở đâu · 14 `can_luong` Cân lượng xương cốt {thuoccan} · 15 `do_hiem` Độ hiếm của lá số {dohiem} · 16 `hoa_ky` Hóa Kỵ — nỗi bận lòng dai dẳng {tuhoa} · 17 `ba_manh_ba_giu` Ba điểm mạnh, ba điểm cần giữ

II. THÂN THẾ — Sự nghiệp và vị thế
18 `quan_loc` Cung Quan Lộc của bạn {thecung} · 19 `tam_hop` Tam hợp Mệnh – Quan – Tài {tamphuong} · 20 `nghe_hop` Nhóm nghề nuôi được bạn · 21 `nghe_tranh` Nhóm việc rút sức bạn · 22 `phong_cach` Phong cách làm việc · 23 `lam_chu` Làm thuê hay làm chủ · 24 `moi_truong` Môi trường hợp với bạn · 25 `no_boc` Cấp trên, đồng nghiệp, người dưới {thecung} · 26 `hoc_van` Học vấn và đường công danh · 27 `quy_nhan` Quý nhân trên đường nghề · 28 `thien_di` Danh tiếng và cách người ngoài nhìn bạn {thecung} · 29 `sai_cho` Dấu hiệu bạn đang ở sai chỗ · 30 `phat_quan` Thời điểm nghề lên tay {duongvan} · 31 `viec_nghe` Ba việc nên làm với công việc từ bây giờ

III. TÀI LỘC — Tiền vào, tiền ra
32 `tai_bach` Cung Tài Bạch của bạn {thecung} · 33 `tien_vao` Tiền đến bằng cửa nào · 34 `tien_ra` Tiền rời đi bằng cửa nào · 35 `loc` Lộc Tồn và Hóa Lộc trong lá số · 36 `toc_do` Tốc độ kiếm và khả năng giữ · 37 `mao_hiem` Có hợp mạo hiểm không · 38 `dien_trach` Điền Trạch — cái kho giữ của {thecung} · 39 `an_cu` Thời điểm thuận để an cư {matran} · 40 `nguong_du` Ngưỡng đủ của bạn · 41 `viec_tien` Ba việc nên làm với tiền từ bây giờ

IV. NHÂN HÒA — Tình duyên và gia đạo
42 `phu_the` Cung Phu Thê của bạn {thecung} · 43 `ban_doi` Chân dung người bạn đời · 44 `trong_tinh` Bạn trong một mối quan hệ · 45 `dao_hoa` Đào hoa trong lá số · 46 `vong_lap` Vòng lặp xung đột hay gặp · 47 `hon_nhan` Hôn nhân bền nhờ đâu · 48 `duyen_chin` Bao giờ duyên chín {matran} · 49 `tu_tuc` Con cái và tổ ấm {thecung} · 50 `phu_mau` Cha mẹ và bề trên {thecung} · 51 `huynh_de` Anh chị em {thecung} · 52 `ban_be` Bạn bè và những người quanh mình · 53 `viec_tinh` Ba việc nên làm trong chuyện tình cảm

V. THÂN TÂM — Sức khỏe và nhịp sống
54 `tat_ach` Cung Tật Ách của bạn {thecung} · 55 `tang_phu` Hệ tạng chịu tải trước {nguhanh} · 56 `cam_xuc` Cảm xúc và thân thể · 57 `an_uong` Ăn uống theo cơ địa · 58 `van_dong` Vận động hợp với bạn · 59 `giac_ngu` Giấc ngủ và nhịp sinh học · 60 `va_cham` Chỗ dễ va chạm, tai nạn · 61 `hoi_phuc` Khả năng tự hồi phục · 62 `viec_suc` Ba việc nên làm cho sức khỏe

VI. THIÊN THỜI — Đại vận và lưu niên
63 `thoi_gian` Thời gian trong Tử Vi vận hành thế nào · 64 `ban_do_van` Bản đồ các chặng đại vận {duongvan} · 65 `chang_nay` Chặng bạn đang đi {doanvan} · 66 `chang_toi` Chặng tới {doanvan} · 67 `dinh_cao` Đỉnh cao của đời bạn nằm ở đâu · 68 `nam_nay` Năm nay {luunien} · 69 `nam_toi` Năm tới {luunien} · 70 `muoi_hai_thang` Mười hai tháng năm nay {nhiet} · 71 `tam_nam` Tám năm tới, năm nào mở năm nào giữ {luunien8} · 72 `viec_lon` Năm nên cưới, năm nên mua, năm nên đổi việc {matran} · 73 `tam_tai` Tam tai và xung Thái Tuế

VII. ĐÚC KẾT — Tổng luận và cải mệnh
74 `tu_hoa_mach` Tứ hóa nối thành một mạch {tuhoa} · 75 `manh_mong` Lá số mạnh ở đâu, mỏng ở đâu {cancung} · 76 `doi_chieu_bt` Đối chiếu Bát Tự — hai hệ, một người {battu} · 77 `mau_huong` Màu, hướng, giờ hợp mệnh · 78 `nguoi_hop` Đi với ai thì vượng · 79 `giai_han` Việc nên làm để giải hạn · 80 `khong_quyet` Điều lá số không quyết thay bạn · 81 `cam_tay` Một trang cầm tay {camtay}

Phụ đề phần và câu "nghỉ một nhịp" lấy từ `ND.trang.bai`. Tên phần (đặt trong luan.js): I "Bản thể và cốt cách (Gốc Rễ)", II "Sự nghiệp và vị thế (Thân Thế)", III "Tiền vào, tiền ra (Tài Lộc)", IV "Tình duyên và gia đạo (Nhân Hòa)", V "Sức khỏe và nhịp sống (Thân Tâm)", VI "Đại vận và lưu niên (Thiên Thời)", VII "Tổng luận và cải mệnh (Đúc Kết)".

**Kiểu `visual`** (UI phải vẽ được tất cả; LUAN điền `data` đúng dạng):
- `minilaso` `{menh:{chi, chiTen, sao:[ten(sang)]}, than:{…}, cuc, napAm}`
- `thecung` `{key, ten, chiTen, canChiNgan, chinhTinh:["Thiên Cơ (V)"], tot:[…], xau:[…], diem, nhan, tt:"Tuần"|"Triệt"|""}`
- `canbang` `{menh:{hanh, ten}, cuc:{hanh, ten}, loai, moTa}`
- `thuoccan` `{tong, moTa, pct, min:21, max:71}`
- `dohiem` `[{pct, gt, giai}]`
- `tuhoa` `{loc:{sao, cungTen}, quyen:{…}, khoa:{…}, ky:{…}}`
- `tamphuong` `{ban:{ten, sao, diem}, tamHop:[…], xung:{…}}`
- `duongvan` `[{tuTuoi, denTuoi, cungTen, sao:[…], diem, hienTai:boolean}]`
- `doanvan` `{tuTuoi, denTuoi, cungTen, sao, diem, nhan}`
- `luunien` `{nam, canChi, tuoi, cungTen, diem, nhan, sao:[…]}`
- `luunien8` `[{nam, canChi, diem, nhan}]`
- `nhiet` `[{thang, diem, nhan}] ×12`
- `matran` `{nam:[…8 năm], viec:["Cưới hỏi","Mua nhà đất","Đổi việc"], o:[[0|1|2 …]]}`  (2 = thuận rõ, 1 = được, 0 = nên giữ)
- `cancung` `[{ten, diem, nhan}] ×12` (sắp giảm dần)
- `battu` `{tru:[{nhan:"Năm", canChi, thapThan, napAm}…], nhatChu, nguHanhPct, ketLuan}`
- `nguhanh` `{Kim:pct,…}`
- `camtay` `{dong:[[nhan, gt]…], loiKhuyen:[…3]}`

**Quy tắc dựng mục** (LUAN tự thiết kế chi tiết, nguyên tắc):
- Mỗi mục: `moc` (lấy từ `ND.chinhTinh[k].moc.*` hoặc tự ráp), `tomTat` (ráp: cung, sao chính (độ sáng), 2–4 sao phụ nổi bật), `van` 3–5 đoạn: câu mở (`ND.moBai[ma]` chọn theo hạt giống = băm lá số), đoạn neo vào lá số (tên cung + chi + sao in đậm), đoạn từ `ND.chinhTinh` (biến thể sang/ham), đoạn sao phụ (2–4 sao có mặt nổi bật nhất: tứ hóa > lục cát/lục sát > còn lại, dùng `ND.phuTinh[k][<lĩnh vực>]` hoặc `chung`), đoạn cá nhân hóa quiz nếu có (`ND.quizCaNhan`), câu khép (`ND.ketMuc[ma]`).
- Hai chính tinh cùng cung → dùng `ND.capChinhTinh` + đoạn của sao đứng trước.
- Cung vô chính diệu → `ND.vcd[key]` + mượn chính tinh cung xung chiếu (ghi rõ "mượn").
- Mọi tra cứu nội dung phải có **dự phòng** (không có khóa → bỏ đoạn đó, không in "undefined").
- Không lặp nguyên văn một đoạn ở hai mục khác nhau (giữ một tập "đã dùng").
- Tên gọi: `{ten}` = `input.ten` nếu có, ngược lại "bạn".
- Xuất HTML an toàn (escape `<`, `>`, `&` trước khi đổi `**…**` → `<strong>`).

## 8. UI (index.html, site.css, config.js, app.js)

- Định tuyến hash: `#/` trang chủ · `#/quiz` · `#/lap-la-so` (form, tab Tử Vi / Bát Tự) · `#/bai/<id>` bài luận · `#/la-so/<id>` chỉ lá số · `#/thu-phong` (danh sách lá số đã lưu ở localStorage) · `#/chan-dung` (bộ sưu tập 50 hình mẫu) · `#/chan-dung/<key>`.
- Hai bộ màu: `data-theme="a"` cho `#/quiz` (nền #F6F4F0, mực #2B2521, nhấn #AC2A0F, đầu trang tối #1E1814; chữ tiêu đề Lora, thân Be Vietnam Pro, nhãn IBM Plex Mono chữ hoa giãn chữ), `data-theme="b"` cho phần còn lại (nền giấy #E8DCC1, thẻ #FBF7EC, mực #40352A, son #9A3526, kim #A9834C; tiêu đề Cormorant Garamond, thân Be Vietnam Pro). Màu hành sao: Kim #4C575F, Mộc #4A6339, Thủy #1E4C6B, Hỏa #9E2A20, Thổ #7A5A22.
- Font từ Google Fonts; có font dự phòng khi offline.
- Mọi hình minh họa vẽ bằng SVG/CSS tự làm (vòng lá số 12 chi + 10 can, con dấu, sách mở, huy hiệu hình mẫu từ `kyTu` + `mau`). Không dùng ảnh ngoài.
- Lá số 12 cung: lưới 4×4 (Tỵ Ngọ Mùi Thân ở hàng trên; Thìn & Dậu; Mão & Tuất; Dần Sửu Tý Hợi ở hàng dưới), ô giữa là thông tin; mỗi ô: can-chi ngắn + hành cung, tên cung (Mệnh nền son, nhãn THÂN), số đại vận, chính tinh in hoa có độ sáng, sao tốt (cột trái) / sao xấu (cột phải) tô màu theo hành, vòng Tràng sinh, nhãn ĐV./LN./Th., dấu Tuần/Triệt; thước "năm xem" 8 năm đổi lớp lưu. Trên điện thoại: cuộn ngang hoặc thu nhỏ, chữ ≥ 10px.
- Bài luận: bìa, thẻ hình mẫu, các thẻ chỉ số, độ hiếm, bảng thông tin, lá số, "đọc nhanh", 12 cung theo điểm (thanh vàng ≥ 50, thanh son < 50), bản đồ tứ hóa, rồi 7 phần (đầu phần + bảng "những cung nói về phần này" + tam phương + các mục + "nghỉ một nhịp"). Nút nổi: Mục lục, PDF (`window.print()` với CSS in khổ A4), Lá số.
- Quiz: đúng luồng `ND.quiz.buoc`, thanh tiến trình theo chương, nút Tiếp/Quay lại, lưu nháp câu trả lời trong sessionStorage; form ngày sinh có Dương lịch/Âm lịch (+ tháng nhuận), giới tính, giờ sinh (12 khung + "không nhớ"), tên gọi (không bắt buộc). **Không** có ô email. Sau form → màn loading 3–4 giây chạy các câu `ND.trang.loading.buoc` → lưu lá số vào localStorage → `#/bai/<id>`.
- Mọi đọc/ghi localStorage/sessionStorage bọc try/catch.
- Khả dụng: nút có nhãn, focus thấy rõ, tương phản đủ, responsive 360px → 1280px, không cuộn ngang trang (trừ khung lá số).
