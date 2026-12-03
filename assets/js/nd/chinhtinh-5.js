/* Thiên Bàn — nội dung chính tinh, phần 5 (ND-CT5)
 * Sao: Tham Lang (tham_lang), Cự Môn (cu_mon)
 * Cặp: vu_khuc+tham_lang, liem_trinh+tham_lang, thien_co+cu_mon
 * Toàn bộ câu chữ tự viết theo docs/STYLE.md. Cấu trúc theo docs/SPEC.md §6.1.
 * Token dùng: {sang} (độ sáng dạng chữ, ở menh_uu.sang), {cung} (ở dai_van, luu_nien) — câu vẫn đọc trôi nếu token bị thay.
 */
(function (g) {
  "use strict";
  var ND = g.ND = g.ND || {};
  ND.chinhTinh = ND.chinhTinh || {};
  ND.capChinhTinh = ND.capChinhTinh || {};

  /* ======================================================================
   * THAM LANG — đào hoa tinh, hành Thủy (pha Mộc)
   * ==================================================================== */
  ND.chinhTinh.tham_lang = {
    ten: "Tham Lang",
    hanh: "Thủy",
    bieuTuong: "ngọn đèn lồng giữa phiên chợ đêm, mâm cỗ đầy và cây đàn nguyệt",
    tuKhoa: ["ham sống", "khéo léo", "đào hoa", "đa tài", "xoay xở"],

    nghia: "Trong Tử Vi, sao **Tham Lang** vốn là một sao thuộc chòm Bắc Đẩu, hành Thủy pha chút Mộc, và là chính đào hoa tinh của lá số. Chữ “tham” ở đây trước hết là lòng ham sống: ham biết, ham thử, ham vui, ham được người khác yêu mến. Sao chủ về dục vọng, tài giao tế, sự khéo tay khéo miệng, và năng khiếu ở những thứ làm đời thêm vị như ẩm thực, âm nhạc, trang điểm, cả huyền học. Tuy vậy, ham muốn là con dao hai lưỡi. Có kỷ luật dẫn đường, Tham Lang thành sức bật xoay chuyển hoàn cảnh; buông lơi, nó dễ trượt sang tửu sắc, đỏ đen và những cuộc vui không điểm dừng. Đọc Tham Lang là xem ai đang cầm cương ngọn lửa ấy.",

    menh_uu: {
      sang: "Có những người bước vào một bữa tiệc toàn người lạ, nửa giờ sau đã có người xin số, có người hẹn cà phê. **Tham Lang** thủ Mệnh ở thế {sang} cho bạn đúng sức hút ấy: lanh lợi, ăn nói có duyên, học gì cũng nhanh vào tay, và biết làm người đối diện thấy dễ chịu. Điểm sáng là bạn có nhiều tài cùng lúc, thích thử cái mới, và nhạy với cơ hội ở chỗ người khác chỉ thấy rủi ro. Tham Lang sáng, nhất là ở Thìn, Tuất, Sửu, Mùi, thường phát muộn mà chắc: tuổi trẻ còn mải thử, càng về sau càng biết dồn sức vào một việc. Hãy chọn sớm một lĩnh vực chính để những tài lẻ của bạn có chỗ quy về.",
      ham: "Có những người lớn lên ở chợ, chưa học chữ đã biết mặc cả, đọc nét mặt và tìm đường xoay. **Tham Lang** hãm ở cung Mệnh không lấy đi sự lanh lợi của bạn, mà mài nó thành bản lĩnh sinh tồn. Điểm sáng là bạn nhạy với người, nhanh với tình huống, chịu được thiếu thốn và không ngại bắt đầu lại từ con số không. Bạn hiểu ham muốn của người khác vì đã từng sống cùng ham muốn của chính mình, nên rất giỏi những việc cần thuyết phục, chiều khách, dàn xếp. Người mang Tham Lang hãm mà biết tự kiềm chế thường đi đường vòng nhưng vẫn tới nơi. Hãy biến sự nhạy bén ấy thành một nghề có tên gọi rõ ràng, đừng để nó tiêu tán vào những cuộc vui."
    },

    menh_khuat: {
      sang: "Một khu vườn nhiều hoa thường cũng là nơi cỏ dại mọc nhanh nhất. Mặt trái của **Tham Lang** sáng là lòng ham nhiều thứ cùng lúc: bạn mở mười cánh cửa mà ít khi ở lại đủ lâu trong một căn phòng. Bạn dễ chán khi việc đã vào nếp, dễ bị cuốn theo cái mới, và đôi khi hứa nhiều hơn sức mình làm. Sự khéo léo cũng có lúc khiến người khác nghi bạn đang tính toán. Tuy vậy, bạn không hời hợt; bạn chỉ chưa gặp thứ đủ sâu để giữ chân mình. Hãy đặt cho mình một luật nhỏ: chưa xong việc cũ thì chưa nhận việc mới, và để thời gian chứng minh lời mình nói.",
      ham: "Có những cơn khát càng uống nước mặn càng khát thêm. Khi **Tham Lang** hãm, góc khuất lớn nhất của bạn là ham muốn không có điểm dừng: muốn có thêm, vui thêm, thử thêm, và dễ lấy cảm giác lúc này để bù cho nỗi trống lúc khác. Rượu, đỏ đen, những mối quan hệ chóng vánh, những khoản chi theo hứng là nơi sao hãm dễ trượt chân. Bạn cũng có lúc nói khéo đến mức lời mình không còn thật. Dẫu vậy, người xưa vẫn tin Tham Lang có thể quay về tu tâm rất sâu: người từng ham nhiều lại hiểu rõ nhất cái giá của ham muốn. Hãy chọn trước những chỗ mình không bước vào, thay vì tin rằng lúc ấy mình sẽ kịp dừng."
    },

    nang_khieu: {
      sang: "Bạn có đôi tay và cái miệng cùng khéo: học nhạc cụ nhanh, nấu ăn ngon, bày biện đẹp, nói chuyện có duyên. **Tham Lang** sáng là sao đa tài, cho bạn năng khiếu ở những thứ cần cảm giác và sự tinh tế của giác quan: ẩm thực, thời trang, biểu diễn, giao tế, bán hàng. Bạn cũng có khiếu nhìn người, đọc được điều họ muốn trước khi họ nói. Tuy vậy, tài lẻ chỉ thành nghề khi được rèn đều tay; hãy chọn một hai thứ để đào sâu.",
      ham: "Năng khiếu của bạn thường lộ ra ngoài trường lớp: ở quán xá, ở chợ, ở những cuộc chơi. **Tham Lang** hãm cho bạn tài ứng biến, khiếu mặc cả, khả năng làm thân với đủ hạng người và con mắt tinh trước những gì đang hợp thời. Nhiều người mang sao này có tay nghề thủ công, giọng hát hay khiếu kể chuyện tự học mà thành. Dẫu vậy, năng khiếu chưa có khung dễ bị dùng vào việc vặt. Một khóa học bài bản lúc trưởng thành có thể đổi hẳn chất lượng tài của bạn."
    },

    chi_huong: {
      sang: "Điều bạn thật sự muốn là được sống trọn: làm việc mình thích, hưởng những gì mình làm ra, và đi qua đời này với thật nhiều trải nghiệm. **Tham Lang** sáng mang chí hướng gây dựng một cơ ngơi có màu sắc riêng: một thương hiệu, một quán quen, một sân khấu, một mạng lưới người quen rộng khắp. Bạn muốn được yêu mến hơn là được kính sợ. Tuy vậy, đời sống trọn vẹn cần cả những mùa gieo trồng tẻ nhạt; đừng chỉ chọn mùa hái quả.",
      ham: "Sâu bên trong, bạn muốn thoát khỏi cảm giác thiếu: thiếu tiền, thiếu được yêu, thiếu cơ hội như người khác. **Tham Lang** hãm khiến mong muốn ấy mạnh đến mức đôi khi bạn chạy theo thứ ai cũng muốn thay vì thứ mình cần. Bạn mơ về một cuộc đời đủ đầy, không phải ngửa tay nhờ ai. Dẫu vậy, chí hướng của bạn sẽ rõ hơn nhiều khi bạn tự hỏi: nếu đã có đủ, mình còn muốn làm gì? Câu trả lời ấy mới là hướng đi thật."
    },

    ngoai_hinh: {
      sang: "Bạn thường có vóc người đầy đặn hoặc cao, xương chắc, tóc dày, lông mày đậm, ánh mắt sáng và lanh. **Tham Lang** sáng cho bạn vẻ ngoài dễ gây thiện cảm, nụ cười cởi mở và cách ăn mặc có gu. Người lạ thường nhớ bạn sau lần gặp đầu, vì bạn biết làm mình nổi bật mà không lố.",
      ham: "Vóc người bạn có thể nhỏ gọn hoặc hơi đậm, nước da hơi sẫm, ánh mắt linh hoạt, hay liếc nhìn quan sát. **Tham Lang** hãm vẫn giữ nét duyên ngầm, nhưng dễ lộ vẻ mệt khi thức khuya, ăn uống thất thường. Giữ giấc ngủ và dáng ngồi thẳng sẽ làm sức hút của bạn hiện ra trọn hơn."
    },

    cam_xuc: {
      sang: "Khi áp lực dồn tới, phản xạ của bạn là tìm một lối xả: một bữa ăn ngon, một cuộc hẹn, một chuyến đi bất chợt. **Tham Lang** sáng giúp bạn hồi lại nhanh, ít khi để nỗi buồn ở lâu. Tuy vậy, xả bằng hưởng thụ chỉ làm dịu bề mặt; việc chưa giải quyết vẫn nằm đó, và cơ thể phải trả bằng giấc ngủ, bằng thận, bằng gan. Hãy tập ngồi yên mười phút gọi tên điều đang làm mình bực, trước khi mở cửa đi chơi.",
      ham: "Mệt mỏi với bạn thường biến thành cơn thèm: thèm ăn, thèm uống, thèm mua, thèm được ai đó chú ý. **Tham Lang** hãm khiến cảm xúc dồn nén dễ tìm đường ra qua những thói quen khó bỏ, nhất là vào ban đêm. Bạn cũng có lúc thấy trống rỗng ngay giữa cuộc vui. Dẫu vậy, nhận ra cơn thèm là tín hiệu của mệt, chứ không phải nhu cầu thật, đã là đi được nửa đường. Hãy thay một thói quen xả bằng một thói quen vận động."
    },

    than_cu: "Khi **Tham Lang** đóng ở cung Thân (nơi nửa đời sau dồn sức), sức lực về sau của bạn nghiêng về tận hưởng thành quả và mở rộng quan hệ. Càng lớn tuổi, bạn càng biết mình thích gì, ghét gì, và ít chịu sống theo khuôn người khác vẽ. Nếu sao sáng, nửa đời sau thường khá giả, nhiều bạn, nhiều thú vui có ích. Tuy vậy, đây cũng là lúc thói quen ăn uống, rượu chè tích lại thành gánh nặng sức khỏe. Hãy giữ lòng ham sống, nhưng chọn thú vui làm mình khỏe lên.",

    quan: {
      sang: "Có người vào nghề như vào một bữa tiệc: chào hỏi, kết nối, rồi ra về với ba lời mời hợp tác. **Tham Lang** sáng ở cung Quan Lộc (cung về công việc và cách bạn chịu áp lực nghề) cho thấy bạn hợp với việc phải tiếp xúc, thuyết phục và tạo trải nghiệm cho người khác: kinh doanh, ẩm thực, giải trí, thời trang. Bạn giỏi mở đường, kéo khách, biến một ý tưởng thành thứ người ta muốn mua. Gặp Hỏa Tinh hay Linh Tinh, sao còn dễ cho một cú phát đột ngột. Tuy vậy, sự nghiệp của Tham Lang thường thành muộn, sau một thời gian thử nhiều nghề. Hãy coi những năm thử ấy là học phí, và từ tuổi ba mươi thì chọn lấy một trục để dồn sức.",
      ham: "Có những người đổi nghề nhiều đến mức bản lý lịch dài như một cuốn sổ tay. **Tham Lang** hãm ở cung Quan Lộc thường cho thấy đường nghề nhiều ngã rẽ: làm đủ việc, qua nhiều môi trường, có lúc lên nhanh rồi lại phải gây dựng lại. Bạn dễ bị hút vào những ngành nhiều tiền mặt, nhiều cuộc vui, nơi ranh giới giữa làm việc và ăn chơi khá mờ. Dẫu vậy, chính những lần đổi nghề đã cho bạn vốn hiểu người hiếm có. Bạn đứng vững hơn trong nghề có tay nghề cụ thể, hợp đồng rõ, người giám sát công bằng. Hãy tránh những việc kiếm tiền dựa vào sự mập mờ, vì sao hãm rất dễ vướng tai tiếng từ đó."
    },

    phong_cach_lam: {
      sang: "Bạn làm việc theo cảm hứng và theo người: gặp đúng đồng đội, đúng khách, bạn có thể làm liền mấy ngày không thấy mệt. **Tham Lang** sáng khiến bạn giỏi mở đầu, giỏi kết nối, giỏi tạo không khí trong nhóm. Bạn thích thương lượng, thích những việc thấy kết quả ngay. Tuy vậy, phần giấy tờ và theo dõi chi tiết là chỗ bạn hay bỏ sót. Hãy ghép mình với một người cẩn thận, và chốt mọi thỏa thuận bằng văn bản.",
      ham: "Bạn làm nhanh, ứng biến giỏi, nhưng dễ làm theo hứng: hôm hăng say, hôm buông bỏ. **Tham Lang** hãm khiến bạn khó chịu với quy trình cứng và hay tìm đường tắt. Đường tắt đôi khi cứu được việc, nhưng cũng có lúc đẩy bạn vào chỗ khó giải thích. Dẫu vậy, bạn làm rất tốt khi có mục tiêu ngắn hạn và phần thưởng rõ ràng. Hãy chia việc lớn thành chặng nhỏ, mỗi chặng có hạn chót và một người kiểm tra."
    },

    lam_chu: "Với **Tham Lang**, chuyện làm chủ đến trong đầu bạn khá sớm, vì bạn ghét bị giới hạn thu nhập và giờ giấc. Sao sáng hợp tự kinh doanh ở những mảng có khách, có trải nghiệm: quán ăn, cửa hàng, sự kiện; nhưng nên làm thuê vài năm để học cách vận hành trước. Sao hãm nên làm thuê ở vị trí có hoa hồng, có thưởng theo kết quả, góp vốn sau khi đã vững tay nghề và có người giữ sổ đáng tin. Dù đi đường nào, đừng làm chủ khi thiếu người giữ tiền.",

    nghe_hop: [
      "chủ nhà hàng, quán ăn có bản sắc riêng",
      "đầu bếp, chuyên viên phát triển thực đơn",
      "chuyên viên phát triển kinh doanh",
      "quản lý quan hệ khách hàng doanh nghiệp",
      "tổ chức sự kiện, tiệc cưới",
      "nhà thiết kế thời trang, chuyên viên phối đồ",
      "chuyên viên trang điểm, chăm sóc sắc đẹp",
      "ca sĩ, nhạc công, người dẫn chương trình",
      "kinh doanh mỹ phẩm, hàng tiêu dùng cao cấp",
      "môi giới bất động sản",
      "hướng dẫn viên, điều hành tour du lịch",
      "sáng tạo nội dung ẩm thực, du lịch"
    ],
    nghe_tranh: [
      "kế toán đối soát sổ sách tỉ mỉ hằng ngày",
      "nghiên cứu một mình trong phòng thí nghiệm khép kín",
      "trực kho, canh giữ tài sản theo ca dài",
      "hành chính lặp lại, hầu như không gặp người",
      "nghề dựa vào tiền mặt trôi nổi, ranh giới pháp lý mờ"
    ],

    tai: {
      sang: "Có những người kiếm tiền như dân buôn chợ phiên lâu năm: biết chỗ nào đông người, lúc nào nên bày hàng, lúc nào nên dọn. **Tham Lang** sáng ở cung Tài Bạch (cung về cách tiền đến và đi trong đời bạn) cho thấy tiền của bạn đến qua người: khách quen, mối làm ăn, những cuộc gặp tưởng chỉ để vui. Bạn kiếm được từ nhiều nguồn cùng lúc, và thường có một giai đoạn tiền vào rất mạnh sau tuổi ba mươi, nhất là khi gặp Lộc Tồn, Hóa Lộc hay hội cùng Vũ Khúc. Tuy vậy, tiền đến nhanh thì cũng dễ đi theo những thú vui đắt giá. Hãy tách riêng một quỹ hưởng thụ có hạn mức, và chuyển phần dư vào thứ khó tiêu như nhà đất hay vốn góp.",
      ham: "Có những túi tiền giống cái giỏ tre: múc được nhiều nước nhưng giữ lại chẳng bao nhiêu. Khi **Tham Lang** hãm ở cung Tài Bạch, tiền của bạn có lúc vào dồn dập, có lúc cạn sạch, theo nhịp những cơ hội và những cuộc vui. Bạn xoay xở rất giỏi, ít khi để mình kẹt lâu, nhưng cũng dễ tiêu trước kiếm sau, vay chỗ này đắp chỗ kia. Đỏ đen, đầu tư theo lời rủ và chi cho quan hệ tình cảm là ba lỗ thủng hay gặp nhất. Dẫu vậy, người mang sao hãm một khi đã tự đặt luật cho mình lại giữ tiền rất chặt. Hãy chuyển tự động một phần thu nhập vào tài khoản khó rút ngay ngày nhận lương, và không bao giờ mượn tiền để chơi."
    },

    tien_vao: {
      sang: "Tiền đến với bạn chủ yếu qua cửa giao thương và quan hệ: hoa hồng, lợi nhuận buôn bán, phí dịch vụ, những hợp đồng có được từ một bữa cơm. **Tham Lang** sáng còn mở thêm cửa từ tài lẻ như nấu ăn, biểu diễn, làm đẹp. Nguồn tiền của bạn thường là nhiều mạch nhỏ chảy cùng lúc hơn là một vòi lớn. Hãy chăm sóc mạng lưới khách quen, vì đó là mạch nước bền nhất của bạn.",
      ham: "Tiền của bạn hay đến bất chợt: một mối hàng vào đúng lúc, một khoản thưởng nóng, một việc làm thêm nhờ người quen giới thiệu. **Tham Lang** hãm cho bạn tài nhặt cơ hội ở chỗ người khác bỏ qua, nhưng nguồn thu ít khi đều tháng. Dẫu vậy, chỉ cần một nguồn cố định làm nền, những khoản bất chợt sẽ thành phần dư thay vì phần cứu cánh. Hãy giữ một công việc ổn định trước khi chạy theo khoản nhanh."
    },

    tien_ra: {
      sang: "Tiền rời khỏi bạn qua cửa hưởng thụ có gu: ăn ngon, mặc đẹp, đi chơi, đồ dùng tinh tế, quà cho người mình quý. **Tham Lang** sáng không làm bạn phung phí vô cớ, nhưng khiến bạn tin rằng tiền là để sống. Tuy vậy, những khoản tiêu nhỏ cho niềm vui hằng ngày cộng lại thường lớn hơn bạn tưởng. Hãy xem lại sao kê mỗi tháng và đặt hạn mức cho mục ăn uống, giải trí.",
      ham: "Cửa ra lớn nhất của bạn là cơn hứng: thấy thích là mua, bạn rủ là đi, có người nhờ là cho vay. **Tham Lang** hãm còn mở những lỗ thủng khó thấy như rượu bia, cá cược nhỏ, quà cáp để giữ một mối quan hệ. Dẫu vậy, bạn không phải người vô trách nhiệm với tiền, chỉ là người để cảm xúc cầm ví. Hãy tập chờ hai mươi bốn giờ trước mọi khoản chi không có trong kế hoạch."
    },

    mao_hiem: "**Tham Lang** có sẵn máu phiêu lưu: bạn thích cảm giác thắng, thích đặt cược vào điều người khác còn ngần ngại. Mạo hiểm hợp với bạn khi nó nằm trong kinh doanh, nơi bạn hiểu khách, hiểu hàng và kiểm soát được rủi ro. Gặp Hỏa Tinh hay Linh Tinh, sao có thể cho một cú phát bất ngờ. Tuy vậy, đừng coi cú phát ấy là chiến lược. Cờ bạc, đầu cơ theo tin đồn, vay nợ để chơi là vùng nên tránh xa. Hãy chỉ mạo hiểm với phần tiền mà mất đi bạn vẫn ngủ ngon.",

    phu_the: {
      sang: "Có những người bạn đời bước vào nhà là căn nhà sáng lên: có tiếng cười, có món ngon, có bạn bè ghé chơi. **Tham Lang** sáng ở cung Phu Thê cho thấy người ấy thường duyên dáng, khéo léo, đa tài, biết làm đẹp cho mình và cho tổ ấm, lại giỏi giao thiệp, xoay xở. Họ mang đến cho bạn nhiều niềm vui sống và có thể cùng bạn làm ăn rất ăn ý. Tuy vậy, một người cuốn hút cũng là người được nhiều ánh mắt để ý, và họ cần cảm thấy được ngưỡng mộ ngay trong nhà. Duyên của bạn thường chín muộn; lập gia đình sau khi cả hai đã đi đủ, thử đủ thì bền hơn. Hãy giữ cho hôn nhân những dịp mới mẻ, đừng để nó thành thói quen nhạt.",
      ham: "Có những mối tình như pháo hoa: rực rỡ, ồn ào, và để lại khói khá lâu. Khi **Tham Lang** hãm ở cung Phu Thê, đường tình của bạn dễ nhiều mối, nhiều sóng, có khi đến rất sớm và đổi thay theo cảm xúc. Người bạn đời thường hấp dẫn, ham vui, nhạy với sự chú ý, nhưng thiếu kiên nhẫn với những ngày bình thường. Giữa hai người dễ có nghi ngờ, ghen tuông, hoặc những ranh giới mờ với người ngoài. Dẫu vậy, sao hãm không định sẵn chuyện tan vỡ; nó chỉ báo rằng mối quan hệ này cần luật chơi rõ ràng hơn người khác. Hãy nói thẳng với nhau về chuyện tiền, chuyện bạn bè khác giới, và chậm lại trước khi tiến tới hôn nhân."
    },

    trong_tinh_cam: "Trong một mối quan hệ, bạn là người nồng nhiệt: nhớ món người kia thích, bày ra những buổi hẹn bất ngờ, làm cho tình yêu có hương có vị. **Tham Lang** khiến bạn yêu bằng giác quan, bằng sự chiều chuộng và những trải nghiệm chung. Tuy vậy, bạn dễ thấy nhạt khi mọi thứ vào nếp, và dễ bị cuốn theo một ánh mắt mới. Hãy tìm sự mới mẻ ngay trong mối quan hệ đang có, như một chuyến đi hay một sở thích cùng học, thay vì đi tìm ở người khác.",

    hon_nhan_thu_thach: {
      sang: "Thử thách lớn của bạn là giữ lửa mà không cần thêm củi từ bên ngoài. **Tham Lang** sáng khiến cả bạn và người ấy đều cần niềm vui, nên khi đời sống chung chật lại vì con cái, tiền nong, cả hai dễ tìm khoảng thở ở nơi khác. Tuy vậy, chính sự ham sống ấy cũng là chất keo nếu được dùng cho nhau. Hãy giữ một nghi thức riêng của hai người mỗi tuần, dù bận đến đâu.",
      ham: "Thử thách của bạn là lòng tin. Khi **Tham Lang** hãm, đào hoa còn vương lại sau hôn nhân: người cũ quay về, đồng nghiệp quá thân, những tin nhắn khó giải thích. Chỉ một vết nứt nhỏ cũng dễ kéo theo ghen tuông và những trận cãi về tiền. Dẫu vậy, nhiều cặp mang sao này vẫn bền khi đặt sự minh bạch lên trước cảm xúc. Hãy chủ động cho người kia thấy cuộc sống của mình, trước khi họ phải hỏi."
    },

    tat_ach: {
      sang: "Một dòng sông lớn vẫn có khúc nước xoáy ở những chỗ cong. **Tham Lang** thuộc Thủy, pha chút Mộc, nên khi sao sáng ở cung Tật Ách (cung về thể chất và những chỗ dễ hao mòn), sức sống của bạn dồi dào, hồi phục nhanh, ít bệnh vặt kéo dài. Tuy vậy, sao này nhạy với lối sống: thận, bàng quang, hệ nội tiết và gan là những chỗ có xu hướng chịu tải trước, nhất là khi bạn ăn nhiều đạm, uống rượu bia, thức khuya theo các cuộc vui. Đây là xu hướng cần theo dõi, không phải bệnh định sẵn. Hãy khám sức khỏe định kỳ mỗi năm, chú ý chức năng thận, men gan, đường huyết và nội tiết, và đặt cho mình một giới hạn uống rõ ràng.",
      ham: "Có những cơ thể không đổ bệnh vì việc nặng, mà vì những đêm vui kéo dài quá điểm dừng. Khi **Tham Lang** hãm ở cung Tật Ách, sức khỏe của bạn gắn chặt với thói quen: rượu bia, đồ ăn đậm vị, giờ giấc thất thường dễ để lại dấu ở thận, gan, đường tiết niệu và hệ nội tiết. Người xưa còn lưu ý sao hãm dễ có chuyện ở vùng sinh dục và những mệt mỏi đến từ tửu sắc. Dẫu vậy, nền thể chất Thủy vốn mềm dẻo, chỉ cần đổi nhịp sống là cơ thể đáp lại khá nhanh. Hãy khám định kỳ chức năng thận, gan, nội tiết, giữ quan hệ an toàn, uống đủ nước lọc, và chọn hẳn vài ngày trong tuần không rượu."
    },
    tang: ["thận", "bàng quang", "nội tiết", "gan", "tai"],

    an_uong: "Cơ địa của **Tham Lang** ham vị đậm: mặn, ngọt, béo, cay đều hấp dẫn bạn. Bạn nên bớt muối, bớt rượu bia, ưu tiên rau xanh, đậu, cá và các món hấp, luộc để đỡ gánh cho thận và gan. Ăn ngon không xấu; điều cần giữ là ăn đủ rồi dừng, và đừng để bữa ăn khuya thành thói quen.",
    van_dong: "Bạn hợp vận động có nhạc, có bạn, có chút cuộc chơi: khiêu vũ, bơi, cầu lông, leo núi theo nhóm. **Tham Lang** cần niềm vui để duy trì một thói quen, nên tập một mình trong phòng kín dễ bỏ giữa chừng. Hãy hẹn lịch tập với một người bạn như hẹn một buổi cà phê, và ưu tiên các bài tốt cho lưng, hông.",
    giac_ngu: "Đêm là lúc **Tham Lang** tỉnh táo nhất: chuyện vui, phim hay, tin nhắn chưa đọc đều kéo bạn thức thêm. Giấc ngủ của bạn hỏng không vì lo nghĩ mà vì tiếc niềm vui. Hãy đặt giờ tắt màn hình cố định, để điện thoại ngoài phòng ngủ, và giữ bữa tối nhẹ, xa rượu để thận và gan được nghỉ đúng nhịp.",

    phuc_duc: {
      sang: "**Tham Lang** sáng ở cung Phúc Đức cho thấy dòng họ có người khéo làm ăn, giỏi giao thiệp, sống phóng khoáng. Bạn được hưởng phúc ở chỗ đi đâu cũng có người đón, có miếng ăn ngon, có niềm vui. Phúc này bền hơn khi bạn biết chia bớt cái vui của mình cho người kém may mắn.",
      ham: "Khi **Tham Lang** hãm ở cung Phúc Đức, dòng họ từng có người sa đà tửu sắc, đỏ đen, hoặc gia sản tụ tán thất thường. Bạn có thể mang theo vài thói quen của đời trước mà không hay. Dẫu vậy, nhận ra vòng lặp ấy là đã bắt đầu sửa nó, và việc tu tâm, làm thiện sẽ dày lại phúc phần."
    },
    phu_mau: {
      sang: "Cha mẹ bạn thường cởi mở, khéo léo, biết làm ăn hoặc có tài riêng, nhà có không khí vui vẻ. **Tham Lang** sáng ở cung Phụ Mẫu cho thấy bạn được dạy cách giao tiếp từ sớm. Tuy vậy, sự quan tâm của họ đôi khi chia cho nhiều việc bên ngoài; hãy chủ động tìm những bữa cơm riêng với bậc trên.",
      ham: "Cha mẹ có thể bận rộn mưu sinh, tính tình thay đổi, hoặc có giai đoạn gia đình không êm. Khi **Tham Lang** hãm ở cung Phụ Mẫu, bạn dễ tự lớn từ sớm và ít được che chắn. Dẫu vậy, chính điều đó cho bạn bản lĩnh; hãy học cách thương bậc trên theo đúng con người thật của họ."
    },
    huynh_de: {
      sang: "Anh chị em của bạn thường hoạt bát, mỗi người một tài, nhà đông vui mỗi lần tụ họp. **Tham Lang** sáng ở cung Huynh Đệ cho thấy họ có thể giúp bạn mở rộng quan hệ làm ăn. Tuy vậy, chuyện góp vốn chung nên có giấy tờ rõ ràng, để tình thân không vướng vào tiền bạc.",
      ham: "Anh chị em có thể mỗi người một ngả, ít gắn bó, hoặc có người ham chơi khiến cả nhà phải lo. Khi **Tham Lang** hãm ở cung Huynh Đệ, đừng đứng ra bảo lãnh hay cho vay khoản lớn chỉ vì nể. Dẫu vậy, giữ liên lạc đều đặn vẫn giúp bạn có người bên cạnh lúc cần."
    },
    tu_tuc: {
      sang: "Con cái của bạn thường lanh lợi, đáng yêu, có năng khiếu nghệ thuật hoặc giao tiếp, được nhiều người quý. **Tham Lang** sáng ở cung Tử Tức cho thấy con mang lại nhiều niềm vui. Hãy cho con thử nhiều thứ khi còn nhỏ, rồi giúp con chọn một thứ để theo đến cùng.",
      ham: "Con cái có thể đến muộn, hoặc lanh lợi nhưng ham chơi, khó ngồi yên với sách vở. Khi **Tham Lang** hãm ở cung Tử Tức, việc dạy con cần nhiều kỷ luật dịu dàng hơn là quát mắng. Dẫu vậy, đứa trẻ hiếu động được hướng đúng chỗ lại rất bản lĩnh khi lớn lên."
    },
    dien_trach: {
      sang: "**Tham Lang** sáng ở cung Điền Trạch thường báo hiệu nhà cửa đến từ chính sức làm ăn, càng về sau càng rộng. Nơi bạn ở hay có bếp đẹp, có chỗ tiếp khách, đông người ra vào. Nhà đất hợp làm kênh giữ của, nhất là bất động sản có thể cho thuê hoặc kinh doanh.",
      ham: "Chuyện nhà cửa của bạn dễ có lúc tụ lúc tán: mua rồi bán, dọn đi dọn lại, hoặc nhà bị cầm cố vì làm ăn. Khi **Tham Lang** hãm ở cung Điền Trạch, đừng dùng nhà làm vật bảo đảm cho những khoản vay mạo hiểm. Dẫu vậy, một căn nhỏ giữ chắc vẫn hơn một căn lớn treo nợ."
    },
    no_boc: {
      sang: "**Tham Lang** sáng ở cung Nô Bộc cho thấy bạn có nhiều bạn bè, đồng nghiệp vui vẻ, quan hệ rộng ở nhiều giới. Những mối quen qua ăn uống, tiệc tùng có thể thành cơ hội làm ăn. Tuy vậy, hãy phân biệt bạn vui với bạn tin, vì hai nhóm này không phải lúc nào cũng trùng nhau.",
      ham: "Khi **Tham Lang** hãm ở cung Nô Bộc, quanh bạn dễ có những người rủ rê ăn chơi, vay mượn, hoặc chỉ đến lúc thuận và đi lúc khó. Người dưới quyền có thể khéo miệng nhưng thiếu trung thành. Dẫu vậy, bạn sẽ giữ được người tốt nếu chọn bạn qua việc làm chứ không qua cuộc vui."
    },
    thien_di: {
      sang: "Ra ngoài, bạn dễ được chào đón: biết làm quen, biết chiều người, đi đâu cũng có mối. **Tham Lang** sáng ở cung Thiên Di báo hiệu làm ăn xa, buôn bán ở nơi đông người thường thuận. Danh tiếng của bạn gắn với sự duyên dáng và hào phóng; hãy giữ cả những lời hứa đi kèm.",
      ham: "Ở bên ngoài, người khác dễ nhìn qua lớp vui vẻ mà nghĩ bạn ham chơi hơn thực tế. Khi **Tham Lang** hãm ở cung Thiên Di, đi xa dễ gặp cám dỗ, kẻ rủ rê hoặc chuyện thị phi tình cảm. Dẫu vậy, nơi mới cũng là cơ hội để bạn làm lại hình ảnh của mình; hãy chọn bạn đồng hành thật kỹ."
    },

    dai_van: {
      sang: "Có những chặng đời giống mùa lễ hội: phố đông, đèn sáng, ai cũng muốn ghé qua quầy của bạn. Khi đại vận đi vào cung {cung} có **Tham Lang** sáng, mười năm này nghiêng về mở rộng: thêm khách, thêm mối, thêm nguồn thu, và nhiều cơ hội đến qua các cuộc gặp. Đây cũng là chặng đào hoa vượng, chuyện tình cảm và sức hút cá nhân tăng rõ. Tuy vậy, mùa lễ hội nào cũng có ngày dọn dẹp; chi tiêu, rượu bia và những mối quan hệ chóng vánh dễ phình theo thu nhập. Hãy dùng nửa đầu chặng để mở rộng, nửa sau để gom lại thành tài sản, và đặt trước cho mình vài giới hạn không thương lượng.",
      ham: "Có những chặng đời đầy cửa mở, nhưng không phải cánh cửa nào cũng dẫn tới căn phòng tốt. Khi đại vận đi vào cung {cung} có **Tham Lang** hãm, mười năm này nhiều cám dỗ: cơ hội kiếm nhanh, lời rủ đầu tư, những mối tình đến bất chợt, những cuộc vui khó dừng. Bạn có thể đổi nghề, đổi chỗ ở, đổi cả vòng bạn bè. Dẫu vậy, đây cũng là chặng bạn học được nhiều nhất về chính ham muốn của mình, và người đi qua nó tỉnh táo thường vững hơn hẳn về sau. Hãy giữ một nguồn thu cố định, tránh vay nợ để làm giàu nhanh, và chọn những người bạn dám can bạn lại."
    },

    luu_nien: "Năm tiểu hạn đi qua cung {cung}, nơi Tham Lang tọa thủ, thường là năm nhiều cuộc gặp và nhiều ham muốn mới: muốn mua sắm, muốn đổi việc, muốn đi xa, muốn yêu. Đây là năm hợp để mở rộng quan hệ, ra mắt một sản phẩm, học một kỹ năng gắn với giao tiếp hay thẩm mỹ. Tuy vậy, nếu sao hãm hoặc gặp sát tinh, năm đó dễ hao tiền vì hứng, vướng thị phi tình cảm hay hại sức vì rượu. Hãy đặt ngân sách cho cả năm ngay từ tháng Giêng.",

    moc: {
      menh: "Bạn không thiếu ham muốn; điều bạn cần là biết ham muốn nào đáng để mình dồn cả đời vào.",
      quan: "Bạn không hợp một chiếc bàn giấy đứng yên, bạn hợp một nơi có khách, có người và có cuộc mặc cả.",
      tai: "Tiền của bạn đến bằng nhiều cửa mở cùng lúc, và cũng rời đi bằng chính những cửa ấy nếu không ai đứng canh.",
      phu_the: "Bạn cần một người đủ thú vị để bạn không phải tìm niềm vui ở nơi khác, và đủ vững để giữ bạn lại.",
      tat_ach: "Cơ thể bạn chịu được nhiều cuộc vui, nhưng thận và gan là nơi ghi sổ lại từng cuộc một.",
      dai_van: "Mười năm này mở nhiều cửa; điều quan trọng không phải bước qua bao nhiêu, mà là biết đóng cánh cửa nào lại."
    }
  };

  /* ======================================================================
   * CỰ MÔN — ám tinh, hành Thủy
   * ==================================================================== */
  ND.chinhTinh.cu_mon = {
    ten: "Cự Môn",
    hanh: "Thủy",
    bieuTuong: "cánh cổng gỗ lớn khép hờ, cây bút sắc và ngọn đèn rọi vào góc tối",
    tuKhoa: ["lý lẽ", "ăn nói", "hoài nghi", "tra xét", "thị phi"],

    nghia: "Trong Tử Vi, sao **Cự Môn** vốn là ám tinh thuộc chòm Bắc Đẩu, hành Thủy. Tên sao nghĩa là “cánh cửa lớn”: cửa ấy có thể mở ra lẽ phải, cũng có thể khép lại thành bóng tối che lấp. Sao chủ về lời nói, lý luận, khả năng tra xét đến tận cùng và tinh thần hoài nghi; người xưa còn gắn Cự Môn với thị phi, khẩu thiệt, tức những hiểu lầm và va chạm sinh ra từ miệng. Tuy vậy, chính cái “ám” ấy khiến Cự Môn nhìn ra điều người khác bỏ sót. Sao sáng, hoặc gặp Thái Dương rạng rỡ, Hóa Lộc, Hóa Quyền, lời nói thành nghề, thành uy tín; sao hãm, lời nói dễ thành rắc rối. Đọc Cự Môn là xem cánh cửa ấy đang mở về phía nào.",

    menh_uu: {
      sang: "Có những người ngồi nghe cả cuộc họp không nói gì, rồi chỉ một câu hỏi đã khiến cả phòng phải xem lại bản kế hoạch. **Cự Môn** thủ Mệnh ở thế {sang} cho bạn đúng cái sắc ấy: đầu óc phân tích, trí nhớ tốt, lý lẽ chặt, và khả năng nhìn ra kẽ hở trong lập luận của người khác. Điểm sáng là bạn ăn nói có sức nặng, học sâu, không dễ bị thuyết phục bởi lời hoa mỹ. Cự Môn miếu ở Tý, Ngọ được người xưa ví như ngọc ẩn trong đá: đường đầu vất vả, càng mài càng sáng. Bạn thường thành công muộn mà chắc, nhờ chuyên môn chứ không nhờ may. Hãy chọn một lĩnh vực mà lời nói và lý lẽ của bạn được trả công đàng hoàng.",
      ham: "Có những người lớn lên giữa những cuộc cãi vã, nên sớm học cách nghe ra điều người ta giấu sau lời nói. **Cự Môn** hãm ở cung Mệnh không lấy đi tài ăn nói của bạn, mà rèn nó thành sự cảnh giác sắc bén. Điểm sáng là bạn khó bị lừa, nhận ra lời dối rất nhanh, và dám nói thẳng điều người khác ngại chạm vào. Bạn bền bỉ khi bị nghi ngờ, càng bị phản bác càng muốn chứng minh. Người mang Cự Môn hãm thường đi qua tuổi trẻ nhiều va chạm, rồi về sau lại thành người được tìm đến khi cần phân xử, phản biện. Hãy đặt sự sắc sảo ấy vào nghề cần soi xét như kiểm tra, pháp lý, chất lượng, nơi sự nghi ngờ là một phẩm chất."
    },

    menh_khuat: {
      sang: "Ngọn đèn soi rõ góc tối cũng làm lộ cả những vết bụi người khác muốn để yên. Mặt trái của **Cự Môn** sáng là sự thẳng đến mức sắc: bạn nói đúng nhưng chưa chắc đúng lúc, và đôi khi thắng một cuộc tranh luận mà mất một người bạn. Bạn khó tin ai ngay, hay hỏi lại, kiểm lại, khiến người gần thấy mình bị xét nét. Bạn cũng ôm trong lòng những điều chưa thông khá lâu. Tuy vậy, sự hoài nghi của bạn xuất phát từ mong muốn hiểu đến nơi, không phải ác ý. Hãy tập nói thêm một câu ghi nhận trước mỗi lời phản biện, và chọn trận nào thật sự đáng tranh.",
      ham: "Có những cánh cửa đóng lâu ngày, bên trong tích đầy tiếng vọng. Khi **Cự Môn** hãm, góc khuất lớn nhất của bạn là sự đa nghi quay vào trong: bạn đoán lòng người theo hướng xấu trước, nhớ lâu những câu nói làm mình tổn thương, và dễ để lời nói lúc nóng giận vượt khỏi ý mình. Thị phi hay tìm đến bạn, có khi vì bạn nói thật, có khi chỉ vì bạn nói sai chỗ. Dẫu vậy, nhiều người mang sao này về sau lại thành người cẩn ngôn nhất, vì đã hiểu sức nặng của một lời. Hãy giữ luật ba giây trước khi đáp lời lúc giận, và đừng bàn chuyện người vắng mặt."
    },

    nang_khieu: {
      sang: "Bạn có năng khiếu ngôn từ và lập luận: trình bày mạch lạc, đặt câu hỏi trúng, nhớ chi tiết và nhìn ra mâu thuẫn rất nhanh. **Cự Môn** sáng cho bạn khiếu ngoại ngữ, giảng dạy, tranh biện, viết phân tích, cả những việc cần tra cứu kỹ như luật, y, nghiên cứu. Giọng nói của bạn thường có sức thuyết phục. Tuy vậy, tài ăn nói lớn nhất là biết khi nào nên im; hãy luyện cả việc lắng nghe.",
      ham: "Năng khiếu của bạn là nghe ra điều chưa được nói: đọc giọng, đọc ý, bắt được chỗ lời nói và việc làm không khớp nhau. **Cự Môn** hãm cho bạn tài phản biện, tra hỏi, tìm lỗi, và khả năng làm việc bền bỉ trong môi trường nhiều tranh chấp. Dẫu vậy, năng khiếu này cần một cái khung nghề nghiệp, nếu không dễ thành thói bắt bẻ. Một chứng chỉ chuyên môn sẽ biến sự soi xét của bạn thành giá trị."
    },

    chi_huong: {
      sang: "Điều bạn thật sự muốn là được hiểu đến tận gốc, và được người khác công nhận lý lẽ của mình. **Cự Môn** sáng mang chí hướng trở thành người có tiếng nói trong một lĩnh vực: chuyên gia được mời tư vấn, người thầy được học trò nhớ lời, cây bút có người chờ đọc. Bạn muốn sự thật được nói ra. Tuy vậy, được công nhận cần thời gian; hãy để chuyên môn nói thay bạn trong những năm đầu.",
      ham: "Sâu bên trong, bạn muốn được tin. Có lẽ vì đã nhiều lần lời mình nói bị hiểu sai, **Cự Môn** hãm khiến bạn khao khát một nơi mình được nghe cho hết câu. Bạn cũng muốn đòi lại lẽ công bằng cho những điều mình từng chịu thiệt. Dẫu vậy, chí hướng ấy chỉ thành sức mạnh khi nó hướng tới việc làm rõ, không phải việc thắng. Hãy tìm một lý tưởng lớn hơn chuyện hơn thua của riêng mình."
    },

    ngoai_hinh: {
      sang: "Bạn thường có dáng người đầy đặn vừa phải, khuôn mặt vuông hoặc hơi dài, miệng rộng, giọng nói rõ và vang. **Cự Môn** sáng cho bạn ánh mắt điềm tĩnh, hay quan sát, và vẻ nghiêm khi lắng nghe. Khi nói về điều mình hiểu, bạn có sức cuốn hút rất riêng.",
      ham: "Vóc người bạn có thể hơi thấp hoặc gầy, nước da hơi sẫm, nét mặt dễ lộ vẻ lo âu hay nghi ngại. **Cự Môn** hãm khiến người lạ đôi khi thấy bạn khó gần lúc đầu. Một nụ cười trước khi nói và nhịp giọng chậm hơn sẽ đổi hẳn ấn tượng ban đầu."
    },

    cam_xuc: {
      sang: "Khi áp lực dồn tới, phản xạ của bạn là phân tích: lật lại từng chi tiết, tìm xem ai sai, chỗ nào hỏng. **Cự Môn** sáng giúp bạn giữ đầu lạnh, nhưng cũng khiến cảm xúc bị giam trong những lời nói thầm với chính mình. Bạn dễ mất ngủ vì một câu chưa nói ra. Tuy vậy, viết xuống là cách xả hợp với bạn nhất; hãy để trang giấy nghe trước khi để người khác nghe.",
      ham: "Mệt mỏi với bạn thường biến thành lời: cáu gắt, mỉa mai, hoặc im lặng lạnh lùng kéo dài nhiều ngày. **Cự Môn** hãm khiến nỗi ấm ức tích dồn, rồi bật ra không đúng người, không đúng lúc. Bạn cũng dễ suy diễn, tự dựng trong đầu những kịch bản xấu. Dẫu vậy, khi được lắng nghe trọn vẹn, cơn giận của bạn tan rất nhanh. Hãy tìm một người tin cậy để nói ra, thay vì nói về người khác."
    },

    than_cu: "Khi **Cự Môn** đóng ở cung Thân (nơi nửa đời sau dồn sức), sức lực về sau của bạn nghiêng về chuyên môn và tiếng nói. Càng lớn tuổi, bạn càng được tìm đến để góp ý, phân xử, truyền lại cho người sau. Nếu sao sáng, nửa đời sau có uy tín nhờ lý lẽ và hiểu biết sâu. Tuy vậy, đây cũng là lúc tính cố chấp và thói hay bắt lỗi dễ đẩy người thân ra xa. Hãy giữ sự sắc sảo cho công việc, còn ở nhà thì giữ sự mềm.",

    quan: {
      sang: "Có người kiếm sống bằng đôi tay, có người kiếm sống bằng một câu hỏi đặt đúng chỗ. **Cự Môn** sáng ở cung Quan Lộc (cung về công việc và cách bạn chịu áp lực nghề) cho thấy bạn hợp với nghề dùng lời nói và lý lẽ: luật, giảng dạy, báo chí, tư vấn, đàm phán, y khoa. Bạn giỏi những việc cần soi kỹ, phản biện, tìm ra chỗ sai trước khi nó thành lỗi lớn. Gặp Thái Dương sáng, Hóa Lộc hay Hóa Quyền, danh tiếng nghề nghiệp đến rõ. Tuy vậy, Cự Môn thường trước khó sau dễ: những năm đầu dễ va chạm, bị nghi ngờ, phải chứng minh nhiều hơn người khác. Hãy kiên nhẫn đào sâu chuyên môn, vì đó là thứ biến lời nói của bạn thành tiếng nói.",
      ham: "Có những người đi làm như đi qua một bãi đầy lời ra tiếng vào. **Cự Môn** hãm ở cung Quan Lộc thường cho thấy môi trường nghề nhiều tranh chấp: bất đồng với cấp trên, hiểu lầm với đồng nghiệp, có khi vướng khiếu nại hay chuyện giấy tờ. Bạn dễ bị đổ lỗi, hoặc mất lòng vì nói thẳng ở chỗ không nên. Dẫu vậy, môi trường nhiều va chạm lại là nơi bạn mạnh nhất, nếu đó là nghề sinh ra để xử lý tranh chấp: pháp chế, chăm sóc khách hàng khó, thanh tra, kiểm định. Hãy để mọi thỏa thuận có văn bản, nói ít trong cuộc họp đông người, và chọn nghề mà sự hoài nghi của bạn được trả lương."
    },

    phong_cach_lam: {
      sang: "Bạn làm việc kỹ, có lập luận, thích hiểu rõ vì sao trước khi bắt tay. **Cự Môn** sáng khiến bạn giỏi rà soát, đặt câu hỏi, viết báo cáo chặt chẽ và bảo vệ quan điểm trước đám đông. Bạn không thích làm theo lệnh chưa được giải thích. Tuy vậy, cách phản biện thẳng có thể khiến cấp trên thấy bị thách thức. Hãy góp ý kèm dữ liệu và đề xuất, đừng chỉ chỉ ra chỗ sai.",
      ham: "Bạn làm việc với tâm thế phòng thủ: kiểm lại mọi thứ, giữ bằng chứng, nghi ngờ những lời hứa miệng. **Cự Môn** hãm khiến bạn khó hợp tác với người nói nhiều làm ít, và dễ va chạm khi cảm thấy bất công. Dẫu vậy, chính sự cẩn trọng ấy cứu cả nhóm khỏi nhiều sai sót. Hãy chọn nơi quy trình rõ ràng, và học cách nêu vấn đề ở chỗ riêng thay vì trước đám đông."
    },

    lam_chu: "Với **Cự Môn**, làm chủ không đến từ sức hút mà từ chuyên môn: người ta tìm đến vì bạn hiểu sâu, nói đúng. Sao sáng hợp mở văn phòng tư vấn, luật, đào tạo, phòng khám, nơi chữ tín gắn với tên bạn; nhưng nên làm thuê vài năm để có tiếng trước. Sao hãm nên làm thuê ở vị trí chuyên môn được quy định bảo vệ, tránh hùn hạp bằng lời hứa miệng. Dù đi đường nào, mọi thỏa thuận đều phải có chữ ký.",

    nghe_hop: [
      "luật sư tranh tụng",
      "chuyên viên pháp chế doanh nghiệp",
      "giảng viên, giáo viên ngoại ngữ",
      "nhà báo điều tra, biên tập viên",
      "chuyên viên đàm phán, mua hàng",
      "kiểm toán nội bộ",
      "chuyên viên kiểm soát chất lượng",
      "bác sĩ tai mũi họng, nha khoa",
      "chuyên viên tư vấn tâm lý",
      "người dẫn chương trình, bình luận viên",
      "phiên dịch viên hội nghị",
      "chuyên viên phân tích rủi ro tín dụng"
    ],
    nghe_tranh: [
      "vị trí phải nói đỡ cho sai phạm của người khác",
      "bán hàng theo kịch bản tán dương có sẵn",
      "làm ăn hùn hạp chỉ bằng lời hứa miệng",
      "việc lặp lại không cần suy nghĩ hay đặt câu hỏi",
      "môi trường nội bộ nặng phe phái, đồn đoán"
    ],

    tai: {
      sang: "Có những người kiếm tiền như người gõ cửa từng nhà: chậm, nhưng mỗi cánh cửa mở ra là một mối bền. **Cự Môn** sáng ở cung Tài Bạch (cung về cách tiền đến và đi trong đời bạn) cho thấy tiền của bạn đến qua lời nói và chuyên môn: phí tư vấn, giờ giảng, hợp đồng đàm phán được, những việc người ta trả tiền để nghe bạn phân tích. Gặp Hóa Lộc, lời nói của bạn thật sự thành tiền. Đường tiền của Cự Môn thường trước khó sau dễ, tích lũy rõ từ trung niên. Tuy vậy, tiền đến qua miệng cũng dễ vướng tranh chấp ở miệng: hợp đồng không rõ, khách quỵt phí, chia lợi nhuận không đều. Hãy làm việc gì cũng có hợp đồng, và thu trước một phần phí.",
      ham: "Có những khoản tiền phải đòi lại từng đồng sau nhiều lần nhắc. Khi **Cự Môn** hãm ở cung Tài Bạch, tiền bạc của bạn dễ dính chuyện thị phi: cho vay khó đòi, chia chác không sòng phẳng, hiểu lầm về tiền trong gia đình hay với đối tác. Bạn kiếm được, nhưng hay tốn sức giữ và đòi. Dẫu vậy, sao hãm lại khiến bạn rất kỹ giấy tờ một khi đã chịu thiệt vài lần. Tiền của bạn bền nhất khi đến từ thu nhập chuyên môn ổn định, không phải từ hùn hạp. Hãy tránh cho vay không giấy tờ, đừng đứng ra bảo lãnh, và giữ mọi trao đổi về tiền bằng văn bản."
    },

    tien_vao: {
      sang: "Tiền đến với bạn qua cửa chuyên môn và lời nói: lương nghề, phí tư vấn, thù lao giảng dạy, viết bài, phiên dịch, hoa hồng từ những thương vụ bạn đàm phán thành. **Cự Môn** sáng khiến thu nhập tăng theo uy tín; càng nhiều người tin lời bạn, giá của bạn càng cao. Hãy đầu tư vào bằng cấp, chứng chỉ và những bài viết mang tên mình, vì đó là cửa vào bền nhất.",
      ham: "Tiền của bạn đến chậm, thường sau khi đã phải chứng minh nhiều lần: làm thử, làm thêm, chờ thanh toán. **Cự Môn** hãm cho thấy những khoản thu đáng kể hay đi kèm điều kiện, giấy tờ, thậm chí tranh chấp. Dẫu vậy, nguồn thu từ một công việc chuyên môn có hợp đồng rõ ràng lại chảy rất đều với bạn. Hãy chọn sự ổn định trước sự hấp dẫn của những khoản hứa hẹn."
    },

    tien_ra: {
      sang: "Tiền rời khỏi bạn qua cửa học hỏi và chuẩn bị: sách vở, khóa học, thiết bị làm việc, phí luật sư hay tư vấn để mọi thứ chắc chắn. **Cự Môn** sáng không làm bạn hoang phí, nhưng khiến bạn chi khá nhiều cho sự an tâm. Tuy vậy, có những khoản chi chỉ để khỏi bị người khác nói ra nói vào. Hãy phân biệt chi để biết thêm với chi để khỏi bị chê.",
      ham: "Cửa ra lớn nhất của bạn là thị phi: tiền mất vì kiện tụng, vì bồi thường, vì những khoản cho vay không đòi được, hoặc vì một lời hứa nói ra lúc nóng. **Cự Môn** hãm còn khiến tiền nhà dễ thành chủ đề cãi vã. Dẫu vậy, bạn không phải người tiêu bừa; chỉ cần đóng chặt những cửa tranh chấp, phần còn lại sẽ đủ. Hãy để dành một quỹ dự phòng riêng cho rủi ro giấy tờ, pháp lý."
    },

    mao_hiem: "**Cự Môn** không phải sao của người đặt cược theo cảm hứng; bạn mạnh khi đã nghiên cứu kỹ và thấy được điều người khác chưa thấy. Mạo hiểm hợp với bạn ở dạng có tính toán: đầu tư vào lĩnh vực mình hiểu sâu, mua tài sản sau khi đã kiểm tra pháp lý cẩn thận. Những cuộc chơi dựa vào lời đồn, góp vốn với người quen chỉ bằng lời nói, dễ biến thành tranh chấp kéo dài. Tuy vậy, sự hoài nghi của bạn là tấm khiên tốt; hãy tin nó hơn tin lời mời chào.",

    phu_the: {
      sang: "Có những cặp đôi tranh luận về một cuốn sách đến nửa đêm rồi vẫn nắm tay nhau đi ngủ. **Cự Môn** sáng ở cung Phu Thê cho thấy người bạn đời của bạn thường thông minh, ăn nói sắc sảo, có chuyên môn, có lập trường rõ ràng. Họ là người bạn tranh luận, góp ý thẳng, giúp bạn nhìn ra điểm mù của mình. Tuy vậy, hai người cùng nhiều lý lẽ sống chung dễ biến bữa cơm thành phiên tranh biện, và những lời nói lúc nóng để lại vết lâu hơn hành động. Cự Môn thường cho duyên trước khó sau dễ: quen nhau có trắc trở, về sau lại hiểu nhau sâu. Hãy giữ luật không chê nhau trước mặt người khác, và tập nói lời cảm ơn thành tiếng.",
      ham: "Có những mái nhà không thiếu gì, chỉ thiếu những câu nói dịu. Khi **Cự Môn** hãm ở cung Phu Thê, người bạn đời có thể hay nghi ngờ, khó tính, nói thẳng đến mức làm đau, hoặc ít nói nhưng giữ trong lòng nhiều ấm ức. Giữa hai người dễ có hiểu lầm, khẩu thiệt, có khi người ngoài xen vào gây chia rẽ. Mối quan hệ có thể trắc trở lúc đầu, hoặc có giai đoạn lạnh nhạt. Dẫu vậy, sao hãm không định sẵn chuyện chia tay; nó chỉ cho biết cuộc hôn nhân này sống nhờ cách nói chuyện. Hãy học cách nói về cảm xúc của mình thay vì lỗi của người kia, và gỡ bất đồng trong ngày, đừng để qua đêm."
    },

    trong_tinh_cam: "Trong một mối quan hệ, bạn là người cần được hiểu và cần hiểu: bạn hỏi nhiều, nhớ kỹ, và rất để ý khoảng cách giữa lời nói với việc làm. **Cự Môn** khiến bạn yêu sâu nhưng chậm tin, hay thử lòng, và dễ nghĩ nhiều sau một câu nói vô tình. Tuy vậy, khi đã tin, bạn trung thành và bảo vệ người mình thương rất quyết liệt. Hãy hỏi thẳng thay vì đoán, và cho người kia cơ hội giải thích trước khi kết luận.",

    hon_nhan_thu_thach: {
      sang: "Thử thách lớn của bạn là thắng lý mà không thua tình. **Cự Môn** sáng khiến cả hai dễ tranh luận đến cùng, và mỗi trận cãi đều phải có người đúng, người sai. Lâu dần, người kia mệt vì luôn phải bào chữa. Tuy vậy, cuộc hôn nhân của bạn có một cái nền rất chắc: hai người nói thật với nhau. Hãy hẹn nhau một nguyên tắc: tranh luận về việc, không bao giờ về con người.",
      ham: "Thử thách của bạn là sự nghi ngờ và lời nói lúc nóng. Khi **Cự Môn** hãm, một tin nhắn mập mờ hay một câu nói của người ngoài cũng đủ dựng lên khoảng cách giữa hai người. Những lời đã buông ra trong cơn giận thường được nhớ lâu hơn mọi lời xin lỗi. Dẫu vậy, những cặp có Cự Môn mà biết nói chuyện thẳng thắn lại bền hơn nhiều cặp khác. Hãy đặt luật: không nói lời tổn thương lúc giận, không để người ngoài chen vào chuyện hai người."
    },

    tat_ach: {
      sang: "Một cánh cửa đóng mở nhiều lần, bản lề là chỗ mòn trước. **Cự Môn** thuộc Thủy, lại là sao của cái miệng, nên khi sao sáng ở cung Tật Ách (cung về thể chất và những chỗ dễ hao mòn), sức khỏe của bạn nhìn chung ổn, nhưng những chỗ chịu tải là thận, bàng quang, tai và vùng miệng, họng. Người làm nghề nói nhiều càng dễ mệt giọng, khô họng. Bạn cũng có xu hướng giữ căng thẳng trong lòng, từ đó ảnh hưởng tới giấc ngủ và dạ dày. Đây là xu hướng cần để ý, không phải bệnh định sẵn. Hãy khám sức khỏe định kỳ mỗi năm, chú ý chức năng thận, thính lực, răng miệng, uống đủ nước và cho giọng nói được nghỉ.",
      ham: "Có những nỗi ấm ức không nói ra, nhưng cơ thể vẫn nghe thấy. Khi **Cự Môn** hãm ở cung Tật Ách, sức khỏe của bạn chịu ảnh hưởng nhiều từ những điều dồn nén: lo nghĩ, nghi ngại, tranh cãi kéo dài dễ chuyển thành mất ngủ, đau dạ dày, viêm họng tái diễn. Thận, bàng quang, tai và hệ nội tiết là những chỗ có xu hướng mỏng, nhất là khi uống ít nước, ăn mặn, thức khuya. Người xưa còn lưu ý Cự Môn hãm hay có những chứng âm thầm, khó nhận ra sớm. Dẫu vậy, đó là lời nhắc khám đều, không phải điều đáng sợ. Hãy khám định kỳ thận, tai, răng miệng, tiêu hóa, và xả căng thẳng bằng cách viết nhật ký hay trò chuyện với người đáng tin."
    },
    tang: ["thận", "bàng quang", "tai", "nội tiết", "miệng – họng"],

    an_uong: "Cơ địa của **Cự Môn** cần nhiều nước và ít muối: bạn nên uống đủ nước lọc trong ngày, bớt đồ mặn, đồ chiên và đồ quá cay làm khô họng. Ưu tiên canh, rau, đậu, cá, trái cây mọng nước. Ăn chậm, nhai kỹ, và đừng vừa ăn vừa tranh luận, vì dạ dày của bạn rất nhạy với căng thẳng.",
    van_dong: "Bạn hợp với vận động giúp đầu óc ngừng phân tích: bơi, đi bộ đường dài, yoga, thái cực quyền, chạy bộ nhẹ một mình. **Cự Môn** khiến bạn nghĩ nhiều cả khi tập, nên môn cần tập trung vào hơi thở sẽ có lợi hơn môn đối kháng. Thêm vài bài tập thở mỗi sáng giúp giọng nói và lồng ngực khỏe hơn.",
    giac_ngu: "Giấc ngủ của bạn hay bị chiếm bởi những cuộc đối thoại tưởng tượng: câu lẽ ra nên nói, câu người kia đã nói. **Cự Môn** khiến đầu óc khó tắt lúc nằm xuống. Hãy viết ra giấy những điều còn vướng trước khi ngủ, tránh tranh luận sau chín giờ tối, và giữ phòng ngủ thật yên, thật tối.",

    phuc_duc: {
      sang: "**Cự Môn** sáng ở cung Phúc Đức cho thấy dòng họ có người học hành, làm nghề dùng chữ nghĩa, lời nói như dạy học, làm thuốc, làm luật. Phúc của bạn nằm ở trí tuệ và chữ tín. Phúc này dày thêm khi bạn dùng lời nói để giúp người, gỡ rối cho người.",
      ham: "Khi **Cự Môn** hãm ở cung Phúc Đức, trong họ dễ có chuyện bất hòa, tranh chấp đất đai, hoặc những lời ra tiếng vào kéo dài nhiều đời. Bạn có thể phải tự gây dựng phần lớn. Dẫu vậy, người biết giữ miệng và hòa giải trong họ chính là người vun lại phúc phần."
    },
    phu_mau: {
      sang: "Cha mẹ bạn thường hiểu biết, có học, nói năng có lý lẽ, dạy con bằng lời giảng giải. **Cự Môn** sáng ở cung Phụ Mẫu cho thấy bạn thừa hưởng tư duy phản biện từ bậc trên. Tuy vậy, giữa bạn và cha mẹ dễ có những cuộc tranh luận; hãy nghe trọn trước khi phản bác.",
      ham: "Cha mẹ có thể nghiêm khắc, hay phê bình, hoặc trong nhà từng có giai đoạn bất hòa, ít trò chuyện. Khi **Cự Môn** hãm ở cung Phụ Mẫu, bạn dễ thấy mình không được hiểu. Dẫu vậy, một cuộc nói chuyện thẳng thắn, không trách móc, có thể gỡ được nhiều năm im lặng."
    },
    huynh_de: {
      sang: "Anh chị em của bạn thường lanh lợi, có học, mỗi người một chính kiến. **Cự Môn** sáng ở cung Huynh Đệ cho thấy những cuộc tranh luận trong nhà nhiều nhưng không làm sứt mẻ tình thân. Họ là người góp ý thẳng cho bạn lúc cần. Hãy giữ thói quen bàn bạc cởi mở như vậy.",
      ham: "Anh chị em dễ có hiểu lầm, so bì, hoặc tranh chấp quanh chuyện tài sản, chuyện chăm sóc cha mẹ. Khi **Cự Môn** hãm ở cung Huynh Đệ, một câu nói truyền qua người thứ ba có thể làm rạn cả năm. Dẫu vậy, hãy nói trực tiếp với nhau, và ghi rõ mọi thỏa thuận chung."
    },
    tu_tuc: {
      sang: "Con cái của bạn thường thông minh, hay hỏi, ăn nói lanh lợi, có thể giỏi ngoại ngữ hoặc tranh biện. **Cự Môn** sáng ở cung Tử Tức cho thấy con có chính kiến từ sớm. Hãy trả lời các câu hỏi của con thật kiên nhẫn, vì đó là cách nuôi trí tuệ ấy.",
      ham: "Con cái có thể đến muộn, hoặc tính bướng, hay cãi lại, khó bày tỏ cảm xúc thật. Khi **Cự Môn** hãm ở cung Tử Tức, lời mắng dễ để lại vết lâu trong lòng con. Dẫu vậy, nếu bạn nghe con nói hết, đứa trẻ ấy sẽ lớn lên rất biết lẽ phải."
    },
    dien_trach: {
      sang: "**Cự Môn** sáng ở cung Điền Trạch thường báo hiệu nhà cửa đến chậm nhưng chắc, nhờ tích lũy từ nghề chuyên môn. Bạn hợp nhà yên tĩnh, có phòng đọc hoặc góc làm việc riêng. Khi mua bán nhà đất, sự kỹ lưỡng giấy tờ của bạn là lợi thế lớn.",
      ham: "Chuyện nhà cửa của bạn dễ vướng tranh chấp: ranh giới đất, giấy tờ chưa rõ, va chạm với hàng xóm hay người cùng thừa kế. Khi **Cự Môn** hãm ở cung Điền Trạch, hãy kiểm tra pháp lý thật kỹ, mua bán qua công chứng, và tránh đứng tên chung khi chưa rõ phần của ai."
    },
    no_boc: {
      sang: "**Cự Môn** sáng ở cung Nô Bộc cho thấy quanh bạn có những đồng nghiệp sắc sảo, dám góp ý, giỏi chuyên môn. Bạn học được nhiều từ những cuộc tranh luận với họ. Tuy vậy, hãy để mọi phân công có văn bản, vì người giỏi lý lẽ cũng giỏi tìm lý do.",
      ham: "Khi **Cự Môn** hãm ở cung Nô Bộc, chốn làm việc của bạn dễ có lời ra tiếng vào, người nói sau lưng, cấp dưới hay phàn nàn. Bạn có thể bị hiểu lầm vì người khác truyền lời sai. Dẫu vậy, giữ trao đổi trực tiếp và minh bạch sẽ khiến thị phi tự tắt."
    },
    thien_di: {
      sang: "Ra ngoài, bạn được biết đến như người có hiểu biết, nói có sách mách có chứng. **Cự Môn** sáng ở cung Thiên Di báo hiệu đi xa, làm việc với người nơi khác giúp tiếng nói của bạn được trọng hơn ở quê nhà. Hãy mạnh dạn bước vào những diễn đàn rộng hơn.",
      ham: "Ở bên ngoài, bạn dễ bị hiểu lầm hoặc bị gán cho những điều mình không nói. Khi **Cự Môn** hãm ở cung Thiên Di, đi xa dễ vướng khẩu thiệt, va chạm với người lạ, rắc rối giấy tờ. Dẫu vậy, cẩn ngôn và chuẩn bị giấy tờ đầy đủ sẽ giúp mọi chuyến đi êm hơn nhiều."
    },

    dai_van: {
      sang: "Có những chặng đời giống như được mời lên bục: người ta muốn nghe bạn nói, và lời bạn nói bắt đầu có trọng lượng. Khi đại vận đi vào cung {cung} có **Cự Môn** sáng, mười năm này nghiêng về khẳng định chuyên môn: thăng tiến nhờ hiểu biết, có danh nhờ lý lẽ, nhận những vai cần phân tích, phản biện, đại diện. Nhiều người có được bằng cấp, chức danh chuyên môn hoặc nguồn thu từ lời nói trong chặng này. Tuy vậy, tiếng nói lớn thì sự soi xét cũng lớn; khẩu thiệt và tranh luận công khai dễ đến hơn trước. Hãy dùng những năm đầu chặng để học và chuẩn bị, những năm giữa để lên tiếng, và luôn giữ chứng cứ cho mọi điều mình nói.",
      ham: "Có những chặng đời ồn ào như đi qua một khu chợ mà ai cũng muốn hỏi chuyện bạn. Khi đại vận đi vào cung {cung} có **Cự Môn** hãm, mười năm này dễ có thị phi, hiểu lầm, tranh chấp giấy tờ, có khi là chuyện kiện cáo hay bất hòa trong nhà. Bạn có cảm giác phải giải thích mãi mà người khác vẫn không hiểu. Dẫu vậy, Cự Môn vốn trước khó sau dễ: đi qua chặng này, bạn sẽ có một bản lĩnh và sự cẩn trọng mà ít người có. Hãy ghi chép, lưu giữ giấy tờ đầy đủ, nói ít hơn nghĩ, và tìm người tư vấn pháp lý khi việc chạm đến tiền hoặc tài sản."
    },

    luu_nien: "Năm tiểu hạn đi qua cung {cung}, nơi Cự Môn tọa thủ, thường là năm của lời nói: phải trình bày, thương lượng, giải thích nhiều hơn thường lệ. Đây là năm hợp để thi cử, viết lách, đàm phán, học ngoại ngữ hay hoàn tất những giấy tờ còn treo. Tuy vậy, nếu sao hãm hoặc gặp Hóa Kỵ, sát tinh, năm đó dễ có khẩu thiệt, hiểu lầm, chuyện kiện tụng nhỏ. Hãy cẩn trọng lời nói nơi đông người và đọc kỹ mọi thứ trước khi ký.",

    moc: {
      menh: "Bạn không cần nói nhiều để được nghe; bạn cần nói đúng lúc để lời mình không biến thành chuyện.",
      quan: "Bạn không hợp nơi người ta chỉ cần gật đầu, bạn hợp nơi một câu hỏi đúng đáng giá cả bản hợp đồng.",
      tai: "Tiền của bạn đến qua lời nói và chuyên môn, và chỉ rời đi khi lời nói thiếu giấy tờ đi kèm.",
      phu_the: "Bạn cần một người đủ sắc để tranh luận cùng, và đủ mềm để cả hai biết dừng trước khi lời nói thành vết.",
      tat_ach: "Những điều bạn chưa nói ra thường được cơ thể giữ lại, ở giấc ngủ, ở cổ họng và ở thận.",
      dai_van: "Mười năm này đòi bạn lên tiếng; được hay mất nằm ở chỗ bạn nói điều gì và giữ lại điều gì."
    }
  };

  /* ======================================================================
   * CẶP CHÍNH TINH ĐỒNG CUNG
   * ==================================================================== */
  ND.capChinhTinh["vu_khuc+tham_lang"] = {
    ten: "Vũ Tham",
    y: "Tiền bạc và ham muốn đứng chung một nhà: Vũ Khúc là tài tinh, cứng cỏi và thực tế; Tham Lang là sao của dục vọng, sự khéo léo và tài xoay xở. Bộ **Vũ Tham** đồng cung ở Sửu và Mùi, nơi cả hai cùng miếu địa, là thế đôi rất mạnh về làm giàu. Người xưa lưu ý bộ sao này ít khi phát lúc còn trẻ: tuổi đầu thường vất vả, thử nhiều nghề, khoảng sau ba mươi mới bứt lên. Tuy vậy, khi đã phát thì nhanh và lớn, nhất là gặp Hỏa Tinh, Linh Tinh. Mặt trái của thế đôi này là lòng ham dễ lấn sự tỉnh táo, nhất là khi gặp sát tinh hay Hóa Kỵ.",
    menh: "Bạn có cái đầu tính toán của người làm ăn và sự khéo léo của người giao thiệp. **Vũ Tham** thủ Mệnh cho bạn chí làm giàu, sức chịu khó và tài biến cơ hội thành tiền. Những năm đầu đời dễ có cảm giác mình chạy mãi chưa tới, đổi việc vài lần, va vấp về tiền. Dẫu vậy, đó là giai đoạn tích vốn hiểu biết; từ trung niên, bạn có xu hướng vững lên rõ. Hãy kiên nhẫn với tuổi trẻ của mình, và giữ kỷ luật với những ham muốn hưởng thụ.",
    quan: "Hợp kinh doanh, thương mại, tài chính, xuất nhập khẩu, ngành kỹ thuật dùng máy móc, hoặc lực lượng vũ trang; sự nghiệp thường thành hình rõ sau tuổi ba mươi.",
    tai: "Tiền đến mạnh từ kinh doanh và đầu tư, phát muộn mà lớn; cần một quy tắc tích lũy cứng để lòng ham hưởng thụ không tiêu trước phần lãi.",
    phu_the: "Tình duyên thường đến muộn hoặc qua vài lần lỡ dở; kết hôn khi sự nghiệp đã vững giúp gia đình êm hơn nhiều."
  };

  ND.capChinhTinh["liem_trinh+tham_lang"] = {
    ten: "Liêm Tham",
    y: "Hai ngôi sao đào hoa cùng đứng một cung: Liêm Trinh là thứ đào hoa và mang tính tù tinh, hay tự giam mình trong khuôn phép hoặc trong rắc rối; Tham Lang là chính đào hoa, chủ dục vọng và khéo léo. Bộ **Liêm Tham** đồng cung ở Tỵ và Hợi, nơi cả hai cùng hãm địa. Sách xưa lưu ý thế này dễ vướng tửu sắc, thị phi, chuyện pháp lý nếu thiếu cát tinh chế ngự. Tuy vậy, người có cách này thường rất lanh, sống được ở nhiều môi trường, khéo tay nghề và giỏi ứng biến. Gặp Hóa Lộc, Lộc Tồn hay Tuần, Triệt, cái xấu dịu đi nhiều, và người ấy thường tự dựng cho mình một luật riêng để đi đường thẳng.",
    menh: "Bạn sinh ra với nhiều sức sống, nhiều ham muốn và nhiều cách để đạt được thứ mình muốn. **Liêm Tham** thủ Mệnh cho bạn sự nhạy bén, tài xoay xở và một sức hút khó giải thích. Dẫu vậy, đường đời của bạn có nhiều ngã rẽ dễ trượt chân: tiền nhanh, tình nhanh, những cuộc chơi không rõ điểm dừng. Người mang bộ sao này mà giữ được kỷ luật thường đi rất xa, vì họ hiểu cám dỗ hơn ai hết. Hãy chọn trước những ranh giới không bao giờ bước qua, và giữ bên mình người dám nói thật.",
    quan: "Hợp nghề có tay nghề rõ ràng như kỹ thuật, cơ khí, ẩm thực, làm đẹp, hoặc kinh doanh có giám sát chặt; nên tránh việc mập mờ pháp lý, tiền mặt trôi nổi.",
    tai: "Tiền tụ tán thất thường, dễ hao vì ăn chơi và đầu tư theo hứng; nên có tài khoản tiết kiệm tự động và một người cùng giữ sổ.",
    phu_the: "Đường tình nhiều sóng, dễ vướng người thứ ba hay chuyện thị phi; hôn nhân bền khi hai người minh bạch với nhau và không vội cưới."
  };

  ND.capChinhTinh["thien_co+cu_mon"] = {
    ten: "Cơ Cự",
    y: "Một bộ óc hay tính và một cái miệng hay hỏi gặp nhau trong cùng một cung: Thiên Cơ là sao mưu trí, biến động, giỏi lập kế; Cự Môn là ám tinh, giỏi lý luận, tra xét và ăn nói. Bộ **Cơ Cự** đồng cung ở Mão và Dậu, nơi cả hai đều sáng. Người xưa đánh giá cao thế này, nhất là ở Mão, cho là có tài lý luận, học rộng, dễ thành danh bằng chuyên môn; ở Dậu vẫn tốt nhưng đường đi gập ghềnh hơn. Tuy vậy, hai sao cùng thiên về đầu óc, nên dễ nghĩ nhiều, đổi ý nhiều, và hay có lối phá rồi mới thành: đổ một lần mới dựng được bền.",
    menh: "Bạn suy nghĩ nhanh, nói sắc, nhìn ra vấn đề trước người khác và thường có sẵn vài phương án dự phòng. **Cơ Cự** thủ Mệnh cho bạn tài phân tích, ăn nói, học hỏi không ngừng, hợp với những việc dùng trí óc và lời nói. Dẫu vậy, đầu óc chạy quá nhanh khiến bạn dễ hoài nghi, lo xa, đổi hướng nhiều lần trước khi bám được một con đường. Tuổi trẻ thường nhiều biến động, về sau vững vì đã đi qua nhiều thử thách. Hãy chọn một chuyên môn sâu để dồn trí óc vào.",
    quan: "Hợp giảng dạy, nghiên cứu, luật, báo chí, tư vấn, phân tích dữ liệu, kinh doanh dịch vụ cần lý lẽ; đường nghề thường đổi vài lần trước khi ổn định.",
    tai: "Tiền đến từ chuyên môn và mưu tính, có lúc lên xuống theo những lần đổi hướng; nên giữ một nguồn thu nền ổn định.",
    phu_the: "Hai người dễ hiểu nhau qua trò chuyện nhưng cũng dễ bất đồng vì lời nói; duyên thường trắc trở trước rồi mới bền."
  };

})(typeof window !== "undefined" ? window : globalThis);
