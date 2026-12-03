/* Thiên Bàn — nội dung chính tinh, phần 6 (ND-CT6)
 * Sao: Thiên Tướng (thien_tuong), Thiên Lương (thien_luong)
 * Cặp: thien_co+thien_luong, vu_khuc+that_sat
 * Toàn bộ câu chữ tự viết theo docs/STYLE.md. Cấu trúc theo docs/SPEC.md §6.1.
 * Ghi chú độ sáng (khớp bảng trong tuvi.js):
 *   Thiên Tướng: miếu Dần Thân; vượng Tý Ngọ Thìn Tuất; đắc Sửu Mùi Tỵ Hợi; hãm Mão Dậu.
 *   Thiên Lương: miếu Thìn Tuất Ngọ; vượng Tý Dần Mão Thân; đắc Sửu Mùi; hãm Tỵ Dậu Hợi.
 */
(function (g) {
  "use strict";
  var ND = g.ND = g.ND || {};
  ND.chinhTinh = ND.chinhTinh || {};
  ND.capChinhTinh = ND.capChinhTinh || {};

  /* ======================================================================
   * THIÊN TƯỚNG — ấn tinh, hành Thủy
   * ==================================================================== */
  ND.chinhTinh.thien_tuong = {
    ten: "Thiên Tướng",
    hanh: "Thủy",
    bieuTuong: "con dấu son trên bàn án, tấm áo chỉnh tề và cán cân giữa công đường",
    tuKhoa: ["công bằng", "giữ ấn", "trọng nghĩa", "phò tá", "chỉnh tề"],

    nghia: "Trong Tử Vi, **Thiên Tướng** vốn là ấn tinh, sao thuộc chòm Nam Đẩu, hành Thủy, như vị quan cầm ấn đứng cạnh nhà vua. Sao chủ về danh nghĩa chính thức, sự công bằng, lòng trọng nghĩa và cái phúc được ăn mặc đủ đầy, nên còn được gọi là sao y lộc. Sao còn kiềm bớt cái nóng của Liêm Trinh, giúp cái gắt hóa thành cái nghiêm. Tuy vậy, ấn tinh rất nhạy với hai bên cạnh: được Hóa Lộc hay Lộc Tồn cùng Thiên Lương kẹp hai bên (cách “Tài Ấm giáp Ấn”) thì ấn sáng; bị Kình Dương và Hóa Kỵ kẹp (cách “Hình Kỵ giáp Ấn”), hay gặp Tuần, Triệt, thì ấn lấm, việc dễ vướng giấy tờ. Đọc Thiên Tướng vì thế phải nhìn cả hàng xóm của nó.",

    menh_uu: {
      sang: "Có những người được nhờ đứng ra làm chứng cho một lời hứa, vì ai cũng tin họ không nghiêng về phía nào. **Thiên Tướng** thủ Mệnh ở thế {sang} cho bạn đúng vị trí ấy: ngay thẳng, chu đáo, giữ lời, và có cảm quan rất rõ về điều gì là công bằng. Điểm sáng là bạn biết đứng giữa mà không ba phải; bạn nói được điều khó nghe bằng giọng ôn hòa, nên cả hai phía đều chịu ngồi lại. Bạn còn có lòng hào hiệp, thấy người yếu thế bị chèn ép là khó ngồi yên. Người ta yên tâm giao cho bạn giấy tờ, con dấu, những việc cần chữ tín. Hãy chọn những vai mà sự công tâm được trả công: người thẩm định, người điều phối, người giữ chuẩn mực.",
      ham: "Có người lớn lên ở chỗ chẳng ai đứng ra bênh mình, nên họ học cách tự đứng ra bênh người khác. Khi **Thiên Tướng** hãm địa, con dấu trong tay bạn chưa được ai chính thức công nhận, nhưng lòng trọng nghĩa thì vẫn còn nguyên. Điểm sáng là bạn thực tế, chịu khó, khéo tay, và rất hiểu cảm giác của người đứng ở bậc dưới. Bạn không cần chức danh mới làm việc tử tế; bạn giúp vì thấy cần giúp. Sức bền của bạn lớn hơn vẻ ngoài, và bạn hay gỡ được những việc người khác bỏ dở. Hãy biến sự tháo vát ấy thành một tay nghề có chứng chỉ rõ ràng, vì với bạn, tấm giấy chứng nhận chính là cái ấn tự mình khắc lấy."
    },

    menh_khuat: {
      sang: "Người đứng giữa hai bên thường là người bị kéo về cả hai phía. Mặt trái của một **Thiên Tướng** sáng là bạn dễ ôm việc của người khác vào mình chỉ vì thấy bất công, rồi gánh luôn phần trách nhiệm không thuộc về mình. Bạn cả nể, khó từ chối lời nhờ có kèm chữ “nghĩa”, và đôi khi bênh người theo cảm tình trước khi kịp nghe đủ sự việc. Bạn ưa sự chỉnh tề, nên dễ khó chịu với người cẩu thả và hơi coi trọng vẻ ngoài. Tuy vậy, đó là cái giá của một người tử tế, không phải một khuyết tật. Hãy tập hỏi đủ hai phía trước khi đứng ra, và nhớ rằng giữ sức cho mình cũng là một cách giữ công bằng.",
      ham: "Có những người phản ứng với bất công nhanh hơn cả với nỗi đau của chính mình. Khi **Thiên Tướng** hãm địa, lòng trọng nghĩa dễ biến thành tính bất bình: bạn nóng lên trước chuyện chướng tai, nói thẳng ở chỗ cần im, và vô tình kéo thị phi về mình. Bạn cũng dễ tin người theo cảm tình, giúp xong mới thấy bị lợi dụng. Có lúc bạn làm nhiều mà không được ghi nhận, sinh chán, rồi đổi việc, đổi chỗ. Dẫu vậy, phía dưới sự nóng nảy ấy là một trái tim không chịu đứng nhìn người khác bị chèn ép. Hãy cho mình một nhịp chờ trước mỗi lần lên tiếng, và để lời bênh vực đi qua giấy tờ, quy trình thay vì đi qua cơn giận."
    },

    nang_khieu: {
      sang: "Bạn có năng khiếu cân nhắc: nghe hai bên trình bày là thấy ngay chỗ hở trong lý lẽ của từng người. **Thiên Tướng** sáng cho bạn tài soạn thảo, rà soát văn bản, giữ quy trình cho đúng, và khéo hòa giải những va chạm tưởng chừng không gỡ được. Bạn còn có con mắt thẩm mỹ về trang phục, cách bài trí, cách trình bày sao cho đàng hoàng. Hai năng khiếu ấy gặp nhau ở cùng một chữ: chỉnh tề.",
      ham: "Năng khiếu của bạn nằm ở đôi tay và ở sự tháo vát. **Thiên Tướng** hãm địa thường cho bạn khiếu kỹ thuật, khéo sửa chữa, may vá, nấu nướng, hoặc làm những việc cần tỉ mỉ mà người khác ngại. Bạn cũng có biệt tài nghe ra nỗi oan của người khác chỉ qua vài câu chuyện, nên hợp với việc hỗ trợ, chăm sóc. Học thêm một nghề có chứng chỉ sẽ biến khiếu bẩm sinh thành chỗ đứng vững."
    },

    chi_huong: {
      sang: "Điều bạn thật sự muốn là một trật tự công bằng quanh mình: nơi ai làm thì được ghi nhận, ai sai thì phải chịu, và không ai bị chèn ép chỉ vì yếu thế. **Thiên Tướng** sáng mang chí hướng của người giữ cán cân hơn là người muốn ngồi ghế đầu. Bạn muốn được tin cậy và được giao những việc hệ trọng. Tuy vậy, đừng chờ một môi trường hoàn hảo mới bắt đầu; công bằng thường được dựng từ những việc nhỏ bạn làm đúng mỗi ngày.",
      ham: "Sâu trong lòng, bạn muốn được đối xử tử tế và muốn đền đáp người đã tử tế với mình. Khi **Thiên Tướng** hãm địa, mong muốn ấy dễ bị những lần thiệt thòi làm chua đi, khiến bạn nghi ngờ cả những lời mời thật lòng. Điều bạn cần là một nhóm nhỏ đáng tin và một tay nghề đủ vững để không phải trông vào lòng tốt của ai. Có hai thứ ấy, bạn sẽ thôi phải chứng minh mình đúng."
    },

    ngoai_hinh: {
      sang: "Bạn thường có dáng người đầy đặn, cân đối, gương mặt đôn hậu, nước da sáng, ánh mắt hiền mà có thần. **Thiên Tướng** sáng là sao của y phục, nên bạn ăn mặc tươm tất, chuộng đồ có chất liệu tốt và đường may gọn. Người lạ dễ thấy ở bạn vẻ đáng tin ngay từ lần gặp đầu.",
      ham: "Dáng người bạn có thể gầy hoặc hơi thô, gương mặt dễ lộ vẻ ưu tư, đôi khi có một vết sẹo nhỏ hay nốt ruồi dễ nhận. Khi **Thiên Tướng** hãm địa, vẻ ngoài của bạn thường khiêm tốn hơn thực lực. Một bộ trang phục gọn gàng, đúng dịp sẽ nâng sự tin cậy của người đối diện rất nhanh."
    },

    cam_xuc: {
      sang: "Khi áp lực dồn tới, bạn thường giữ được vẻ ôn hòa và vẫn đứng ra lo cho người khác trước. **Thiên Tướng** sáng khiến bạn ít khi nổi nóng, nhưng lại hay nuốt những điều chướng tai vào trong. Mệt mỏi của bạn hiện ra qua giấc ngủ chập chờn, người nặng nề, hay thèm một bữa ngon để tự thưởng. Tuy vậy, điều bạn cần không phải thêm một bữa tiệc, mà là một nơi để nói ra điều bất bình mà không sợ mất lòng ai.",
      ham: "Khi mệt, bạn dễ phản ứng mạnh với những chuyện nhỏ có màu bất công: một lời nói nặng, một lần bị vượt mặt. **Thiên Tướng** hãm địa làm cảm giác bị đối xử không phải đạo đọng lại lâu, có khi dồn thành những cơn giận nén rồi bung ra cùng lúc. Sau mỗi lần thất vọng, bạn còn dễ buông xuôi một thời gian. Cách giữ là viết ra sự việc, tách điều mình thấy với điều mình đoán, rồi mới quyết có lên tiếng hay không."
    },

    than_cu: "Khi Thiên Tướng đóng ở cung Thân, nửa đời sau của bạn thường xoay quanh vai trò người giữ lẽ phải: trong nhà là người phân xử, ở chỗ làm là người được tin giao giấy tờ, con dấu, quy chế. Những năm trẻ bạn có thể đi theo người khác, nhưng càng lớn tuổi càng được hỏi ý kiến. Tuy vậy, vai người đứng giữa dễ khiến bạn mệt vì chuyện thiên hạ. Hãy chuẩn bị từ sớm một nghề có chuẩn mực rõ, để uy tín của bạn có chỗ bám.",

    quan: {
      sang: "Có những cơ quan vận hành trơn tru không nhờ người ngồi ghế đầu, mà nhờ một người cầm con dấu biết lúc nào nên đóng, lúc nào nên giữ lại. **Thiên Tướng** sáng ở đường công danh cho thấy bạn hợp vai phó, vai tham mưu, vai người kiểm soát: chánh văn phòng, pháp chế, nhân sự, thẩm định, thanh tra. Bạn được cấp trên tin vì kín đáo và chu toàn, được cấp dưới nể vì công bằng. Đường thăng tiến thường đi qua sự giới thiệu của người có vị thế. Tuy vậy, bạn dễ ở mãi vai người giỏi đứng sau, nhận việc khó mà ít đòi phần ghi nhận. Hãy ghi lại những gì mình đã gỡ được bằng con số cụ thể, và nói rõ mong muốn được giao quyền ký.",
      ham: "Có người phải đi qua vài nghề, vài chỗ làm rồi mới tìm ra nơi mình được đối xử công bằng. Khi **Thiên Tướng** hãm địa ở đường công danh, bạn dễ làm nhiều mà danh phận chưa rõ: làm thay cấp trên, gánh việc của người nghỉ, hoặc kẹt giữa hai phe trong tổ chức. Giấy tờ, hợp đồng, chữ ký là chỗ hay vướng nhất, nên đọc kỹ trước khi cam kết. Dẫu vậy, sao hãm lại cho bạn tay nghề thực và sức bền với việc cụ thể. Hãy chọn nghề kỹ thuật, dịch vụ hoặc chuyên môn có tiêu chuẩn đo được, tìm một người dẫn dắt công tâm, và đừng nhận làm người hòa giải ở nơi mình chưa có tiếng nói."
    },

    phong_cach_lam: {
      sang: "Bạn làm việc theo lối của người giữ hồ sơ: có quy trình, có biên bản, có trước có sau. **Thiên Tướng** sáng cho bạn thói quen kiểm tra lại mọi thứ trước khi ký, và khả năng giữ không khí hòa nhã trong những cuộc họp căng. Bạn thích môi trường có luật chơi rõ. Tuy vậy, đôi khi bạn chiều theo ý số đông để giữ hòa khí; hãy nói ra đánh giá thẳng của mình trước khi đi tìm điểm chung.",
      ham: "Bạn làm việc bằng tay chân và bằng sự xông xáo: thấy chỗ hỏng là sửa, thấy người kẹt là đỡ, ít khi chờ chỉ đạo. Khi **Thiên Tướng** hãm địa, cách làm này giúp bạn được việc nhưng dễ lấn sang phần của người khác và sinh va chạm. Bạn cũng hay làm theo cơn hăng của lòng bất bình, hăng lúc đầu rồi nản khi không ai ghi nhận. Hãy hỏi rõ phạm vi việc của mình, và lưu lại bằng chứng mỗi lần làm thêm."
    },

    lam_chu: "Thiên Tướng là sao phò tá, nên vị trí mạnh nhất của bạn thường là người số hai có quyền ký: phó giám đốc, đối tác điều hành, người giữ khâu pháp lý và nhân sự. Khi sao sáng và có Tả Phù, Hữu Bật đi kèm, bạn có thể tự lập một cơ sở dịch vụ dựa trên uy tín như văn phòng tư vấn, nhà hàng, cửa hiệu may đo. Khi sao hãm, nên làm thuê để tích tay nghề trước. Dẫu chọn đường nào, bạn nên có một người giỏi chuyện tiền đi cùng.",

    nghe_hop: [
      "chuyên viên pháp chế doanh nghiệp",
      "chánh văn phòng, thư ký hội đồng quản trị",
      "công chứng viên, thừa phát lại",
      "hòa giải viên tranh chấp lao động",
      "chuyên viên quan hệ lao động trong phòng nhân sự",
      "thẩm định hồ sơ tín dụng ngân hàng",
      "thanh tra, kiểm soát tuân thủ",
      "quản lý nhà hàng, dịch vụ ẩm thực",
      "quản lý thương hiệu thời trang, tiệm may đo",
      "điều phối chương trình bảo trợ xã hội",
      "chuyên viên lễ tân đối ngoại",
      "luật sư bảo vệ quyền lợi người lao động"
    ],
    nghe_tranh: [
      "môi giới chạy doanh số bằng những lời hứa quá tay",
      "thu hồi nợ phải gây sức ép lên người khác",
      "đầu cơ lướt sóng ngắn hạn",
      "việc buộc phải làm sai quy trình để kịp chỉ tiêu",
      "vị trí đơn độc không có ai chống lưng"
    ],

    tai: {
      sang: "Có những người không bao giờ giàu lên đột ngột, nhưng cũng hiếm khi thiếu một bữa cơm tươm tất hay một bộ áo tử tế. **Thiên Tướng** sáng ở đường tiền bạc mang đúng cái phúc y lộc ấy: tiền đến đều, gắn với chức vụ, chữ ký và uy tín, đủ để sống đàng hoàng và tích lũy dần. Người khác hay giao bạn giữ tiền, giữ tài sản vì tin sự minh bạch của bạn. Tuy vậy, bạn chi khá mạnh cho ăn mặc, tiếp khách và những món đồ có chất lượng, lại dễ đứng ra bảo lãnh vì nể. Hãy đặt ngưỡng chi hưởng thụ theo tháng, và giữ nguyên tắc không ký bảo lãnh cho khoản nào mình chưa sẵn sàng trả thay.",
      ham: "Có những tháng tiền vào không ít, nhưng ví vẫn mỏng vì đã kịp chảy sang tay người khác. Khi **Thiên Tướng** hãm địa ở đường tiền bạc, nguồn thu của bạn thường đến từ tay nghề và công sức trực tiếp, lên xuống theo việc, chưa có nền vững. Cửa ra lớn nhất là lòng nghĩa hiệp: cho mượn, trả thay, gánh phần thiệt để giữ tình. Giấy tờ tiền bạc cũng là chỗ dễ vướng, từ hợp đồng mơ hồ đến những món nợ không biên nhận. Dẫu vậy, bạn có sức làm lại rất bền. Hãy để mọi khoản cho vay đều có giấy, tách riêng quỹ dự phòng bằng ba tháng chi tiêu, và học thêm một kỹ năng có thể bán được giá cao hơn."
    },

    tien_vao: {
      sang: "Tiền đến với bạn qua cửa chính danh: lương theo chức vụ, phụ cấp trách nhiệm, phí dịch vụ từ việc thẩm định, tư vấn, đại diện. **Thiên Tướng** sáng còn mở cửa từ quý nhân, khi người có vị thế giới thiệu bạn vào những chỗ được trả cao. Nguồn tiền này không dồn dập nhưng ổn định, tăng theo từng bậc. Hãy giữ hồ sơ nghề nghiệp thật sạch, vì uy tín chính là bản hợp đồng dài hạn nhất của bạn.",
      ham: "Tiền của bạn chủ yếu đến từ công sức trực tiếp: làm thêm giờ, nhận việc ngoài, dùng tay nghề để đổi lấy thu nhập. Khi **Thiên Tướng** hãm địa, những khoản lớn thường đến muộn, sau khi bạn đã qua vài lần đổi việc và tự chứng minh mình. Thu nhập dễ thất thường theo mùa vụ. Hãy chuyên sâu vào một kỹ năng có chứng chỉ, vì chỉ khi có giấy tờ chứng nhận, công sức của bạn mới được trả đúng giá."
    },

    tien_ra: {
      sang: "Tiền rời khỏi bạn qua cửa hưởng thụ và cửa thể diện: ăn ngon, mặc đẹp, tiếp đãi chu đáo, quà cáp cho đúng lễ. **Thiên Tướng** sáng không làm bạn hoang phí, nhưng khiến bạn khó chấp nhận một thứ kém chất lượng. Một cửa khác là chữ ký: đứng tên, bảo lãnh, góp vốn cho người quen. Tuy vậy, bạn sẽ giữ được nhiều hơn nếu tách riêng một quỹ hưởng thụ có trần, và luôn đọc kỹ trước mọi chữ ký dính đến tiền.",
      ham: "Cửa ra lớn nhất của bạn là lòng thương người: thấy ai túng là giúp, thấy ai bị ức hiếp là bỏ tiền ra bênh. Khi **Thiên Tướng** hãm địa, bạn còn dễ mất tiền vì giấy tờ sơ sài, vì phạt vạ, kiện cáo, hoặc vì phải sửa những thứ hỏng bất ngờ. Từng khoản nhỏ cộng lại thành một lỗ hổng lớn. Hãy lập danh sách những người mình sẵn lòng giúp, đặt mức trần cho mỗi lần, và giữ biên nhận cho mọi giao dịch."
    },

    mao_hiem: "Thiên Tướng là sao của sự chính danh, nên những cuộc chơi dựa vào tin đồn, vào kẽ hở pháp lý hay vào may rủi đều không hợp với bạn. Bạn mạo hiểm tốt nhất khi có hợp đồng rõ ràng, đối tác minh bạch và quyền kiểm tra sổ sách. Góp vốn vào một cơ sở dịch vụ mình hiểu, mua tài sản có giấy tờ sạch là hướng hợp. Tuy vậy, chỉ nên dành cho phần mạo hiểm một khoản mà mất đi bạn vẫn ngủ ngon.",

    phu_the: {
      sang: "Có những cuộc hôn nhân giống một bản hợp đồng được viết kỹ: hai bên biết rõ mình hứa gì, và giữ lời đến cùng. Khi **Thiên Tướng** sáng ở cung Phu Thê, người bạn đời của bạn thường tử tế, ưa nhìn, ăn mặc chỉnh tề, có nề nếp và biết vun vén cho gia đình. Họ công bằng với cả hai bên nội ngoại, và hay là người đứng ra giữ hòa khí khi có va chạm. Hai người có thể quen nhau qua công việc hoặc qua lời giới thiệu của người lớn. Tuy vậy, người ấy rất coi trọng lẽ phải, nên ghét bị qua mặt. Hôn nhân bền khi hai người nói rõ với nhau mọi chuyện, từ tiền bạc đến chuyện nhà chồng, nhà vợ.",
      ham: "Có những mối duyên phải đi qua vài lần lỡ hẹn mới tìm được đúng người. Khi **Thiên Tướng** hãm địa ở cung Phu Thê, người bạn đời thường tốt bụng nhưng tính thẳng, dễ bất bình, hay can dự vào chuyện của người khác, đôi khi mang theo gánh nặng gia đình riêng. Giữa hai người dễ có hiểu lầm vì lời hứa chưa giữ trọn hoặc vì người ngoài xen vào. Sao hãm cũng thường báo duyên đến muộn, hoặc cần qua một lần thay đổi mới yên. Dẫu vậy, đây là mối gắn bó có thể rất nghĩa tình nếu hai người minh bạch. Hãy rõ ràng chuyện tài sản từ đầu, và gỡ bất đồng ở chỗ riêng, không qua người trung gian."
    },

    trong_tinh_cam: "Trong một mối quan hệ, bạn là người giữ lời và giữ lễ: nhớ những ngày quan trọng, chu đáo với gia đình người kia, và không thích để chuyện riêng lộ ra ngoài. Thiên Tướng khiến bạn muốn tình yêu có sự công bằng, ai cũng được tôn trọng như nhau. Tuy vậy, bạn hay nhường để giữ hòa khí, rồi tích lại những lần thiệt mà không nói. Hãy nói điều mình cần khi nó còn nhỏ, vì người thương bạn chỉ biết được điều bạn chịu nói ra.",

    hon_nhan_thu_thach: {
      sang: "Thử thách của bạn trong hôn nhân là vai người hòa giải bị mang về nhà. **Thiên Tướng** sáng khiến bạn quen đứng giữa, nên khi gia đình hai bên va chạm, bạn cố công bằng đến mức người bạn đời thấy mình không được bênh. Bạn cũng dễ dồn sức cho chuyện của họ hàng, bạn bè. Hãy nhớ rằng trong nhà mình, bạn là đồng minh của người kia trước khi là người phân xử.",
      ham: "Thử thách của bạn là những lời hứa và những chuyện giấy tờ chưa rõ. Khi **Thiên Tướng** hãm địa, hôn nhân dễ chịu sức ép từ tiền bạc chung, từ người thân xen vào, hoặc từ việc một người gánh trách nhiệm quá phần. Những cơn bất bình nhỏ không được nói ra dễ dồn thành một lần bùng lớn. Dẫu vậy, sự minh bạch có thể gỡ gần hết. Hãy thống nhất cách chi tiêu, cách giúp người nhà, và lên tiếng sớm."
    },

    tat_ach: {
      sang: "Một con đê vững vẫn cần người đi kiểm tra sau mỗi mùa mưa. **Thiên Tướng** hành Thủy, nên khi sao sáng, nền thể chất của bạn khá điềm hòa, ít ốm vặt, hồi phục ổn. Tuy vậy, hệ Thủy là chỗ chịu tải: thận, bàng quang, hệ nội tiết và xương khớp dễ lên tiếng khi bạn uống ít nước, ngồi lâu, thức khuya, hoặc ăn quá mặn trong những bữa tiếp khách. Tai ù, lưng mỏi, người phù nhẹ buổi sáng là những tín hiệu sớm khi nhịp sống lệch. Đây là xu hướng cần để ý, không phải bệnh định sẵn. Hãy khám sức khỏe định kỳ mỗi năm, chú ý chức năng thận, đường tiết niệu, nội tiết, và uống nước đều trong ngày thay vì dồn vào buổi tối.",
      ham: "Có những mệt mỏi không đến từ một trận ốm, mà từ những lần gồng mình gánh việc của người khác. Khi **Thiên Tướng** hãm địa, sức khỏe của bạn dễ đi xuống theo những giai đoạn căng thẳng kéo dài: thận và bàng quang làm việc nặng hơn, lưng mỏi, tai ù, nội tiết dễ lệch, xương khớp sớm kêu khi trời trở. Sao hãm cũng hay đi kèm những va chạm nhỏ, trầy xước, đứt tay, nên cẩn thận khi dùng dụng cụ sắc và khi đi đường. Dẫu vậy, đây là xu hướng, không phải lời báo trước. Hãy khám định kỳ chức năng thận, nội tiết, giữ ấm vùng lưng, và đừng để cơn bất bình kéo dài thành những đêm mất ngủ."
    },
    tang: ["thận", "bàng quang", "tai", "xương", "nội tiết"],

    an_uong: "Cơ địa Thủy của Thiên Tướng hợp với bữa ăn thanh, ít muối, nhiều rau xanh, đậu, cá và đủ nước suốt ngày. Bạn thích ăn ngon và hay ăn theo lịch tiếp khách, nên dễ quá tay với đồ mặn, đồ nhiều đạm, rượu bia. Hãy giữ một nguyên tắc nhỏ: bữa tiệc nào cũng có một ly nước lọc đi kèm.",
    van_dong: "Bạn hợp với những môn vận động có nhịp đều và có bạn cùng tập: bơi, đi bộ nhanh, cầu lông, khí công. Thiên Tướng là sao của sự cân bằng, nên các bài giữ thăng bằng, giãn lưng và tăng sức cho vùng thắt lưng rất đáng ưu tiên. Ba buổi đều đặn mỗi tuần tốt hơn một buổi gắng sức.",
    giac_ngu: "Giấc ngủ của bạn hay bị những chuyện chưa phân xử xong chiếm chỗ: một lời nói chướng tai, một việc bất công của ai đó. Thiên Tướng khiến bạn nằm xuống vẫn còn cân nhắc phải trái. Hãy bớt uống nước sau tám giờ tối, ghi ra giấy điều đang vướng, và đi ngủ trước mười một giờ.",

    phuc_duc: {
      sang: "**Thiên Tướng** sáng ở cung Phúc Đức cho thấy dòng họ có nền nếp, từng có người giữ chức phận hoặc được tin cậy trong làng xóm. Phúc của bạn đến từ những việc nghĩa ông bà để lại, nên hay gặp người giúp đúng lúc. Giữ chữ tín và làm việc thiện kín đáo là cách vun thêm phúc ấy.",
      ham: "Khi **Thiên Tướng** hãm địa ở cung Phúc Đức, dòng họ có lòng tốt nhưng ít người giữ được vị thế, họ hàng dễ có chuyện tranh chấp đất đai, giấy tờ. Bạn phải tự gây dựng phần lớn. Dẫu vậy, mỗi việc bạn làm cho công bằng trong họ là một viên gạch vun lại phúc cho đời sau."
    },
    phu_mau: {
      sang: "Cha mẹ bạn thường đàng hoàng, giữ nề nếp, sống có trước có sau và được người ngoài nể trọng. **Thiên Tướng** sáng ở cung Phụ Mẫu cho thấy bạn được dạy cách cư xử chu đáo từ nhỏ, được nâng đỡ khi cần. Hãy đáp lại bằng sự hiện diện đều đặn hơn là những món quà lớn.",
      ham: "Cha mẹ thương con nhưng hoàn cảnh nhiều vất vả, đôi khi phải lo cho người khác trước khi lo cho mình. Khi **Thiên Tướng** hãm địa ở cung Phụ Mẫu, giữa bạn và bậc trên dễ có bất đồng về lẽ phải. Dẫu vậy, chịu ngồi nghe trọn câu chuyện của họ sẽ gỡ được nhiều nút."
    },
    huynh_de: {
      sang: "Anh chị em của bạn thường tử tế, biết giữ thể diện cho nhau, và có người khá thành đạt. **Thiên Tướng** sáng ở cung Huynh Đệ cho thấy trong nhà hay có một người đứng ra làm trọng tài khi có chuyện. Hãy giữ sự công bằng trong việc chia phần, vì đó là thứ giữ tình anh em bền nhất.",
      ham: "Anh chị em có tính thẳng, dễ bất bình với nhau vì chuyện phân chia hoặc vì lời nói thiếu đắn đo. Khi **Thiên Tướng** hãm địa ở cung Huynh Đệ, bạn hay bị kéo vào làm người phân xử bất đắc dĩ. Hãy rõ ràng chuyện tiền bạc trong nhà, và đừng đứng tên tài sản thay ai."
    },
    tu_tuc: {
      sang: "Con cái của bạn thường hiền hậu, biết điều, sớm có ý thức đúng sai và ưa sự gọn gàng. **Thiên Tướng** sáng ở cung Tử Tức cho thấy con dễ dạy, lớn lên được người khác tin cậy. Hãy dạy con bằng chính cách bạn đối xử công bằng với mọi người, vì đứa trẻ này quan sát cha mẹ rất kỹ.",
      ham: "Con cái có tính bướng, sớm phản đối khi thấy mình bị đối xử không công bằng, có thể đến muộn hoặc cần nhiều chăm chút lúc nhỏ. Khi **Thiên Tướng** hãm địa ở cung Tử Tức, hãy giải thích lý do của mỗi quy định thay vì áp đặt, và để ý những va chạm nhỏ khi con còn bé."
    },
    dien_trach: {
      sang: "**Thiên Tướng** sáng ở cung Điền Trạch thường báo hiệu nhà cửa ngăn nắp, khang trang, có khả năng sở hữu nhà đất với giấy tờ đầy đủ. Bạn hợp với căn nhà gọn gàng, có phòng khách tươm tất để tiếp người. Nhà đất có pháp lý sạch là kênh tích lũy rất hợp với bạn.",
      ham: "Chuyện nhà cửa của bạn hay vướng ở khâu giấy tờ: sổ chưa sang tên, ranh giới chưa rõ, chung phần với người thân. Khi **Thiên Tướng** hãm địa ở cung Điền Trạch, hãy làm rõ pháp lý trước khi đặt cọc, và đừng mua nhà chỉ vì người quen nói chắc."
    },
    no_boc: {
      sang: "**Thiên Tướng** sáng ở cung Nô Bộc cho thấy bạn thường gặp đồng nghiệp tử tế, cấp dưới biết điều và cấp trên công tâm. Người quanh bạn sẵn lòng làm chứng cho uy tín của bạn. Giữ lời hứa với họ là cách giữ chân những người đáng tin nhất.",
      ham: "Khi **Thiên Tướng** hãm địa ở cung Nô Bộc, bạn dễ gặp người dưới ỷ lại, hoặc đồng nghiệp hay kéo bạn vào tranh chấp của họ. Có lúc người mình bênh vực lại quay đi. Hãy giao việc rõ ràng bằng văn bản, và đứng ngoài những cuộc phe phái không liên quan đến mình."
    },
    thien_di: {
      sang: "Ra ngoài xã hội, bạn dễ được người lạ tin cậy ngay từ lần gặp đầu nhờ vẻ chỉnh tề và cách nói đàng hoàng. **Thiên Tướng** sáng ở cung Thiên Di báo hiệu đi xa gặp quý nhân, làm việc ở nơi khác dễ được giao vai đại diện. Hãy mạnh dạn nhận những chuyến công tác, những vai đối ngoại.",
      ham: "Ở bên ngoài, bạn dễ bị cuốn vào chuyện bất bình của người lạ, hoặc gặp rắc rối giấy tờ khi đi xa. Khi **Thiên Tướng** hãm địa ở cung Thiên Di, hãy chuẩn bị kỹ hồ sơ, giữ bình tĩnh khi va chạm ngoài đường, và đừng đứng ra làm chứng cho chuyện mình chưa hiểu rõ."
    },

    dai_van: {
      sang: "Có những chặng đời giống như được trao con dấu của một văn phòng: quyền không quá lớn, nhưng mọi việc hệ trọng đều phải qua tay bạn. Khi đại vận đi vào cung {cung} có **Thiên Tướng** sáng, mười năm này nghiêng về được tin cậy, được bổ nhiệm, ký những hợp đồng có giá trị, và đứng ra dàn xếp những việc khó giữa nhiều bên. Đây cũng là chặng thuận để lập gia đình, sửa sang nhà cửa, làm rõ giấy tờ tài sản. Tuy vậy, khi chữ ký có giá, sai sót trên giấy cũng đắt hơn. Hãy dùng chặng này để chuẩn hóa hồ sơ, xây quan hệ với người có vị thế, và nhận những vai có quyền quyết rõ ràng.",
      ham: "Có những chặng đời đặt bạn đứng giữa hai dòng nước, bên nào cũng muốn kéo bạn về phía mình. Khi đại vận đi vào cung {cung} có **Thiên Tướng** hãm địa, mười năm này dễ có cảm giác làm nhiều mà danh phận chưa rõ, phải gánh việc hòa giải, lo giấy tờ cho người khác, hoặc vướng hợp đồng, tranh chấp nhỏ. Thị phi dễ tìm đến mỗi khi bạn lên tiếng bênh ai đó. Dẫu vậy, đây là chặng rèn tay nghề và rèn sự tỉnh táo trong lòng tốt. Hãy đọc kỹ mọi văn bản trước khi ký, giữ chứng từ cho từng việc, chọn trận mà đứng ra, và dồn sức vào một chuyên môn có thể mang theo sang chặng sau."
    },

    luu_nien: "Năm tiểu hạn đi qua cung {cung}, nơi Thiên Tướng tọa thủ, thường là năm của giấy tờ và chữ ký: có thể được bổ nhiệm, ký hợp đồng, làm thủ tục nhà đất, hoặc có tin vui về hôn sự. Nếu hai cung kề bên có Hóa Lộc, Lộc Tồn hay Thiên Lương nâng đỡ, việc dễ trôi. Tuy vậy, gặp Kình Dương, Hóa Kỵ, Tuần hay Triệt, năm đó cần đọc kỹ từng điều khoản, tránh bảo lãnh và tránh đứng ra hòa giải chuyện người khác.",

    moc: {
      menh: "Bạn không cần đứng đầu để có tiếng nói, nhưng cần một chỗ mà sự công bằng của mình được người khác tin.",
      quan: "Bạn không phải người ngồi ghế đầu, bạn là người giữ con dấu mà chiếc ghế ấy không thể thiếu.",
      tai: "Tiền của bạn không đến từ một cú may, mà đến từ những chữ ký người khác tin là sạch.",
      phu_the: "Bạn cần một người bạn đời biết giữ lời, và cũng cần học cách bênh người ấy trước khi bênh lẽ phải chung.",
      tat_ach: "Thận và vùng lưng của bạn không mỏi vì việc nặng, mà vì những bất bình bạn nuốt vào chưa kịp nói ra.",
      dai_van: "Chặng này không hỏi bạn có quyền đến đâu, mà hỏi chữ ký của bạn đáng tin đến đâu."
    }
  };

  /* ======================================================================
   * THIÊN LƯƠNG — ấm tinh, thọ tinh, hành Mộc
   * ==================================================================== */
  ND.chinhTinh.thien_luong = {
    ten: "Thiên Lương",
    hanh: "Mộc",
    bieuTuong: "cây đa đầu làng, chén thuốc ấm và cây gậy của bậc lão thành",
    tuKhoa: ["che chở", "giải ách", "đạo lý", "phúc thọ", "từ tâm"],

    nghia: "Trong Tử Vi, **Thiên Lương** vốn là ấm tinh, sao thuộc chòm Nam Đẩu, hành Mộc, như tán cây đa đầu làng cho người qua đường trú nắng. Sao chủ về sự che chở, phúc thọ, lòng nhân hậu và tinh thần đạo lý; người xưa còn coi đây là sao giải ách, gặp nạn thường có lối thoát, và là thọ tinh, cho sức sống bền. Thiên Lương mang dáng dấp bậc trưởng thượng: thích khuyên bảo, thích làm thầy, già dặn trước tuổi. Tuy vậy, cái phúc của Lương thường đến sau một phen sóng gió: phải qua chuyện rồi mới được giải. Sao cũng không ưa tiền đến dễ; tiền nhanh thường kéo theo thị phi. Đọc Thiên Lương là đọc cách một người đi qua khó khăn mà vẫn giữ được lòng tốt.",

    menh_uu: {
      sang: "Có những người mà khi gặp chuyện, ta nghĩ đến họ đầu tiên, không phải vì họ giàu hay có quyền, mà vì họ thường biết nên làm gì. **Thiên Lương** thủ Mệnh ở thế {sang} cho bạn đúng vai ấy: điềm đạm, nhân hậu, có cái nhìn của người từng trải dù tuổi còn trẻ. Điểm sáng là bạn biết xoa dịu, giải thích, chỉ lối; người khác tìm đến bạn để nghe một lời khuyên thật lòng. Bạn sống có nguyên tắc, coi trọng đạo lý, ít khi làm điều gì khiến mình phải hổ thẹn. Tính giải ách của sao còn giúp bạn qua những khúc khó một cách lạ lùng. Hãy chọn những vai cho phép bạn dạy, chữa, che chở, vì đó là nơi phúc của bạn sinh lãi.",
      ham: "Có người không có sẵn mái che, nên học cách tự dựng lều ở bất cứ nơi nào mình dừng chân. Khi **Thiên Lương** hãm địa, chất che chở trong bạn không mất đi, mà chuyển thành sự phóng khoáng và khả năng thích nghi đáng nể. Điểm sáng là bạn sống rộng rãi, dễ kết thân với người lạ, đi nhiều nơi và học được từ chính những lần vấp. Bạn hiểu nỗi khó của người đang ở thế yếu, vì chính bạn từng đứng ở đó. Tính giải ách vẫn còn: bạn thường thoát được rắc rối, chỉ là phải tự gỡ nhiều hơn. Hãy chọn một chỗ để bám rễ đủ lâu, vì lòng tốt của bạn cần một mảnh đất mới thành được bóng mát."
    },

    menh_khuat: {
      sang: "Người hay được hỏi ý kiến cũng dễ quen với việc cho ý kiến cả khi chưa ai hỏi. Mặt trái của một **Thiên Lương** sáng là thói hay dạy bảo: bạn nói đạo lý nhiều hơn mức người kia muốn nghe, và đôi khi nhìn mọi chuyện bằng con mắt của người già hơn tuổi thật. Bạn tin vào cái đúng của mình, nên khó chấp nhận một cách làm khác. Lòng muốn che chở cũng dễ thành ôm đồm, lo cả phần việc người khác tự lo được. Bên trong, bạn mang một nỗi cô đơn của người thanh cao, ít ai chạm tới. Tuy vậy, chỉ cần bớt một nửa lời khuyên, thêm một nửa câu hỏi, bạn sẽ thấy người ta tìm đến mình nhiều hơn chứ không ít đi.",
      ham: "Có những người đi rất xa chỉ để khỏi phải đứng yên trước một câu hỏi. Khi **Thiên Lương** hãm địa, góc khuất của bạn là tính lãng đãng: dễ chán nơi chốn cũ, dễ bị cuốn theo cuộc vui, những lời hứa với bản thân hay bỏ dở giữa chừng. Lòng tốt của bạn mang màu bốc đồng; giúp người không tính, rồi chính mình chới với. Có lúc bạn còn mượn đạo lý để biện minh cho những lựa chọn thật ra chỉ vì thích. Dẫu vậy, phía sau sự phóng khoáng là một người rất cần được tin tưởng. Hãy tự đặt cho mình vài giới hạn nhỏ về giờ giấc, tiền bạc, cuộc vui, và giữ chúng như giữ lời hứa với một người thân."
    },

    nang_khieu: {
      sang: "Bạn có năng khiếu giảng giải: một điều rối, qua lời bạn trở nên dễ hiểu và dễ chịu. **Thiên Lương** sáng cho bạn khiếu làm thầy, làm người tư vấn, khả năng lắng nghe và nhìn ra gốc rễ của một vấn đề. Bạn có duyên với y dược, chăm sóc, những việc đòi hỏi sự kiên nhẫn và lòng tận tụy. Năng khiếu này càng dùng càng sâu, nhất là khi bạn chịu học bài bản.",
      ham: "Năng khiếu của bạn nằm ở khả năng xoay xở và kết nối: đến nơi lạ vẫn nhanh chóng có bạn, có việc. **Thiên Lương** hãm địa cho bạn tài ăn nói tự nhiên, khiếu kể chuyện, và sự nhạy cảm với người đang gặp khó. Bạn hợp với những việc có di chuyển, có tiếp xúc nhiều người. Rèn thêm sự bền bỉ sẽ biến cái duyên ấy thành một nghề thật sự."
    },

    chi_huong: {
      sang: "Điều bạn thật sự muốn là được làm người có ích, để lại một điều tử tế cho người sau. **Thiên Lương** sáng mang chí hướng của người thầy, người thầy thuốc, người giữ đạo lý: tiền bạc chỉ là phương tiện, sự kính trọng mới là phần thưởng thật. Bạn muốn sống thanh thản, có thời gian cho sách vở và cho những câu hỏi lớn. Tuy vậy, hãy cho lý tưởng một bản kế hoạch cụ thể để nó đi được vào đời.",
      ham: "Sâu trong lòng, bạn muốn được tự do: tự do đi, tự do chọn, không bị ai buộc vào khuôn. Khi **Thiên Lương** hãm địa, mong muốn ấy dễ khiến bạn rời đi trước khi kịp gặt hái. Điều bạn cần là một mục tiêu đủ ý nghĩa để chịu ở lại với nó, có thể là một người, một nghề hay một nơi chốn. Có được nó, sự tự do của bạn sẽ thành sức bật thay vì thành chỗ trốn."
    },

    ngoai_hinh: {
      sang: "Bạn thường có dáng người cao, thanh, gương mặt hiền, trán rộng, ánh mắt điềm tĩnh khiến người đối diện thấy yên lòng. **Thiên Lương** sáng cho bạn vẻ già dặn sớm: lúc trẻ trông chững chạc hơn tuổi, về già lại trẻ hơn tuổi. Giọng nói chậm, ấm và có sức thuyết phục.",
      ham: "Dáng người bạn có thể gầy, nhanh nhẹn, phong thái phóng khoáng, ăn mặc tùy hứng hơn là chỉn chu. Khi **Thiên Lương** hãm địa, gương mặt dễ hiện nét phong trần sớm, nụ cười cởi mở dễ gây thiện cảm với người lạ. Giữ một nét gọn gàng cố định sẽ giúp người khác tin bạn nhanh hơn."
    },

    cam_xuc: {
      sang: "Khi áp lực dồn tới, bạn thường lùi lại một bước, trầm ngâm, và tìm cách lý giải mọi chuyện cho có đầu có đuôi. **Thiên Lương** sáng giúp bạn bình tĩnh trong khủng hoảng, nhưng cũng khiến bạn gánh nỗi lo của cả nhà mà không nói. Mệt mỏi hiện ra qua sự trầm lặng, ít cười, đôi khi là một chút cay đắng khi lòng tốt không được đáp lại. Tuy vậy, bạn hồi lại nhanh khi được nghỉ ở một nơi yên tĩnh.",
      ham: "Khi mệt, bạn có xu hướng trốn vào cuộc vui, vào những chuyến đi bất chợt, hoặc vào những người bạn mới để khỏi phải đối diện chuyện đang dang dở. **Thiên Lương** hãm địa khiến cảm xúc của bạn lên xuống theo môi trường xung quanh, và dễ thấy trống trải khi chỉ có một mình. Cách giữ là chọn một thói quen thật sự nuôi mình, như đi bộ, viết, tập thở, thay vì những cơn vui ngắn hạn."
    },

    than_cu: "Khi Thiên Lương đóng ở cung Thân, nửa đời sau của bạn thường nghiêng về vai người che chở: được con cháu, học trò hay đồng nghiệp tìm đến xin lời khuyên, giữ vai bậc trưởng thượng trong nhà. Những va vấp tuổi trẻ sẽ thành vốn sống để bạn dẫn đường cho người đi sau. Tính thọ tinh của sao cũng nâng sức bền về già. Tuy vậy, đừng để vai người lớn khiến bạn khép lại trước cái mới; học suốt đời là cách giữ cho tán cây luôn xanh.",

    quan: {
      sang: "Có những người đi làm không cốt đứng đầu, mà cốt để ai đi qua tay mình cũng tốt lên một chút. **Thiên Lương** sáng ở đường công danh cho thấy bạn hợp với nghề che chở và giảng giải: giáo dục, y dược, pháp luật, bảo hiểm, công tác xã hội, hoặc vai cố vấn, giám sát trong một tổ chức lớn. Bạn được tin vì liêm chính, được nể vì hiểu biết. Con đường thường vững dần theo tuổi, càng về sau càng có tiếng nói. Tuy vậy, bạn dễ ngại cạnh tranh và ngại đòi quyền lợi, để người khác hưởng phần công sức của mình. Hãy lấy chứng chỉ chuyên môn sớm, chọn tổ chức coi trọng đạo đức nghề, và chủ động đề xuất khi thấy việc cần làm.",
      ham: "Có người đi qua nhiều nghề không phải vì thiếu tài, mà vì chưa gặp việc nào đủ sức giữ chân mình. Khi **Thiên Lương** hãm địa ở đường công danh, bạn dễ đổi việc, đổi nơi, làm những việc có di chuyển hoặc tự do, vị trí và thu nhập lên xuống theo từng giai đoạn. Bạn hợp với dịch vụ, du lịch, truyền thông, tư vấn tự do hơn là bàn giấy cố định. Dẫu vậy, sự đổi thay ấy cho bạn vốn hiểu biết rộng mà người ngồi yên khó có. Hãy chọn một trục chuyên môn để mọi lần đổi việc đều cộng dồn vào nó, giữ kỷ luật giờ giấc, và tránh những môi trường ăn chơi kéo bạn khỏi việc chính."
    },

    phong_cach_lam: {
      sang: "Bạn làm việc theo lối của người thầy: chậm mà chắc, giải thích kỹ, để lại hướng dẫn cho người sau. **Thiên Lương** sáng cho bạn thói quen nhìn xa, nghĩ đến hậu quả lâu dài trước lợi ích trước mắt, và giữ nguyên tắc cả khi không ai giám sát. Bạn hợp vai rà soát, kiểm định, đào tạo. Tuy vậy, hãy tránh sa vào phân tích quá lâu; có lúc một quyết định kịp thời đáng giá hơn một lý lẽ hoàn hảo.",
      ham: "Bạn làm việc theo cảm hứng và theo người: gặp người hợp thì làm hết mình, gặp chỗ gò bó thì nhanh nản. Khi **Thiên Lương** hãm địa, bạn giỏi ứng biến, xử lý được tình huống bất ngờ, nhưng dễ bỏ qua những phần việc khô khan như sổ sách, hạn chót. Hãy chia việc thành từng chặng ngắn có hạn rõ, và nhờ một người tỉ mỉ kiểm tra giúp phần giấy tờ."
    },

    lam_chu: "Thiên Lương là sao của người che chở hơn là người buôn bán, nên bạn thường hợp làm chuyên gia, làm thầy, làm cố vấn hơn là chủ một doanh nghiệp chạy theo doanh số. Nếu làm chủ, hãy chọn mô hình dựa trên chuyên môn và uy tín: phòng khám, trung tâm đào tạo, văn phòng tư vấn, cơ sở chăm sóc. Khi sao hãm, nên làm thuê ở nơi có kỷ luật trước đã. Dẫu chọn đường nào, hãy để một người giỏi tiền giữ phần sổ sách.",

    nghe_hop: [
      "giáo viên, giảng viên, chuyên gia đào tạo nội bộ",
      "bác sĩ, dược sĩ, điều dưỡng",
      "chuyên viên tham vấn tâm lý học đường",
      "nhân viên công tác xã hội, bảo trợ người cao tuổi",
      "chuyên viên thẩm định và bồi thường bảo hiểm",
      "kiểm định chất lượng, giám sát tuân thủ",
      "thẩm phán, kiểm sát viên, luật sư tư vấn",
      "nghiên cứu viên khoa học xã hội, triết học",
      "quản lý viện dưỡng lão, cơ sở phục hồi chức năng",
      "biên tập viên sách giáo khoa, tài liệu chuyên môn",
      "hướng dẫn viên du lịch văn hóa, di sản",
      "cố vấn chính sách cho tổ chức phi lợi nhuận"
    ],
    nghe_tranh: [
      "bán hàng ép doanh số bằng mọi giá",
      "đầu cơ, cá cược, kinh doanh dựa vào may rủi",
      "việc phải nói sai sự thật với khách để chốt đơn",
      "môi trường giải trí thâu đêm, rượu chè dày đặc",
      "việc lặp lại không có chỗ cho sự chăm sóc hay lời khuyên"
    ],

    tai: {
      sang: "Có những người tiền đến không ồn ào, nhưng cứ đều như mạch nước ngầm dưới gốc cây cổ thụ. **Thiên Lương** sáng ở đường tiền bạc cho thấy tiền của bạn đi theo chuyên môn và danh tiếng: lương nghề, phí tư vấn, thu nhập từ việc dạy, chữa, giám sát. Ấm tinh còn cho bạn cái phúc được người lớn nâng đỡ, đôi khi có của thừa hưởng hoặc được giúp đúng lúc cần. Tuy vậy, Thiên Lương không ưa tiền dễ; những khoản đến nhanh bằng đường tắt thường kéo theo thị phi, kiện cáo. Bạn cũng hay chi cho người khác nhiều hơn cho mình. Hãy giữ nguyên tắc chỉ nhận tiền sạch, lập quỹ hưu trí sớm, và đầu tư vào chính chuyên môn của mình trước tiên.",
      ham: "Có những người tiền vào tay như nước qua kẽ ngón: không ít, nhưng giữ không lâu. Khi **Thiên Lương** hãm địa ở đường tiền bạc, thu nhập của bạn dễ thất thường theo những lần đổi việc, đổi nơi, còn cửa ra lớn nhất là cuộc vui, những chuyến đi, những lần giúp bạn bè không tính toán. Bạn có duyên được người lạ giúp, nhưng cũng dễ cả tin vào những lời mời làm ăn nhanh. Dẫu vậy, tính giải ách giúp bạn ít khi rơi vào cảnh cùng đường. Hãy tự động trích một phần thu nhập vào tài khoản khó rút ngay khi nhận lương, đặt trần cho chi tiêu giải trí, và nói không với mọi lời mời đầu tư mà mình không tự giải thích lại được."
    },

    tien_vao: {
      sang: "Tiền đến với bạn qua cửa chuyên môn: lương ổn định ở tổ chức có uy tín, phí tư vấn, phí giảng dạy, thù lao từ những việc cần sự tin cậy. **Thiên Lương** sáng còn mở cửa phúc ấm, khi người lớn trong nhà hoặc thầy cũ nâng đỡ, giới thiệu. Thu nhập tăng theo tuổi nghề và danh tiếng. Hãy đầu tư đều vào bằng cấp, chứng chỉ, vì với bạn, mỗi tấm giấy chứng nhận là một cửa tiền mới.",
      ham: "Tiền của bạn thường đến từ nhiều nguồn nhỏ và không cố định: việc tự do, việc có di chuyển, những mối quen biết gặp dọc đường. Khi **Thiên Lương** hãm địa, cơ hội hay đến qua người lạ hoặc ở nơi xa quê, đến nhanh và đi cũng nhanh. Hãy chuyển những mối việc lẻ thành vài khách hàng thường xuyên, và ghi chép mọi nguồn thu để thấy rõ đâu mới là mạch chính."
    },

    tien_ra: {
      sang: "Tiền rời khỏi bạn qua cửa lòng tốt: giúp người thân, lo việc học cho người khác, góp vào những việc thiện. **Thiên Lương** sáng không làm bạn hoang phí, nhưng khiến bạn ngại nói chuyện tiền bạc và ngại đòi lại những gì đã cho mượn. Bạn cũng chi khá nhiều cho sách vở, học hành, sức khỏe. Tuy vậy, cho đi có kế hoạch mới bền; hãy định trước mỗi năm một khoản dành cho việc giúp người, dùng hết thì dừng.",
      ham: "Cửa ra lớn nhất của bạn là cuộc vui và những quyết định bốc đồng: một chuyến đi bất chợt, một bữa tiệc khao bạn bè, một món đồ mua vì cảm hứng. **Thiên Lương** hãm địa còn khiến bạn dễ cho mượn mà quên đòi, hoặc góp vốn vào việc của người mới quen. Hãy áp dụng luật hai mươi bốn giờ cho mọi khoản chi lớn, và tách riêng tài khoản giải trí với tài khoản tiết kiệm."
    },

    mao_hiem: "Thiên Lương là sao giải ách, nên người có sao này hay thoát được hiểm, nhưng không vì thế mà nên tìm đến hiểm. Bạn hợp với cách tích lũy chậm và an toàn: quỹ hưu trí, tiết kiệm dài hạn, bảo hiểm, tài sản mình hiểu rõ. Sao không ưa tiền dễ, nên những cuộc chơi nhanh thường để lại thị phi nhiều hơn lợi nhuận. Tuy vậy, mạo hiểm vào chính học vấn và tay nghề của mình lại là canh bạc gần như luôn có lãi.",

    phu_the: {
      sang: "Có những người bạn đời giống một tán cây lớn: không phô trương, nhưng đứng dưới đó là thấy mát. Khi **Thiên Lương** sáng ở cung Phu Thê, người ấy thường chín chắn, hiền hậu, biết lo xa, hay chăm sóc và có phần già dặn hơn tuổi. Sách xưa hay khuyên người có cách này kết duyên với người lớn tuổi hơn, hoặc chấp nhận một khoảng cách tuổi, để tình cảm có chỗ nương tựa. Người bạn đời có thể làm nghề thầy, nghề thuốc, hoặc có đạo đức được người ngoài nể. Tuy vậy, họ dễ có thói hay khuyên bảo, quen lo thay bạn. Hôn nhân bền khi bạn đón nhận sự chở che ấy mà vẫn giữ được tiếng nói riêng.",
      ham: "Có những mối duyên đến bất chợt như một chuyến đi, vui nhanh nhưng khó giữ. Khi **Thiên Lương** hãm địa ở cung Phu Thê, người bạn đời thường phóng khoáng, có duyên, ưa tự do, nhưng chưa sẵn lòng gánh trách nhiệm gia đình, hoặc giữa hai người có khoảng cách lớn về tuổi tác, lối sống. Sao hãm cũng hay báo duyên đến muộn, hoặc cần qua một lần dang dở mới gặp người hợp. Dẫu vậy, đây là chỗ cần thận trọng chứ không phải lời phán. Hãy tìm hiểu đủ lâu trước khi cưới, thống nhất cách tiêu tiền và cách dùng thời gian rảnh, và giữ cho hai người những thói quen chung thay vì chỉ những cuộc vui."
    },

    trong_tinh_cam: "Trong một mối quan hệ, bạn thường là người che chở và chăm lo: nhớ người kia đã ăn chưa, ngủ được không, bao giờ đi khám. Thiên Lương khiến bạn yêu bằng sự chín chắn, chung thủy và hay nghĩ cho tương lai chung. Tuy vậy, bạn dễ biến tình yêu thành sự dạy bảo, và quen ở vai người lớn đến mức quên rằng mình cũng cần được vỗ về. Hãy thỉnh thoảng để người kia chăm lại bạn.",

    hon_nhan_thu_thach: {
      sang: "Thử thách của bạn trong hôn nhân là khoảng cách giữa người lo và người được lo. **Thiên Lương** sáng khiến bạn quen gánh, quen khuyên, nên người bạn đời dễ thấy mình bị coi như người cần dìu dắt. Những lời đúng nói nhiều lần cũng thành gánh nặng. Hãy học cách hỏi trước khi khuyên, và để người kia tự quyết những chuyện thuộc về họ.",
      ham: "Thử thách của bạn là sự lệch nhịp giữa tự do và cam kết. Khi **Thiên Lương** hãm địa, một trong hai người dễ có nhu cầu đi, chơi, sống theo ý riêng nhiều hơn mức người kia chấp nhận được. Bạn bè, cuộc vui bên ngoài, rượu chè có thể thành điểm va chạm lâu dài. Dẫu vậy, hai người vẫn giữ được nhau nếu thỏa thuận rõ khoảng tự do của mỗi bên và có những nghi thức chung không bỏ."
    },

    tat_ach: {
      sang: "Cây cổ thụ sống lâu không phải vì chưa từng gặp bão, mà vì rễ đủ sâu để đứng lại sau mỗi trận gió. **Thiên Lương** là thọ tinh, hành Mộc, nên khi sao sáng, bạn có sức hồi phục tốt, gặp bệnh thường gặp đúng thầy đúng thuốc. Tuy vậy, hệ Mộc là chỗ chịu tải: gan, mật, gân cơ và đôi mắt dễ mệt khi bạn đọc nhiều, ngủ muộn, lo nghĩ kéo dài hoặc ăn nhiều dầu mỡ. Căng gân cổ vai, mỏi mắt, khô mắt là những dấu hiệu sớm. Đó là chỗ cần để mắt, không phải lời chẩn đoán. Hãy khám định kỳ chức năng gan và mắt, giữ giờ ngủ trước nửa đêm, và cho mắt nghỉ sau mỗi giờ nhìn màn hình.",
      ham: "Có những mỏi mệt tích lại từ những đêm vui quá giờ và những bữa ăn vội giữa hai chuyến đi. Khi **Thiên Lương** hãm địa, gan và mật là chỗ dễ chịu tải nhất, nhất là khi bạn dùng nhiều rượu bia, đồ chiên rán, hoặc ngủ thất thường. Gân cơ dễ căng, dễ chấn thương nhỏ khi vận động hay di chuyển, mắt dễ mỏi và kém sớm. Dẫu vậy, tính giải ách của sao vẫn còn: điều phát hiện sớm thường xử lý được gọn. Hãy khám gan, mỡ máu và mắt định kỳ, hạn chế rượu bia, và giữ một giờ ngủ cố định ít nhất năm đêm mỗi tuần."
    },
    tang: ["gan", "mật", "gân", "mắt"],

    an_uong: "Cơ địa Mộc của Thiên Lương hợp với rau xanh, rau mầm, vị chua nhẹ, các món luộc, hấp và ăn đúng bữa. Bạn nên bớt rượu bia, đồ chiên rán, đồ nhiều dầu mỡ, vì gan và mật của bạn ghét sự quá đà. Một ấm trà thảo mộc buổi chiều thay cho ly cà phê thứ hai là thói quen đáng giữ.",
    van_dong: "Bạn hợp với vận động giúp giãn gân và nuôi hơi thở dài: yoga, thái cực quyền, đi bộ dưới tán cây, đạp xe nhẹ. Thiên Lương không cần sự gắng sức đột ngột; điều bạn cần là đều và bền. Hãy khởi động kỹ trước khi tập để tránh căng gân, và dành vài phút mỗi ngày cho bài tập mắt.",
    giac_ngu: "Giấc ngủ của bạn hay bị chiếm bởi nỗi lo cho người khác: con cái, cha mẹ, một người bạn đang gặp khó. Thiên Lương khiến bạn nằm xuống vẫn còn nghĩ cách giúp. Hãy ngủ trước mười một giờ để gan được nghỉ đúng nhịp, tắt màn hình sớm, và tập buông những việc không thuộc phần mình.",

    phuc_duc: {
      sang: "**Thiên Lương** sáng ở cung Phúc Đức là dấu hiệu phúc ấm dày: ông bà, cha mẹ từng làm nhiều việc thiện, dòng họ có người sống thọ hoặc làm nghề thầy, nghề thuốc. Bạn hay được che chở lúc khó mà không rõ từ đâu. Tiếp nối việc thiện là cách giữ cái phúc ấy.",
      ham: "Khi **Thiên Lương** hãm địa ở cung Phúc Đức, phúc của dòng họ có nhưng phân tán, người trong họ mỗi người một nơi, ít khi tựa được vào nhau. Bạn phải tự tạo chỗ dựa cho mình. Dẫu vậy, tính giải ách vẫn còn: bạn thường thoát nạn vào phút chót. Hãy vun phúc bằng lòng tốt có chừng mực."
    },
    phu_mau: {
      sang: "Cha mẹ bạn thường hiền hậu, có đạo đức, sống thọ và là chỗ dựa tinh thần lâu dài. **Thiên Lương** sáng ở cung Phụ Mẫu cho thấy bạn được dạy dỗ kỹ, được che chở lúc khó. Đôi khi sự bao bọc ấy hơi nhiều; hãy biết ơn mà vẫn giữ quyền tự quyết của mình.",
      ham: "Cha mẹ thương con nhưng hoàn cảnh nhiều đổi thay, có thể sống xa nhau hoặc phải vất vả mưu sinh nơi khác. Khi **Thiên Lương** hãm địa ở cung Phụ Mẫu, bạn tự lập sớm. Dẫu vậy, khi lớn lên, chính bạn sẽ là người trở về che chở cho bậc trên."
    },
    huynh_de: {
      sang: "Anh chị em của bạn thường hiền lành, biết nhường nhịn, trong nhà hay có một người đóng vai anh cả hoặc chị cả đúng nghĩa. **Thiên Lương** sáng ở cung Huynh Đệ cho thấy anh em giúp nhau lúc hoạn nạn. Hãy giữ những dịp sum họp đều đặn để tình thân không nhạt.",
      ham: "Anh chị em mỗi người một ngả, ít khi ở gần, tình cảm có nhưng thưa liên lạc. Khi **Thiên Lương** hãm địa ở cung Huynh Đệ, đôi khi bạn phải gánh thay một người anh em ham chơi hoặc đang gặp khó. Giúp có giới hạn sẽ giữ được cả tình lẫn sức."
    },
    tu_tuc: {
      sang: "Con cái của bạn thường ngoan, hiếu thảo, chín chắn sớm và có lòng thương người. **Thiên Lương** sáng ở cung Tử Tức cho thấy con là phúc về già, có thể theo nghề thầy, nghề thuốc. Hãy cho con không gian để tự trải nghiệm, thay vì che chắn mọi va vấp.",
      ham: "Con cái thông minh, hiếu động, thích khám phá và khó ngồi yên với khuôn phép. Khi **Thiên Lương** hãm địa ở cung Tử Tức, con có thể đến muộn hoặc sống xa cha mẹ khi lớn. Hãy dạy con kỷ luật bằng sự đồng hành, và tin rằng đứa trẻ đi xa vẫn biết đường về."
    },
    dien_trach: {
      sang: "**Thiên Lương** sáng ở cung Điền Trạch cho thấy nhà cửa yên ổn, có thể thừa hưởng nhà đất của ông bà hoặc được người thân giúp khi mua nhà. Bạn hợp với nơi ở yên tĩnh, có cây xanh, có góc đọc sách. Nhà cũ có nền nếp lại là nơi giữ phúc tốt.",
      ham: "Chuyện nhà cửa của bạn hay thay đổi: dọn nhà nhiều lần, ở thuê lâu, hoặc nhà đất của gia đình có lúc phải bán, phải chia. Khi **Thiên Lương** hãm địa ở cung Điền Trạch, hãy mua nhà khi tài chính thật sự vững, và ưu tiên nơi mình định ở lâu thay vì nơi tiện cho cuộc vui."
    },
    no_boc: {
      sang: "**Thiên Lương** sáng ở cung Nô Bộc cho thấy bạn hay gặp đồng nghiệp hiền, cấp trên có tâm và học trò biết ơn. Người quanh bạn coi bạn như người anh, người chị để hỏi ý. Giữ ranh giới giữa giúp đỡ và gánh thay sẽ giúp bạn không kiệt sức.",
      ham: "Khi **Thiên Lương** hãm địa ở cung Nô Bộc, bạn bè và đồng nghiệp đông nhưng phần lớn là bạn vui, ít người cùng gánh lúc khó. Có lúc bạn bị kéo vào cuộc chơi hoặc việc làm ăn của họ. Hãy chọn bạn theo cách họ cư xử khi bạn gặp chuyện, không theo cuộc vui."
    },
    thien_di: {
      sang: "Ra ngoài xã hội, bạn dễ được người lạ tin và tìm đến xin lời khuyên, được kính trọng như một người hiểu chuyện. **Thiên Lương** sáng ở cung Thiên Di báo hiệu đi xa gặp người giúp, gặp nạn có người gỡ. Làm việc hoặc học tập ở nơi khác thường mở thêm danh tiếng cho bạn.",
      ham: "Bạn có duyên với những chuyến đi, những vùng đất mới, và thường thấy mình sống động hơn khi xa nhà. Khi **Thiên Lương** hãm địa ở cung Thiên Di, đi xa vui nhưng dễ tiêu nhiều, dễ gặp bạn xấu. Hãy đi có kế hoạch, giữ giấy tờ cẩn thận, và chọn bạn đồng hành thật kỹ."
    },

    dai_van: {
      sang: "Có những chặng đời giống như được đứng dưới một tán cây lớn giữa trưa hè: nắng vẫn gắt, nhưng mình có chỗ để thở và để che cho người khác. Khi đại vận đi vào cung {cung} có **Thiên Lương** sáng, mười năm này nghiêng về được nâng đỡ, có người lớn giúp, có chuyện khó nhưng đều qua. Đây là chặng thuận để học thêm, lấy bằng cấp, chuyển sang vai cố vấn hoặc đào tạo, chăm lo sức khỏe và gia đình. Tuy vậy, giải ách nghĩa là có ách cần giải; đừng ngạc nhiên khi chặng này vẫn có vài phen sóng gió. Hãy dùng những năm đầu để tích lũy chuyên môn, những năm sau để chia sẻ lại cho người đi sau.",
      ham: "Có những chặng đời giống như một mùa đi xa: nhiều cảnh mới, nhiều người lạ, nhưng ít chỗ để dừng chân lâu. Khi đại vận đi vào cung {cung} có **Thiên Lương** hãm địa, mười năm này dễ có đổi chỗ ở, đổi việc, nhiều cuộc vui và nhiều khoản chi khó kiểm soát; chuyện gia đạo cũng cần để tâm hơn. Bạn có thể gặp rắc rối nhỏ về sức khỏe hay giấy tờ, rồi được người giúp gỡ ra. Dẫu vậy, đây là chặng mở mắt, học từ đời sống nhiều hơn từ sách. Hãy giữ một nguồn thu chính, hạn chế rượu bia, khám sức khỏe đều, và ghi lại những bài học để mang theo sang chặng sau."
    },

    luu_nien: "Năm tiểu hạn đi qua cung {cung}, nơi Thiên Lương tọa thủ, thường là năm có người lớn giúp đỡ, có dịp học thêm, thi cử hoặc nhận vai cố vấn. Tính giải ách giúp những rắc rối trong năm nhẹ đi, dù vẫn có lúc phải lo chuyện sức khỏe của bản thân hay người lớn tuổi trong nhà. Tuy vậy, nếu gặp Hóa Kỵ, Kình Dương hay Thiên Mã cùng sát tinh, năm đó dễ đi lại nhiều, tiêu nhiều. Hãy ưu tiên việc học và việc chăm sóc.",

    moc: {
      menh: "Bạn không cần đứng ở chỗ cao để được tìm đến, chỉ cần đứng đủ vững để người khác yên lòng khi đứng cạnh.",
      quan: "Bạn không làm việc để được nhìn thấy, mà để ai đi qua tay bạn cũng tốt hơn một chút.",
      tai: "Tiền của bạn không chảy theo đường tắt, mà tích lại theo tuổi nghề và lòng tin người khác đặt vào bạn.",
      phu_the: "Bạn biết che chở cho người mình thương, và cũng cần học cách để người ấy che chở lại mình.",
      tat_ach: "Gan, mắt và gân cơ là nơi giữ lại những đêm bạn thức để lo cho người khác.",
      dai_van: "Chặng này có ách, nhưng cũng có người giải; điều quan trọng là bạn có chịu nhận lời giúp hay không."
    }
  };

  /* ======================================================================
   * CẶP CHÍNH TINH ĐỒNG CUNG
   * ==================================================================== */
  ND.capChinhTinh["thien_co+thien_luong"] = {
    ten: "Cơ Lương",
    y: "Một người mưu tính, một người che chở: Thiên Cơ nhanh trí, nhiều phương án, Thiên Lương mang đạo lý và sự từng trải. Bộ **Cơ Lương** đồng cung ở Thìn và Tuất, nơi cả hai sao cùng miếu địa; sách xưa khen cách này “giỏi bàn binh”, tức là có tài luận việc, bày kế, đọc được thế cờ. Đây là cách của người tham mưu, người thầy hơn là người cầm quân. Gặp Văn Xương, Văn Khúc, Hóa Khoa thì chữ nghĩa, học hành nổi bật. Tuy vậy, hai sao cùng hành Mộc, cùng thiên về nghĩ, nên dễ bàn nhiều làm ít. Gặp nhiều sát tinh, bộ sao này hay hướng về tôn giáo, triết học hoặc nghề kỹ thuật tỉ mỉ.",
    menh: "Bạn là người hay được hỏi “theo bạn thì nên thế nào”, vì bạn vừa nhìn ra nhiều đường, vừa biết đường nào hợp lẽ. **Cơ Lương** thủ Mệnh cho bạn đầu óc phân tích sắc, lời nói có sức thuyết phục, và tấm lòng muốn giúp người tìm lối ra. Bạn chín chắn sớm, thích đọc, thích nghĩ, hay quan tâm đến những câu hỏi về lẽ sống. Dẫu vậy, bạn dễ nghĩ thay cả phần việc của người khác, rồi mệt vì những kế hoạch chưa ai bắt tay làm. Hãy biến lời khuyên thành một vai trò chính thức, có danh phận và có thù lao.",
    quan: "Hợp với vai tham mưu, cố vấn, giảng dạy, nghiên cứu, y dược, hoạch định chính sách; mạnh nhất khi được giao phần nghĩ và có người khác lo phần làm.",
    tai: "Tiền đến qua chuyên môn và lời tư vấn, đều mà không lớn; nên tránh những kế hoạch làm giàu nhanh, dù lý lẽ nghe hợp tai đến đâu.",
    phu_the: "Bạn đời thường hiểu chuyện, có học, hơn bạn ít nhiều về tuổi hoặc về sự chín chắn; hai người hợp nhau khi giữ được thói quen trò chuyện và cùng đọc, cùng học."
  };

  ND.capChinhTinh["vu_khuc+that_sat"] = {
    ten: "Vũ Sát",
    y: "Hai thanh thép đặt cạnh nhau: Vũ Khúc là tài tinh thực tế, Thất Sát là tướng tinh dám xông lên. Bộ **Vũ Sát** đồng cung ở Mão và Dậu, nơi Vũ Khúc đắc địa còn Thất Sát hãm, nên sức mạnh thường phải qua va đập mới thành hình. Sách xưa có ý rằng cách này dễ “vì tiền mà cầm dao”: kiếm tiền bằng nghề cứng, nghề nhiều rủi ro, hoặc va chạm vì chuyện tài chính. Đối cung có Thiên Phủ chiếu về, như cái kho chờ sẵn cho đồng tiền làm ra bằng mồ hôi. Tuy vậy, gặp Kình Dương, Hỏa Tinh, Hóa Kỵ thì cần cẩn trọng với kim khí, máy móc và những quyết định nóng vội về tiền.",
    menh: "Bạn là người không ngại việc nặng, không sợ đường khó, và hiếm khi chịu ngồi yên chờ thời. **Vũ Sát** thủ Mệnh cho bạn ý chí cứng như thép, đầu óc thực tế, khả năng ra quyết định nhanh trong chuyện tiền bạc và công việc. Tuổi trẻ thường vất vả, phải tự tay làm ra từng đồng, có những lần thất bại đau. Dẫu vậy, mỗi lần đứng dậy, bạn lại vững hơn trước. Điều cần giữ là tính nóng và sự cứng nhắc: hãy chừa đường lùi trong mọi cuộc thương lượng, và đừng quyết chuyện tiền khi đang giận.",
    quan: "Hợp với nghề cần gan dạ và kỹ thuật cứng: cơ khí, xây dựng, quân đội, công an, ngoại khoa, tài chính rủi ro cao; đi lên bằng thành tích đo được hơn là bằng quan hệ.",
    tai: "Tiền đến bằng mồ hôi và sự dám làm, có lúc dồn dập có lúc cạn; nên giữ một quỹ dự phòng dày và tránh vay nóng để xoay vòng.",
    phu_the: "Bạn đời thường cứng cỏi, tháo vát, giỏi việc tiền nhưng ít lời ngọt; hai người êm hơn khi cưới muộn một chút và tách bạch rõ chuyện tài chính chung, riêng."
  };

})(typeof window !== "undefined" ? window : globalThis);
