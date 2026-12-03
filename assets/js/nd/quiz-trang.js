/* Thiên Bàn — câu hỏi quiz, đoạn cá nhân hóa, chữ trang chủ và chữ giao diện (ND-QZ)
 * Gồm: ND.quiz, ND.quizCaNhan, ND.trang.
 * Cấu trúc theo docs/SPEC.md §6.7. Toàn bộ câu chữ tự viết theo docs/STYLE.md (giọng quiz ở §5).
 *
 * Ghi chú cho bộ dựng bài / giao diện:
 * - ND.quiz.buoc theo đúng thứ tự hiển thị (12 bước); ND.quiz.conLai có 12 nhãn, cùng chỉ số với buoc.
 * - Bước "ghinhan": nội dung lấy từ ND.quiz.ghiNhan[maQuanTam]; bản thân bước có sẵn nhan/tieuDe/van
 *   để dùng làm dự phòng khi chưa có câu trả lời.
 * - ND.quizCaNhan: token {saoMenh} {saoQuan} {saoTai} {saoPhuThe} {saoTat} là tên chính tinh của cung
 *   tương ứng (hoặc "các sao mượn" nếu vô chính diệu). Token đã nằm sẵn trong **…** nên không cần in đậm thêm.
 * - Khóa thêm ngoài SPEC (tùy chọn, bỏ qua được): bước ghinhan có nhan/tieuDe/van; ND.trang.home.thienDiaNhan.cot[i].moTa;
 *   ND.trang.lapLaSo.he; ND.trang.bai.tieuDe, phuDePhan, docNhanhTieuDe, banDoTieuDe, diemTieuDe, tuHoaTieuDe, nghiNhan;
 *   ND.trang.thuPhong.phu, nutMo, nutXoa.
 */
(function (g) {
  "use strict";
  var ND = g.ND = g.ND || {};

  /* ======================================================================
   * QUIZ — ba chương, bảy câu hỏi, một màn ghi nhận, ba màn chen, một form
   * ==================================================================== */
  ND.quiz = {
    chuong: [
      { so: 1, ten: "Bạn đang ở đâu", phu: "Bốn câu về hoàn cảnh hiện tại, để bài đọc không nói chung chung." },
      { so: 2, ten: "Phần bên trong", phu: "Ba câu về cách bạn cảm, cách bạn nghĩ và cách bạn nạp lại sức." },
      { so: 3, ten: "Ngày giờ ra đời", phu: "Mốc thời gian để an sao và dựng lá số của riêng bạn." }
    ],

    buoc: [
      /* ---------- Chương 1 ---------- */
      {
        loai: "hoi", chuong: 1, ma: "quan_tam",
        hoi: "Lúc này, chuyện gì chiếm nhiều chỗ nhất trong đầu bạn?",
        phu: "Bài đọc sẽ đưa phần đó lên trước và soi kỹ cung ứng với nó: Quan Lộc, Tài Bạch, Phu Thê, Tật Ách hay chính cung Mệnh.",
        chon: [
          { ma: "su_nghiep", nhan: "Công việc và hướng đi", phu: "Đang nghĩ chuyện nghề, chuyện lên tay hay đổi hướng." },
          { ma: "tai_loc", nhan: "Tiền bạc và sự yên tâm", phu: "Kiếm thêm, giữ được, hay thôi lo mỗi cuối tháng." },
          { ma: "tinh_duyen", nhan: "Tình cảm và gia đình", phu: "Một người, một mối quan hệ, hay chuyện trong nhà." },
          { ma: "suc_khoe", nhan: "Sức khỏe và năng lượng", phu: "Cơ thể đang lên tiếng, hoặc bạn thấy mình cạn pin." },
          { ma: "hieu_minh", nhan: "Hiểu rõ chính mình hơn", phu: "Không gấp chuyện gì, chỉ muốn biết mình là người thế nào." }
        ]
      },
      {
        loai: "hoi", chuong: 1, ma: "nghe",
        hoi: "Hiện giờ bạn đang làm việc theo cách nào?",
        phu: "Cùng một cung Quan Lộc, người làm công và người làm chủ sẽ nhận những lời khuyên rất khác nhau.",
        chon: [
          { ma: "lam_cong", nhan: "Làm công, ăn lương", phu: "Có tổ chức, có cấp trên, có lương đều tháng." },
          { ma: "lam_chu", nhan: "Làm chủ, tự kinh doanh", phu: "Tự gánh lãi lỗ, từ cửa hàng nhỏ tới công ty." },
          { ma: "tu_do", nhan: "Làm tự do, theo dự án", phu: "Nhận việc theo từng hợp đồng, giờ giấc tự sắp xếp." },
          { ma: "di_hoc", nhan: "Đang đi học hoặc tạm nghỉ", phu: "Đang chuẩn bị, chuyển tiếp, hoặc cho mình một quãng lặng." },
          { ma: "noi_tro", nhan: "Lo việc nhà hoặc đã nghỉ hưu", phu: "Công việc không có tên gọi, nhưng chẳng hề nhẹ." }
        ]
      },
      {
        loai: "hoi", chuong: 1, ma: "tinh",
        hoi: "Chuyện tình cảm của bạn hiện ra sao?",
        phu: "Để phần Phu Thê nói đúng chỗ bạn đang đứng, thay vì đoán chừng theo tuổi tác.",
        chon: [
          { ma: "le_bong", nhan: "Đang lẻ bóng", phu: "Chưa có ai, hoặc chưa muốn có ai lúc này." },
          { ma: "co_doi", nhan: "Có đôi, chưa cưới", phu: "Có một người bên cạnh, chưa tính chuyện giấy tờ." },
          { ma: "cuoi_em", nhan: "Đã cưới, khá êm ấm", phu: "Có va chạm nhỏ, nhưng nhìn chung vẫn yên." },
          { ma: "cuoi_truc_trac", nhan: "Đã cưới, đang trục trặc", phu: "Có những chuyện chưa gỡ được, nói ra thì ngại." },
          { ma: "do_vo", nhan: "Từng đổ vỡ", phu: "Một mối quan hệ lớn đã khép lại, gần đây hoặc đã lâu." }
        ]
      },
      {
        loai: "hoi", chuong: 1, ma: "chang",
        hoi: "Nếu đời bạn là một con đường, bạn đang ở đoạn nào?",
        phu: "Để phần đại vận, tức chặng mười năm bạn đang đi qua, khớp với nhịp sống thật của bạn.",
        chon: [
          { ma: "nga_re", nhan: "Đứng trước một ngã rẽ", phu: "Một quyết định lớn đang chờ, chưa biết nên chọn lối nào." },
          { ma: "don_suc", nhan: "Dồn sức xây một thứ", phu: "Đã chọn hướng, giờ là lúc cắm đầu mà làm." },
          { ma: "ket_loi_cu", nhan: "Kẹt trong lối mòn cũ", phu: "Ngày nào cũng giống ngày nào, muốn thoát mà chưa biết cách." },
          { ma: "vua_khep", nhan: "Vừa khép lại một chương", phu: "Một việc, một nơi hay một người vừa đi qua đời bạn." }
        ]
      },
      {
        loai: "ghinhan", chuong: 1, nhan: "GHI NHẬN",
        tieuDe: "Bài đọc đã biết bạn đang đứng ở đâu",
        van: "Bốn câu vừa rồi đủ để bài viết chọn phần nào nói trước, phần nào nói kỹ, và chặng vận nào cần soi sát hơn. Lá số vẫn là của bạn, chỉ có cách kể là được xếp lại cho hợp với hoàn cảnh hiện giờ. Chương sau sẽ hỏi về phần bên trong, nơi lá số chỉ phác được nét còn bạn mới là người tô màu."
      },

      /* ---------- Chương 2 ---------- */
      {
        loai: "hoi", chuong: 2, ma: "nhan_xet",
        hoi: "Người quen hay nhận xét về bạn thế nào?",
        phu: "Để đối chiếu cách người khác nhìn bạn với điều cung Mệnh và cung Thiên Di nói về bạn.",
        chon: [
          { ma: "cho_dua", nhan: "Là chỗ dựa của mọi người", phu: "Ai có chuyện cũng tìm đến, dù bạn cũng đang mệt." },
          { ma: "kin_tieng", nhan: "Kín tiếng, khó đoán", phu: "Ít kể chuyện mình, người khác phải tự đoán ý." },
          { ma: "nghi_sau", nhan: "Nghĩ sâu, nghĩ nhiều", phu: "Một chuyện nhỏ cũng được bạn lật đi lật lại." },
          { ma: "de_tinh", nhan: "Dễ tính, dễ gần", phu: "Hay nhường, ngại va chạm, hiếm khi nói không." }
        ]
      },
      {
        loai: "hoi", chuong: 2, ma: "chanh_long",
        hoi: "Điều gì dễ làm bạn chạnh lòng nhất?",
        phu: "Câu này chạm vào cung Phúc Đức, phần nền bên dưới mà người ngoài ít khi nhìn thấy.",
        chon: [
          { ma: "chua_du", nhan: "Thấy mình chưa đủ tốt", phu: "Cố mãi vẫn thấy thiếu, nhìn quanh ai cũng hơn mình." },
          { ma: "it_ai_hieu", nhan: "Ít ai thật sự hiểu mình", phu: "Quanh mình có người, nhưng hiếm ai nghe tới tận đáy." },
          { ma: "vong_lap", nhan: "Cứ lặp lại một vòng cũ", phu: "Cùng một kiểu chuyện, cùng một kiểu kết, lần nào cũng vậy." },
          { ma: "khong_ro_hop", nhan: "Không rõ mình hợp với gì", phu: "Thử nhiều thứ rồi, chưa thấy chỗ nào thật sự thuộc về." }
        ]
      },
      {
        loai: "chen", chuong: 2, nhan: "CÓ THỂ BẠN CHƯA BIẾT",
        tieuDe: "Mỗi cung luôn có ba cung khác soi vào",
        van: "Trên lá số Tử Vi, cung nào cũng có hai cung tam hợp đứng cách bốn ô hai bên và một cung xung chiếu nằm ngay phía đối diện; gộp lại gọi là tam phương tứ chính. Muốn đọc chuyện nghề, người xem không chỉ nhìn cung Quan Lộc mà còn xem cung Mệnh, cung Tài Bạch và cung Phu Thê đang hội chiếu ra sao.\n\nVì thế, cùng một ngôi sao, đặt vào hai lá số khác nhau có thể kể hai câu chuyện khác hẳn."
      },
      {
        loai: "hoi", chuong: 2, ma: "met_moi",
        hoi: "Khi mệt và chịu áp lực, bạn thường làm gì?",
        phu: "Để phần Tật Ách và Thân Tâm gợi ý cách nạp lại sức hợp với bạn nhất.",
        chon: [
          { ma: "thu_minh", nhan: "Thu mình lại một góc", phu: "Tắt máy, ít nói, cần ở một mình cho yên." },
          { ma: "cam_dau_viec", nhan: "Cắm đầu vào việc", phu: "Bận rộn để khỏi nghĩ, làm tới khi kiệt mới thôi." },
          { ma: "tim_nguoi_noi", nhan: "Tìm người để trò chuyện", phu: "Nói ra được là lòng nhẹ đi một nửa." },
          { ma: "doi_khong_khi", nhan: "Đi đâu đó đổi không khí", phu: "Ra khỏi nhà, đi bộ, lên xe, miễn là được đi." }
        ]
      },
      {
        loai: "chen", chuong: 2, nhan: "MỘT NHỊP DỪNG",
        trich: "Hiểu được vì sao mình mệt cũng đã là một cách bắt đầu nghỉ ngơi.",
        van: "Ba câu vừa rồi không có đáp án đúng hay sai. Chúng chỉ giúp bài đọc biết bạn phản ứng thế nào khi bị chạm vào chỗ mềm nhất. Trong Tử Vi, phần ấy nằm ở cung Mệnh và cung Phúc Đức, cái nền mà người ngoài hiếm khi nhìn thấy.\n\nHít một hơi thật chậm. Chỉ còn một bước nữa thôi."
      },

      /* ---------- Chương 3 ---------- */
      {
        loai: "chen", chuong: 3, nhan: "TRƯỚC KHI BẠN NHẬP NGÀY SINH",
        tieuDe: "Vì sao giờ sinh quan trọng đến vậy",
        van: "Tháng sinh và giờ sinh cùng quyết định cung Mệnh và cung Thân an ở đâu; từ đó cả mười hai cung xoay theo. Hai người sinh cùng ngày nhưng lệch nhau một canh giờ (khoảng hai tiếng đồng hồ) đã có thể mang hai bố cục khác hẳn.\n\nNếu không nhớ giờ, bạn cứ chọn “không nhớ”. Bài vẫn được dựng, nhưng vị trí các cung chỉ là ước lượng; khi có dịp, hãy hỏi lại người nhà hoặc xem giấy khai sinh."
      },
      {
        loai: "form", chuong: 3,
        tieuDe: "Bạn chào đời vào lúc nào?",
        phu: "Nhập theo dương lịch hay âm lịch đều được. Tên gọi không bắt buộc, chỉ để bài đọc xưng hô cho gần. Mọi thông tin chỉ nằm trong trình duyệt của bạn."
      }
    ],

    ghiNhan: {
      su_nghiep: {
        tieuDe: "Công việc đang là chuyện lớn nhất của bạn",
        van: "Bạn đặt công việc lên đầu, nên khi dựng bài, phần Thân Thế sẽ được kéo lên trước. Cung Quan Lộc sẽ được đọc cùng tam hợp Mệnh và Tài Bạch, còn những chặng đại vận nói về đường nghề sẽ được đánh dấu rõ hơn. Mục đích là tìm xem sức bạn đang dồn đúng chỗ hay chưa."
      },
      tai_loc: {
        tieuDe: "Bạn muốn tiền bạc bớt là nỗi lo",
        van: "Tiền là điều bạn nghĩ tới đầu tiên, và điều đó hoàn toàn bình thường. Bài đọc sẽ ưu tiên cung Tài Bạch và cung Điền Trạch: tiền đến bằng cửa nào, rời đi bằng cửa nào, năm nào nên giữ, năm nào có thể mở. Không có lời hứa giàu ở đây, chỉ có một tấm bản đồ dòng tiền của chính bạn."
      },
      tinh_duyen: {
        tieuDe: "Trái tim đang cần được nghe trước",
        van: "Bạn chọn chuyện tình cảm làm mối bận tâm đầu tiên. Phần Nhân Hòa vì thế sẽ được đưa lên gần đầu bài: cung Phu Thê, chân dung người bạn đời, vòng lặp xung đột hay gặp và những năm duyên dễ chín. Hãy đọc phần ấy như soi một tấm gương, đừng đọc như nghe một lời phán."
      },
      suc_khoe: {
        tieuDe: "Cơ thể bạn đang lên tiếng",
        van: "Bạn chọn sức khỏe, có lẽ vì đã thấy mệt lâu hơn mức thường. Bài đọc sẽ đưa cung Tật Ách và phần Thân Tâm lên trước: tạng nào dễ chịu tải, nhịp ngủ ra sao, cách ăn và cách vận động nào hợp cơ địa. Đó là xu hướng để bạn để ý, không thay cho việc đi khám định kỳ."
      },
      hieu_minh: {
        tieuDe: "Bạn muốn ngồi lại với chính mình",
        van: "Không có chuyện gì gấp, bạn chỉ muốn hiểu mình rõ hơn, và đó là cách đọc lá số dễ chịu nhất. Phần Gốc Rễ sẽ mở đầu bài: chính tinh thủ Mệnh, góc khuất tính cách, năng khiếu và điều bạn thật sự muốn. Các phần còn lại sẽ được đọc như những căn phòng khác của cùng một ngôi nhà."
      }
    },

    conLai: [
      "còn ~2 phút",
      "còn ~2 phút",
      "còn ~2 phút",
      "còn ~1 phút",
      "còn ~1 phút",
      "còn ~1 phút",
      "còn ~1 phút",
      "còn chưa tới 1 phút",
      "còn chưa tới 1 phút",
      "sắp xong",
      "sắp xong",
      "bước cuối"
    ]
  };

  /* ======================================================================
   * ĐOẠN CÁ NHÂN HÓA THEO CÂU TRẢ LỜI (chèn vào bài)
   * ==================================================================== */
  ND.quizCaNhan = {
    quan_tam: {
      su_nghiep: "Vì công việc đang là điều bạn bận lòng nhất, phần này nên được đọc chậm hơn một chút. Với **{saoMenh}** ở cung Mệnh và **{saoQuan}** ở cung Quan Lộc, câu hỏi thật sự không phải là “mình có giỏi không”, mà là “mình đang dồn sức vào đúng chỗ chưa”. Hãy đặt những nhóm việc nuôi được bạn cạnh việc bạn đang làm mỗi ngày; khoảng lệch giữa hai thứ thường là nơi cảm giác bế tắc bắt đầu.",
      tai_loc: "Bạn nói tiền bạc là điều nằm trên hết lúc này. Cung Tài Bạch có **{saoTai}** cho thấy tiền thường tìm đến bạn theo lối nào, nhưng muốn giữ được thì phải nhìn cả cửa ra. Đừng vội so mình với người khác: mỗi lá số có một tốc độ kiếm và một sức giữ riêng. Biết ngưỡng đủ của mình trước, rồi hẵng tính chuyện tăng tốc.",
      tinh_duyen: "Chuyện tình cảm là điều bạn mang theo khi mở lá số này. Cung Phu Thê có **{saoPhuThe}** phác ra kiểu người dễ bước vào đời bạn và cách hai người hay va vào nhau. Tuy vậy, lá số chỉ cho thấy địa hình; đi cùng ai và đi thế nào vẫn do hai người chọn. Hãy đọc phần này như soi một tấm gương, đừng đọc như nghe một bản án.",
      suc_khoe: "Vì sức khỏe là mối bận tâm đầu tiên của bạn, hãy xem cung Tật Ách có **{saoTat}** như một lời nhắc về nơi cơ thể dễ chịu tải trước. Những gì viết ở đây là xu hướng của cơ địa, không phải chẩn đoán. Nếu đã có dấu hiệu kéo dài, việc nên làm đầu tiên vẫn là đi khám; phần còn lại là chỉnh nhịp ăn, ngủ và vận động sao cho hợp.",
      hieu_minh: "Bạn tìm đến lá số không vì chuyện gấp, mà vì muốn hiểu mình. Cung Mệnh có **{saoMenh}** là phản xạ đầu tiên của bạn, là cách bạn đứng giữa đời khi chưa kịp nghĩ. Hãy đọc chậm cả những chỗ thấy “đúng quá” lẫn những chỗ thấy “không phải mình”; đôi khi phần bạn muốn gạt đi lại là phần đáng ngồi lại với nó lâu nhất."
    },

    nghe: {
      lam_cong: "Bạn đang làm công, nên nhiều điều trong cung Quan Lộc sẽ hiện ra qua quan hệ với cấp trên và đồng nghiệp. Với **{saoQuan}** ở đây, điều đáng để ý là bạn hợp với kiểu tổ chức nào: nơi có luật lệ rõ ràng, hay nơi để bạn tự xoay xở. Nếu thấy mình đang ở sai chỗ, chưa chắc đã phải nghỉ việc; đôi khi chỉ cần đổi vai, đổi nhóm là đủ.",
      lam_chu: "Bạn đang tự làm chủ, nghĩa là mọi điểm dày và điểm mỏng của lá số đều đổ thẳng vào lãi lỗ. Phần **{saoQuan}** ở cung Quan Lộc và phần **{saoTai}** ở cung Tài Bạch cần được đọc chung: một bên nói cách bạn điều hành, một bên nói cách dòng tiền chạy. Người làm chủ dễ ôm hết mọi việc vào mình; hãy tìm người giữ đúng phần mà lá số bạn còn mỏng.",
      tu_do: "Làm tự do cho bạn một khoảng trời rộng, nhưng cũng lấy đi mái che. Với **{saoQuan}** ở cung Quan Lộc, điều quan trọng là tìm ra nhịp làm việc của riêng mình thay vì chạy theo mọi đơn hàng. Hãy để ý thêm cung Tài Bạch có **{saoTai}**: tiền của người làm tự do thường đến theo đợt, nên cái kho dự phòng quan trọng hơn con số của từng tháng.",
      di_hoc: "Bạn đang đi học hoặc cho mình một quãng tạm nghỉ; đó là chặng chuẩn bị chứ không phải chặng đứng yên. Cung Quan Lộc với **{saoQuan}** phác ra những nhóm việc hợp với bạn về lâu dài, nên hãy dùng quãng này để thử chúng ở quy mô nhỏ. Những gì bạn chọn học và chọn thử bây giờ sẽ trở thành phần móng cho chặng đại vận kế tiếp.",
      noi_tro: "Bạn đang lo việc nhà hoặc đã nghỉ hưu, nên cung Quan Lộc với **{saoQuan}** không chỉ nói chuyện nghề nghiệp. Nó nói về cách bạn muốn thấy mình có ích, và kiểu việc khiến bạn thấy mình vẫn đang góp sức. Một việc nhỏ đều đặn hợp với sở trường, như dạy, trồng, nấu, sửa hay kết nối mọi người, thường nuôi tinh thần tốt hơn mọi lời khuyên chung chung."
    },

    tinh: {
      le_bong: "Bạn đang lẻ bóng, nên phần Phu Thê nên được đọc như một tấm bản đồ chứ không phải một lời hứa. Cung Phu Thê với **{saoPhuThe}** cho biết kiểu người dễ làm bạn rung động và kiểu gắn bó bạn thật sự cần. Đừng sốt ruột với những năm duyên chưa chín; đó cũng là lúc để bạn biết rõ mình muốn gì trước khi có ai bước vào.",
      co_doi: "Bạn đang có một người ở bên. Cung Phu Thê với **{saoPhuThe}** gợi ra những điểm hai người dễ hợp và những chỗ dễ va. Hãy đọc thật kỹ mục vòng lặp xung đột: chuyện lớn hiếm khi làm hai người rời nhau, chính những vết xước nhỏ lặp đi lặp lại mới là điều đáng lo. Nhận ra nó sớm thì việc gỡ sẽ nhẹ hơn rất nhiều.",
      cuoi_em: "Hôn nhân của bạn đang êm, và sự êm ấy là thứ cần được giữ chứ không tự nhiên mà có. Cung Phu Thê với **{saoPhuThe}** cho thấy người bạn đời dựa vào bạn ở điểm nào và mong bạn bớt đi ở điểm nào. Hãy dành vài phút đọc kỹ mục hôn nhân bền nhờ đâu; có khi bạn đang làm đúng mà chưa biết vì sao nó đúng.",
      cuoi_truc_trac: "Bạn đang có những chuyện chưa gỡ được trong hôn nhân. Cung Phu Thê với **{saoPhuThe}** không phân ai đúng ai sai; nó chỉ ra chỗ hai người dễ hiểu lầm nhau nhất. Nhiều khi trục trặc không đến từ chỗ thiếu thương, mà từ hai cách bày tỏ thương khác nhau. Nếu mọi chuyện đã quá sức, đừng ngại tìm một người thứ ba đáng tin để cùng ngồi lại.",
      do_vo: "Bạn từng đi qua một cuộc đổ vỡ. Phần Phu Thê ở đây không nhằm khơi lại chuyện cũ, mà giúp bạn nhận ra vòng lặp nếu có: kiểu người bạn hay chọn, kiểu im lặng bạn hay giữ. Cung Phu Thê với **{saoPhuThe}** là một gợi ý về điều bạn cần cho lần sau. Chuyện đã khép không làm lá số xấu đi; nó chỉ làm bạn hiểu mình rõ hơn."
    },

    chang: {
      nga_re: "Bạn đang đứng trước một ngã rẽ, nên hãy đọc phần đại vận với một câu hỏi cụ thể trong đầu: chặng mười năm này nghiêng về mở ra hay về giữ lại? Cung Mệnh có **{saoMenh}** cho biết bạn thường quyết bằng lý trí hay bằng cảm giác. Biết điều đó, bạn sẽ bớt trách mình khi lựa chọn nào cũng còn chỗ chưa trọn.",
      don_suc: "Bạn đang dồn sức xây một điều gì đó. Phần đại vận và lưu niên sẽ cho thấy năm nào gió thuận để tăng tốc, năm nào nên quay về củng cố móng. Với **{saoQuan}** ở cung Quan Lộc, sức bền của bạn có giới hạn riêng; người xây được lâu nhất không phải người chạy nhanh nhất, mà là người biết lúc nào nên dừng lại thở.",
      ket_loi_cu: "Bạn thấy mình kẹt trong lối mòn. Trong Tử Vi, có những chặng đại vận vốn mang nhịp chậm, và cảm giác giậm chân tại chỗ đôi khi chỉ là đất đang lắng xuống trước mùa mới. Tuy vậy, đừng chờ hết vào vận: **{saoMenh}** ở cung Mệnh gợi ý một việc nhỏ bạn có thể đổi ngay trong tuần này để dòng chảy bắt đầu chuyển động lại.",
      vua_khep: "Bạn vừa khép lại một chương. Quãng giữa hai chặng thường trống trải, nhưng đó cũng là lúc lá số dễ đọc nhất, vì bạn đang nhìn đời mình từ xa. Cung Mệnh với **{saoMenh}** nhắc rằng bạn đã đi qua mọi chuyện bằng chính khí chất của mình. Đừng vội lấp khoảng trống ấy; hãy để nó cho bạn biết bước kế tiếp nên đi về hướng nào."
    },

    nhan_xet: {
      cho_dua: "Người quanh bạn hay xem bạn là chỗ dựa. Điều đó khớp với phần cứng cáp của **{saoMenh}** ở cung Mệnh, nhưng cũng chính là chỗ dễ hao sức nhất. Người làm chỗ dựa lâu ngày thường quên rằng mình cũng cần được hỏi han. Hãy để ý cung Phúc Đức và cung Tật Ách: nếu cả hai đều mỏng, đó là dấu hiệu bạn đang cho đi nhiều hơn sức mình kịp nạp lại.",
      kin_tieng: "Người ta bảo bạn kín tiếng, khó đoán. Với **{saoMenh}** ở cung Mệnh, sự kín ấy thường không phải là lạnh lùng, mà là một cách tự giữ mình trước khi tin ai. Mặt trái là người khác dễ hiểu nhầm sự im lặng của bạn thành thờ ơ. Một câu nói rõ điều mình cần, nói đúng lúc, đôi khi đỡ cho bạn cả một mùa hiểu lầm.",
      nghi_sau: "Bạn hay được nhận xét là nghĩ sâu, nghĩ nhiều. Cung Mệnh có **{saoMenh}** cho thấy đầu óc bạn vận hành theo kiểu nào: phân tích, liên tưởng hay dò trước rủi ro. Đó là một năng lực thật sự. Tuy vậy, nghĩ đến lần thứ mười hiếm khi cho thêm điều gì mới; hãy tự đặt một giới hạn cho việc cân nhắc, rồi chuyển sang làm.",
      de_tinh: "Mọi người thấy bạn dễ tính, dễ gần. Đó là một món quà, và cung Mệnh với **{saoMenh}** giải thích phần nào vì sao bạn ngại va chạm. Dẫu vậy, người dễ tính hay cất những điều chưa nói vào trong, rồi một ngày bỗng thấy mệt mà không rõ vì đâu. Tập nói “không” với những việc nhỏ là cách tốt để giữ sự dễ chịu ấy được lâu."
    },

    chanh_long: {
      chua_du: "Bạn hay chạnh lòng vì thấy mình chưa đủ. Cảm giác ấy thường không đến từ chỗ thiếu năng lực, mà từ một cây thước đặt quá cao. Cung Mệnh với **{saoMenh}** có những điểm sáng rất riêng mà thước đo của người khác không đo được. Hãy đọc mục thế mạnh cốt lõi như một danh sách những gì bạn đã có sẵn, chứ không phải những gì còn phải chứng minh.",
      it_ai_hieu: "Bạn hay thấy ít ai thật sự hiểu mình. Với **{saoMenh}** ở cung Mệnh, phần bên trong của bạn thường sâu hơn những gì bạn để lộ ra ngoài, nên người khác dễ chỉ thấy lớp vỏ. Không cần ai cũng hiểu; chỉ cần một hai người nghe được tới đáy là đủ. Các mục về bạn bè và cung Phu Thê sẽ gợi ý kiểu người ấy thường là ai.",
      vong_lap: "Bạn thấy mình cứ lặp lại một vòng cũ. Trên lá số, vòng lặp thường hiện ra khi **Hóa Kỵ** hoặc một nhóm sát tinh chạm vào cùng một mảng đời qua nhiều chặng vận. Nhận ra vòng lặp đã là đi được nửa đường ra. Khi đọc mục Hóa Kỵ và mục vòng lặp xung đột, hãy tự hỏi: lần gần nhất, mình đã chọn điều gì ngay trước lúc mọi chuyện quay về chỗ cũ?",
      khong_ro_hop: "Bạn chưa rõ mình hợp với điều gì, hay hợp với ai. Đây là chỗ lá số giúp được nhiều nhất: **{saoMenh}** ở cung Mệnh và **{saoQuan}** ở cung Quan Lộc vẽ ra những nhóm việc nuôi được bạn, còn **{saoPhuThe}** ở cung Phu Thê phác ra kiểu người dễ đi cùng. Đừng xem đó là đáp án sau cùng; hãy xem đó là danh sách để thử trước."
    },

    met_moi: {
      thu_minh: "Khi mệt, bạn thu mình lại. Đó là cách nạp sức rất tự nhiên với người có **{saoMenh}** ở cung Mệnh, không có gì sai cả. Chỉ cần để ý độ dài: vài ngày yên tĩnh là nghỉ ngơi, vài tuần không muốn gặp ai là dấu hiệu nên tìm người giúp. Với **{saoTat}** ở cung Tật Ách, giấc ngủ là thứ đầu tiên cần giữ mỗi khi bạn rút vào trong.",
      cam_dau_viec: "Khi chịu áp lực, bạn cắm đầu vào việc. Cách này giúp bạn qua được những tuần khó, nhưng cơ thể thường là thứ trả giá sau cùng. Cung Tật Ách với **{saoTat}** gợi ý chỗ dễ chịu tải trước khi bạn làm quá sức. Hãy đặt sẵn một điểm dừng, như một giờ tắt máy hay một buổi vận động cố định, trước khi cơn bận kéo đến.",
      tim_nguoi_noi: "Khi mệt, bạn tìm người để nói. Đó là một cách nạp lại sức lành mạnh, và cung Nô Bộc cùng cung Huynh Đệ sẽ cho thấy những người quanh bạn có đủ sức đỡ hay không. Với **{saoTat}** ở cung Tật Ách, cảm xúc dồn nén lâu ngày dễ hiện ra thành mệt mỏi trong người; nói được ra là đã đỡ cho thân thể một phần.",
      doi_khong_khi: "Khi bí, bạn cần đi đâu đó cho đổi không khí. Người như vậy thường hồi phục bằng chuyển động: đi bộ, đổi cảnh, một chuyến đi ngắn ngày. Cung Thiên Di sẽ cho biết những chuyến đi có hợp với bạn không, còn **{saoTat}** ở cung Tật Ách nhắc bạn chọn kiểu vận động vừa sức và đều đặn, thay vì dồn hết vào một lần rồi bỏ."
    }
  };

  /* ======================================================================
   * CHỮ GIAO DIỆN — trang chủ, lập lá số, màn chờ, bài luận, thư phòng
   * ==================================================================== */
  ND.trang = {
    home: {
      uuDai: null,
      heroNhan: "TỬ VI · BÁT TỰ · HAI HỆ",
      heroTieuDe: "Mười hai cung soi một đời người, nhưng bước kế tiếp vẫn do bạn chọn.",
      heroChu: "Nhập ngày giờ sinh, Thiên Bàn an sao theo luật Tử Vi, đối chiếu thêm Tứ Trụ Bát Tự, rồi dựng thành một bài đọc bảy phần: từ cốt cách, đường nghề, tiền bạc, tình duyên, sức khỏe cho tới các chặng vận. Hãy đọc nó như một tấm bản đồ địa hình, không phải một lời phán.",
      nutChinh: "Lập lá số của bạn",
      nutPhu: "Trả lời vài câu trước đã",
      sachNhan: "QUYỂN CỦA RIÊNG BẠN",
      sachTieuDe: "Một Đời Người Trên Một Lá Số",
      sachPhu: "Bảy phần · tám mươi mốt mục · lá số mười hai cung đầy đủ sao",

      canGi: {
        tieuDe: "Hôm nay bạn cần gì?",
        the: [
          {
            nhan: "BẮT ĐẦU NHẸ",
            tieuDe: "Trả lời vài câu hỏi",
            moTa: "Bảy câu ngắn về hoàn cảnh và tâm trạng, để bài đọc xoáy đúng vào điều bạn đang bận lòng.",
            link: "#/quiz"
          },
          {
            nhan: "TỬ VI",
            tieuDe: "Lập lá số Tử Vi",
            moTa: "Mười hai cung, mười bốn chính tinh cùng hơn trăm sao phụ, kèm điểm từng cung và các chặng đại vận.",
            link: "#/lap-la-so"
          },
          {
            nhan: "BÁT TỰ",
            tieuDe: "Xem Tứ Trụ Bát Tự",
            moTa: "Bốn trụ năm, tháng, ngày, giờ; cán cân ngũ hành và hành cần bồi thêm cho nhật chủ.",
            link: "#/lap-la-so?he=battu"
          },
          {
            nhan: "HÌNH MẪU",
            tieuDe: "Dạo bộ sưu tập chân dung",
            moTa: "Năm mươi hình mẫu tính cách dựng từ chính tinh thủ Mệnh và nhật chủ. Thử xem bạn gần với ai.",
            link: "#/chan-dung"
          }
        ]
      },

      chanDung: {
        nhan: "BỘ SƯU TẬP HÌNH MẪU",
        tieuDe: "Năm mươi gương mặt trong hai hệ",
        phu: "Ba mươi hình mẫu Tử Vi theo chính tinh thủ Mệnh, hai mươi hình mẫu Bát Tự theo nhật chủ. Mỗi hình mẫu là một cách đứng giữa đời, có sức mạnh riêng và chỗ cần giữ riêng."
      },

      thienDiaNhan: {
        nhan: "THIÊN · ĐỊA · NHÂN",
        tieuDe: "Lá số chỉ kể một phần ba câu chuyện",
        van: "Người xưa cho rằng việc đời do ba thứ hợp lại: thời của trời, thế của đất và sức của người. Lá số ghi lại phần trời, tức khoảnh khắc bạn ra đời. Gia cảnh, nơi chốn, những người bạn gặp là phần đất. Còn cách bạn sống mỗi ngày là phần người, và đó là phần duy nhất bạn đổi được ngay từ hôm nay.",
        cot: [
          { chu: "Thiên", nhan: "hạt giống", moTa: "Ngày giờ sinh và các sao an trên mười hai cung." },
          { chu: "Địa", nhan: "thửa đất", moTa: "Gia đình, nơi sống và thời thế bạn đi qua." },
          { chu: "Nhân", nhan: "bàn tay vun", moTa: "Lựa chọn, thói quen và những người bạn chọn đi cùng." }
        ]
      },

      hoiDap: [
        {
          hoi: "Bài đọc do ai viết?",
          dap: "Bài đọc được máy dựng tự động từ lá số của bạn. Hệ thống an sao theo luật Tử Vi phổ biến ở Việt Nam, rồi ghép những đoạn luận giải đã soạn sẵn cho từng sao, từng cung, từng chặng vận. Không có ai ngồi đọc riêng lá số của bạn, nên hãy xem đây là một bản tham khảo có hệ thống, không phải lời của một thầy xem."
        },
        {
          hoi: "Đọc ra có chính xác không?",
          dap: "Tử Vi mô tả xu hướng, không mô tả sự kiện chắc chắn sẽ xảy ra. Sẽ có đoạn bạn thấy trúng đến giật mình, cũng có đoạn chẳng giống mình chút nào; cả hai đều bình thường. Hãy giữ lại những gì giúp bạn hiểu mình hơn, và nhẹ nhàng gác lại phần còn lại."
        },
        {
          hoi: "Tôi không nhớ giờ sinh thì sao?",
          dap: "Bạn chọn “không nhớ” ở ô giờ sinh. Hệ thống sẽ tạm dùng giờ Ngọ để dựng lá số và ghi chú rõ đây là ước lượng. Vì giờ sinh quyết định vị trí cung Mệnh và cung Thân, các phần nói về từng cung có thể lệch. Khi có dịp, hãy hỏi lại người nhà hoặc xem giấy tờ cũ rồi lập lại."
        },
        {
          hoi: "Bát Tự khác Tử Vi ở chỗ nào?",
          dap: "Tử Vi an hơn trăm sao lên mười hai cung, mỗi cung ứng với một mảng đời: bản thân, công việc, tiền bạc, hôn nhân… Bát Tự (còn gọi là Tứ Trụ) dựng bốn cặp can chi của năm, tháng, ngày, giờ sinh, rồi cân xem hành nào thừa, hành nào thiếu. Một bên như ngôi nhà nhiều căn phòng, một bên như chiếc cân. Đọc cả hai giúp bạn thấy chỗ chúng gặp nhau."
        },
        {
          hoi: "Dữ liệu của tôi được lưu ở đâu?",
          dap: "Chỉ trong trình duyệt bạn đang dùng. Mọi phép tính chạy ngay trên máy của bạn; lá số đã lập được cất trong bộ nhớ của trình duyệt để bạn mở lại ở Thư phòng. Không có máy chủ nào nhận ngày sinh của bạn. Nếu xóa dữ liệu trình duyệt, các lá số đã lưu cũng mất theo."
        },
        {
          hoi: "Đây có phải là bói toán không?",
          dap: "Không, nếu hiểu bói toán là phán trước chuyện sẽ xảy ra. Tử Vi và Bát Tự là những hệ thống cổ dùng để sắp xếp và suy ngẫm về tính cách, thời vận. Thiên Bàn dùng chúng như một tấm gương để bạn tự soi, chứ không để ai quyết thay bạn chuyện cưới hỏi, làm ăn hay sức khỏe."
        },
        {
          hoi: "Sinh vào tháng nhuận hoặc sau 23 giờ thì tính thế nào?",
          dap: "Nếu sinh vào tháng nhuận âm lịch, bạn đánh dấu “tháng nhuận”; khi an sao, tháng nhuận được tính như tháng chính cùng số. Nếu sinh từ 23 giờ trở đi, đó đã là giờ Tý của ngày hôm sau, nên lá số dùng ngày kế tiếp. Hệ thống tự xử lý cả hai trường hợp, bạn chỉ cần nhập đúng giờ đồng hồ lúc sinh."
        }
      ],

      chanTrang: "Thiên Bàn — nội dung mang tính tham khảo và suy ngẫm, không thay cho lời khuyên của bác sĩ, luật sư, chuyên gia tài chính hay chuyên gia tâm lý. Mọi lá số được tính và lưu ngay trong trình duyệt của bạn."
    },

    lapLaSo: {
      nhan: "LẬP LÁ SỐ",
      tieuDe: "Mở lá số của riêng bạn",
      phu: "Chọn hệ Tử Vi hoặc Bát Tự, nhập ngày giờ sinh theo dương lịch hay âm lịch đều được. Tên gọi chỉ để bài đọc xưng hô cho gần, có thể bỏ trống.",
      ghiChuGio: "Giờ sinh quyết định cung Mệnh nên quan trọng nhất. Sinh từ 23 giờ trở đi được tính là giờ Tý của ngày hôm sau. Không nhớ giờ thì chọn “không nhớ”: lá số tạm dùng giờ Ngọ và chỉ mang tính ước lượng.",
      ghiChuRieng: "Thông tin chỉ được tính và lưu trong trình duyệt của bạn, không gửi đi đâu cả.",
      nut: "An sao và dựng bài",
      he: {
        tuvi: { ten: "Tử Vi", phu: "Mười hai cung, hơn trăm sao, điểm cung, đại vận và lưu niên." },
        battu: { ten: "Bát Tự", phu: "Bốn trụ can chi, cán cân ngũ hành và hành cần bồi thêm." }
      }
    },

    loading: {
      tieuDe: "Đang dựng lá số của bạn",
      buoc: [
        "Đổi ngày sinh sang âm lịch, tìm can chi của năm, tháng, ngày, giờ…",
        "Định vị cung Mệnh và cung Thân theo tháng sinh, giờ sinh…",
        "Tính cục, nạp âm và xem Mệnh với Cục sinh hay khắc…",
        "Đặt Tử Vi, Thiên Phủ rồi lần lượt xếp mười hai chính tinh còn lại…",
        "Rải lục cát, lục sát, tứ hóa và vòng Tràng sinh lên các cung…",
        "Chấm điểm mười hai cung, chia các chặng đại vận mười năm…",
        "Ghép bảy phần bài đọc từ những gì lá số cho thấy…"
      ]
    },

    bai: {
      tieuDe: "Một Đời Người Trên Một Lá Số",
      docNhanhTieuDe: "Đọc nhanh",
      docNhanh: "Tám mục nên đọc trước, xếp theo điều bạn đang bận tâm. Bấm vào một mục để nhảy thẳng tới đó.",
      banDoTieuDe: "Tấm bản đồ của bạn",
      banDoGiai: "Lá số được vẽ thành mười hai ô theo mười hai địa chi, ô giữa ghi thông tin chung. Mỗi ô là một cung: chính tinh in hoa kèm độ sáng, sao tốt bên trái, sao xấu bên phải, phía dưới là vòng Tràng sinh cùng các nhãn đại vận (ĐV.), lưu niên (LN.) và tháng (Th.). Kéo thước năm xem để thấy các sao lưu đổi chỗ theo từng năm.",
      diemTieuDe: "Mười hai cung theo điểm",
      diemGiai: "Điểm mỗi cung khởi từ 50, cộng 7 cho mỗi sao tốt và trừ 7 cho mỗi sao xấu đóng tại cung, giữ trong khoảng 22 đến 88. Thanh vàng là cung có lực đỡ, thanh son là cung có lực cản. Điểm thấp không phải điều xấu, chỉ là nơi bạn nên đi chậm và cẩn trọng hơn.",
      tuHoaTieuDe: "Bản đồ tứ hóa",
      tuHoaGiai: "Năm sinh gửi bốn luồng khí vào bốn ngôi sao: Hóa Lộc mở cửa cho tiền và cơ hội, Hóa Quyền trao sức nắm việc, Hóa Khoa mang tiếng tốt và sự sáng rõ, Hóa Kỵ là nỗi bận lòng dai dẳng. Bốn điểm rơi ấy nối thành một mạch chạy xuyên qua lá số.",
      nghiNhan: "NGHỈ MỘT NHỊP",
      nghiNhip: [
        "Dừng lại một chút: trong những điều vừa đọc, điều nào khiến bạn gật đầu, điều nào khiến bạn muốn cãi? Cả hai đều đáng ghi lại.",
        "Công việc chỉ là một phần của đời người. Nếu đang mệt vì nghề, hãy nhớ bài này còn sáu phần khác nói về bạn.",
        "Tiền giống như dòng nước: biết rõ cửa vào, cửa ra rồi thì bớt sợ đi nhiều. Thở chậm một nhịp trước khi sang chuyện tình cảm.",
        "Nghĩ tới một người bạn thương và một điều bạn chưa kịp nói với họ. Có khi đó là việc nên làm đầu tiên sau khi đọc xong.",
        "Uống một ngụm nước, duỗi vai một chút. Cơ thể đã đi cùng bạn suốt quãng đường đọc vừa rồi.",
        "Vận chỉ là mùa. Mùa nào cũng có việc để làm, kể cả mùa nằm yên chờ đất ấm lên.",
        "Bài đọc dừng ở đây, nhưng câu chuyện thì vẫn do bạn viết tiếp."
      ],
      phuDePhan: [
        "Những gì bạn mang theo từ lúc chào đời: khí chất, phản xạ và cái nền bên dưới.",
        "Bạn đứng ở đâu giữa đời làm việc, và việc gì thật sự nuôi được bạn.",
        "Cửa vào, cửa ra và cái kho giữ của: dòng tiền đọc theo lá số.",
        "Người đi cùng, mái nhà, và những vòng lặp trong cách bạn thương.",
        "Cơ thể là con thuyền chở cả lá số; phần này nói nó dễ chịu tải ở đâu.",
        "Mỗi chặng mười năm là một mùa, mỗi năm là một cơn gió đổi hướng.",
        "Gom mọi mạch lại thành một trang, cùng những việc nằm trong tay bạn."
      ],
      hetBai: "Hết bài đọc. Lá số này đã được cất trong Thư phòng trên trình duyệt của bạn; bạn có thể mở lại, in ra, hoặc lập thêm lá số cho người thân bất cứ lúc nào.",
      nutPdf: "Lưu PDF",
      nutLaSo: "Xem lá số",
      nutMucLuc: "Mục lục"
    },

    thuPhong: {
      tieuDe: "Thư phòng",
      phu: "Những lá số bạn đã lập trên trình duyệt này.",
      rong: "Thư phòng còn trống. Lá số bạn lập sẽ được cất ở đây, chỉ trên trình duyệt này.",
      nut: "Lập lá số đầu tiên",
      nutMo: "Mở bài đọc",
      nutXoa: "Xóa"
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
