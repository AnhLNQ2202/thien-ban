/* Thiên Bàn — nội dung chính tinh, phần 3 (ND-CT3)
 * Sao: Thiên Đồng (thien_dong), Liêm Trinh (liem_trinh)
 * Cặp: thien_dong+thai_am, thien_dong+cu_mon, thien_dong+thien_luong, liem_trinh+thien_phu
 * Mọi câu chữ tự viết theo docs/STYLE.md. Cấu trúc theo docs/SPEC.md §6.1.
 */
(function (g) {
  "use strict";
  var ND = g.ND = g.ND || {};
  ND.chinhTinh = ND.chinhTinh || {};
  ND.capChinhTinh = ND.capChinhTinh || {};

  /* ================================================================
   * THIÊN ĐỒNG — phúc tinh, hành Thủy
   * ================================================================ */
  ND.chinhTinh.thien_dong = {
    ten: "Thiên Đồng",
    hanh: "Thủy",
    bieuTuong: "dòng suối mát, nụ cười trẻ thơ, chiếc phao giữa con nước",
    tuKhoa: ["phúc tinh", "ôn hòa", "thích nghi", "hưởng thụ", "đổi thay"],

    nghia: "Trong Tử Vi, **Thiên Đồng** vốn là **phúc tinh** thuộc hành Thủy, một sao của chòm Nam Đẩu, hóa khí thành Phúc. Chữ “Đồng” gợi đến đứa trẻ: hồn nhiên, dễ vui, dễ dỗ, ít để bụng. Sao này chủ về sự ôn hòa, lòng nhân hậu, khả năng thích nghi và một thứ may mắn âm thầm giúp người ta qua cơn sóng gió mà không rõ nhờ đâu. Người xưa còn coi Thiên Đồng là sao giải ách, vì nó làm mềm những va đập của số phận. Tuy vậy, nước hiền cũng là nước dễ đổi dòng: Thiên Đồng hay đi cùng sự đổi thay, lòng ham nhàn và thói quen chờ hoàn cảnh xô mình đi. Đọc sao này, hãy nhìn xem phúc của bạn đang được dùng để vun thêm hay chỉ để nghỉ ngơi.",

    menh_uu: {
      sang: "Có người chỉ cần nói vài câu bâng quơ là cả cuộc họp đang căng bỗng dịu xuống. **Thiên Đồng** {sang} thủ Mệnh cho bạn đúng thứ năng lực đó: sự hiền hòa không gượng ép, khả năng làm người khác thấy dễ thở khi ở gần. Bạn thích nghi nhanh với môi trường mới, ít thù dai, biết vui với những điều nhỏ, và thường được quý nhân để ý vì sự tử tế không tính toán. Phúc tinh còn lộ ở chỗ bạn hay thoát hiểm vào phút chót, như thể có ai đỡ lưng. Điểm sáng lớn nhất là trí óc mềm: bạn học cái mới không thấy khổ, đổi cách làm không thấy mất mặt. Hãy đặt sự mềm ấy vào việc kết nối và hòa giải, nơi người cứng nhắc dễ làm hỏng chuyện.",
      ham: "Có loại cỏ mọc ven đường, bị giẫm lên rồi vẫn tự đứng dậy, không oán ai. Khi **Thiên Đồng** hãm địa thủ Mệnh, phúc tinh không mất đi mà đổi dạng: nó không cho bạn con đường bằng phẳng, nhưng cho bạn sức chịu đựng và tài xoay xở bằng hai bàn tay trắng. Bạn thường phải tự lập sớm, tự học cách sống cùng đủ kiểu người, và vì thế rất hiểu cảm giác của người yếu thế. Bạn dễ đồng cảm, dễ tha thứ, sống được ở những nơi người khác chịu không nổi. Điểm mạnh của bạn không nằm ở vạch xuất phát mà ở độ dẻo: càng về sau càng vững. Hãy ghi lại những lần bạn tự gượng dậy được; đó là bằng chứng bạn cần mỗi khi nghi ngờ chính mình."
    },

    menh_khuat: {
      sang: "Một chiếc ghế quá êm dễ khiến người ta ngồi lâu hơn dự định. Mặt trái của **Thiên Đồng** sáng nằm chính ở sự dễ chịu ấy. Vì mọi chuyện thường tự êm, bạn có xu hướng né những cuộc nói chuyện khó, để việc khó trôi qua với hy vọng nó tự xong. Bạn ngại xung đột đến mức đôi khi gật đầu cho qua dù trong lòng không đồng ý, rồi về nhà mới thấy tiếc. Lòng ham nhàn và thích hưởng khiến bạn có lúc bằng lòng quá sớm với một vị trí vừa đủ. Dẫu vậy, đây không hẳn là lười mà là thiếu một cái hạn chót có thật. Hãy tự đặt cho mình những mốc thời gian rõ ràng, và giữ bên cạnh một người đủ thẳng để nhắc khi bạn đang trôi.",
      ham: "Có người cầm la bàn mà cứ vài bước lại đổi hướng vì nghe ai đó bảo đường kia đẹp hơn. **Thiên Đồng** hãm địa dễ kéo bạn vào vòng đổi thay ấy: đổi việc, đổi chỗ ở, đổi kế hoạch khi chưa kịp thấy kết quả. Bạn nhạy cảm, dễ tủi thân, dễ thấy mình thiệt, rồi tìm niềm vui ngắn hạn để bù lại, như ăn uống, mua sắm hay những cuộc vui kéo dài. Đôi khi bạn chờ người khác quyết thay để khỏi phải chịu trách nhiệm nếu sai. Tuy vậy, gốc của chuyện này là sự mỏi mệt chứ không phải bản tính xấu. Cách giữ là chọn một việc chính và cam kết với nó trong một chu kỳ đủ dài, đủ để bạn thấy công sức mình kết thành trái."
    },

    nang_khieu: {
      sang: "Bạn có năng khiếu làm cho người khác mở lòng. **Thiên Đồng** sáng cho khả năng lắng nghe, nói chuyện nhẹ nhàng, hòa giải và chăm sóc. Bạn cũng thường có khiếu thẩm mỹ: thích ăn ngon, mặc đẹp, bày biện không gian ấm cúng, và học các môn nghệ thuật khá nhanh. Một năng khiếu ít ai để ý là bạn nhớ người: nhớ tên, nhớ sở thích, nhớ cả chuyện nhỏ người khác từng kể. Hãy coi đó là vốn liếng nghề nghiệp, không chỉ là một nét tính tốt.",
      ham: "Năng khiếu của bạn lộ rõ nhất trong hoàn cảnh khó: bạn biết xoay xở khi thiếu thốn, làm được cả việc tay chân lẫn việc giao tiếp, và biết cách làm vừa lòng những người khó tính. **Thiên Đồng** hãm vẫn giữ trực giác về con người, chỉ là trực giác ấy cần được rèn thay vì để tùy hứng. Bạn hợp với những kỹ năng thực hành như nấu ăn, chăm sóc, bán hàng, dịch vụ. Hãy chọn một kỹ năng và luyện đến mức người khác phải tìm đến bạn."
    },

    chi_huong: {
      sang: "Điều bạn thật sự muốn không phải là đứng trên đỉnh cao, mà là một đời sống êm: có người thương, có thời gian rảnh, có việc làm không phải gồng mình. **Thiên Đồng** sáng đặt hạnh phúc vào chất lượng của ngày thường hơn là vào thành tích. Tuy vậy, bạn cũng muốn được công nhận là người tốt, người đáng tin. Hãy viết ra hình dung về một ngày bình thường lý tưởng của mình; đó là chiếc la bàn cho mọi lựa chọn lớn.",
      ham: "Sâu bên trong, bạn muốn được yên ổn: một chỗ để về, một nguồn thu không bấp bênh, một người không bỏ đi. **Thiên Đồng** hãm khiến khát khao ấy càng mạnh vì bạn từng nếm cảm giác chông chênh. Dẫu vậy, đôi khi bạn tìm sự yên ổn bằng cách né tránh, mà né tránh thì không mua được bình an. Hãy biến mong muốn ấy thành mục tiêu đo được, như một khoản dự phòng sáu tháng chi tiêu hay một nghề có chứng chỉ."
    },

    ngoai_hinh: {
      sang: "**Thiên Đồng** sáng thường cho dáng người đầy đặn vừa phải, gương mặt tròn hoặc vuông, nét hiền, nụ cười dễ gần và vẻ trẻ hơn tuổi. Thần thái của bạn thư thái, ánh mắt ít phòng bị, khiến người lạ dễ bắt chuyện. Qua tuổi trung niên, bạn dễ lên cân nếu ít vận động.",
      ham: "**Thiên Đồng** hãm hay cho vóc người không cao hoặc hơi mập, nét mặt hiền nhưng đôi lúc lộ vẻ mệt hay lo âu. Bạn trông dễ gần, có nét trẻ con trong cách cười nói. Thần thái đổi theo tâm trạng khá rõ: vui thì rạng rỡ, buồn thì hiện ngay trên mặt."
    },

    cam_xuc: {
      sang: "Khi áp lực đến, phản xạ đầu tiên của bạn là làm dịu: pha trò, nhường bước, tìm cách cho mọi người cùng vui. **Thiên Đồng** sáng giúp bạn hồi lại nhanh, ngủ một giấc là nhẹ đầu. Tuy vậy, bạn hay nén chuyện không vui xuống thay vì nói ra, và cơ thể là nơi gánh phần còn lại, nhất là bụng dạ và giấc ngủ. Hãy tập gọi tên cảm xúc ngay trong ngày, dù chỉ bằng vài dòng ghi chép trước khi đi ngủ.",
      ham: "Khi mệt, bạn dễ chìm vào cảm giác tủi thân và muốn trốn đi đâu đó: ngủ nhiều, ăn nhiều, lướt điện thoại hàng giờ. **Thiên Đồng** hãm làm cảm xúc lên xuống theo hoàn cảnh, một lời chê nhỏ có thể khiến bạn buồn cả tuần. Dẫu vậy, bạn hồi phục được nếu có người kéo ra ngoài. Hãy chuẩn bị sẵn ba việc nhỏ giúp mình vực dậy, như đi bộ một vòng, gọi cho một người bạn, dọn một góc nhà."
    },

    than_cu: "Khi **Thiên Đồng** đóng ở cung Thân, nửa đời sau của bạn có xu hướng dồn về sự an hưởng và chất lượng sống. Thời trẻ có thể nhiều đổi thay, thử nhiều nghề, đi nhiều nơi, nhưng càng về sau bạn càng biết mình cần gì và bớt chạy theo điều người khác muốn. Phúc tinh ở cung Thân là dấu hiệu tuổi trung niên mềm mại hơn tuổi trẻ. Tuy vậy, phúc ấy cần được chuẩn bị trước: một nền tài chính đủ vững và vài mối quan hệ thật sự đáng tin.",

    quan: {
      sang: "Thử hình dung một văn phòng mà ai cũng thích ghé qua bàn của một người, chỉ vì ở đó dễ chịu. **Thiên Đồng** sáng ở cung Quan Lộc thường cho bạn vị trí như vậy trong công việc: người kết nối, người giữ không khí, người được tin để xử lý chuyện con người. Đường nghề của bạn ít khi là một mũi tên thẳng, mà giống dòng nước lượn qua nhiều khúc, mỗi khúc lại học thêm một điều. Bạn hợp với môi trường ổn định, có quy trình rõ, nơi sự tận tâm được ghi nhận. Dẫu vậy, bạn cần một mục tiêu nghề dài hạn, nếu không sẽ dễ dừng lại ở mức dễ chịu. Hãy chọn một chuyên môn để đào sâu, song song với khả năng giao tiếp sẵn có.",
      ham: "Có những con đường phải đi vòng mới tới, và đường nghề của bạn hay thuộc loại đó. **Thiên Đồng** hãm ở cung Quan Lộc thường báo hiệu nhiều lần đổi việc, khởi đầu từ vị trí thấp, phải tự học và tự tìm chỗ đứng. Bạn dễ chán khi công việc đơn điệu và dễ nản khi không được ghi nhận. Tuy vậy, chính những lần đổi chỗ cho bạn một vốn kinh nghiệm rộng mà người đi đường thẳng không có. Điều cần giữ là đừng rời đi chỉ vì một cơn bực; hãy rời đi khi đã học xong điều cần học. Một nghề có tay nghề rõ ràng, có chứng chỉ, mang theo được khi chuyển chỗ sẽ là chỗ dựa tốt nhất cho bạn."
    },

    phong_cach_lam: {
      sang: "Bạn làm việc theo kiểu êm và đều: không bùng nổ, nhưng hiếm khi bỏ dở nếu được đối xử tử tế. **Thiên Đồng** sáng thích không khí hợp tác, ghét bị thúc ép bằng giọng ra lệnh. Bạn giỏi giữ cho đội nhóm gắn kết và nhận ra sớm ai đang có chuyện. Điều cần bổ sung là kỷ luật thời hạn. Hãy chia việc lớn thành những mốc nhỏ có ngày cụ thể, và báo tiến độ trước khi bị hỏi.",
      ham: "Bạn làm việc theo hứng: lúc có hứng thì làm một mạch rất nhanh, lúc chán thì kéo dài mãi. **Thiên Đồng** hãm khiến bạn dễ bị phân tán bởi chuyện xung quanh và dễ nhận lời quá nhiều để rồi quá tải. Dẫu vậy, khi được giao việc gắn với con người cụ thể, bạn làm rất tận tâm. Hãy tạo một nhịp làm cố định mỗi ngày và giới hạn số việc nhận thêm trong một tuần."
    },

    lam_chu: "**Thiên Đồng** nghiêng về làm thuê, hoặc làm chủ ở quy mô nhỏ, hơn là dựng cơ đồ lớn. Bạn làm tốt nhất khi có một khung sẵn và một người dám quyết những chuyện cứng rắn. Nếu muốn tự kinh doanh, các mô hình dịch vụ, ăn uống, chăm sóc hay cửa hàng có khách quen là hợp, vì phần mạnh của bạn là giữ chân người. Tuy vậy, hãy có một cộng sự giỏi tài chính và dám nói không, để sự dễ dãi của bạn không thành lỗ hổng.",

    nghe_hop: [
      "điều dưỡng, chăm sóc người bệnh",
      "giáo viên mầm non, tiểu học",
      "chuyên viên chăm sóc khách hàng",
      "quản lý nhà hàng, quán cà phê",
      "đầu bếp, thợ làm bánh",
      "chuyên viên nhân sự, phúc lợi",
      "nhân viên công tác xã hội",
      "hướng dẫn viên du lịch",
      "tư vấn tâm lý học đường",
      "chuyên viên hành chính văn phòng",
      "quản lý khách sạn, nhà nghỉ",
      "kinh doanh đồ uống, nước giải khát"
    ],
    nghe_tranh: [
      "mua bán đầu cơ cần quyết nhanh",
      "thu hồi công nợ, đòi nợ",
      "bán hàng ép doanh số dồn dập",
      "công việc ca đêm kéo dài, cô lập",
      "vị trí phải đối đầu, đàm phán căng thẳng liên tục"
    ],

    tai: {
      sang: "Tiền của bạn giống mạch nước ngầm hơn là thác lớn: không ồ ạt nhưng ít khi cạn. **Thiên Đồng** sáng ở cung Tài Bạch thường cho kiểu tài lộc tay trắng làm nên, đi lên từ lương, từ nghề, từ những mối quan hệ tốt được vun lâu năm. Bạn hay gặp may về tiền đúng lúc cần: một khoản thưởng, một người giới thiệu việc, một món nợ được trả đúng hẹn. Dẫu vậy, phúc tinh cũng là sao thích hưởng, nên tiền đến dễ thì đi cũng dễ vào ăn uống, du lịch, đồ đẹp. Muốn giữ, bạn nên tách một phần thu nhập ngay khi nhận về một tài khoản riêng khó rút, rồi mới tiêu phần còn lại cho thoải mái.",
      ham: "Có giai đoạn tiền của bạn như con nước lên xuống thất thường: tháng dư, tháng hụt, khó đoán. **Thiên Đồng** hãm ở cung Tài Bạch thường báo hiệu tài chính phải tự gây dựng, lúc đầu lắm vất vả, dễ hao vì chuyện vặt và vì lòng tốt đặt sai chỗ, như cho vay không giấy tờ hay đứng ra gánh hộ. Tuy vậy, đây vẫn là thế tay trắng làm nên: nền móng xây chậm nhưng do chính bạn đặt từng viên. Hãy bắt đầu từ việc ghi chép thu chi đều đặn, giữ một quỹ dự phòng, và tập nói không với những khoản chi vì cảm xúc. Kỷ luật đến càng sớm, chặng sau càng nhẹ."
    },

    tien_vao: {
      sang: "Tiền vào với bạn chủ yếu qua công sức đều đặn và qua con người: lương, thưởng, hoa hồng, khách quen giới thiệu khách mới. **Thiên Đồng** sáng hợp với nguồn thu từ dịch vụ, chăm sóc, ăn uống, giải trí, du lịch. Bạn cũng có lộc nhỏ bất ngờ từ người thân hoặc quý nhân. Hãy nuôi danh sách khách và các mối quan hệ như nuôi một mảnh vườn, vì đó là cửa tiền bền nhất của bạn.",
      ham: "Tiền vào thường phải qua nhiều nguồn nhỏ, nhiều việc tay trái, lúc có lúc không. **Thiên Đồng** hãm khiến thu nhập dễ đứt quãng mỗi khi bạn đổi việc hay đổi hướng. Dẫu vậy, tài xoay xở giúp bạn luôn tìm được đường. Hãy chọn một nguồn thu chính ổn định làm trụ, rồi mới thêm nguồn phụ; đừng để mọi nguồn thu đều chỉ là nguồn phụ."
    },

    tien_ra: {
      sang: "Tiền rời đi chủ yếu qua cửa hưởng thụ: ăn ngon, đi chơi, quà cho người thân, những món đồ làm đời sống dễ chịu hơn. **Thiên Đồng** sáng không khiến bạn hoang phí lớn, nhưng các khoản nhỏ cộng lại thành con số đáng kể. Bạn cũng hay chi vì nể. Hãy đặt một ngân sách hưởng thụ hằng tháng thật rõ; tiêu trong hạn mức thì cứ vui, không phải áy náy.",
      ham: "Cửa tiền ra lớn nhất của bạn là cảm xúc: buồn thì mua, vui thì đãi, thương thì cho vay. **Thiên Đồng** hãm còn hay kéo theo chi phí của những lần đổi chỗ, đổi việc, bắt đầu lại từ đầu. Tuy vậy, nếu biết đặt quy tắc, bạn vẫn giữ được tiền. Hãy áp dụng luật chờ hai ngày với mọi khoản chi không cần thiết, và đừng cho vay số tiền bạn không chấp nhận mất."
    },

    mao_hiem: "**Thiên Đồng** không phải sao của người liều. Bạn hợp với kiểu đầu tư chậm, đều, dễ hiểu: tiết kiệm định kỳ, tích lũy dài hạn, mua tài sản phục vụ chính cuộc sống của mình. Những cuộc chơi cần quyết nhanh và chịu lỗ lớn dễ khiến bạn mất ngủ rồi quyết sai vì hoảng. Tuy vậy, mạo hiểm nhỏ có tính toán vẫn tốt, như học thêm một nghề hay mở một dịch vụ nhỏ bên cạnh việc chính. Quy tắc gợi ý: chỉ mạo hiểm với phần tiền mà mất đi bạn vẫn ngủ ngon.",

    phu_the: {
      sang: "Có những mái nhà mà ai bước vào cũng muốn ngồi lâu thêm một chút. **Thiên Đồng** sáng ở cung Phu Thê thường vẽ nên người bạn đời hiền hậu, vui tính, biết chăm lo, có nét trẻ trung và hay làm không khí gia đình nhẹ nhõm. Người ấy có thể ít tuổi hơn bạn, hoặc mang tính cách trẻ hơn tuổi thật. Hai người dễ hòa hợp vì ít khi đẩy mâu thuẫn tới cùng. Dẫu vậy, sự êm ả cũng có thể khiến cả hai ngại nói thẳng, để chuyện nhỏ tích lại thành khoảng lặng. Người xưa hay khuyên trường hợp này nên kết duyên khi đã đủ chín, vì càng chín càng biết trân trọng sự bình yên. Hãy giữ thói quen mỗi tuần nói với nhau vài câu thật lòng.",
      ham: "Có những mối duyên giống thời tiết giao mùa, nắng mưa đổi nhanh. **Thiên Đồng** hãm ở cung Phu Thê thường vẽ nên người bạn đời đa cảm, dễ đổi tâm trạng, đôi khi thiếu quyết đoán hoặc ham vui. Duyên của bạn có xu hướng đến muộn, hoặc phải qua vài lần thay đổi mới gặp người hợp. Trong hôn nhân, hai người dễ hiểu lầm vì không ai chịu nói rõ điều mình cần. Tuy vậy, Thiên Đồng vẫn là phúc tinh: khi đã qua giai đoạn chông chênh, mối quan hệ có thể rất ấm. Điều nên làm là chọn người có lối sống ổn định, và cùng nhau thống nhất sớm về tiền bạc, chỗ ở, chuyện con cái."
    },

    trong_tinh_cam: "Trong tình yêu, bạn là người dịu dàng, chu đáo, nhớ ngày kỷ niệm và hay chuẩn bị những bất ngờ nhỏ. **Thiên Đồng** thủ Mệnh khiến bạn yêu bằng sự chăm sóc nhiều hơn bằng lời hứa lớn. Bạn cần cảm giác an toàn và một người không bắt mình phải đoán. Tuy vậy, bạn dễ nhường quá nhiều rồi chạnh lòng khi không được đáp lại tương xứng. Hãy nói ra mong muốn của mình sớm, nhẹ nhàng nhưng rõ ràng, trước khi nó thành nỗi ấm ức.",

    hon_nhan_thu_thach: {
      sang: "Thử thách của bạn trong hôn nhân không đến từ những trận cãi lớn mà từ sự trì trệ: hai người sống cạnh nhau dễ chịu đến mức quên nuôi dưỡng nhau. **Thiên Đồng** sáng cũng hay khiến bạn né những chuyện khó như tiền bạc hay gia đình hai bên. Dẫu vậy, nền tảng của bạn tốt. Hãy định kỳ cùng nhau nhìn lại kế hoạch chung, và dành ra những buổi chỉ có hai người.",
      ham: "Thử thách lớn nhất là sự dao động: lúc muốn gần, lúc muốn đi, lúc thấy đủ, lúc thấy thiếu. **Thiên Đồng** hãm dễ khiến bạn đem mối quan hệ của mình so với người khác rồi buồn vô cớ. Những giai đoạn đổi việc, đổi chỗ ở cũng làm hôn nhân chao đảo. Tuy vậy, cam kết rõ ràng sẽ giữ được. Hãy thống nhất cách cãi nhau: không bỏ đi giữa chừng, không nhắc lại chuyện cũ."
    },

    tat_ach: {
      sang: "Cơ thể bạn giống một hồ nước trong: ổn định khi dòng vào và dòng ra cân bằng. **Thiên Đồng** thuộc hành Thủy, nên ở cung Tật Ách sao thường nghiêng về hệ thận, bàng quang, đường tiết niệu, tai và nội tiết. Khi sáng, sao cho sức đề kháng khá, bệnh đến thường nhẹ và lui nhanh, đúng tinh thần một sao giải ách. Tuy vậy, thói quen thích ăn ngon và ngại vận động dễ khiến bạn tăng cân, giữ nước, chuyển hóa chậm khi qua tuổi trung niên. Hãy uống đủ nước, bớt đồ quá mặn, đừng nhịn tiểu, và khám định kỳ chức năng thận, đường huyết mỗi năm. Đọc như xu hướng, không phải chuyện chắc chắn.",
      ham: "Nước đứng lâu một chỗ thì dễ đục. **Thiên Đồng** hãm ở cung Tật Ách thường nghiêng về những vấn đề tích tụ từ từ ở hệ Thủy: thận, bàng quang, tiết niệu, tai, nội tiết, và về sau là độ chắc của xương khớp. Bạn cũng dễ để cảm xúc dồn xuống thân thể: buồn lâu thì ăn ngủ thất thường, sinh mệt mỏi kéo dài. Dẫu vậy, phúc tinh vẫn còn đó, những gì phát hiện sớm thường dễ xử lý. Điều quan trọng là đừng chờ có triệu chứng mới đi khám. Hãy xét nghiệm nước tiểu, chức năng thận và nội tiết định kỳ, giữ ấm lưng bụng khi trời lạnh, tránh nhịn tiểu và thức khuya kéo dài."
    },
    tang: ["thận", "bàng quang", "tai", "nội tiết", "xương"],

    an_uong: "**Thiên Đồng** thích ăn ngon, nên chuyện ăn uống vừa là niềm vui vừa là chỗ cần giữ. Bạn hợp với bữa ăn ấm, nhiều rau, đậu, cá, canh nhẹ, ít muối. Hãy bớt đồ ngọt, đồ chiên và rượu bia vì cơ địa dễ giữ nước, tích mỡ. Ăn đúng giờ quan trọng hơn ăn kiêng khắt khe.",
    van_dong: "Bạn hợp với vận động nhẹ nhàng, đều đặn và có niềm vui: bơi, đi bộ, đạp xe, khiêu vũ, yoga. **Thiên Đồng** ngại những bài tập khắc nghiệt nên dễ bỏ giữa chừng. Hãy tập cùng bạn bè hoặc chọn môn có không khí nhóm, và đặt mục tiêu nhỏ cho từng tuần thay vì một kế hoạch lớn.",
    giac_ngu: "Bạn ngủ khá dễ khi lòng nhẹ, nhưng khi có chuyện chưa nói ra thì giấc ngủ nông và hay mơ. **Thiên Đồng** cũng dễ ngủ bù quá nhiều vào cuối tuần làm lệch nhịp. Hãy giữ giờ thức dậy cố định, tránh ăn khuya, bớt uống nước sát giờ ngủ, và viết vài dòng xả lòng trước khi tắt đèn.",

    phuc_duc: {
      sang: "**Thiên Đồng** sáng ở cung Phúc Đức là một cái nền đẹp: dòng họ có người hiền, bạn được hưởng phúc ông bà và tuổi thọ khá. Tâm bạn dễ an, gặp chuyện thường có lối thoát. Dẫu vậy, phúc dày cũng cần được bồi thêm bằng những việc tử tế đều đặn.",
      ham: "**Thiên Đồng** hãm ở cung Phúc Đức cho thấy phúc nhà không dày sẵn, họ hàng có thể ly tán hoặc ít nương tựa được nhau. Bạn phải tự gây phúc bằng sức mình. Tuy vậy, càng làm việc thiện, càng giữ lòng an, phúc càng bồi đắp rõ theo năm tháng."
    },
    phu_mau: {
      sang: "**Thiên Đồng** sáng ở cung Phụ Mẫu thường cho cha mẹ hiền lành, dễ tính, nếp nhà không quá khắt khe. Bạn lớn lên với nhiều yêu thương, ít bị áp đặt. Mặt trái là đôi khi thiếu người dạy kỷ luật từ sớm, nên bạn phải tự học điều ấy về sau.",
      ham: "**Thiên Đồng** hãm ở cung Phụ Mẫu có thể cho thấy cha mẹ vất vả, hay đổi nơi làm ăn, hoặc bạn sớm xa nhà. Tình thương vẫn có, chỉ là không phải lúc nào cũng nói ra. Hãy chủ động gần gũi, vì càng về sau mối quan hệ càng dễ hàn gắn."
    },
    huynh_de: {
      sang: "**Thiên Đồng** sáng ở cung Huynh Đệ cho anh chị em hòa thuận, vui vẻ, có thể giúp nhau lúc khó. Không khí giữa anh em thường nhẹ nhàng, ít tranh giành. Dẫu vậy, mỗi người một hướng, nên cần có người chủ động giữ liên lạc.",
      ham: "**Thiên Đồng** hãm ở cung Huynh Đệ thường cho thấy anh chị em ít, hoặc mỗi người một phương, khó tựa được vào nhau. Có thể có những hiểu lầm nhỏ kéo dài. Tuy vậy, tình thân vẫn ấm lên được nếu bạn là người mở lời trước."
    },
    tu_tuc: {
      sang: "**Thiên Đồng** sáng ở cung Tử Tức thường cho con cái hiền, vui vẻ, dễ nuôi và gần gũi cha mẹ. Tổ ấm của bạn có nhiều tiếng cười. Điều cần giữ là đừng chiều quá; hãy dạy con biết tự lập từ những việc nhỏ.",
      ham: "**Thiên Đồng** hãm ở cung Tử Tức có thể khiến chuyện con cái đến muộn hoặc cần nhiều công chăm sóc hơn. Con dễ nhạy cảm, hay đổi sở thích. Tuy vậy, sự kiên nhẫn và một nhịp sinh hoạt ổn định trong nhà sẽ giúp con vững vàng dần."
    },
    dien_trach: {
      sang: "**Thiên Đồng** sáng ở cung Điền Trạch thường báo hiệu nhà cửa tự tay tạo dựng, đi từ nhỏ đến lớn, nơi ở thoáng đãng, gần nước hoặc cây xanh. Bạn biết làm cho chỗ ở ấm cúng. Hãy mua nhà vì nhu cầu sống trước, vì đầu tư sau.",
      ham: "**Thiên Đồng** hãm ở cung Điền Trạch hay đi kèm việc đổi chỗ ở nhiều lần, thuê nhà lâu, hoặc mua bán nhà đất phải làm đi làm lại. Dẫu vậy, đây vẫn là thế tay trắng dựng nhà. Hãy kiểm tra kỹ giấy tờ và đừng mua vội khi tài chính chưa vững."
    },
    no_boc: {
      sang: "**Thiên Đồng** sáng ở cung Nô Bộc cho bạn bè đông, đồng nghiệp dễ chịu, người dưới quý mến. Bạn hay được giúp từ những người không ngờ tới. Dẫu vậy, nhiều bạn vui chưa chắc nhiều bạn tin, nên hãy chọn vài người để gửi gắm chuyện lớn.",
      ham: "**Thiên Đồng** hãm ở cung Nô Bộc khiến các mối quan hệ dễ đến dễ đi: bạn bè đông lúc thuận, vắng lúc khó. Đôi khi bạn bị nhờ vả quá sức. Hãy giữ ranh giới rõ ràng, và đánh giá người qua việc làm hơn là qua lời nói."
    },
    thien_di: {
      sang: "**Thiên Đồng** sáng ở cung Thiên Di cho thấy ra ngoài bạn được lòng người, đi xa hay gặp người giúp, có duyên với du lịch và công tác. Người ngoài nhìn bạn như người dễ gần, đáng tin. Hãy tận dụng các chuyến đi để mở rộng quan hệ.",
      ham: "**Thiên Đồng** hãm ở cung Thiên Di thường đi kèm bôn ba, đổi chỗ làm ăn nhiều, ra ngoài phải tự lo nhiều hơn là được giúp. Dẫu vậy, đi nhiều cũng là học nhiều. Hãy chuẩn bị kỹ trước mỗi chuyến đi và luôn giữ một chốn để về."
    },

    dai_van: {
      sang: "Một chặng mười năm đi vào cung có **Thiên Đồng** sáng giống quãng xuống dốc thoai thoải sau khi leo núi: nhẹ chân hơn, có thời gian ngắm cảnh. Đây thường là đại vận của sự ổn định: gia đình êm ấm, công việc đều tay, sức khỏe hồi lại, nhiều cơ hội đến qua các mối quan hệ. Phúc tinh trong vận giúp các rắc rối được hóa giải dễ hơn. Tuy vậy, chính sự dễ chịu ấy dễ khiến bạn trì hoãn những bước tiến lớn. Hãy dùng mười năm này để vun nền: học thêm một kỹ năng, tích lũy tài sản, chăm sức khỏe, và đặt hai ba mục tiêu cụ thể cho cuối chặng để khỏi trôi.",
      ham: "Một chặng mười năm đi vào cung có **Thiên Đồng** hãm thường giống mùa mưa dầm: không bão lớn, nhưng ẩm ướt, chậm chạp, nhiều đổi thay nhỏ khiến người ta mỏi. Đại vận này hay có đổi việc, đổi chỗ ở, các mối quan hệ lỏng ra rồi kết lại, và tâm trạng lên xuống thất thường. Dẫu vậy, phúc tinh không bỏ bạn: rắc rối thường có lối ra nếu bạn không buông xuôi. Đây là chặng hợp để học lại, chuyển nghề có kế hoạch, sắp xếp lại tài chính và cắt bớt những thói quen làm hao sức. Hãy chọn ít việc hơn nhưng làm đến cùng; chặng sau sẽ nhẹ hơn nhiều."
    },

    luu_nien: "Năm tiểu hạn rơi vào cung {cung} có **Thiên Đồng** thường là năm của những thay đổi nhẹ: đổi việc, đổi nhà, đi xa, gặp người mới. Nếu sao sáng, đó là năm dễ thở, có tin vui về gia đình hoặc được quý nhân giúp. Nếu sao hãm, năm có nhiều việc vụn vặt, tâm trạng dễ chùng xuống. Dù thế nào, hãy dùng năm này để nghỉ ngơi có chủ đích, sửa sang chỗ ở và chăm sóc các mối quan hệ thân.",

    moc: {
      menh: "Bạn không thiếu phúc; bạn chỉ cần một lý do đủ lớn để không ngồi yên mãi trong sự dễ chịu.",
      quan: "Đường nghề của bạn không phải một mũi tên thẳng, mà là dòng nước lượn qua nhiều khúc rồi vẫn ra tới biển.",
      tai: "Tiền của bạn không đến như thác đổ, mà như mạch nước ngầm: chậm, nhưng hiếm khi cạn.",
      phu_the: "Hôn nhân của bạn không cần thêm lửa, mà cần những lời thật lòng được nói ra đúng lúc.",
      tat_ach: "Cơ thể bạn ít khi gục vì một cú va mạnh, mà vì những điều nhỏ tích lại không ai để ý.",
      dai_van: "Chặng này không đòi bạn chạy nhanh hơn, mà đòi bạn đừng đứng yên quá lâu ở chỗ êm."
    }
  };

  /* ================================================================
   * LIÊM TRINH — tù tinh, thứ đào hoa, hành Hỏa
   * ================================================================ */
  ND.chinhTinh.liem_trinh = {
    ten: "Liêm Trinh",
    hanh: "Hỏa",
    bieuTuong: "thanh kiếm trong vỏ, ngọn đèn đỏ ở trạm gác, lửa giữ trong lò gạch",
    tuKhoa: ["liêm chính", "kỷ luật", "tù tinh", "thứ đào hoa", "nguyên tắc"],

    nghia: "Trong Tử Vi, **Liêm Trinh** vốn là sao Bắc Đẩu thuộc hành Hỏa, hóa khí thành Tù nên còn gọi là **tù tinh**, đồng thời là **thứ đào hoa**, chỉ sau Tham Lang về sức hút. Chữ “Liêm” là trong sạch, chữ “Trinh” là ngay thẳng, giữ tiết. Sao này chủ về nguyên tắc, kỷ luật, lòng tự trọng, quyền hành gắn với luật lệ, và một ngọn lửa âm ỉ bên trong. Khi sáng, Liêm Trinh là người giữ cửa liêm chính; khi hãm hoặc gặp sát tinh, nó dễ thành sự bó buộc, cố chấp hay vướng víu giấy tờ, kiện tụng. Tuy vậy, chữ “Tù” không phải bản án mà là lời nhắc: lửa phải có lò mới thành việc. Đọc sao này, hãy xem nguyên tắc của bạn đang giữ bạn hay nhốt bạn.",

    menh_uu: {
      sang: "Trong một nhóm người, luôn có một người mà ai cũng biết: đã hứa thì sẽ làm. **Liêm Trinh** {sang} thủ Mệnh cho bạn chính sự đáng tin ấy. Bạn có nguyên tắc rõ, dám nói điều đúng ngay cả khi không dễ nghe, và giữ kỷ luật với bản thân lâu hơn phần đông. Bạn có óc tổ chức, biết đặt luật chơi và đưa mọi thứ vào nề nếp. Sức hút của bạn không ồn ào mà sâu: người ta bị cuốn vào sự tự tin và khí chất đứng đắn của bạn. Điểm sáng là bạn chịu được áp lực trách nhiệm, càng khó càng tỉnh. Hãy đặt mình vào nơi cần một người giữ chuẩn mực, nơi sự nghiêm túc của bạn được trả công xứng đáng.",
      ham: "Có loại thép phải qua lửa nhiều lần mới cứng. Khi **Liêm Trinh** hãm địa thủ Mệnh, đời bạn hay có những lần bị thử thách bởi hoàn cảnh, luật lệ hay chính cái tôi của mình, và mỗi lần như thế lại tôi bạn sắc hơn. Bạn gan lì, chịu đựng giỏi, không dễ bỏ cuộc và rất nhạy với chuyện công bằng. Bạn đọc được động cơ của người khác nhanh, nhận ra khi ai đó đang giở trò. Sức hút của bạn mang chút bí ẩn, khiến người ta tò mò. Điểm mạnh này phát huy tốt nhất khi có một khuôn khổ để dồn sức vào, như một nghề có kỷ luật, một môn thể thao, hay một mục tiêu dài hạn đủ thách thức."
    },

    menh_khuat: {
      sang: "Một thanh kiếm sắc cũng dễ làm đứt tay người cầm. Mặt trái của **Liêm Trinh** sáng là sự cứng: bạn đặt chuẩn cao cho mình và vô thức đòi người khác cũng phải như thế. Khi ai đó làm sai, bạn khó tha thứ, khó quên, và có thể lạnh lùng đến mức người thân thấy xa. Bạn giữ cảm xúc như giữ lửa trong lò: ngoài mặt bình thản, bên trong đã nóng từ lâu. Dẫu vậy, đó không phải tính ác mà là nỗi sợ mất kiểm soát. Hãy tập phân biệt nguyên tắc cốt lõi với thói quen cá nhân; chỉ giữ chặt điều trước, còn điều sau thì cho phép người khác làm khác bạn.",
      ham: "Lửa không có lò thì dễ cháy lan. **Liêm Trinh** hãm địa khiến cảm xúc và cái tôi của bạn đôi khi vượt khỏi tầm kiểm soát: nóng nảy, nói lời khó rút lại, hoặc cố chấp đến cùng chỉ để không thua. Bạn dễ bị cuốn vào những cuộc tranh chấp, những mối quan hệ phức tạp, hoặc những việc nằm sát ranh giới luật lệ. Khi thấy bất công, bạn có thể phản ứng mạnh hơn mức cần. Tuy vậy, mặt khuất này rèn được thành bản lĩnh. Hãy đặt cho mình vài luật bất di bất dịch: không ký giấy tờ khi đang giận, không nhận việc mờ ám dù lợi lớn, và luôn đọc kỹ hợp đồng trước khi cam kết."
    },

    nang_khieu: {
      sang: "Bạn có năng khiếu tổ chức và giữ kỷ cương: lập quy trình, phân việc, kiểm tra, đánh giá. **Liêm Trinh** sáng còn cho khả năng đọc hiểu luật lệ, văn bản, và nhận ra kẽ hở người khác bỏ sót. Bạn cũng thường có khiếu kỹ thuật, nhất là những thứ cần chính xác như điện, máy móc, công nghệ. Một tài lẻ ít người biết là sức hút khi đứng trước đám đông. Hãy rèn thêm kỹ năng diễn đạt để năng lực của bạn được nhìn thấy rõ.",
      ham: "Năng khiếu của bạn nằm ở sự nhạy bén với rủi ro và với con người: bạn đánh hơi được chuyện không ổn trước người khác. **Liêm Trinh** hãm cũng cho đôi tay khéo và sức bền tốt, hợp với kỹ thuật, sửa chữa, thể thao, võ thuật. Bạn có thể có khiếu nghệ thuật mang màu sắc mạnh như âm nhạc, hội họa, thiết kế. Hãy chọn một môn đòi kỷ luật để luyện; nó sẽ là cái lò giữ lửa cho bạn."
    },

    chi_huong: {
      sang: "Điều bạn thật sự muốn là được tôn trọng: được công nhận về năng lực, được trao quyền tương xứng với trách nhiệm, và được sống ngay thẳng mà không phải cúi đầu. **Liêm Trinh** sáng có tham vọng về vị thế, nhưng là vị thế đi kèm danh dự. Tuy vậy, bạn cũng cần một chỗ để cởi giáp. Hãy giữ cho mình vài mối quan hệ nơi bạn không phải làm người giữ luật.",
      ham: "Sâu bên trong, bạn khao khát chứng minh: chứng minh mình không như người khác nghĩ, chứng minh mình đủ sức đứng một mình. **Liêm Trinh** hãm khiến khát vọng ấy mạnh mẽ nhưng dễ đi lệch nếu lấy hơn thua làm thước đo. Dẫu vậy, khi hướng vào nghề và vào giá trị đúng, nó là động cơ rất tốt. Hãy tự hỏi mình muốn được nể vì điều gì, rồi đi thẳng vào điều đó."
    },

    ngoai_hinh: {
      sang: "**Liêm Trinh** sáng thường cho dáng người cân đối, xương chắc, gương mặt có góc cạnh, lông mày rõ và ánh mắt sắc. Thần thái nghiêm, đứng đắn, khiến người lạ hơi dè dặt lúc đầu. Khi cười, bạn lại có sức hút bất ngờ, ấm hơn hẳn vẻ ngoài.",
      ham: "**Liêm Trinh** hãm hay cho nét mặt cương, mắt lộ thần, da dễ sạm hoặc có dấu vết nhỏ như sẹo, nốt ruồi. Dáng đi nhanh, cử chỉ dứt khoát. Bạn có vẻ bí ẩn, khó đoán, vừa thu hút vừa khiến người ta muốn giữ khoảng cách."
    },

    cam_xuc: {
      sang: "Khi áp lực đến, bạn siết chặt kiểm soát: lập kế hoạch kỹ hơn, làm nhiều hơn, nói ít hơn. **Liêm Trinh** sáng giúp bạn giữ bình tĩnh bên ngoài, nhưng bên trong căng như dây cung. Lâu ngày, sự căng ấy dồn lên đầu và tim, sinh mất ngủ, nhức đầu, hồi hộp. Tuy vậy, bạn hồi lại rất nhanh khi được vận động thể chất. Hãy coi vận động là van xả bắt buộc, không phải việc chỉ làm khi rảnh.",
      ham: "Khi mệt hoặc bị dồn ép, bạn dễ bùng lên: lời nói gắt, quyết định vội, đôi khi cắt đứt một mối quan hệ chỉ trong một buổi tối. **Liêm Trinh** hãm làm cơn nóng đến nhanh và rút chậm, để lại cảm giác ân hận. Dẫu vậy, bạn hoàn toàn học được cách hạ nhiệt. Hãy luyện thói quen tạm rời khỏi cuộc tranh cãi mười phút, hít thở sâu, uống một cốc nước, rồi mới quay lại nói tiếp."
    },

    than_cu: "Khi **Liêm Trinh** đóng ở cung Thân, nửa đời sau của bạn dồn vào việc xác lập vị thế và giữ danh dự. Càng lớn tuổi, bạn càng coi trọng nguyên tắc, càng muốn giữ một vai trò có tiếng nói trong tổ chức, gia đình hay cộng đồng. Thời trẻ có thể nhiều va chạm, nhưng chính những va chạm ấy rèn cho bạn sự chín chắn. Tuy vậy, hãy để ý tim mạch và huyết áp sau tuổi bốn mươi, và học cách mềm hơn với người thân.",

    quan: {
      sang: "Hãy hình dung một trạm gác mà người qua lại đều yên tâm vì biết có người tỉnh táo canh giữ. **Liêm Trinh** sáng ở cung Quan Lộc thường đặt bạn vào vai trò tương tự: người giữ chuẩn, người kiểm soát, người thực thi. Bạn hợp với môi trường có luật lệ, cấp bậc và kỷ luật rõ ràng như cơ quan nhà nước, lực lượng vũ trang, pháp lý, kiểm toán, hay kỹ thuật đòi độ chính xác cao. Bạn thăng tiến nhờ sự đáng tin và năng lực xử lý việc khó. Dẫu vậy, sự cứng rắn dễ khiến bạn va với cấp trên hoặc cộng sự. Hãy học cách thuyết phục thay vì chỉ cần đúng, và chọn những trận thật sự đáng chiến.",
      ham: "Có những con đường nghề cắm đầy biển báo, chỉ cần lờ đi một cái là phải trả giá. **Liêm Trinh** hãm ở cung Quan Lộc thường cho đường công danh nhiều sóng: va chạm với cấp trên, thị phi nơi làm việc, hoặc vướng rắc rối giấy tờ, kỷ luật, pháp lý. Bạn có năng lực nhưng dễ bị hiểu sai vì cách nói thẳng hoặc vì đứng nhầm phía. Tuy vậy, khi chọn đúng môi trường có quy tắc minh bạch, bạn lại phát huy rất mạnh. Điều cần giữ là lưu giấy tờ cẩn thận, minh bạch mọi khoản tiền qua tay, và không nhận việc mà bạn không muốn ai biết. Một nghề kỹ thuật có tay nghề cao là chỗ dựa an toàn nhất."
    },

    phong_cach_lam: {
      sang: "Bạn làm việc có hệ thống: rõ mục tiêu, rõ quy trình, rõ người chịu trách nhiệm. **Liêm Trinh** sáng không chịu được sự cẩu thả và ghét những cuộc họp không ra kết luận. Bạn là người dám nhận trách nhiệm cuối cùng. Điều cần bổ sung là sự linh hoạt; hãy chừa khoảng cho người khác thử cách làm khác, miễn là ra đúng kết quả.",
      ham: "Bạn làm việc bằng cường độ: dồn sức rất mạnh trong thời gian ngắn, rồi kiệt và cáu. **Liêm Trinh** hãm khiến bạn dễ ôm hết việc vì không tin người khác làm đủ tốt. Dẫu vậy, khi có khuôn khổ rõ, bạn đi rất bền. Hãy chia công việc thành từng phần nhỏ, giao rõ cho người khác, và đặt giờ nghỉ cố định như một điều luật."
    },

    lam_chu: "**Liêm Trinh** hợp với vai trò quản lý trong một tổ chức có luật lệ hơn là tự dựng cơ nghiệp kiểu tự do. Bạn giỏi nhất khi có một hệ thống để vận hành và giữ cho đúng chuẩn. Nếu làm chủ, hãy chọn lĩnh vực có quy trình chặt như dịch vụ kỹ thuật, an ninh, tư vấn pháp lý, sản xuất. Tuy vậy, bạn cần một cộng sự mềm mỏng lo phần đối ngoại, và mọi thỏa thuận đều phải được viết thành văn bản.",

    nghe_hop: [
      "chuyên viên pháp chế doanh nghiệp",
      "kiểm toán nội bộ",
      "thanh tra, giám sát tuân thủ",
      "sĩ quan quân đội, công an",
      "kỹ sư điện, điện tử",
      "kỹ sư vận hành hệ thống",
      "chuyên viên an ninh mạng",
      "quản đốc, quản lý sản xuất",
      "chuyên viên quản lý chất lượng",
      "luật sư tranh tụng",
      "huấn luyện viên thể thao, võ thuật",
      "chuyên viên quản trị rủi ro"
    ],
    nghe_tranh: [
      "mua bán hàng không rõ nguồn gốc",
      "môi trường xem nhẹ quy tắc, làm ăn ẩu",
      "công việc phải chiều lòng vô điều kiện",
      "vị trí giữ tiền mà thiếu kiểm soát chéo",
      "nghề giải trí về đêm nhiều cám dỗ"
    ],

    tai: {
      sang: "Tiền của bạn giống một kho có khóa chắc: vào bằng cửa chính, ghi sổ rõ ràng. **Liêm Trinh** sáng ở cung Tài Bạch thường cho tài lộc đến từ chuyên môn, chức vụ và sự tín nhiệm, tăng đều theo vị trí bạn nắm giữ. Bạn kiếm tiền có nguyên tắc, không thích những khoản mập mờ, và giữ tiền khá tốt nhờ tính kỷ luật. Tuy vậy, Liêm Trinh vẫn là sao Hỏa: khi nóng lên, bạn có thể chi một khoản lớn để chứng minh hoặc để giữ thể diện. Hãy viết kế hoạch tài chính ra giấy, đặt luật chờ một tuần cho mọi khoản chi lớn, và gắn thu nhập với việc nâng chuyên môn, vì đó là cửa tiền bền nhất của bạn.",
      ham: "Có những đồng tiền phải đi qua nhiều trạm kiểm soát mới về đến túi. **Liêm Trinh** hãm ở cung Tài Bạch thường cho thấy tiền bạc dễ dính đến giấy tờ, tranh chấp, hợp đồng, hoặc bị kẹt vì những thỏa thuận miệng không rõ ràng. Có giai đoạn bạn kiếm khá nhưng hao vì phạt, vì kiện, vì người khác nuốt lời. Dẫu vậy, đây không phải thế nghèo mà là thế phải làm tiền cho sạch. Hãy làm đúng nghĩa vụ thuế, lưu chứng từ, ký hợp đồng cho mọi giao dịch lớn, và tránh xa những món lời nhanh nằm sát lằn ranh luật lệ. Làm đúng từ đầu, bạn sẽ giữ được nhiều hơn người kiếm gấp đôi."
    },

    tien_vao: {
      sang: "Tiền vào chủ yếu qua lương, phụ cấp chức vụ, phí dịch vụ chuyên môn và các hợp đồng dài hạn. **Liêm Trinh** sáng giúp bạn được tin giao việc lớn, và tiền theo đó mà đến. Bạn cũng có thể có nguồn thu từ kỹ thuật, công nghệ, an ninh. Hãy đầu tư vào chứng chỉ, bằng cấp và uy tín cá nhân; ở bạn, uy tín chuyển thành tiền rất rõ.",
      ham: "Tiền vào thường phải qua cạnh tranh, qua những lần giành giật hoặc đàm phán căng. **Liêm Trinh** hãm cho bạn sức chịu áp lực tốt nên vẫn kiếm được, nhưng hay kèm phiền phức. Tuy vậy, khi có được một tay nghề chắc, thu nhập ổn hơn hẳn. Hãy ưu tiên nguồn thu minh bạch, có hợp đồng, dù ít hơn một chút."
    },

    tien_ra: {
      sang: "Tiền rời đi qua cửa thể diện và cửa chất lượng: bạn ít mua nhiều, nhưng đã mua thì mua thứ tốt, và sẵn lòng chi cho những gì khẳng định vị thế. **Liêm Trinh** sáng cũng hay chi cho việc học và thiết bị chuyên môn. Dẫu vậy, đôi khi bạn chi lớn chỉ để không thua kém ai. Trước mỗi khoản lớn, hãy hỏi mình: mua vì cần, hay vì muốn người khác thấy.",
      ham: "Cửa tiền ra đáng ngại nhất là các rắc rối: tiền phạt, kiện tụng, đền bù, sửa chữa sau va chạm, hoặc những khoản chi trong lúc nóng giận. **Liêm Trinh** hãm cũng hay kéo theo chi phí cho những mối quan hệ phức tạp. Tuy vậy, phần lớn khoản hao này phòng được. Hãy mua bảo hiểm phù hợp, lái xe cẩn thận, và không giải quyết chuyện tiền khi đang bực."
    },

    mao_hiem: "**Liêm Trinh** có gan, nhưng cái gan của bạn hợp với rủi ro có luật chơi hơn là rủi ro may rủi. Bạn có thể làm tốt những khoản đầu tư cần nghiên cứu kỹ, kỷ luật cắt lỗ và theo dõi chặt chẽ. Tuy vậy, khi cái tôi chen vào, bạn dễ gồng lỗ chỉ vì không muốn nhận mình sai. Hãy viết sẵn điểm dừng trước khi vào, giới hạn rủi ro trong một phần nhỏ tài sản, và tránh hẳn mọi thứ có dấu hiệu mờ ám về pháp lý.",

    phu_the: {
      sang: "Có những người bước vào đời ta như một ngọn đèn đặt giữa phòng: ấm, sáng, nhưng phải đứng đúng chỗ. **Liêm Trinh** sáng ở cung Phu Thê thường vẽ nên người bạn đời có cá tính mạnh, nguyên tắc, có năng lực và sức hút riêng, có thể làm trong môi trường kỷ luật hoặc giữ vị trí quản lý. Người ấy chung thủy, có trách nhiệm, nhưng ít nói lời ngọt. Dẫu vậy, hai cái tôi đặt cạnh nhau dễ biến thành cuộc giành phần đúng. Hôn nhân của bạn bền khi mỗi người có một vùng riêng được tôn trọng. Hãy chia rõ việc nhà, việc tiền, và giữ thói quen làm lành trước khi đi ngủ.",
      ham: "Có những mối tình như lửa bén rơm: cháy nhanh, sáng rực, rồi để lại tro. **Liêm Trinh** hãm ở cung Phu Thê, mang theo nét thứ đào hoa, thường cho duyên đến mạnh mẽ nhưng nhiều sóng gió. Người bạn đời có thể nóng tính, đa nghi, hoặc mang theo một hoàn cảnh phức tạp. Bạn dễ gặp người hợp tình mà chưa hợp đời, hoặc vướng vào mối quan hệ khó công khai. Tuy vậy, sóng gió không có nghĩa là không bền. Người xưa hay khuyên trường hợp này nên lập gia đình muộn, khi đã biết rõ mình cần gì. Hãy tìm hiểu kỹ quá khứ của người kia, rõ ràng về tài sản, và đừng quyết định cưới khi đang giận một ai khác."
    },

    trong_tinh_cam: "Trong một mối quan hệ, bạn yêu sâu nhưng biểu lộ ít; tình cảm của bạn hiện ra qua việc làm, qua sự bảo vệ và giữ lời. **Liêm Trinh** thủ Mệnh mang nét đào hoa nên bạn có sức hút, nhưng bạn chọn rất kỹ. Tuy vậy, bạn hay ghen ngầm và giữ lòng tự trọng quá cao để thừa nhận mình bị tổn thương. Hãy tập nói thẳng nhu cầu cảm xúc bằng câu ngắn, như “mình đang buồn” hay “mình cần người ở cạnh lúc này”, thay vì im lặng chờ người kia đoán.",

    hon_nhan_thu_thach: {
      sang: "Thử thách của bạn là cuộc giằng co quyền kiểm soát: ai quyết, ai đúng, ai phải nhường. **Liêm Trinh** sáng khiến bạn quen làm người giữ luật, nên đôi khi mang luật ấy về nhà. Dẫu vậy, nền tảng chung thủy của bạn rất chắc. Hãy để người kia có tiếng nói thật trong những việc lớn, và nhớ rằng thắng một cuộc tranh luận không đáng bằng giữ được một bữa cơm vui.",
      ham: "Thử thách lớn là ghen tuông, nghi ngờ và những cơn nóng làm tổn thương nhau. **Liêm Trinh** hãm còn hay kéo theo người thứ ba hoặc chuyện quá khứ chưa khép lại. Tuy vậy, sự thẳng thắn cứu được nhiều điều. Hãy thỏa thuận sớm về ranh giới trong các mối quan hệ khác giới, minh bạch tài chính chung, và tìm người tư vấn khi hai bên cứ lặp lại cùng một vòng cãi vã."
    },

    tat_ach: {
      sang: "Cơ thể bạn như một lò sưởi tốt: giữ nhiệt đều thì ấm cả nhà, đốt quá lửa thì nứt lò. **Liêm Trinh** thuộc hành Hỏa, nên ở cung Tật Ách sao thường nghiêng về tim mạch, huyết áp, tuần hoàn, mắt và ruột non; người xưa còn cho Liêm Trinh chủ về huyết. Khi sáng, sao cho thể lực tốt, sức bền cao, ít bệnh vặt. Tuy vậy, kiểu sống căng, ít nghỉ và hay nén giận dễ đẩy huyết áp lên, sinh nhức đầu, mất ngủ, nóng trong người. Hãy đo huyết áp đều, khám tim mạch và mắt định kỳ, bớt đồ cay nóng, và để vận động thành cái van xả mỗi ngày. Đọc như xu hướng, không phải lời chẩn đoán.",
      ham: "Lửa cháy ở nơi không có lò thì dễ để lại vết. **Liêm Trinh** hãm ở cung Tật Ách thường nghiêng về những vấn đề nóng và đến đột ngột: huyết áp thất thường, tim đập nhanh, viêm nhiễm, mắt mỏi đỏ, rối loạn ở ruột non, cùng các vết thương do va chạm, dao kéo, bỏng. Người xưa còn lưu ý sao này gắn với huyết, nên các chỉ số máu cần được theo dõi. Dẫu vậy, đây là xu hướng để phòng, không phải lời phán. Hãy khám định kỳ tim mạch, mỡ máu, công thức máu; cẩn trọng khi dùng đồ sắc và khi lái xe; tránh rượu bia và những đêm thức trắng liên tiếp."
    },
    tang: ["tim", "huyết áp", "mạch máu", "mắt", "ruột non"],

    an_uong: "Cơ địa **Liêm Trinh** dễ nóng trong, nên bạn hợp với thực phẩm thanh mát: rau xanh, trái cây mọng nước, đậu, cá, ngũ cốc nguyên hạt. Hãy bớt đồ cay, đồ nướng cháy, cà phê đặc và rượu mạnh. Bữa tối nhẹ và sớm giúp tim và giấc ngủ dễ chịu hơn.",
    van_dong: "Bạn hợp với những môn có cường độ và kỷ luật: chạy bộ, bơi, võ thuật, tập tạ theo lịch rõ ràng. **Liêm Trinh** cần chỗ đốt lửa, nên vận động mạnh giúp xả căng thẳng rất tốt. Dẫu vậy, hãy khởi động kỹ, tránh tập quá sức khi đang giận, và theo dõi nhịp tim khi tập nặng.",
    giac_ngu: "Bạn dễ khó ngủ khi đầu còn xử lý việc, hoặc ngủ được nhưng tỉnh giấc giữa đêm. **Liêm Trinh** làm bộ não khó tắt. Hãy ngừng làm việc ít nhất một tiếng trước giờ ngủ, giữ phòng tối và mát, tránh màn hình, và viết ra ba việc của ngày mai để đầu không phải nhớ.",

    phuc_duc: {
      sang: "**Liêm Trinh** sáng ở cung Phúc Đức cho thấy dòng họ có nề nếp, có người làm việc nghiêm túc, giữ được danh dự. Phúc của bạn đến từ sự ngay thẳng của người đi trước. Hãy giữ gìn tiếng tốt ấy, vì đó là vốn bạn mang theo suốt đời.",
      ham: "**Liêm Trinh** hãm ở cung Phúc Đức có thể cho thấy dòng họ từng trải qua tranh chấp, ly tán hoặc còn gánh nặng chưa giải. Phúc phải tự gây dựng. Tuy vậy, sống ngay thẳng và giữ hòa khí trong họ hàng là cách chuyển dần cái nền này."
    },
    phu_mau: {
      sang: "**Liêm Trinh** sáng ở cung Phụ Mẫu thường cho cha mẹ nghiêm khắc, có nguyên tắc, có thể làm việc trong môi trường kỷ luật. Bạn được dạy nề nếp từ sớm. Dẫu vậy, tình cảm trong nhà ít được nói ra, nên bạn cần chủ động bày tỏ trước.",
      ham: "**Liêm Trinh** hãm ở cung Phụ Mẫu có thể báo hiệu cha mẹ khắc khẩu với bạn, không khí gia đình căng, hoặc sớm xa cách. Tuy vậy, khoảng cách ấy không cố định. Khi bạn trưởng thành, một cuộc nói chuyện thẳng thắn có thể hàn lại nhiều điều."
    },
    huynh_de: {
      sang: "**Liêm Trinh** sáng ở cung Huynh Đệ cho anh chị em có năng lực, có cá tính, mỗi người đều tự lập được. Quan hệ không quá thân nhưng tôn trọng nhau. Hãy giữ sự minh bạch trong mọi chuyện tiền bạc chung để tình thân được bền.",
      ham: "**Liêm Trinh** hãm ở cung Huynh Đệ dễ có bất hòa giữa anh chị em, nhất là quanh chuyện tài sản, thừa kế. Dẫu vậy, những bất đồng này giải được nếu có giấy tờ rõ ràng và có một người đứng giữa công tâm."
    },
    tu_tuc: {
      sang: "**Liêm Trinh** sáng ở cung Tử Tức cho con cái thông minh, có cá tính, sớm tự lập và có chí. Bạn sẽ là kiểu cha mẹ đặt chuẩn mực rõ ràng. Tuy vậy, hãy cân kỷ luật với lời khen để con không chỉ nể mà còn thương.",
      ham: "**Liêm Trinh** hãm ở cung Tử Tức có thể khiến chuyện con cái đến muộn, ít con, hoặc con bướng bỉnh, khó dạy lúc nhỏ. Dẫu vậy, đứa trẻ cứng đầu thường lớn lên bản lĩnh. Hãy dạy bằng gương và sự kiên nhẫn hơn là bằng quát mắng."
    },
    dien_trach: {
      sang: "**Liêm Trinh** sáng ở cung Điền Trạch cho thấy bạn tạo dựng nhà cửa bằng sức mình, mua bán nhà đất có tính toán và giấy tờ chuẩn chỉnh. Nhà bạn thường gọn gàng, nề nếp. Hãy chọn tài sản có pháp lý rõ ràng; đó là thế mạnh của bạn.",
      ham: "**Liêm Trinh** hãm ở cung Điền Trạch hay đi kèm tranh chấp nhà đất, giấy tờ chưa hoàn chỉnh, hoặc nhà cửa phải sửa chữa nhiều. Tuy vậy, cẩn thận là đủ phòng. Hãy kiểm tra pháp lý kỹ, nhờ luật sư khi giao dịch lớn, và chú ý an toàn điện, lửa trong nhà."
    },
    no_boc: {
      sang: "**Liêm Trinh** sáng ở cung Nô Bộc cho đồng nghiệp, cấp dưới nghiêm túc, có năng lực, biết giữ kỷ luật. Bạn dẫn dắt đội nhóm bằng chuẩn mực. Dẫu vậy, hãy khen nhiều hơn một chút để người ta không chỉ nể mà còn muốn ở lại.",
      ham: "**Liêm Trinh** hãm ở cung Nô Bộc dễ gặp bạn bè, cộng sự không giữ lời, hoặc người dưới quyền gây phiền phức. Tuy vậy, chọn người kỹ là phòng được. Hãy viết rõ trách nhiệm, kiểm tra chéo, và đừng giao toàn quyền tiền bạc cho một ai."
    },
    thien_di: {
      sang: "**Liêm Trinh** sáng ở cung Thiên Di cho thấy ra ngoài bạn có uy tín, được nể trọng, dễ được giao vai trò điều phối. Người ngoài thấy bạn đáng tin và có khí chất. Hãy dùng danh tiếng ấy làm cửa mở cho những việc lớn hơn.",
      ham: "**Liêm Trinh** hãm ở cung Thiên Di nhắc bạn cẩn trọng khi ra ngoài: va chạm giao thông, tranh cãi với người lạ, rắc rối giấy tờ ở nơi xa. Dẫu vậy, đi xa vẫn mở ra cơ hội. Hãy mang đủ giấy tờ, lái xe chậm và biết nhường khi cần."
    },

    dai_van: {
      sang: "Một chặng mười năm đi vào cung có **Liêm Trinh** sáng giống quãng thời gian một người được trao chìa khóa cả tòa nhà: quyền tăng, trách nhiệm cũng tăng. Đây thường là đại vận của sự xác lập vị thế: thăng chức, có tiếng nói, nhận việc quản lý hoặc đi sâu vào chuyên môn. Kỷ luật bạn rèn được trong chặng này sẽ theo bạn rất lâu. Tuy vậy, Liêm Trinh vẫn là sao Hỏa: dễ va chạm với người ngang hàng, dễ gánh quá tải, và tim mạch cần được để ý. Hãy dùng mười năm ấy để xây hệ thống chứ không chỉ xây danh tiếng, và dành thời gian cho gia đình, nơi không ai cần bạn làm người giữ luật.",
      ham: "Một chặng mười năm đi vào cung có **Liêm Trinh** hãm thường giống đoạn đường qua vùng nhiều trạm kiểm tra: vẫn đi được, nhưng phải dừng lại trình giấy liên tục. Đại vận này hay có va chạm trong công việc, chuyện pháp lý, giấy tờ, tranh chấp tài sản, hoặc những mối quan hệ tình cảm rối rắm. Sức khỏe cần chú ý huyết áp, tim, mắt và các va chạm. Dẫu vậy, chặng khó lại là chặng tôi luyện bản lĩnh rõ nhất. Hãy làm mọi việc đúng quy trình, có văn bản, chọn sự minh bạch dù chậm hơn, và giữ bình tĩnh khi bị khiêu khích. Qua được mười năm này, bạn sẽ có một nền móng cứng hơn nhiều người."
    },

    luu_nien: "Năm tiểu hạn rơi vào cung {cung} có **Liêm Trinh** thường là năm của luật lệ và trách nhiệm: có thể được giao quyền, ký kết, thi cử, hoặc phải xử lý giấy tờ, tranh chấp. Nếu sao sáng, năm này hợp để khẳng định năng lực, nhận chức, hoàn tất thủ tục. Nếu sao hãm, hãy cẩn trọng với hợp đồng, xe cộ và những lời nói lúc nóng. Dù thế nào, hãy giữ chứng từ đầy đủ và kiểm tra tim mạch trong năm.",

    moc: {
      menh: "Nguyên tắc của bạn là tấm khiên, nhưng nếu giữ quá chặt, nó cũng có thể thành bức tường.",
      quan: "Bạn không thăng tiến nhờ khéo chiều lòng, mà nhờ là người ai cũng biết sẽ không làm sai.",
      tai: "Đồng tiền của bạn không cần thật nhiều, chỉ cần thật sạch, vì tiền sạch mới ở lại lâu.",
      phu_the: "Tình của bạn không thiếu lửa, mà cần một cái lò đủ vững để lửa không cháy lan.",
      tat_ach: "Cơ thể bạn không yếu; nó chỉ đang gánh một cơn nóng mà bạn chưa chịu nói ra.",
      dai_van: "Chặng này không thử xem bạn mạnh tới đâu, mà thử xem bạn giữ được mình tới đâu."
    }
  };

  /* ================================================================
   * CẶP CHÍNH TINH ĐỒNG CUNG
   * ================================================================ */

  /* Đồng Âm — chỉ đồng cung ở Tý (cùng sáng) và Ngọ (cùng mờ) */
  ND.capChinhTinh["thien_dong+thai_am"] = {
    ten: "Đồng Âm",
    y: "Hai sao hành Thủy đứng chung một cung, như mặt hồ phản chiếu ánh trăng. **Thiên Đồng** mang phúc và sự hồn nhiên, **Thái Âm** mang sự dịu dàng, chiều sâu cảm xúc và lộc về nhà đất. Bộ Đồng Âm chỉ đồng cung ở Tý và Ngọ. Ở Tý, cả hai cùng sáng, nước trong trăng tỏ, thường cho người thanh tú, nhân hậu, đời sống sung túc, có lộc điền sản. Ở Ngọ, cả hai cùng mờ, tình cảm dễ ủy mị, phải bôn ba và tự lập nhiều hơn. Tuy vậy, dù ở đâu, đây vẫn là bộ sao của lòng tốt và của khả năng khiến người khác thấy mình được chăm sóc.",
    menh: "Bạn mang trong mình hai nhịp nước: một nhịp vui hồn nhiên và một nhịp trầm lặng, sâu lắng. Đồng Âm thủ Mệnh cho tâm hồn nhạy cảm, giàu lòng trắc ẩn, yêu cái đẹp, thích không gian yên tĩnh và những mối quan hệ dịu dàng. Bạn dễ được yêu mến, nhất là bởi người lớn tuổi và phái nữ. Ở Tý, sự mềm ấy là phúc; ở Ngọ, nó dễ thành ủy mị, ngại va chạm và hay buồn vô cớ. Dẫu vậy, khi biết đặt cảm xúc vào việc sáng tạo hay chăm sóc, bạn biến chỗ yếu thành tài sản.",
    quan: "Hợp với nghề có tính chăm sóc, văn hóa, nghệ thuật, giáo dục, tài chính ổn định hoặc bất động sản; nên chọn môi trường ôn hòa hơn là nơi cạnh tranh gay gắt.",
    tai: "Tiền đến đều và có lộc nhà đất, nhưng dễ chi theo cảm xúc và cho người thân; hãy tích lũy bằng tài sản hữu hình.",
    phu_the: "Tình cảm sâu, lãng mạn, dễ rung động; bạn cần một người bạn đời vững vàng để cân lại sự đa cảm của mình."
  };

  /* Đồng Cự — chỉ đồng cung ở Sửu, Mùi; cả hai thường không ở thế sáng */
  ND.capChinhTinh["thien_dong+cu_mon"] = {
    ten: "Đồng Cự",
    y: "Một con suối hiền chảy qua vùng nhiều đá ngầm thì tiếng nước bao giờ cũng lớn hơn. **Thiên Đồng** là phúc tinh ôn hòa, **Cự Môn** là ám tinh chủ về lời nói, lý lẽ và thị phi. Bộ Đồng Cự chỉ đồng cung ở Sửu và Mùi, nơi cả hai thường không ở thế sáng, nên sự hiền hòa của Thiên Đồng bị bóng tối của Cự Môn che bớt. Người có bộ sao này hay phải tự lập sớm, gặp trắc trở lúc đầu, hay lo nghĩ và dễ vướng khẩu thiệt. Tuy vậy, Cự Môn cũng cho óc phản biện sắc và tài ăn nói; khi gặp Hóa Lộc, Hóa Quyền hay Lộc Tồn, lời nói thành nghề nuôi thân.",
    menh: "Bạn có trái tim mềm nhưng cái miệng sắc, và hai thứ ấy không phải lúc nào cũng đồng ý với nhau. Đồng Cự thủ Mệnh cho tính hay suy xét, nhìn ra chỗ chưa ổn, nhưng cũng hay lo âu, bất mãn và dễ bị hiểu lầm vì một lời nói thật không đúng lúc. Thời trẻ thường nhiều chông chênh, càng về sau càng vững nhờ vốn sống. Dẫu vậy, đừng để nỗi lo biến thành lời than. Hãy dùng óc phân tích để giải quyết vấn đề, và học cách nói điều khó bằng một giọng nhẹ.",
    quan: "Hợp với nghề dùng lời nói và lý lẽ như giảng dạy, tư vấn, luật, truyền thông, bán hàng chuyên môn; nên tránh môi trường nhiều thị phi, bè phái.",
    tai: "Tiền đến chậm, lúc đầu vất vả, về sau khá dần; hãy cẩn thận các khoản hao vì tranh chấp và những lời hứa miệng.",
    phu_the: "Dễ hiểu lầm nhau vì lời nói; nên lập gia đình muộn, quen nói rõ điều mình muốn và tránh những trận giận im lặng kéo dài."
  };

  /* Đồng Lương — chỉ đồng cung ở Dần, Thân; cả hai thường sáng */
  ND.capChinhTinh["thien_dong+thien_luong"] = {
    ten: "Đồng Lương",
    y: "Hãy hình dung một gốc cây lớn bên dòng suối, nơi người đi đường hay dừng chân nghỉ mát. **Thiên Đồng** là phúc tinh, **Thiên Lương** là ấm tinh, chủ về sự che chở, lòng nhân và tuổi thọ. Bộ Đồng Lương chỉ đồng cung ở Dần và Thân, nơi cả hai thường sáng, nên phúc và ấm cộng lại thành một thế rất hiền, rất bền. Đây cũng là một mảnh của cách Cơ Nguyệt Đồng Lương, thiên về công việc ổn định, hành chính, phục vụ cộng đồng. Tuy vậy, Dần và Thân là đất của sự dịch chuyển, nên người có bộ sao này hay đi xa, đổi chỗ, và có lúc muốn sống nhàn tản hơn là tranh đua.",
    menh: "Bạn là kiểu người mà người khác tìm đến khi có chuyện: biết lắng nghe, biết che chở, biết khuyên đúng lúc. Đồng Lương thủ Mệnh cho tấm lòng nhân hậu, ý thức trách nhiệm với cộng đồng, và một may mắn lặng lẽ giúp bạn qua những đoạn khó. Bạn thường thọ và về già có phúc. Dẫu vậy, bạn dễ ôm việc của người khác vào mình, và đôi khi thích an nhàn đến mức để lỡ cơ hội. Hãy giữ lòng tốt nhưng đặt ra giới hạn, và chủ động với những bước tiến quan trọng của chính mình.",
    quan: "Hợp với y tế, giáo dục, công tác xã hội, hành chính công, bảo hiểm, tư vấn; thăng tiến đều nhờ uy tín hơn là nhờ tranh giành.",
    tai: "Tài chính ổn định, ít khi túng quẫn, có quý nhân giúp; không hợp đầu cơ, nên tích lũy đều và dài hạn.",
    phu_the: "Vợ chồng hòa thuận, biết nhường nhau; chỉ cần chú ý đừng để việc ngoài xã hội lấn hết thời gian dành cho gia đình."
  };

  /* Liêm Phủ — chỉ đồng cung ở Thìn, Tuất; Thiên Phủ đứng vững, chế được Liêm Trinh */
  ND.capChinhTinh["liem_trinh+thien_phu"] = {
    ten: "Liêm Phủ",
    y: "Ngọn lửa đặt trong lò gạch chắc chắn thì không còn đe dọa căn nhà mà trở thành nguồn sưởi ấm. **Liêm Trinh** là tù tinh, mang lửa của nguyên tắc và tham vọng; **Thiên Phủ** là kho, chủ về tài sản, sự bao dung và năng lực giữ gìn. Bộ Liêm Phủ chỉ đồng cung ở Thìn và Tuất, nơi Thiên Phủ đứng vững, đủ sức chế bớt tính nóng và sự bó buộc của Liêm Trinh. Kết quả là một người cẩn trọng, có tổ chức, giỏi quản lý và giữ của. Tuy vậy, hai sao đều thích kiểm soát, nên dễ thành bảo thủ, ngại thay đổi ngay cả khi thời thế đã khác.",
    menh: "Bề ngoài bạn điềm đạm, lịch sự, nhưng bên trong có nguyên tắc rất rõ và một ý chí khó lay. Liêm Phủ thủ Mệnh cho năng lực tổ chức, quản lý tài chính, giữ kỷ cương và nhìn xa trong chuyện tích lũy. Người ta yên tâm giao việc lớn cho bạn vì bạn hiếm khi làm hỏng. Dẫu vậy, bạn dễ giữ khoảng cách cảm xúc, khó tin người, và có lúc thận trọng đến mức lỡ thời cơ. Hãy chọn vài người để tin thật sự, và cho phép mình thử cái mới với một phần nhỏ nguồn lực.",
    quan: "Hợp với quản lý tài chính, ngân hàng, kế toán, hành chính, pháp chế, quân đội hay công an; giỏi giữ cho một hệ thống vận hành ổn định.",
    tai: "Kiếm tiền có nguyên tắc, giỏi giữ và tích lũy đều; cửa tiền bền nhất là chức vụ, tài sản cố định và đầu tư thận trọng.",
    phu_the: "Chung thủy, trọng trách nhiệm nhưng ít bày tỏ; hôn nhân êm khi hai người tôn trọng khoảng riêng của nhau và rõ ràng về tiền bạc."
  };
})(typeof window !== "undefined" ? window : globalThis);
