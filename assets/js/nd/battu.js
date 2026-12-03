/* Thiên Bàn — nội dung Bát Tự (ND-BT)
 * Gồm: ND.batTu.gioiThieu, nhatChu (10 can), thapThan (10), hanhThua, hanhThieu,
 *      mua (Xuân, Hạ, Thu, Đông), dungThan (5 hành), doiChieu {hop, lech, mo},
 *      daiVanThapThan (10).
 * Khóa thập thần, mùa, hành khớp đúng chuỗi mà assets/js/battu.js trả về
 * ("Tỷ Kiên", "Kiếp Tài", "Thực Thần", "Thương Quan", "Chính Tài", "Thiên Tài",
 *  "Chính Quan", "Thất Sát", "Chính Ấn", "Thiên Ấn"; "Xuân" | "Hạ" | "Thu" | "Đông";
 *  "Kim" | "Mộc" | "Thủy" | "Hỏa" | "Thổ").
 * Không dùng token: mọi đoạn đọc trôi độc lập, bộ dựng bài chỉ việc ghép.
 * Toàn bộ câu chữ tự viết theo docs/STYLE.md. Cấu trúc theo docs/SPEC.md §6.6.
 */
(function (g) {
  "use strict";
  var ND = g.ND = g.ND || {};
  var B = ND.batTu = ND.batTu || {};

  /* ======================================================================
   * GIỚI THIỆU
   * ==================================================================== */
  B.gioiThieu = "Nhiều người hỏi: đã xem Tử Vi rồi, sao còn cần Bát Tự? Vì hai hệ nhìn cùng một con người qua hai ô cửa khác nhau. Bát Tự (còn gọi Tứ Trụ) đổi năm, tháng, ngày, giờ sinh thành tám chữ can chi, xếp thành bốn cột như bốn trụ đỡ mái nhà. Chữ can của trụ ngày gọi là **nhật chủ**, tức là chính bạn; bảy chữ còn lại là hoàn cảnh và những sức đẩy quanh bạn. Đọc Bát Tự là xem năm hành trong tám chữ chỗ nào dày, chỗ nào mỏng, rồi tìm hành kéo cán cân về thế quân bình. Đây là phép đọc khí, không phải lời phán; hãy xem nó như tấm bản đồ thời tiết của riêng bạn.";

  /* ======================================================================
   * NHẬT CHỦ — 10 THIÊN CAN
   * ==================================================================== */
  B.nhatChu = B.nhatChu || {};

  B.nhatChu["Giáp"] = {
    hinhAnh: "Giáp là cây cổ thụ mọc thẳng giữa đồi trống, rễ cắm sâu xuống đất và cành lúc nào cũng vươn về phía có nắng.",
    tinhCach: "Có những người đứng giữa một tập thể ồn ào mà ai cũng nhận ra họ: ít uốn theo gió, nói thẳng điều mình nghĩ, làm việc gì cũng muốn làm tới ngọn. Nhật chủ **Giáp Mộc** (can Dương của hành Mộc) mang đúng khí chất ấy. Bạn có lòng tự trọng cao, thích tiến lên, thích che chở người đứng dưới bóng mình. Điểm sáng là sự bền: cây lớn chậm, nhưng một khi đã bén rễ thì khó ai lay. Tuy vậy, thân thẳng cũng là thân khó cong. Bạn dễ cứng đầu, ngại nhờ giúp đỡ, và đôi khi giữ ý mình lâu hơn mức cần. Học cách nghiêng mình một chút trước gió lớn là bài học của cả đời Giáp.",
    vuong: "Khi Giáp vượng, cây đã đủ cao và tán đã đủ rộng. Bạn có sức tự lực, dám đứng mũi chịu sào. Mặt trái là cây lớn quá dễ che mất nắng của người bên cạnh: bạn có xu hướng ôm việc, quyết thay người khác, khó nghe ý trái chiều. Lá số lúc này thường cần một lưỡi rìu biết tỉa cành (Kim) hoặc một lối để nở hoa kết trái (Hỏa), tức là khuôn phép rõ và một việc cụ thể để dồn sức.",
    nhuoc: "Khi Giáp nhược, cây còn non giữa đất nhiều đá, trời nhiều gió. Bạn vẫn có chí lớn nhưng sức chưa theo kịp, dễ mệt khi phải gánh một mình, dễ chạnh lòng khi nỗ lực không được ghi nhận. Chỗ cần giữ là đừng đem thân non đi chống bão. Thủy (hành sinh Mộc) là người thầy, nền học vấn, những ai chịu nâng đỡ; Mộc là bạn bè, đồng đội. Có đủ hai thứ ấy, Giáp nhược vẫn thành cây vững, chỉ chậm hơn một nhịp.",
    nghe: ["giáo dục, đào tạo", "kiến trúc, quy hoạch", "lâm nghiệp, nông nghiệp sinh thái", "quản lý dự án dài hạn", "y học, chăm sóc sức khỏe", "xuất bản, biên tập sách", "công tác xã hội, tổ chức phi lợi nhuận", "đồ gỗ, nội thất, thủ công mỹ nghệ"],
    tinh: "Trong tình cảm, Giáp thường là người đứng ra che chắn. Bạn yêu bằng trách nhiệm hơn bằng lời, nhớ những chuyện lớn của người kia nhưng hay quên những cử chỉ nhỏ. Tuy vậy, cái tôi cao dễ biến bất đồng vặt thành cuộc giằng co xem ai đúng. Mối quan hệ bền khi bạn chịu để người kia có tiếng nói ngang mình, như hai cây đứng cạnh nhau chứ không phải một cây che hết nắng."
  };

  B.nhatChu["Ất"] = {
    hinhAnh: "Ất là dây leo và cỏ hoa ven tường, mềm mà dai, tìm được kẽ hở nào là bám vào đó mà vươn lên.",
    tinhCach: "Có những người chẳng bao giờ đối đầu trực diện, vậy mà rồi mọi thứ quanh họ đã xoay theo hướng họ muốn. Nhật chủ **Ất Mộc** (can Âm của hành Mộc) là như thế. Bạn mềm mỏng, tinh ý, biết đọc không khí và biết mượn thế người khác để đi tiếp. Điểm sáng là sức thích nghi: gặp tường thì leo, gặp đá thì vòng, ít khi gãy. Bạn có gu thẩm mỹ, khéo giao tiếp và giỏi nối người với người. Dẫu vậy, mặt trái của sự mềm là dễ phụ thuộc. Bạn hay cân nhắc thiệt hơn quá lâu, ngại mất lòng ai. Bạn cần một điểm tựa đủ chắc, nhưng đừng để điểm tựa ấy chọn đường thay mình.",
    vuong: "Khi Ất vượng, dây leo đã phủ kín cả bờ tường. Bạn tự tin hơn, có mạng lưới rộng, biết xoay xở trong nhiều hoàn cảnh. Tuy vậy, cây cỏ mọc dày quá thì rối: bạn dễ ôm nhiều mối quan hệ, nhiều dự định cùng lúc mà không chăm kỹ cái nào. Lá số lúc này cần một bàn tay cắt tỉa (Kim) để định hình, hoặc ánh nắng (Hỏa) để hoa thành quả, tức là chọn ít mà làm sâu.",
    nhuoc: "Khi Ất nhược, dây leo chưa tìm được giàn. Bạn nhạy cảm, dễ bị cuốn theo ý người khác, hay lo xa và tự nghi ngờ mình. Đây không phải điểm xấu, mà là lời nhắc rằng bạn lớn nhanh nhất khi đứng cạnh đúng người. Thủy (hành sinh Mộc) là thầy dạy, sách vở, sự chăm sóc; Mộc là bạn đồng hành. Hãy chủ động tìm một môi trường ấm, một người dẫn dắt, và tập nói ra điều mình cần thay vì chờ người khác đoán.",
    nghe: ["thiết kế đồ họa, thời trang", "tư vấn, chăm sóc khách hàng", "truyền thông, quan hệ công chúng", "nghề hoa, cây cảnh, cảnh quan", "giảng dạy kỹ năng mềm", "biên dịch, phiên dịch", "trợ lý điều hành", "dược liệu, mỹ phẩm thiên nhiên"],
    tinh: "Trong tình cảm, Ất dịu dàng và chu đáo, nhớ những chi tiết rất nhỏ. Bạn cần cảm giác được dựa vào, được giữ lấy. Tuy vậy, vì ngại va chạm, bạn hay nhẫn nhịn đến lúc đầy rồi lặng lẽ lùi ra, khiến người kia không hiểu chuyện gì đã xảy ra. Mối quan hệ bền khi bạn nói thật sớm hơn một chút, và chọn người vững như một cái giàn: đủ để bạn tựa vào mà không làm bạn mất dáng."
  };

  B.nhatChu["Bính"] = {
    hinhAnh: "Bính là mặt trời giữa trưa, chiếu đều lên mọi mái nhà, không chọn nơi sang hay chỗ hèn.",
    tinhCach: "Có người vừa bước vào là căn phòng như sáng thêm, câu chuyện bắt đầu rôm rả. Nhật chủ **Bính Hỏa** (can Dương của hành Hỏa) mang năng lượng ấy. Bạn cởi mở, nhiệt tình, rộng rãi, thích được nhìn thấy và cũng thích soi đường cho người khác. Điểm sáng là sức truyền lửa: bạn khiến người quanh mình tin rằng việc khó vẫn làm được. Bạn ghét giấu giếm, vui buồn hiện cả lên mặt. Tuy vậy, mặt trời không biết tự tắt bớt. Bạn dễ hứa nhiều, nóng nhanh mà nguội cũng nhanh, và đôi khi nói thẳng đến mức làm người khác bỏng rát. Biết lúc nào nên dịu nắng là cách để ánh sáng của bạn ấm chứ không gắt.",
    vuong: "Khi Bính vượng, nắng đã lên đỉnh. Bạn có sức hút, có chủ kiến, dễ thành tâm điểm của đám đông. Mặt trái là nắng gắt làm khô cây cỏ: bạn dễ nóng vội, áp đặt, tiêu hao sức và tiền cho những cuộc vui hoặc những dự án cho đẹp mặt. Lá số lúc này thường cần Thủy (hành khắc Hỏa) làm khuôn phép, nhắc bạn dừng đúng lúc, và Thổ (hành Hỏa sinh ra) làm nơi đổ sức nóng thành việc bền, thành thứ có hình hài.",
    nhuoc: "Khi Bính nhược, mặt trời bị mây che. Bạn vẫn ấm áp nhưng thiếu tự tin, dễ chùn bước khi không được cổ vũ, và hay để người khác lấn mất phần mình. Chỗ cần giữ là đừng cố tỏa sáng khi bình đã cạn. Mộc (hành sinh Hỏa) là củi nuôi lửa: thầy giỏi, kiến thức, người tin bạn; Hỏa là bạn bè cùng chí hướng. Hãy chọn môi trường biết ghi nhận nỗ lực, và nghỉ đủ để lửa trong mình không tàn trước khi kịp dùng tới.",
    nghe: ["truyền thông, báo chí, truyền hình", "biểu diễn, tổ chức sự kiện", "giảng dạy, diễn thuyết", "kinh doanh dịch vụ, bán lẻ", "điện, năng lượng, chiếu sáng", "quảng cáo, xây dựng thương hiệu", "du lịch, khách sạn", "huấn luyện thể thao"],
    tinh: "Trong tình cảm, Bính yêu nồng nhiệt và công khai, thích làm người kia bất ngờ và vui lây. Bạn hào phóng cả thời gian lẫn cảm xúc. Tuy vậy, lửa bùng nhanh cũng dễ thấy nhạt khi nhịp sống đi vào lặp lại, và bạn có thể vô tình bỏ quên nhu cầu được lắng nghe của người kia. Mối quan hệ bền khi bạn học cách ấm đều thay vì rực lên rồi lặng, và chọn người đủ điềm tĩnh để giữ nhịp cùng mình."
  };

  B.nhatChu["Đinh"] = {
    hinhAnh: "Đinh là ngọn đèn dầu trong đêm, nhỏ mà bền, soi đủ sáng cho một trang sách và một khuôn mặt người.",
    tinhCach: "Có những người chẳng cần đứng giữa sân khấu, nhưng ai ngồi cạnh họ một lúc lâu đều thấy ấm. Nhật chủ **Đinh Hỏa** (can Âm của hành Hỏa) mang vẻ ấy. Bạn tinh tế, sâu sắc, có trực giác tốt, nhìn ra chỗ người khác bỏ sót. Lửa của bạn không chói mà tụ: khi đã quan tâm điều gì, bạn có thể theo nó rất lâu, rất kỹ. Bạn giàu lòng trắc ẩn, hay âm thầm giúp người. Dẫu vậy, ngọn đèn sợ gió. Bạn dễ để tâm trạng lên xuống theo lời người khác, hay nghĩ nhiều về đêm, và có thể giữ một nỗi bực trong lòng rất lâu. Che cho ngọn lửa của mình khỏi gió lùa là việc bạn nên học sớm.",
    vuong: "Khi Đinh vượng, ngọn đèn đã thành lò lửa. Bạn sắc sảo, có chính kiến, làm việc dai sức. Mặt trái là lửa tụ dễ thành lửa đốt: bạn có thể khắt khe, đa nghi, hoặc ôm một mối bất bình quá lâu. Lá số lúc này cần Thổ (hành Hỏa sinh ra) để sức nóng chuyển thành tác phẩm, và Kim (hành Hỏa khắc) để lửa nung thành của, tức là một nghề cụ thể có thành phẩm và thu nhập rõ.",
    nhuoc: "Khi Đinh nhược, ngọn đèn đứng giữa gió. Bạn dễ lo âu, dễ mệt vì cảm xúc của người khác, và hay nghi ngờ chính mình. Điều đó không làm bạn kém đi, chỉ nhắc rằng bạn cần được che chắn. Mộc (hành sinh Hỏa) là bấc và dầu: kiến thức, người dẫn dắt, một chốn yên ổn; Hỏa là bạn bè cùng chí. Hãy giữ những thói quen nạp lại sức như đọc, viết, ngồi yên, và bớt lui tới những nơi quá ồn ào.",
    nghe: ["nghiên cứu, phân tích chuyên sâu", "tâm lý, tham vấn", "viết lách, biên kịch", "nhiếp ảnh, thiết kế ánh sáng", "y học, điều dưỡng", "lập trình, công nghệ thông tin", "thủ công tinh xảo", "kèm cặp cá nhân, giáo dục đặc biệt"],
    tinh: "Trong tình cảm, Đinh yêu sâu và kín. Bạn để ý từng thay đổi nhỏ trong giọng nói của người kia, và mong được hiểu mà không cần giải thích. Tuy vậy, chính sự kín đáo dễ thành những cơn giận lặng lẽ: bạn buồn mà không nói, người kia không biết để sửa. Mối quan hệ bền khi bạn tin rằng nói ra cũng là một cách thương, và chọn người đủ kiên nhẫn ngồi cùng bạn qua những đêm nhiều suy nghĩ."
  };

  B.nhatChu["Mậu"] = {
    hinhAnh: "Mậu là ngọn núi đất giữa đồng bằng, đứng yên qua mưa nắng, giữ nước cho ruộng và chắn gió cho làng.",
    tinhCach: "Có những người ít nói, ít hứa, nhưng khi trời đổ bão thì ai cũng muốn đứng sau lưng họ. Nhật chủ **Mậu Thổ** (can Dương của hành Thổ) là kiểu người như vậy. Bạn vững vàng, đáng tin, chịu được áp lực, giữ lời và giữ nếp. Điểm sáng là sự bao dung: núi chứa được cả cây, cả đá, cả suối, nên bạn dễ thành chỗ dựa cho nhiều người. Tuy vậy, núi khó dời. Bạn dễ bảo thủ, chậm đổi thay, có lúc lì đến mức người thân phát mệt, và hay ôm cảm xúc vào trong, im lặng thay vì nói. Mở một lối đi qua núi là cách để sự vững chãi của bạn không thành bức tường.",
    vuong: "Khi Mậu vượng, ngọn núi đã quá dày. Bạn có sức chịu đựng lớn, có uy, nhưng dễ cứng nhắc và chậm chạp trước cái mới. Đất dày mà không có cây thì thành đồi trọc: sức của bạn cần một chỗ để nảy mầm. Lá số lúc này thường cần Mộc (hành khắc Thổ) để xới đất, mang lại khuôn phép và động lực đổi mới, cùng Kim (hành Thổ sinh ra) để khơi mạch, biến sự vững vàng thành tay nghề và thành phẩm cụ thể.",
    nhuoc: "Khi Mậu nhược, núi mỏng như con đê gặp mùa lũ. Bạn vẫn có tinh thần trách nhiệm, nhưng dễ kiệt sức vì gánh thay người khác, dễ lo chuyện tiền bạc. Chỗ cần giữ là đừng nhận làm chỗ dựa cho tất cả mọi người. Hỏa (hành sinh Thổ) là hơi ấm: người nâng đỡ, nền học vấn, niềm tin; Thổ là bạn cùng gánh. Hãy đắp chắc từng lớp và giữ một khoản dự phòng thay vì những cú đặt cược lớn.",
    nghe: ["xây dựng, bất động sản", "quản trị hành chính, nhân sự", "ngân hàng, kiểm soát nội bộ", "nông nghiệp, trang trại", "kho vận, chuỗi cung ứng", "bảo hiểm", "vận hành tòa nhà, quản lý cơ sở", "dịch vụ công"],
    tinh: "Trong tình cảm, Mậu là người đáng tin để dựa vào. Bạn ít nói lời ngọt nhưng lo chuyện nhà cửa, tiền bạc, tương lai rất chu toàn. Tuy vậy, sự trầm lặng dễ bị hiểu là lạnh nhạt, và tính giữ nếp khiến bạn ngại đổi những thói quen mà người kia muốn làm mới. Mối quan hệ bền khi thỉnh thoảng bạn chịu nói tình cảm thành lời, và chọn người biết quý sự vững vàng hơn những màn lãng mạn ồn ào."
  };

  B.nhatChu["Kỷ"] = {
    hinhAnh: "Kỷ là thửa ruộng đã cày xới, mềm và ẩm, nhận hạt nào thì nuôi hạt ấy lớn lên.",
    tinhCach: "Trong nhiều gia đình luôn có một người lặng lẽ lo bữa cơm, cái hóa đơn, lịch khám của cả nhà mà không cần ai nhắc. Nhật chủ **Kỷ Thổ** (can Âm của hành Thổ) mang nết ấy. Bạn khiêm tốn, chu đáo, giỏi vun vén và nhẫn nại với những việc cần thời gian. Điểm sáng là khả năng nuôi dưỡng: người, dự án hay tài sản đặt vào tay bạn thường lớn lên đều đặn. Tuy vậy, đất ruộng dễ bị giẫm lên. Bạn hay cả nể, nhận phần thiệt về mình, lo nghĩ chi li đến mất ngủ, và ít khi nói ra mong muốn riêng. Tập rào ranh giới cho thửa ruộng của mình là bài học lớn của Kỷ.",
    vuong: "Khi Kỷ vượng, đất màu đã dày. Bạn tháo vát, có tích lũy, được tin cậy ở nhà lẫn nơi làm việc. Mặt trái là đất nhiều mà không ai gieo thì thành đất hoang: bạn dễ quẩn quanh trong vùng an toàn, lo xa quá mức. Lá số lúc này cần Mộc (hành khắc Thổ) làm hạt giống và khuôn phép, cùng Kim (hành Thổ sinh ra) để khơi mạch, tức là dám gieo một việc mới và để tay nghề thành sản phẩm.",
    nhuoc: "Khi Kỷ nhược, ruộng mỏng màu, dễ bạc đất nếu trồng quá vụ. Bạn hay lo, dễ bị người khác lấn phần, và có xu hướng tự trách khi việc không suôn sẻ. Chỗ cần giữ là sức của chính mình trước khi chăm cho người khác. Hỏa (hành sinh Thổ) là nắng ấm: người nâng đỡ, nơi làm việc tử tế, kiến thức mới; Thổ là những người cùng gánh. Hãy cho phép mình nghỉ một mùa sau mỗi vụ bận, như ruộng cần thời gian hồi màu.",
    nghe: ["kế toán, kiểm toán", "điều dưỡng, chăm sóc người già và trẻ nhỏ", "ẩm thực, chế biến thực phẩm", "trồng trọt, nông sản sạch", "nhân sự, hành chính văn phòng", "giáo viên mầm non, tiểu học", "quản lý tài sản, cho thuê nhà", "tư vấn dinh dưỡng"],
    tinh: "Trong tình cảm, Kỷ chăm chút và tận tụy, thương bằng bữa cơm nóng, bằng việc nhớ lịch khám, bằng một khoản để dành chung. Bạn cần sự ổn định hơn những cảm xúc mạnh. Tuy vậy, bạn hay hy sinh quá mức rồi chạnh lòng vì không ai thấy, hoặc lo đến mức kiểm soát người kia. Mối quan hệ bền khi bạn nói ra nhu cầu của chính mình, và chọn người biết chăm lại cho bạn như bạn đã chăm cho họ."
  };

  B.nhatChu["Canh"] = {
    hinhAnh: "Canh là khối sắt vừa ra lò, cứng và nặng, chờ được rèn thành lưỡi gươm hay lưỡi cày.",
    tinhCach: "Có người nói một câu là chốt, việc gì đã nhận thì làm tới nơi tới chốn. Nhật chủ **Canh Kim** (can Dương của hành Kim) mang chất thép ấy. Bạn quyết đoán, thẳng tính, trọng nghĩa khí và có tinh thần chiến đấu cao. Điểm sáng là sự dứt khoát: bạn cắt được những thứ người khác lưỡng lự mãi, và dám đứng ra nhận phần khó. Bạn ghét giả dối, sống phân minh. Tuy vậy, thép chưa rèn dễ làm xước người bên cạnh. Bạn có thể nóng nảy, nói nặng, thích hơn thua, có lúc coi sự mềm mỏng là yếu đuối. Đời Canh thường phải qua lửa mới thành lưỡi sắc; những va đập là một phần của việc rèn.",
    vuong: "Khi Canh vượng, khối sắt đã quá lớn. Bạn mạnh mẽ, có uy, dám làm việc lớn, nhưng dễ cứng rắn quá đà, thích dùng sức ép thay lời nói, và hay va chạm với người cùng vai. Thép cần lửa mới thành hình: lá số lúc này thường cần Hỏa (hành khắc Kim) làm khuôn phép, kỷ luật, cùng Thủy (hành Kim sinh ra) làm lối xả, biến sức mạnh thành tay nghề và lời nói có duyên.",
    nhuoc: "Khi Canh nhược, lưỡi gươm còn mỏng. Bạn vẫn có nguyên tắc nhưng dễ dao động khi chịu áp lực, dễ bực bội vì thấy mình chưa đủ sức làm điều mình muốn. Chỗ cần giữ là đừng lao vào những cuộc đối đầu chưa cân sức. Thổ (hành sinh Kim) là quặng mẹ: người nâng đỡ, nền học vấn, chỗ đứng ổn định; Kim là đồng đội cùng chí. Hãy rèn từng kỹ năng cho tới nơi, vì với Canh, tay nghề vững là áo giáp tốt nhất.",
    nghe: ["cơ khí, chế tạo máy", "quân đội, công an, bảo vệ", "luật, thanh tra, pháp chế", "phẫu thuật, nha khoa", "kỹ thuật ô tô, hàng không", "quản lý sản xuất, nhà máy", "thể thao đối kháng, huấn luyện", "khai khoáng, luyện kim"],
    tinh: "Trong tình cảm, Canh chung thủy và bảo vệ người mình thương đến cùng. Bạn thích rõ ràng: thương thì nói thương, không hợp thì dứt. Tuy vậy, cách nói thẳng và cái tôi cao dễ biến tranh luận nhỏ thành cãi vã, và bạn thường khó mở lời xin lỗi trước. Mối quan hệ bền khi bạn dùng sức mạnh để che chở chứ không để thắng, và chọn người đủ mềm mà không yếu, đủ ấm để làm dịu những cạnh sắc của mình."
  };

  B.nhatChu["Tân"] = {
    hinhAnh: "Tân là chiếc nhẫn bạc đã qua tay thợ kim hoàn, nhỏ mà sáng, cần được lau chùi và nâng niu.",
    tinhCach: "Có những người đi đâu cũng chỉnh tề, nói câu nào cũng chọn lời, và nhớ rất lâu ai từng làm mình tổn thương. Nhật chủ **Tân Kim** (can Âm của hành Kim) mang nét ấy. Bạn tinh tế, có gu, trọng thể diện và đặt chuẩn cao cho mình lẫn người khác. Điểm sáng là con mắt thẩm định: bạn nhận ra cái đẹp, cái chuẩn, cái lệch chỉ trong một cái nhìn. Bạn khéo ăn nói, giữ hình ảnh tốt. Dẫu vậy, đồ quý dễ trầy. Bạn nhạy cảm với lời chê, hay tự ái, và có thể cầu toàn đến mức mệt cả mình lẫn người. Học cách để một vết xước nhỏ không làm mờ cả món trang sức là chìa khóa của Tân.",
    vuong: "Khi Tân vượng, ánh kim đã đủ sáng. Bạn tự tin, sắc sảo, có tiếng nói trong nhóm và biết nâng giá trị của mình. Mặt trái là dễ kiêu, dễ chê, khó chấp nhận cách làm khác mình. Lá số lúc này thường cần Thủy (hành Kim sinh ra) để rửa cho kim sáng, tức là một lối thể hiện tài năng như nói, viết, dạy, thiết kế, cùng Mộc (hành Kim khắc) làm nguồn tài, để con mắt tinh của bạn thành thu nhập cụ thể.",
    nhuoc: "Khi Tân nhược, món trang sức còn vùi trong bùn. Bạn dễ thấy mình chưa đủ tốt, hay so sánh, và dễ tổn thương trước sự thờ ơ của người khác. Đây chỉ là chỗ cần cẩn trọng, không phải điểm xấu. Thổ (hành sinh Kim) là người nâng đỡ, nền tảng, bằng cấp; Kim là bạn bè cùng chuẩn mực. Hãy chọn nơi biết quý sự chỉn chu, và tập đo mình bằng thước của chính mình thay vì ánh mắt người ngoài.",
    nghe: ["kim hoàn, trang sức, đồng hồ", "thẩm định, kiểm định chất lượng", "thời trang, làm đẹp", "phân tích tài chính, số liệu", "nha khoa, thẩm mỹ", "luật sư, công chứng", "biên tập, hiệu đính", "thiết kế sản phẩm tinh xảo"],
    tinh: "Trong tình cảm, Tân lãng mạn theo kiểu chỉn chu: nhớ ngày kỷ niệm, chọn quà kỹ, muốn mối quan hệ đẹp cả trong mắt người ngoài. Bạn cần được trân trọng và được nghe những lời tử tế. Tuy vậy, sự nhạy cảm khiến bạn dễ giận vì một câu vô tình, và chuẩn cao có thể làm người kia thấy mình luôn thiếu. Mối quan hệ bền khi bạn nói rõ điều mình cần, và chọn người vừa biết nâng niu, vừa đủ thẳng thắn để bạn tin."
  };

  B.nhatChu["Nhâm"] = {
    hinhAnh: "Nhâm là con sông lớn đổ ra biển, chở thuyền đi xa và không chịu đứng yên ở một khúc quanh nào.",
    tinhCach: "Trong một chuyến đi, người hỏi đường đầu tiên, người đổi lịch trình phút chót, người quen được cả chủ quán trọ thường là cùng một người. Nhật chủ **Nhâm Thủy** (can Dương của hành Thủy) mang dòng chảy ấy. Bạn thông minh, linh hoạt, nhìn xa, thích tự do và thích thử thách. Điểm sáng là sức bao quát: như sông chảy qua nhiều vùng đất, bạn hiểu được nhiều kiểu người, nối được nhiều nguồn lực. Tuy vậy, nước lớn khó giữ bờ. Bạn dễ cả thèm chóng chán, khó cam kết lâu dài, và hay coi nhẹ chi tiết. Một con đê vững, tức là kỷ luật và mục tiêu rõ, sẽ biến sức chảy của bạn thành dòng chở được thuyền.",
    vuong: "Khi Nhâm vượng, sông đang mùa lũ. Bạn đầy năng lượng, nhiều tham vọng, giỏi xoay chuyển, nhưng dễ tràn bờ: làm nhiều việc cùng lúc, tiêu nhiều, hứa nhiều, khó dừng lại. Lá số lúc này thường cần Thổ (hành khắc Thủy) đắp đê, tức là khuôn phép và cam kết rõ ràng, cùng Mộc (hành Thủy sinh ra) dẫn nước vào ruộng, để sức dư thành sản phẩm, thành người được bạn dìu dắt.",
    nhuoc: "Khi Nhâm nhược, sông gặp mùa cạn. Bạn vẫn nhanh nhạy nhưng thiếu sức bền, dễ nản khi kế hoạch không được ủng hộ, dễ lo về tương lai. Chỗ cần giữ là đừng chia chút nước ít ỏi ra quá nhiều nhánh. Kim (hành sinh Thủy) là mạch nguồn: thầy, sách, nền chuyên môn; Thủy là bạn đồng hành. Hãy chọn một hướng chính, tích sức từ từ, và giữ những mối quan hệ giúp bạn nạp lại năng lượng.",
    nghe: ["xuất nhập khẩu, thương mại quốc tế", "logistics, vận tải biển", "du lịch, hàng không", "truyền thông số", "tư vấn chiến lược, môi giới", "nghiên cứu môi trường, thủy văn", "ngoại giao, quan hệ quốc tế", "phát triển kinh doanh, khởi nghiệp"],
    tinh: "Trong tình cảm, Nhâm cởi mở, hài hước và rộng lượng, dễ làm người kia thấy cuộc sống đáng phiêu lưu hơn. Bạn cần khoảng tự do và ghét bị kiểm soát. Tuy vậy, tính thích đi xa dễ khiến người bên cạnh thấy mình chỉ là bến đỗ tạm chứ không phải nơi về. Mối quan hệ bền khi bạn chủ động cho người kia biết mình đang ở đâu, nghĩ gì, và chọn người đủ vững làm bến mà không biến bến thành lồng."
  };

  B.nhatChu["Quý"] = {
    hinhAnh: "Quý là hạt mưa xuân và giọt sương sớm, lặng lẽ thấm vào đất, nuôi cây mà không ai nghe thấy tiếng.",
    tinhCach: "Trong một cuộc họp, người ít lên tiếng nhất đôi khi lại là người nhìn ra vấn đề sớm nhất. Nhật chủ **Quý Thủy** (can Âm của hành Thủy) mang chiều sâu ấy. Bạn trầm tĩnh, giàu trí tưởng tượng, nhạy với cảm xúc người khác và có trực giác sắc. Điểm sáng là sức thấm: bạn đổi thay mọi thứ từ từ, bền bỉ, bằng sự kiên nhẫn chứ không bằng tiếng ồn. Bạn giỏi nghiên cứu, giỏi lắng nghe. Dẫu vậy, mưa dầm lâu ngày dễ thành ẩm thấp. Bạn có xu hướng nghĩ nhiều, lo xa, dễ thu mình và mang những nỗi buồn không tên. Cho mình những khoảng nắng là cách để sự sâu lắng của bạn không hóa thành nặng nề.",
    vuong: "Khi Quý vượng, mưa đã đủ dày để thành mạch nước. Bạn có trí tuệ, có chiều sâu, có sức ảnh hưởng kín đáo. Mặt trái là nước nhiều thì lạnh và đọng: bạn dễ đa nghi, tính toán quá kỹ, hoặc chìm vào thế giới riêng. Lá số lúc này thường cần Thổ (hành khắc Thủy) làm bờ, tức là mục tiêu và khuôn phép rõ, cùng Mộc (hành Thủy sinh ra) để nước nuôi được cây, nghĩa là đem hiểu biết ra dạy, viết, chăm sóc.",
    nhuoc: "Khi Quý nhược, hạt mưa dễ tan trước khi chạm đất. Bạn nhạy cảm, dễ bị cảm xúc người khác cuốn đi, và hay nghi ngờ quyết định của chính mình. Chỗ cần giữ là ranh giới cảm xúc. Kim (hành sinh Thủy) là mạch nguồn: kiến thức, người dẫn dắt, một nghề có chuẩn mực; Thủy là bạn tri kỷ. Hãy giữ những thói quen đưa bạn về với mình như ghi chép, đi bộ, ngồi yên, và đừng để người khác định giá thay bạn.",
    nghe: ["nghiên cứu, học thuật", "tâm lý trị liệu, tham vấn", "viết văn, dịch thuật", "dược, hóa học, sinh học", "phân tích dữ liệu", "âm nhạc, nghệ thuật thị giác", "triết học, giáo dục khai phóng", "chăm sóc sức khỏe tinh thần"],
    tinh: "Trong tình cảm, Quý dịu dàng, thấu hiểu, đọc được nỗi buồn của người kia trước khi họ nói ra. Bạn cần một mối quan hệ an toàn để mở lòng. Tuy vậy, bạn dễ mơ về một tình yêu lý tưởng rồi hụt hẫng khi đời thường tới, hoặc giữ kín cảm xúc đến mức người kia đoán sai. Mối quan hệ bền khi bạn nói thật bằng lời chứ không chỉ bằng ánh mắt, và chọn người ấm áp, đủ kiên trì chờ bạn mở cửa."
  };

  /* ======================================================================
   * THẬP THẦN — mười mối quan hệ giữa nhật chủ và các chữ còn lại
   * ==================================================================== */
  B.thapThan = {
    "Tỷ Kiên": {
      nghia: "Tỷ Kiên là chữ cùng hành, cùng âm dương với nhật chủ, tượng cho anh em, bạn bè ngang vai và lòng tự lập của chính bạn.",
      nhieu: "Tỷ Kiên nhiều thì bạn tự chủ, cứng cỏi, ghét bị sai bảo, nhưng dễ ganh đua với người cùng vai và khó chia quyền quyết cho ai.",
      thieu: "Tỷ Kiên ít thì bạn thiếu người đứng cùng chiến tuyến, dễ phải tự gánh mọi việc, nên càng cần chủ động vun những mối quan hệ ngang hàng đáng tin."
    },
    "Kiếp Tài": {
      nghia: "Kiếp Tài là chữ cùng hành nhưng khác âm dương với nhật chủ, tượng cho đối thủ, người cùng chia phần và cái gan dám liều.",
      nhieu: "Kiếp Tài nhiều thì bạn bạo dạn, nhanh tay, giỏi chớp thời cơ, nhưng tiền dễ đi theo bạn bè, chuyện hùn hạp và những quyết định bốc đồng.",
      thieu: "Kiếp Tài ít thì bạn thận trọng, ít va chạm, song đôi khi thiếu chút máu lửa cần có để giành phần mình ở nơi nhiều cạnh tranh."
    },
    "Thực Thần": {
      nghia: "Thực Thần là chữ do nhật chủ sinh ra, cùng âm dương, tượng cho tài năng tự nhiên, sự hưởng thụ, chuyện ăn uống và cách bạn thể hiện mình một cách nhẹ nhàng.",
      nhieu: "Thực Thần nhiều thì bạn có khiếu sáng tạo, sống thong thả, biết tận hưởng, nhưng dễ ham vui, chậm chạp và ngại những việc đòi kỷ luật khô cứng.",
      thieu: "Thực Thần ít thì bạn chăm chỉ, nghiêm túc nhưng hay quên nghỉ, khó thả lỏng, và tài năng dễ bị giấu đi vì thiếu lối thể hiện."
    },
    "Thương Quan": {
      nghia: "Thương Quan là chữ do nhật chủ sinh ra nhưng khác âm dương, tượng cho trí sắc bén, tài ăn nói và tinh thần dám phá khuôn cũ.",
      nhieu: "Thương Quan nhiều thì bạn lanh lợi, cá tính mạnh, nhiều ý tưởng, nhưng dễ nói thẳng làm mất lòng cấp trên và khó chịu nổi những luật lệ vô lý.",
      thieu: "Thương Quan ít thì bạn ôn hòa, biết giữ khuôn phép, song có thể ngại lên tiếng và bỏ lỡ dịp để ý tưởng riêng được nhìn thấy."
    },
    "Thiên Tài": {
      nghia: "Thiên Tài là chữ nhật chủ khắc, cùng âm dương, tượng cho tiền đến bất ngờ, cơ hội làm ăn, sự hào phóng, và theo lệ xưa còn ứng với người cha.",
      nhieu: "Thiên Tài nhiều thì bạn nhạy với thời cơ, giỏi giao thiệp, kiếm tiền bằng nhiều ngả, nhưng cũng tiêu rộng tay và dễ ôm quá nhiều mối cùng lúc.",
      thieu: "Thiên Tài ít thì bạn ít gặp những khoản tiền bất ngờ, hợp đi đường thu nhập đều đặn hơn là đặt cược vào cơ hội may rủi."
    },
    "Chính Tài": {
      nghia: "Chính Tài là chữ nhật chủ khắc, khác âm dương, tượng cho đồng tiền làm ra bằng công sức, sự cần kiệm, trách nhiệm với tổ ấm, và theo lệ xưa còn ứng với người vợ trong lá số nam.",
      nhieu: "Chính Tài nhiều thì bạn thực tế, biết giữ tiền, sống nề nếp, nhưng dễ tính toán chi li và để nỗi lo cơm áo lấn át những đam mê khác.",
      thieu: "Chính Tài ít thì bạn không quá bận lòng chuyện tiền, nhưng nên tập ghi chép thu chi để đồng tiền không lặng lẽ trôi đi."
    },
    "Thất Sát": {
      nghia: "Thất Sát là chữ khắc nhật chủ, cùng âm dương, tượng cho áp lực lớn, thử thách, quyền lực cứng và lòng can đảm được tôi qua khó khăn.",
      nhieu: "Thất Sát nhiều thì bạn quyết liệt, chịu được sức ép, hợp vai đứng mũi chịu sào, nhưng đời dễ nhiều sóng gió và thân thể hay căng như dây đàn.",
      thieu: "Thất Sát ít thì cuộc sống ít bị dồn ép, song bạn có thể thiếu lực bứt phá và cần tự đặt cho mình những thử thách vừa sức."
    },
    "Chính Quan": {
      nghia: "Chính Quan là chữ khắc nhật chủ, khác âm dương, tượng cho khuôn phép, chức vị, danh dự, và theo lệ xưa còn ứng với người chồng trong lá số nữ.",
      nhieu: "Chính Quan nhiều thì bạn đứng đắn, có trách nhiệm, được tin cậy trong tổ chức, nhưng dễ tự gò mình vào khuôn và sợ sai đến mức ngại thử cái mới.",
      thieu: "Chính Quan ít thì bạn tự do, ít chịu ràng buộc, song cần tự dựng kỷ luật và một lộ trình rõ để không trôi giữa quá nhiều lựa chọn."
    },
    "Thiên Ấn": {
      nghia: "Thiên Ấn là chữ sinh nhật chủ, cùng âm dương, tượng cho lối học khác người, trực giác, chuyên môn hẹp mà sâu và nhu cầu được ở một mình.",
      nhieu: "Thiên Ấn nhiều thì bạn sâu sắc, có khiếu ở những lĩnh vực ít người theo, nhưng dễ đa nghi, cô độc và nghĩ nhiều hơn làm.",
      thieu: "Thiên Ấn ít thì bạn thực tế, dễ hòa vào số đông, song có thể bỏ qua tiếng nói trực giác và những lối đi khác thường đáng thử."
    },
    "Chính Ấn": {
      nghia: "Chính Ấn là chữ sinh nhật chủ, khác âm dương, tượng cho người mẹ, sự che chở, học hành bài bản, bằng cấp và lòng nhân hậu.",
      nhieu: "Chính Ấn nhiều thì bạn được nâng đỡ, ham học, hiền hậu, nhưng dễ ỷ lại, chậm ra tay và quen chờ người khác dọn đường.",
      thieu: "Chính Ấn ít thì bạn sớm tự lập, ít được bao bọc, nên càng cần chủ động tìm thầy giỏi và giữ thói quen học suốt đời."
    }
  };

  /* ======================================================================
   * HÀNH THỪA — một hành quá dày trong tám chữ
   * ==================================================================== */
  B.hanhThua = {
    Kim: "Kim thừa trong tám chữ thì tính cách nghiêng về cứng rắn, quyết đoán, giữ nguyên tắc đến mức khắt khe. Bạn làm việc dứt khoát nhưng dễ lạnh lùng, khó mềm khi cần. Về thân thể, Kim ứng với phổi, đại tràng và da, nên để ý đường hô hấp và làn da mỗi khi trời hanh khô. Hãy tập chậm lại một nhịp, nói mềm hơn, và cho phép mình sai mà không tự trách.",
    "Mộc": "Mộc thừa thì bạn nhiều ý chí, nhiều kế hoạch, thích vươn lên nhưng dễ nóng ruột, bướng bỉnh và bực bội khi bị cản đường. Về thân thể, Mộc ứng với gan, mật, gân cơ và mắt; khi căng thẳng kéo dài, chỗ chịu tải thường là giấc ngủ, vai gáy và đôi mắt. Hãy tập buông bớt việc chưa cần, giãn cơ đều đặn, và đi khám khi mệt mỏi kéo dài.",
    "Thủy": "Thủy thừa thì đầu óc nhanh, giàu tưởng tượng, nhưng dễ lo nghĩ triền miên, thay đổi thất thường và khó bám một hướng lâu dài. Về thân thể, Thủy ứng với thận, bàng quang, tai và xương; nhịp nghỉ thất thường dễ khiến bạn mệt sâu, lạnh tay chân. Hãy giữ ấm cơ thể, ngủ đúng giờ, và đặt những mục tiêu cụ thể để dòng suy nghĩ có bờ.",
    "Hỏa": "Hỏa thừa thì bạn nhiệt tình, nói nhanh, làm nhanh, nhưng dễ nóng giận, thiếu kiên nhẫn và đốt sức quá tay. Về thân thể, Hỏa ứng với tim, mạch máu và ruột non; khi căng thẳng dồn dập, bạn dễ mất ngủ, hồi hộp, nóng trong người. Hãy tập dừng lại trước khi bùng lên, uống đủ nước, và chừa những khoảng lặng trong ngày để lửa không cháy lan.",
    "Thổ": "Thổ thừa thì bạn vững vàng, đáng tin nhưng dễ trì trệ, ngại đổi thay và hay lo nghĩ quẩn quanh một chuyện. Về thân thể, Thổ ứng với tỳ vị, tức hệ tiêu hóa; khi lo nhiều, bạn dễ ăn không ngon, đầy bụng, nặng người. Hãy ăn uống điều độ, vận động cho cơ thể bớt ì, và thỉnh thoảng làm một việc hoàn toàn mới để đất được xới lên."
  };

  /* ======================================================================
   * HÀNH THIẾU — một hành vắng hoặc rất mỏng trong tám chữ
   * ==================================================================== */
  B.hanhThieu = {
    Kim: "Kim thiếu thì bạn dễ thiếu sự quyết đoán, ngại nói không, và khó cắt bỏ những mối quan hệ hay công việc đã không còn hợp. Về thân thể, nên để ý đường hô hấp và làn da, nhất là lúc giao mùa. Có thể bù Kim bằng thói quen ngăn nắp, đặt nguyên tắc rõ cho bản thân, tập thở sâu, và học một kỹ năng đòi sự chính xác.",
    "Mộc": "Mộc thiếu thì bạn dễ thiếu lực khởi đầu, ngại lập kế hoạch dài hơi, và có lúc sống theo nhịp người khác đặt ra. Về thân thể, nên để ý gan mật, đôi mắt và độ dẻo của gân cơ. Có thể bù Mộc bằng việc học điều mới đều đặn, trồng cây, đi bộ ở nơi nhiều bóng xanh, và đặt cho mình một mục tiêu phát triển cụ thể mỗi năm.",
    "Thủy": "Thủy thiếu thì bạn dễ cứng nhắc trong suy nghĩ, khó xoay xở khi hoàn cảnh đổi, và ít cho mình khoảng lặng để nghĩ sâu. Về thân thể, nên để ý thận, xương khớp và chuyện uống đủ nước. Có thể bù Thủy bằng thói quen đọc sách, đi bơi hoặc ở gần sông hồ, nghỉ ngơi đúng giờ, và tập lắng nghe nhiều hơn nói.",
    "Hỏa": "Hỏa thiếu thì bạn dễ thiếu nhiệt huyết, ngại thể hiện mình, và có lúc thấy ngày tháng trôi qua nhạt nhòa. Về thân thể, nên để ý tuần hoàn máu, tay chân hay lạnh, và tinh thần dễ trùng xuống vào mùa lạnh. Có thể bù Hỏa bằng việc đón nắng sớm, vận động ra mồ hôi, gặp gỡ những người vui tính, và cho phép mình được người khác nhìn thấy.",
    "Thổ": "Thổ thiếu thì bạn dễ thấy thiếu chỗ dựa, kế hoạch hay bỏ dở giữa chừng, và tiền bạc khó tích tụ. Về thân thể, nên để ý tiêu hóa và những bữa ăn thất thường. Có thể bù Thổ bằng nếp sinh hoạt đều đặn, tiết kiệm từng khoản nhỏ mà bền, chăm một khu vườn hay một góc nhà, và giữ trọn những lời hứa nhỏ với chính mình."
  };

  /* ======================================================================
   * MÙA SINH — theo lệnh tháng
   * ==================================================================== */
  B.mua = {
    "Xuân": "Bạn sinh vào mùa Xuân, lệnh tháng (chi của tháng sinh, cho biết mùa nào đang nắm quyền trong lá số) rơi vào Dần, Mão hoặc Thìn. Đây là lúc khí Mộc đang lên, cây cối đâm chồi, đất trời đầy sức sống. Trong mùa này Mộc vượng, Hỏa được Mộc nuôi nên cũng mạnh dần, còn Kim và Thổ tương đối yếu. Người sinh mùa Xuân thường mang tính khởi đầu: thích cái mới, lạc quan, nhiều dự định. Tuy vậy, đầu Xuân còn vương hơi lạnh, nên lá số sinh tháng Dần đôi khi cần thêm chút Hỏa để ấm. Chỗ cần giữ là biến sức nảy mầm thành thứ có rễ, đừng để mọi dự định chỉ dừng ở chồi non.",
    "Hạ": "Bạn sinh vào mùa Hạ, lệnh tháng rơi vào Tỵ, Ngọ hoặc Mùi, tức là quãng khí Hỏa lên cao, nắng gắt và vạn vật lớn hết cỡ. Trong mùa này Hỏa vượng, Thổ được Hỏa sinh nên dày thêm, còn Kim và Thủy yếu đi. Người sinh mùa Hạ thường hướng ngoại, nhiệt tình, làm việc cường độ cao và thích thấy kết quả nhanh. Tuy vậy, lá số giữa Hạ dễ nóng và khô, nên phép điều hậu (cân lại khí hậu nóng lạnh của lá số) thường ưu tiên Thủy để làm dịu. Ở đời thường, đó là lời nhắc về nghỉ ngơi, uống đủ nước, và giữ cái đầu mát khi mọi thứ đang lên.",
    "Thu": "Bạn sinh vào mùa Thu, lệnh tháng rơi vào Thân, Dậu hoặc Tuất, khi khí Kim nắm quyền, trời se lạnh và cây cối bước vào mùa gặt, mùa rụng lá. Trong mùa này Kim vượng, Thủy được Kim sinh, còn Mộc và Hỏa yếu hơn. Người sinh mùa Thu thường điềm tĩnh, có óc phân định, biết giữ những gì đã làm ra và không thích phung phí. Tuy vậy, khí Kim lạnh và sắc dễ khiến tính tình nghiêm, khó gần, đôi khi buồn man mác không rõ vì đâu. Chỗ cần giữ là thêm chút ấm áp vào các mối quan hệ, và nhớ rằng gặt xong một mùa cũng là lúc chuẩn bị gieo mùa sau.",
    "Đông": "Bạn sinh vào mùa Đông, lệnh tháng rơi vào Hợi, Tý hoặc Sửu, khi khí Thủy nắm quyền, trời lạnh và vạn vật thu mình tích trữ. Trong mùa này Thủy vượng, Mộc được Thủy nuôi, còn Hỏa và Thổ yếu đi. Người sinh mùa Đông thường sâu sắc, kín đáo, giỏi suy tính và có sức bền âm thầm. Tuy vậy, lá số giữa Đông dễ lạnh và đọng, nên phép điều hậu (cân lại khí hậu nóng lạnh của lá số) thường ưu tiên Hỏa để sưởi ấm cả cục. Ở đời thường, đó là lời nhắc về việc đón nắng, vận động, ở gần những người ấm áp, và đừng thu mình trong vỏ quá lâu."
  };

  /* ======================================================================
   * DỤNG THẦN — hành giúp cán cân trở về thế quân bình
   * ==================================================================== */
  B.dungThan = {
    Kim: "Dụng thần (hành giúp lá số trở về thế cân) là Kim nghĩa là bạn cần thêm sự sắc gọn, khuôn phép và khả năng cắt bỏ. Ở đời thường, Kim là kỷ luật, nguyên tắc, tay nghề có thước đo, và những quyết định dứt khoát. Bạn thường thấy vững hơn khi làm trong môi trường rõ ràng, có quy trình, có chuẩn đánh giá cụ thể. Các gợi ý quen dùng: màu trắng, bạc, ánh kim; hướng Tây và Tây Bắc; nhóm nghề gắn với kỹ thuật, tài chính, luật lệ, máy móc. Tuy vậy, dụng thần là hướng để cân lại chứ không phải bùa hộ mệnh: điều đáng giá nhất vẫn là thói quen ngăn nắp và dám nói không.",
    "Mộc": "Dụng thần (hành giúp lá số trở về thế cân) là Mộc nghĩa là bạn cần thêm sức vươn lên, sự mềm dẻo và tinh thần học hỏi. Ở đời thường, Mộc là kế hoạch phát triển, việc học điều mới, lòng nhân hậu và những mối quan hệ cùng lớn lên. Bạn thường khá hơn khi có một mục tiêu dài hạn để theo, một người thầy để học, một khoảng xanh để thở. Các gợi ý quen dùng: màu xanh lá, xanh rêu; hướng Đông và Đông Nam; nhóm nghề gắn với giáo dục, xuất bản, y dược, thiết kế, cây trồng. Tuy vậy, đây là hướng để cân lại chứ không phải công thức: một thói quen học đều đặn vẫn quý hơn mọi món đồ màu xanh.",
    "Thủy": "Dụng thần (hành giúp lá số trở về thế cân) là Thủy nghĩa là bạn cần thêm sự linh hoạt, chiều sâu suy nghĩ và khả năng làm dịu. Ở đời thường, Thủy là trí tuệ, sự lắng nghe, những chuyến đi, những dòng giao lưu và cả việc nghỉ đúng lúc. Bạn thường thấy nhẹ đầu hơn khi được di chuyển, được trò chuyện, được ở gần nước. Các gợi ý quen dùng: màu đen, xanh thẫm; hướng Bắc; nhóm nghề gắn với vận tải, thương mại, truyền thông, nghiên cứu, du lịch. Tuy vậy, đây là hướng để cân lại chứ không phải lời hứa: ngủ đủ và giữ một khoảng lặng mỗi ngày đã là cách đưa Thủy vào đời mình hiệu quả nhất.",
    "Hỏa": "Dụng thần (hành giúp lá số trở về thế cân) là Hỏa nghĩa là bạn cần thêm hơi ấm, nhiệt huyết và cơ hội được thể hiện. Ở đời thường, Hỏa là niềm vui, sự ghi nhận, ánh đèn của đám đông và lòng can đảm bước ra khỏi vỏ. Bạn thường bừng lên khi được ghi nhận, khi làm cùng những người tích cực, khi có nắng. Các gợi ý quen dùng: màu đỏ, cam, tím; hướng Nam; nhóm nghề gắn với truyền thông, giảng dạy, biểu diễn, năng lượng, ẩm thực. Tuy vậy, đây là hướng để cân lại chứ không phải công thức cứng: vận động ra mồ hôi, cười nhiều hơn và dám kể về thành quả của mình là cách nhóm lửa bền nhất.",
    "Thổ": "Dụng thần (hành giúp lá số trở về thế cân) là Thổ nghĩa là bạn cần thêm sự vững chãi, tính nhất quán và một nền móng để đứng. Ở đời thường, Thổ là sự ổn định, lời hứa được giữ, khoản tích lũy, nếp nhà và lòng tin của người khác. Bạn thường an lòng hơn khi có chỗ ở yên ổn, công việc có nhịp đều, những người đáng tin quanh mình. Các gợi ý quen dùng: màu vàng, nâu đất; hướng Đông Bắc, Tây Nam và khoảng giữa nhà; nhóm nghề gắn với bất động sản, xây dựng, nông nghiệp, quản trị, bảo hiểm. Tuy vậy, đây là hướng để cân lại chứ không phải bùa phép: làm trọn từng việc nhỏ đã hứa chính là cách đắp đất vững nhất."
  };

  /* ======================================================================
   * ĐỐI CHIẾU TỬ VI ↔ BÁT TỰ
   * ==================================================================== */
  B.doiChieu = {
    mo: "Tử Vi đọc bạn qua những vì sao rải trên mười hai cung, Bát Tự đọc bạn qua tám chữ can chi và năm hành; đặt hai tấm bản đồ chồng lên nhau, ta thấy rõ hơn đâu là đường chính, đâu là lối rẽ.",
    hop: "Khi hai hệ cùng chỉ về một hướng, chẳng hạn cung Mệnh nghiêng về sự quyết đoán mà nhật chủ cũng vượng, hay cung Tài Bạch sáng mà hành Tài trong tám chữ cũng đủ dày, thì nét ấy gần như là phần cốt lõi của bạn. Đây là chỗ nên dựa vào khi phải chọn nghề, chọn hướng đi lớn. Điều ít ai thấy là chỗ trùng nhau cũng thường là chỗ dễ đi quá đà: một thế mạnh được cả hai hệ xác nhận vẫn cần được tiết chế. Hãy dùng nó như mỏ neo, đừng biến nó thành lý do để thôi học thêm điều khác.",
    lech: "Khi hai hệ nói khác nhau, chẳng hạn Tử Vi vẽ ra một người mềm mỏng mà Bát Tự lại nghiêng về cứng rắn, đừng vội cho rằng hệ nào sai. Thường thì Tử Vi phản ánh cách bạn hiện ra và cách đời đặt bạn vào từng hoàn cảnh, còn Bát Tự phản ánh khí chất gốc và cán cân năng lượng bên trong. Một người có thể nhẹ nhàng bên ngoài mà rất cứng cỏi bên trong. Chỗ lệch ấy chính là phần phong phú của bạn: nó cho biết bạn có nhiều hơn một cách ứng xử, và gợi ý nơi bạn cần lắng nghe mình kỹ hơn trước những quyết định lớn."
  };

  /* ======================================================================
   * ĐẠI VẬN THEO THẬP THẦN — mỗi chặng mười năm mang một sắc
   * ==================================================================== */
  B.daiVanThapThan = {
    "Tỷ Kiên": "Chặng đại vận mang Tỷ Kiên là mười năm của tự lập và bạn đồng hành: dễ gặp người cùng chí hướng, hợp mở việc riêng, nhưng nên rạch ròi chuyện chia phần ngay từ đầu.",
    "Kiếp Tài": "Chặng mang Kiếp Tài thường sôi động, nhiều cạnh tranh và cơ hội chớp nhoáng; hợp để thử sức, song cần giữ chặt túi tiền và cẩn trọng với những vụ hùn hạp.",
    "Thực Thần": "Chặng mang Thực Thần là mười năm tài năng dễ được nhìn thấy, đời sống dễ chịu hơn, hợp để sáng tạo, dạy dỗ, vun vén tổ ấm và chăm lại cho bản thân.",
    "Thương Quan": "Chặng mang Thương Quan đem đến nhiều ý tưởng, nhiều đổi thay và tiếng nói mạnh; hợp để bứt khỏi khuôn cũ, nhưng nên giữ lời ăn tiếng nói với cấp trên và cẩn thận với giấy tờ.",
    "Thiên Tài": "Chặng mang Thiên Tài mở ra nhiều cửa kiếm tiền và quan hệ làm ăn rộng; hợp để kinh doanh, đầu tư có tính toán, miễn là bạn không ôm quá nhiều mối cùng lúc.",
    "Chính Tài": "Chặng mang Chính Tài là mười năm tích lũy đều tay, thu nhập ổn định hơn và chuyện gia đình dễ được bàn tới; hợp để sắm tài sản và lập kế hoạch dài hạn.",
    "Thất Sát": "Chặng mang Thất Sát thường nhiều áp lực và thử thách, nhưng cũng là lúc bạn được tôi rèn để gánh việc lớn; nên giữ sức khỏe và tránh những quyết định nóng vội.",
    "Chính Quan": "Chặng mang Chính Quan thuận cho danh vị, thăng tiến trong tổ chức và những cam kết nghiêm túc; hợp để làm việc bài bản, giữ uy tín và dựng nền nếp.",
    "Thiên Ấn": "Chặng mang Thiên Ấn hợp để học sâu một chuyên môn, nghiên cứu, tu dưỡng nội tâm; có thể thấy cô đơn hơn thường lệ, nên giữ lấy vài kết nối thân thiết.",
    "Chính Ấn": "Chặng mang Chính Ấn là mười năm dễ gặp người nâng đỡ, thuận cho học hành, bằng cấp và giấy tờ; hợp để củng cố nền tảng hơn là mạo hiểm."
  };
})(typeof window !== "undefined" ? window : globalThis);
