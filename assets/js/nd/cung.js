/* Thiên Bàn — nội dung cung và cấu trúc lá số (ND-CUNG)
 * Gồm: ND.cung, ND.vcdChung, ND.vcd, ND.tuHoaNghia, ND.tuHoaCung, ND.thanCu,
 *      ND.sinhKhac, ND.cucHanh, ND.hanhMenh, ND.napAm, ND.menhChu, ND.thanChu,
 *      ND.laiNhan, ND.tuan, ND.triet, ND.diemNhan, ND.tamPhuongGiai.
 * (ND.moBai / ND.ketMuc nằm ở nd/mobai.js, không thuộc file này.)
 * Toàn bộ câu chữ tự viết theo docs/STYLE.md. Cấu trúc theo docs/SPEC.md §6.3.
 * Token dùng: chỉ {cung} trong ND.tuan.chung và ND.triet.chung (giống phuTinh.chung).
 * Ghi chú ND.hanhMenh: "tinh" và "tang" là chuỗi; "mau", "huong", "so" là mảng;
 * thêm "tangDs" (mảng tên tạng) để bộ dựng bài dùng khi cần liệt kê.
 */
(function (g) {
  "use strict";
  var ND = g.ND = g.ND || {};

  /* ======================================================================
   * 12 CUNG
   * ==================================================================== */
  ND.cung = {
    menh: {
      ten: "Mệnh",
      chu: "cung về bản thân, tính cách và cốt cách bẩm sinh",
      gioiThieu: "Trong Tử Vi, cung Mệnh là căn phòng chính của cả ngôi nhà lá số: nơi đặt những chính tinh nói lên phản xạ đầu tiên, khí chất và cách bạn đứng giữa đời. Mười một cung còn lại đều được đọc trong tương quan với nó. Cung Mệnh mạnh không có nghĩa đời êm, mà nghĩa là bạn có sẵn một khung xương vững để chịu va đập. Cung Mệnh mỏng thì bạn dựa thêm vào tam phương và cung Thân để bù lại.",
      hoi: "Bạn là người thế nào khi không ai nhìn và không có gì phải chứng minh?"
    },
    phu_mau: {
      ten: "Phụ Mẫu",
      chu: "cung về cha mẹ, bề trên và nền giáo dưỡng ban đầu",
      gioiThieu: "Cung Phụ Mẫu đứng sát bên cung Mệnh, như bức tường đầu tiên che cho đứa trẻ trước khi nó tự đứng được. Cung này cho biết duyên của bạn với cha mẹ, cách bạn được dạy dỗ, và rộng ra là quan hệ với thầy, sếp, những người có quyền quyết thay bạn. Người xưa cũng xem ở đây chuyện giấy tờ, học hành thuở nhỏ. Đọc cung này không để phán xét cha mẹ, mà để hiểu những thói quen bạn mang theo từ mái nhà cũ.",
      hoi: "Bạn đã nhận được gì, và còn thiếu gì, từ những người đứng trước mình?"
    },
    phuc_duc: {
      ten: "Phúc Đức",
      chu: "cung về phúc phần, đời sống tinh thần và gốc rễ dòng họ",
      gioiThieu: "Cung Phúc Đức là cái nền không nhìn thấy của lá số. Nó nói về phúc phần dòng họ để lại, về sự an hay bất an trong tâm, về khả năng tận hưởng và sức chịu đựng khi gặp chuyện. Người xưa coi trọng cung này đến mức tin rằng phúc dày có thể đỡ cho một cung Mệnh mỏng. Hiểu theo cách hôm nay, đây là sức khỏe tinh thần dài hạn: thứ quyết định bạn đi đường dài được bao xa mà vẫn còn vui.",
      hoi: "Điều gì giữ cho bạn bình tâm khi mọi thứ bên ngoài đang chao đảo?"
    },
    dien_trach: {
      ten: "Điền Trạch",
      chu: "cung về nhà cửa, đất đai và cái kho tích lũy của bạn",
      gioiThieu: "Cung Điền Trạch là cái kho của lá số: nơi xem chuyện nhà cửa, đất đai, tài sản giữ lại được sau nhiều năm làm lụng. Nếu Tài Bạch là dòng tiền chảy qua tay thì Điền Trạch là phần đọng lại thành của để dành. Cung này cũng nói về không khí trong nhà, về chỗ bạn thấy mình thật sự được nghỉ. Một cung Điền Trạch tốt không nhất thiết là nhiều nhà, mà là biết giữ, biết vun cho nơi mình trở về.",
      hoi: "Bạn giữ của bằng cách nào, và nơi nào bạn thật sự gọi là nhà?"
    },
    quan_loc: {
      ten: "Quan Lộc",
      chu: "cung về công việc, sự nghiệp và cách bạn chịu áp lực nghề",
      gioiThieu: "Cung Quan Lộc cho biết bạn làm việc ra sao: hợp loại việc nào, đi lên bằng cách nào, và khi áp lực dồn tới thì phản ứng thế nào. Cung này đứng trong tam hợp với Mệnh và Tài Bạch, nên công việc của bạn luôn gắn với tính cách và với cách tiền đến. Người xưa gọi là đường công danh; ngày nay có thể hiểu rộng là mọi vai trò bạn gánh trong xã hội, kể cả khi không mang chức danh nào.",
      hoi: "Bạn hợp với loại việc nào, và vai trò nào khiến bạn bền bỉ nhất?"
    },
    no_boc: {
      ten: "Nô Bộc",
      chu: "cung về bạn bè, đồng nghiệp, người dưới và những người quanh mình",
      gioiThieu: "Cung Nô Bộc, có nơi gọi là cung Giao Hữu, nói về những người đi cùng bạn ngoài gia đình: bạn bè, đồng nghiệp, cộng sự, nhân viên, khách hàng. Thời xưa cung này xem chuyện người giúp việc trong nhà; thời nay nó cho biết bạn được ai giúp, dễ vướng với kiểu người nào, và có biết dùng người hay không. Mệnh sáng mà Nô Bộc yếu thường là người giỏi một mình, chỉ cần chọn bạn đồng hành kỹ hơn.",
      hoi: "Ai thật sự đứng cạnh bạn, và bạn chọn người đi cùng theo tiêu chí gì?"
    },
    thien_di: {
      ten: "Thiên Di",
      chu: "cung về đường xa, thế giới bên ngoài và cách người khác nhìn bạn",
      gioiThieu: "Cung Thiên Di đứng đối diện cung Mệnh, như tấm gương đặt bên kia căn phòng. Nó cho biết khi bước ra khỏi nhà, đi xa, đi làm ăn, giao tiếp với người lạ thì bạn gặp điều gì, và thiên hạ nhìn bạn ra sao. Vì xung chiếu thẳng vào Mệnh, cung này ảnh hưởng mạnh tới tính cách lẫn vận may ngoài xã hội. Có người ở nhà thì lặng lẽ, ra ngoài lại tỏa sáng; điều ấy thường hiện rõ ở đây.",
      hoi: "Khi ra khỏi vùng quen thuộc, bạn gặp thuận lợi hay va chạm nhiều hơn?"
    },
    tat_ach: {
      ten: "Tật Ách",
      chu: "cung về sức khỏe, thể trạng và những chỗ cơ thể chịu tải trước",
      gioiThieu: "Cung Tật Ách nói về thân thể: tạng nào dễ mệt trước, nhịp sinh hoạt nào hợp, những va chạm hay ốm vặt thường gặp. Đây không phải cung để chẩn đoán bệnh, mà là tấm bản đồ chỉ chỗ dày, chỗ mỏng để bạn biết nên giữ gìn ở đâu. Người xưa còn xem cung này như nơi “gánh đỡ” tai ương cho cung Mệnh. Đọc nó đúng cách là đọc một lời nhắc chăm sóc, khám định kỳ và nghỉ ngơi đúng lúc.",
      hoi: "Cơ thể bạn thường lên tiếng ở đâu khi bạn đã đi quá sức?"
    },
    tai_bach: {
      ten: "Tài Bạch",
      chu: "cung về tiền bạc, cách kiếm tiền và cách tiền rời đi",
      gioiThieu: "Cung Tài Bạch cho biết tiền đến với bạn bằng cửa nào và rời đi bằng cửa nào: nhanh hay chậm, đều hay theo đợt, nhờ sức mình hay nhờ người khác. Cung này nằm trong tam hợp với Mệnh và Quan Lộc, nên chuyện tiền luôn gắn với tính cách và nghề nghiệp của bạn. Tài Bạch đẹp không có nghĩa là giàu sẵn; nó cho thấy cách kiếm hợp nhất với bạn, và chỗ cần lắp một cái van để giữ tiền lại.",
      hoi: "Tiền của bạn đến từ đâu, và vì sao nó hay đi mất?"
    },
    tu_tuc: {
      ten: "Tử Tức",
      chu: "cung về con cái, học trò và những gì bạn để lại cho đời sau",
      gioiThieu: "Cung Tử Tức nói về con cái: duyên đến sớm hay muộn, cách bạn làm cha mẹ, và sợi dây gắn bó giữa hai thế hệ. Rộng hơn, cung này còn chỉ những người bạn nuôi dạy, dìu dắt như học trò, nhân viên trẻ, cả những dự án bạn coi như đứa con tinh thần. Đọc cung Tử Tức nên nhẹ tay, vì chuyện số con là chuyện của nhiều yếu tố; điều lá số nói rõ hơn là cách bạn yêu thương và kỳ vọng.",
      hoi: "Bạn muốn trao lại điều gì cho những người đi sau mình?"
    },
    phu_the: {
      ten: "Phu Thê",
      chu: "cung về hôn nhân, người bạn đời và cách bạn yêu",
      gioiThieu: "Cung Phu Thê cho biết bạn tìm gì ở người bạn đời, kiểu người dễ đến với bạn, và những thử thách hay lặp lại trong hôn nhân. Cung này xung chiếu với Quan Lộc, nên chuyện nhà và chuyện nghề của bạn thường kéo qua kéo lại lẫn nhau. Phu Thê có sao xấu không có nghĩa hôn nhân hỏng; nó chỉ ra chỗ cần nói rõ, cần nhường, cần chọn kỹ. Như mọi cung khác, đây là địa hình chứ không phải bản án.",
      hoi: "Bạn cần gì ở người đi cùng mình lâu dài, và mình mang tới điều gì?"
    },
    huynh_de: {
      ten: "Huynh Đệ",
      chu: "cung về anh chị em ruột và những người ngang hàng thân thiết",
      gioiThieu: "Cung Huynh Đệ nói về anh chị em ruột: thân hay xa, giúp nhau được bao nhiêu, và vai của bạn trong đám anh em. Ngày nay cung này còn được đọc rộng cho những người ngang hàng rất thân, như bạn cùng khởi nghiệp hay đồng môn lâu năm. Vì nằm kề cung Mệnh, nó thường phản chiếu không khí bạn lớn lên. Huynh Đệ có lực cản không nói anh em bất hòa, mà nhắc bạn sòng phẳng hơn trong tiền bạc và kỳ vọng.",
      hoi: "Trong những người ngang hàng, bạn là người đỡ hay người được đỡ?"
    }
  };

  /* ======================================================================
   * VÔ CHÍNH DIỆU
   * ==================================================================== */
  ND.vcdChung = "Có những căn phòng không ai ngồi giữa mà vẫn không trống: ánh sáng từ ô cửa đối diện vẫn rọi vào. Trong Tử Vi, cung không có chính tinh nào trong mười bốn sao lớn tọa thủ gọi là **vô chính diệu**. Khi đó, người xem mượn chính tinh ở cung xung chiếu (cung nằm đối diện) để đọc, đồng thời coi trọng hơn các phụ tinh và tam phương. Cung vô chính diệu thường linh động, dễ đổi theo hoàn cảnh, ít khung cứng; gặp Tuần hoặc Triệt, người xưa còn cho là có chỗ dựa. Trống không phải là thiếu, mà là chỗ còn để ngỏ.";

  ND.vcd = {
    menh: "Cung Mệnh vô chính diệu khiến bạn giống một dòng sông chưa định hình lòng chảy: dễ hòa vào môi trường, học nhanh, đổi vai linh hoạt. Ta mượn chính tinh từ cung Thiên Di đối diện, nên bạn thường được định hình bởi những gì gặp ngoài đời nhiều hơn người khác. Mặt trái là có lúc bạn không rõ mình muốn gì, dễ chạy theo kỳ vọng của người quanh. Chọn sớm vài giá trị làm mỏ neo, sự linh hoạt ấy sẽ thành lợi thế.",
    phu_mau: "Cung Phụ Mẫu vô chính diệu thường cho thấy hình bóng cha mẹ trong đời bạn không đậm một nét: có thể cha mẹ bận rộn, ở xa, hoặc việc dạy dỗ được chia cho ông bà, thầy cô. Ta mượn chính tinh cung Tật Ách đối diện để đọc, nên sức khỏe và tâm trạng của bạn đôi khi gắn với chuyện gia đình gốc. Điểm sáng là bạn tự lập sớm, ít bị khuôn sẵn. Hãy chủ động tìm cho mình những người thầy đáng tin.",
    phuc_duc: "Cung Phúc Đức vô chính diệu giống mảnh vườn chưa trồng cây lớn: đất vẫn có, nhưng hoa trái tùy người vun. Ta mượn chính tinh cung Tài Bạch đối diện, nên sự an lòng của bạn hay gắn với chuyện tiền bạc đã ổn hay chưa. Tâm trạng dễ đổi theo giai đoạn, lúc rất thảnh thơi, lúc lại bồn chồn không rõ lý do. Một thói quen tĩnh tâm đều đặn, một nếp nhà được giữ gìn, chính là phần phúc bạn tự gieo thêm.",
    dien_trach: "Cung Điền Trạch vô chính diệu cho thấy chuyện nhà cửa ít khi đứng yên: có thể chuyển nhà vài lần, ở thuê khá lâu, hoặc tích lũy theo từng đợt. Ta mượn chính tinh cung Tử Tức đối diện, nên con cái và gia đình nhỏ thường là động lực để bạn an cư. Điểm sáng là bạn dễ thích nghi với chỗ ở mới. Mục tiêu tài sản rõ ràng và giấy tờ chu đáo sẽ giữ cho cái kho không bị rò.",
    quan_loc: "Cung Quan Lộc vô chính diệu không có nghĩa thiếu sự nghiệp, mà là con đường nghề có nhiều ngã rẽ hơn người khác. Ta mượn chính tinh cung Phu Thê đối diện, nên người bạn đời hoặc cộng sự thân thiết thường ảnh hưởng không nhỏ tới lựa chọn nghề. Bạn có thể đổi ngành, làm nhiều việc cùng lúc, hoặc thành danh muộn. Đừng sốt ruột so với người đi thẳng một đường; kỹ năng mang theo được qua mọi nghề mới là vốn của bạn.",
    no_boc: "Cung Nô Bộc vô chính diệu cho thấy vòng bạn bè, đồng nghiệp hay đổi theo từng chặng đời: đổi việc, đổi chỗ ở là đổi luôn nhóm người quanh mình. Ta mượn chính tinh cung Huynh Đệ đối diện, nên cách bạn đối xử với anh chị em thường lặp lại với bạn bè. Ưu điểm là bạn dễ kết giao, ít ràng buộc. Điều cần giữ là chọn vài người thân tín để đi cùng lâu, thay vì để mọi mối quan hệ trôi theo hoàn cảnh.",
    thien_di: "Cung Thiên Di vô chính diệu khiến chuyện ra ngoài của bạn mang màu tùy duyên: có chuyến đi rất thuận, có chuyến lại lỡ dở chẳng rõ vì đâu. Ta mượn chính tinh từ cung Mệnh đối diện, nghĩa là người ngoài nhìn bạn khá đúng như bạn vốn là, ít lớp vỏ. Người như vậy thường thật, dễ được tin, nhưng cũng ít được ai đánh bóng giùm. Hãy chuẩn bị kỹ trước những chuyến đi và những cuộc gặp quan trọng thay vì trông vào may rủi.",
    tat_ach: "Cung Tật Ách vô chính diệu thường cho thấy cơ thể không có một tạng yếu nổi bật, nhưng sức khỏe lại dễ dao động theo tâm trạng và hoàn cảnh sống. Ta mượn chính tinh cung Phụ Mẫu đối diện, nên thể trạng của bạn hay mang dấu ấn di truyền từ cha mẹ. Vì vậy, nên để ý tiền sử sức khỏe của gia đình và khám định kỳ đều đặn. Nhịp ngủ, nhịp ăn ổn định là cái khung đỡ tốt nhất cho bạn.",
    tai_bach: "Cung Tài Bạch vô chính diệu giống một cánh đồng chưa đào mương: nước vẫn về, nhưng chảy theo địa hình chứ không theo kênh. Tiền của bạn thường đến theo đợt, từ nhiều nguồn, khó đoán trước. Ta mượn chính tinh cung Phúc Đức đối diện, nên tâm thế và sự an lòng ảnh hưởng mạnh tới cách bạn kiếm và tiêu. Hãy tự đào lấy con mương cho mình: một khoản tiết kiệm cố định, một quy tắc chi tiêu đơn giản mà bạn giữ được.",
    tu_tuc: "Cung Tử Tức vô chính diệu cho thấy duyên con cái của bạn không theo khuôn sẵn: có thể đến muộn, có thể bạn gắn bó với con nuôi, con của người thân, hoặc với học trò. Ta mượn chính tinh cung Điền Trạch đối diện, nên sự ổn định của mái nhà thường quyết định không khí nuôi dạy. Đây là chỗ để ngỏ, không phải chỗ thiếu. Khi đã có con, hãy để con lớn lên theo cách riêng, đừng ép vào một bản mẫu.",
    phu_the: "Cung Phu Thê vô chính diệu khiến chuyện tình cảm của bạn khó đoán hơn người khác: người bạn đời có thể khác hẳn hình mẫu ban đầu, hoặc duyên đến qua công việc, qua một khúc quanh bất ngờ. Ta mượn chính tinh cung Quan Lộc đối diện, nên môi trường làm việc thường là nơi bạn gặp người thương. Hôn nhân cần thời gian để định hình; cưới muộn một chút, hiểu nhau kỹ hơn một chút, đường chung thường lại êm hơn.",
    huynh_de: "Cung Huynh Đệ vô chính diệu cho thấy tình anh chị em của bạn không đậm, không nhạt, tùy giai đoạn mà gần hay xa. Có thể nhà ít anh em, hoặc mỗi người một phương từ sớm. Ta mượn chính tinh cung Nô Bộc đối diện, nên đôi khi bạn bè thân lại gần gũi như ruột thịt. Đó không phải thiếu sót. Giữ liên lạc đều đặn và rõ ràng chuyện tiền bạc sẽ giúp mối dây ấy bền hơn."
  };

  /* ======================================================================
   * TỨ HÓA — NGHĨA CHUNG
   * ==================================================================== */
  ND.tuHoaNghia = {
    loc: "Trong Tử Vi, **Hóa Lộc** là sao của sự trôi chảy: lộc ăn, lộc tiền, và rộng hơn là duyên với người, với việc. Cung có Hóa Lộc như được mở thêm một cửa vào, mọi chuyện ở đó thường đến dễ hơn, ít phải cưỡng cầu. Hóa Lộc còn làm các sao đứng cạnh mềm lại. Tuy vậy, cái đến dễ thì cũng dễ đi; người xưa nhắc Lộc cần một cái kho để giữ, như Lộc Tồn hay một cung Điền Trạch vững. Hiểu đúng, Hóa Lộc là nơi bạn có lợi thế tự nhiên, nên dùng để mở đường, không phải để ỷ lại.",
    quyen: "**Hóa Quyền** là sao của sức nắm giữ: quyền quyết, năng lực và ý chí muốn tự định đoạt. Cung nào có Hóa Quyền, ở đó bạn thường muốn cầm lái, khó chịu khi bị người khác quyết thay, và cũng có đủ sức để gánh. Sao này làm chính tinh đi cùng mạnh thêm, cứng thêm. Điểm sáng là khả năng chịu trách nhiệm, dám đứng mũi chịu sào. Mặt trái là dễ thành áp đặt, dễ tranh phần hơn, nhất là ở những cung về người như Phu Thê, Huynh Đệ. Quyền dùng để giữ việc thì quý, dùng để giữ thể diện thì mệt.",
    khoa: "**Hóa Khoa** là sao của tiếng tốt và học vấn: bằng cấp, sự được ghi nhận, lòng tin của người khác dành cho bạn. Cung có Hóa Khoa thường được nhìn bằng con mắt thiện cảm, gặp chuyện cũng dễ có người đứng ra nói giúp, nên người xưa coi Khoa như một vị giải thần nhẹ nhàng. Sao này hợp với việc cần uy tín lâu dài hơn là thắng nhanh. Dẫu vậy, Khoa thiên về tiếng hơn miếng; nếu chỉ lo giữ hình ảnh, bạn dễ bỏ lỡ những cơ hội cần chút liều. Tiếng tốt là vốn, hãy để nó dẫn tới việc thật.",
    ky: "**Hóa Kỵ** là sao của sự vướng mắc: chỗ lòng bạn cứ quay lại, chỗ dễ có thị phi, hiểu lầm, chậm trễ. Cung có Hóa Kỵ giống một nút thắt trên sợi dây, càng kéo mạnh càng chặt. Nhưng Kỵ không chỉ là điều xấu. Chính vì bận lòng, bạn cũng dồn vào đó nhiều tâm sức nhất, nên sau nhiều năm đây thường là nơi bạn hiểu sâu hơn ai hết. Gặp Hóa Lộc, Hóa Khoa hay các sao giải, nút thắt được nới bớt. Cách giữ là chậm lại, nói rõ, ghi chép kỹ, và đừng để một nỗi lo nuốt hết các cung còn lại."
  };

  /* ======================================================================
   * TỨ HÓA THEO CUNG — 48 ĐOẠN
   * ==================================================================== */
  ND.tuHoaCung = {
    loc: {
      menh: "**Hóa Lộc** ở cung Mệnh cho bạn một thứ duyên dễ thấy: người lạ dễ có cảm tình, cơ hội hay tự gõ cửa, và bạn có khiếu làm mềm những cuộc gặp căng thẳng. Lỡ sai, bạn thường được cho thêm một lần thử. Tuy vậy, cái gì đến dễ cũng dễ khiến mình chủ quan. Hãy biến duyên thành uy tín bằng những việc làm đến nơi đến chốn, để lộc không chỉ ghé qua rồi đi.",
      phu_mau: "**Hóa Lộc** ở cung Phụ Mẫu cho thấy bạn được bề trên nâng đỡ: cha mẹ có điều kiện lo cho bạn, hoặc thầy, sếp sẵn lòng mở đường. Chuyện giấy tờ, thủ tục, học hành thường suôn sẻ hơn người. Điều cần giữ là đừng quen dựa vào chỗ đỡ ấy đến mức ngại tự đi. Sự nâng đỡ quý nhất là khi bạn dùng nó làm bàn đạp, rồi đến lượt mình đỡ người khác.",
      phuc_duc: "**Hóa Lộc** ở cung Phúc Đức là dấu hiệu của một cái nền ấm: dòng họ có phúc, lòng bạn dễ an, biết tận hưởng những niềm vui nhỏ. Gặp chuyện khó, bạn thường có cách tự xoa dịu và có người thân đỡ lời. Mặt trái là đôi khi ham hưởng hơn ham làm, dễ nuông chiều bản thân. Hưởng có chừng và gieo thêm điều tốt, phúc ấy sẽ chảy tiếp sang đời sau.",
      dien_trach: "**Hóa Lộc** ở cung Điền Trạch thuận cho chuyện nhà đất và tích lũy lâu dài. Bạn có thể được thừa hưởng, hoặc gặp cơ hội mua bán nhà cửa vào lúc thuận. Không khí trong nhà thường ấm, có của ăn của để. Điều cần giữ là đừng ôm quá nhiều tài sản bằng tiền vay chỉ vì thấy dễ; cái kho tốt nhất là cái kho không làm bạn mất ngủ.",
      quan_loc: "**Hóa Lộc** ở cung Quan Lộc cho thấy công việc là nơi lộc chảy vào rõ nhất: dễ được giao việc tốt, dễ gặp đúng người đúng lúc, nghề nuôi được bạn. Bạn hợp với những việc có tương tác, có khách, có trao đổi qua lại. Mặt trái là lời mời đến quá dễ khiến bạn nhận tràn lan. Biết chọn việc đáng dồn sức, lộc nghề sẽ thành sự nghiệp chứ không chỉ là những đợt may.",
      no_boc: "**Hóa Lộc** ở cung Nô Bộc cho thấy bạn bè, đồng nghiệp và khách hàng là nguồn lộc đáng kể: người ta giới thiệu việc cho bạn, mở cửa cho bạn. Bạn có khiếu giữ quan hệ và làm người khác thấy mình được trân trọng. Điều cần để ý là chi phí cho xã giao, cho những lần nể mà nhận lời. Lộc từ người nên được trả bằng sự tử tế, không phải bằng sự cả nể.",
      thien_di: "**Hóa Lộc** ở cung Thiên Di là dấu hiệu ra ngoài thì gặp may: đi xa, đổi chỗ, làm ăn với người lạ thường có lợi hơn ngồi yên một nơi. Ở môi trường mới, bạn dễ được thiện cảm. Mặt trái là ở nhà lâu thì thấy bí bách, dễ trì trệ. Hãy cho mình những chuyến đi, những vòng giao tiếp mới đều đặn, vì cửa lộc của bạn mở ra phía bên ngoài.",
      tat_ach: "**Hóa Lộc** ở cung Tật Ách cho cơ thể một sức hồi phục tốt: ốm cũng mau qua, chữa thường gặp đúng thầy đúng thuốc. Tuy vậy, Lộc ở đây cũng là lộc ăn uống, nên chỗ dễ chịu tải lại hay đến từ chính sự hưởng thụ: ăn nhiều, ngủ muộn, ngồi lâu. Giữ nhịp ăn uống điều độ và khám định kỳ là cách để cái phúc khỏe mạnh này ở lại lâu.",
      tai_bach: "**Hóa Lộc** ở cung Tài Bạch là thế tiền vào khá trôi: bạn có nhiều mạch thu, dễ thấy cơ hội kiếm tiền mà người khác bỏ qua. Tiền thường đến qua giao dịch, buôn bán, tư vấn, những việc có người qua lại. Mặt trái của dòng chảy mạnh là chảy đi cũng nhanh. Bạn cần một cái van: tách ngay một phần thu nhập để giữ, trước khi bắt đầu tiêu.",
      tu_tuc: "**Hóa Lộc** ở cung Tử Tức cho thấy con cái là nguồn vui, có khi là nguồn lộc: con dễ nuôi, có duyên, lớn lên biết đỡ đần. Bạn cũng hợp với việc dạy dỗ, dìu dắt người trẻ, và những gì bạn gieo cho thế hệ sau thường đơm quả. Điều cần giữ là đừng nuông chiều quá tay chỉ vì thương; lộc của con bền nhất khi con được tập tự đứng trên đôi chân mình.",
      phu_the: "**Hóa Lộc** ở cung Phu Thê báo hiệu người bạn đời có duyên, dễ mến, và thường mang thêm lộc vào nhà. Hai người có thể cùng làm ăn, cùng vun vén khá thuận. Tình cảm dễ bắt đầu, quanh bạn cũng không thiếu người để ý. Điều cần giữ là sự rõ ràng: chuyện tiền bạc chung, ranh giới với người khác giới. Lộc trong hôn nhân chỉ bền khi cả hai cùng giữ.",
      huynh_de: "**Hóa Lộc** ở cung Huynh Đệ cho thấy anh chị em hòa thuận, có thể giúp nhau về tiền bạc hoặc cơ hội. Những người bạn thân như ruột thịt cũng hay mang lộc tới. Hợp tác với người nhà có thể thuận, miễn là sòng phẳng từ đầu. Đừng để tình thân làm lỏng chuyện sổ sách; giữ rõ ràng chính là cách giữ tình anh em được lâu."
    },
    quyen: {
      menh: "**Hóa Quyền** ở cung Mệnh cho bạn một cột sống cứng: có chủ kiến, muốn tự quyết, gặp việc khó thường xắn tay vào trước. Người quanh dễ nhìn bạn như người cầm trịch. Điểm sáng là sức gánh vác và sự quyết đoán. Mặt trái là đôi khi khó nghe lời trái ý, dễ biến góp ý thành chuyện hơn thua. Mạnh mà biết lắng nghe, bạn sẽ được nể chứ không chỉ được sợ.",
      phu_mau: "**Hóa Quyền** ở cung Phụ Mẫu cho thấy cha mẹ hoặc bề trên có tiếng nói lớn trong đời bạn: nghiêm, có quyền, đặt kỳ vọng rõ. Bạn được rèn kỷ luật sớm, nhưng cũng có thể từng thấy ngột ngạt. Ở chỗ làm, bạn hay gặp cấp trên mạnh tay. Cách dùng tốt là học lấy cái giỏi của họ, đồng thời tập nói rõ chỗ mình khác, bằng việc làm thay vì bằng phản kháng.",
      phuc_duc: "**Hóa Quyền** ở cung Phúc Đức cho bạn một nội lực tinh thần vững: ít bị dắt mũi, có niềm tin riêng, khó lay. Dòng họ có thể có người từng giữ vai trò quan trọng. Mặt trái là đầu óc ít khi chịu nghỉ, việc gì cũng muốn kiểm soát, nên dễ căng. Học cách buông những chuyện ngoài tầm tay sẽ giúp nội lực ấy thành sự bình thản thay vì sự gồng.",
      dien_trach: "**Hóa Quyền** ở cung Điền Trạch cho thấy bạn là người cầm quyết trong chuyện nhà cửa, tài sản: tự quản, tự chọn, tự sửa sang. Bạn có sức mở rộng nhà đất, gây dựng cơ ngơi. Tuy vậy, Quyền ở đây cũng dễ kéo theo tranh chấp về ranh giới, quyền sở hữu. Giấy tờ rõ ràng và bàn bạc với người cùng ở sẽ giúp bạn giữ được cả nhà lẫn hòa khí.",
      quan_loc: "**Hóa Quyền** ở cung Quan Lộc là một trong những vị trí đẹp nhất của sao này: bạn có năng lực quản lý, được giao quyền, hợp vai dẫn dắt. Công việc càng có trách nhiệm rõ, bạn càng bền. Mặt trái là dễ ôm hết việc, khó tin giao cho người khác, và có lúc độc đoán. Quyền chỉ thật sự lớn khi bạn biết trao bớt quyền cho đúng người.",
      no_boc: "**Hóa Quyền** ở cung Nô Bộc cho thấy người quanh bạn thường có năng lực và cá tính mạnh: đồng nghiệp giỏi, cấp dưới có chính kiến. Điều này giúp việc chạy, nhưng cũng dễ sinh chuyện lấn vai, bị qua mặt hoặc bị bạn bè áp đặt. Phân rõ quyền hạn từ đầu, và chọn những người mạnh nhưng cùng hướng, bạn sẽ có một đội đáng tin.",
      thien_di: "**Hóa Quyền** ở cung Thiên Di cho bạn uy thế khi ra ngoài: ở nơi lạ vẫn đứng vững, dễ được nể, hợp với việc phải đàm phán hay đại diện. Người ngoài nhìn bạn như người có bản lĩnh. Mặt trái là va chạm cũng nhiều hơn, nhất là khi gặp người cũng muốn cầm trịch. Mềm trong lời nói, cứng trong nguyên tắc là cách đi xa mà ít vấp.",
      tat_ach: "**Hóa Quyền** ở cung Tật Ách cho thấy thể lực khá, sức chịu đựng cao, nhưng bạn cũng là người hay gồng: mệt vẫn làm, đau vẫn cố. Vì thế khi cơ thể lên tiếng thì thường đã dồn tải khá lâu. Hãy coi việc nghỉ ngơi là một phần của kỷ luật chứ không phải sự yếu đuối, và đi khám khi thấy dấu hiệu lạ thay vì chờ tự khỏi.",
      tai_bach: "**Hóa Quyền** ở cung Tài Bạch cho bạn khả năng nắm tiền: kiếm bằng năng lực thật, quản lý tài chính chặt, dám ra quyết định lớn. Bạn hợp với vai trò cầm ngân sách hoặc tự kinh doanh. Mặt trái là tay đầu tư đôi khi mạnh quá mức cần, dễ tin tuyệt đối vào phán đoán của mình. Đặt giới hạn rủi ro trước khi xuống tiền sẽ giữ cho cái quyền ấy không thành gánh nặng.",
      tu_tuc: "**Hóa Quyền** ở cung Tử Tức cho thấy con cái có cá tính, có chủ kiến, có khi bướng từ nhỏ. Bạn cũng dễ là cha mẹ đặt kỳ vọng cao, muốn vạch sẵn đường cho con. Hai cái mạnh gặp nhau thì dễ va. Đối thoại thay vì ra lệnh, cho con quyền chọn trong một khuôn khổ rõ ràng, bạn sẽ nuôi được một người mạnh mẽ mà vẫn gần mình.",
      phu_the: "**Hóa Quyền** ở cung Phu Thê cho thấy người bạn đời có năng lực, có tiếng nói, thường là người quyết nhiều việc trong nhà. Bạn có thể được đỡ đần rất nhiều, nhưng cũng dễ có những cuộc giằng co ai đúng ai sai. Chia vai rõ ràng, mỗi người làm chủ một mảng, và tránh tranh quyền trước mặt người ngoài là cách giữ cho hai cái mạnh cùng hướng.",
      huynh_de: "**Hóa Quyền** ở cung Huynh Đệ cho thấy trong nhà có người anh chị em giỏi giang, có vị thế, hoặc chính bạn là người được trông cậy. Anh chị em có thể giúp nhau bằng quan hệ và sự quyết đoán. Mặt trái là dễ tranh phần trưởng, tranh tiếng nói trong việc chung của gia đình. Biết nhường đúng lúc không làm bạn nhỏ đi, mà giữ được chỗ dựa lâu dài."
    },
    khoa: {
      menh: "**Hóa Khoa** ở cung Mệnh cho bạn một vẻ đứng đắn, dễ tin: nói năng có chừng mực, học được, và thường để lại ấn tượng tốt. Lúc khó, hay có người sẵn lòng nói đỡ cho bạn. Điểm sáng là uy tín được tích lũy bền. Mặt trái là bạn có thể quá giữ hình ảnh, ngại thừa nhận mình chưa biết. Dám hỏi, dám sai một chút, tiếng tốt của bạn sẽ có thêm chiều sâu.",
      phu_mau: "**Hóa Khoa** ở cung Phụ Mẫu cho thấy nhà có nền nếp, cha mẹ coi trọng học hành và lễ nghĩa. Bạn thường được thầy cô quý, chuyện thi cử, giấy tờ ít trắc trở. Bề trên giúp bạn chủ yếu bằng lời khuyên và sự giới thiệu, hơn là bằng tiền bạc. Hãy giữ những mối quan hệ thầy trò, vì đó là những cánh cửa mở ra bằng chữ tín.",
      phuc_duc: "**Hóa Khoa** ở cung Phúc Đức là dấu hiệu của một tâm hồn thanh, ham học, có thiên hướng tìm hiểu đạo lý và cái đẹp. Dòng họ có thể có truyền thống học hành hoặc có người được tiếng tốt. Gặp nạn, bạn thường được giải nhờ quý nhân hoặc nhờ chính sự tỉnh táo của mình. Đọc, viết, học thêm một điều mới là cách bạn nạp lại năng lượng.",
      dien_trach: "**Hóa Khoa** ở cung Điền Trạch cho thấy nhà của bạn có nếp, có không khí văn hóa: nhiều sách, gọn gàng, khách đến thấy dễ chịu. Tài sản thường có giấy tờ rõ ràng, ít tranh chấp. Bạn không nhất thiết giàu nhà đất, nhưng giữ được những gì mình có. Khi mua bán bất động sản, hãy dựa vào tư vấn chuyên môn, vì đó đúng là điểm mạnh của Khoa.",
      quan_loc: "**Hóa Khoa** ở cung Quan Lộc cho bạn danh tiếng nghề nghiệp: bằng cấp, chuyên môn, được đồng nghiệp ghi nhận. Bạn hợp với việc cần uy tín lâu dài như giảng dạy, tư vấn, nghiên cứu, viết lách, làm chuyên gia. Thăng tiến có thể không nhanh nhưng ít đổ. Mặt trái là đôi khi tiếng lớn hơn miếng; hãy chắc rằng danh tiếng của bạn đi kèm thu nhập xứng đáng.",
      no_boc: "**Hóa Khoa** ở cung Nô Bộc cho thấy bạn hay quen người có học, có tiếng, và thường được giới thiệu qua những người tử tế. Bạn bè giúp bạn bằng kiến thức, lời khuyên, bằng chính uy tín của họ. Đồng nghiệp đánh giá bạn cao. Điều cần giữ là đừng ngại nhờ giúp thực tế khi cần; những người quý bạn thường sẵn lòng hơn bạn nghĩ.",
      thien_di: "**Hóa Khoa** ở cung Thiên Di cho bạn tiếng tốt bên ngoài: đi đâu cũng dễ được giới thiệu tử tế, ở nơi lạ vẫn có người tin. Bạn hợp với việc đại diện, giao tiếp chuyên môn, học tập hoặc làm việc ở xa. Gặp sự cố dọc đường, thường có người chìa tay giúp. Hãy giữ gìn danh tiếng ấy, vì nó là tấm giấy thông hành vô hình của bạn.",
      tat_ach: "**Hóa Khoa** ở cung Tật Ách là một sao giải nhẹ cho thân thể: có bệnh thì dễ gặp thầy giỏi, chữa đúng hướng, hồi phục êm. Bạn cũng có ý thức tự tìm hiểu về sức khỏe của mình. Điều cần nhớ là Khoa giúp gặp đúng người, không thay được việc tự chăm sóc. Khám định kỳ và nghe lời chuyên môn là cách dùng trọn phần may này.",
      tai_bach: "**Hóa Khoa** ở cung Tài Bạch cho thấy tiền đến với bạn nhờ uy tín và chuyên môn: không ồ ạt, nhưng sạch và đều. Bạn hợp với nguồn thu từ tư vấn, giảng dạy, nghề có chứng chỉ, sản phẩm mang tên mình. Bạn cũng quản lý tiền khá có hệ thống. Mặt trái là đôi khi ngại nói chuyện tiền, nhận ít hơn giá trị mình thật sự mang lại.",
      tu_tuc: "**Hóa Khoa** ở cung Tử Tức cho thấy con cái hiếu học, nền nã, có thể đem lại niềm tự hào về học hành và danh tiếng. Bạn là kiểu cha mẹ chú trọng giáo dục, sẵn lòng đầu tư cho con đi học. Bạn cũng hợp dìu dắt học trò. Điều cần giữ là đừng để kỳ vọng về thành tích che mất những niềm vui đơn giản của tuổi nhỏ.",
      phu_the: "**Hóa Khoa** ở cung Phu Thê cho thấy người bạn đời lịch thiệp, có học, có tiếng tốt, và mối quan hệ được người ngoài nhìn bằng con mắt quý trọng. Hai người dễ tôn trọng nhau. Mặt trái là vì giữ thể diện, có khi cả hai ngại nói thẳng điều không vui, để lâu thành khoảng cách. Một cuộc nói chuyện thật lòng đáng giá hơn nhiều bức ảnh đẹp.",
      huynh_de: "**Hóa Khoa** ở cung Huynh Đệ cho thấy anh chị em có học, có nếp, giúp nhau bằng lời khuyên và sự giới thiệu. Nhà có thể có người theo đường học thuật hoặc có tiếng trong nghề. Quan hệ anh em ít ồn ào, giữ được sự tôn trọng, đôi khi hơi khách sáo. Một lời hỏi han chân thành đúng lúc sẽ kéo mọi người lại gần nhau hơn."
    },
    ky: {
      menh: "**Hóa Kỵ** ở cung Mệnh khiến bạn hay nghĩ nhiều, dễ tự trách và mang những nỗi bận lòng dai dẳng hơn người. Bạn có thể bị hiểu lầm vì nói quá thẳng hoặc im lặng quá lâu. Tuy vậy, chính sự day dứt ấy cho bạn khả năng đào sâu, theo một việc đến cùng. Gọi được tên nỗi lo và đặt nó xuống đúng lúc, bạn sẽ dùng được sức nặng ấy thay vì bị nó kéo.",
      phu_mau: "**Hóa Kỵ** ở cung Phụ Mẫu cho thấy giữa bạn và cha mẹ, bề trên có một khoảng cách cần thời gian để lấp: khác quan điểm, ít trò chuyện, hoặc nỗi lo về sức khỏe của các cụ. Giấy tờ, thủ tục cũng dễ vướng. Đừng coi đó là lỗi của riêng ai. Kiểm tra kỹ hồ sơ, chủ động mở một cuộc trò chuyện bình thản, nút thắt sẽ được nới dần.",
      phuc_duc: "**Hóa Kỵ** ở cung Phúc Đức khiến tâm khó yên: hay lo xa, khó ngủ khi có chuyện, dễ ôm việc của người khác vào lòng. Có thể dòng họ còn những câu chuyện chưa khép. Đây là lời nhắc chăm đời sống tinh thần nghiêm túc như chăm thân thể: có khoảng lặng mỗi ngày, có người để tâm sự, và khi cần thì tìm đến người có chuyên môn.",
      dien_trach: "**Hóa Kỵ** ở cung Điền Trạch cho thấy chuyện nhà cửa hay có việc: sửa chữa, chuyển dời, giấy tờ chậm, hoặc bất đồng với người cùng ở. Tài sản có thể bị kẹt lại, khó xoay. Khi mua bán nhà đất, hãy kiểm tra pháp lý kỹ gấp đôi và tránh vay quá sức. Một mái nhà gọn gàng, giấy tờ rõ ràng sẽ giảm hẳn những phiền lòng này.",
      quan_loc: "**Hóa Kỵ** ở cung Quan Lộc cho thấy đường nghề có những đoạn lắm đá: dễ gặp thị phi nơi làm việc, việc giao bị chậm, hoặc bị đánh giá chưa đúng sức. Nhưng Kỵ cũng là chỗ bạn dồn tâm sức nhiều nhất, nên dễ thành người chuyên sâu, hiểu nghề tận gốc. Ghi chép rõ ràng, giữ bằng chứng công việc, chọn môi trường minh bạch sẽ giúp bạn đi bền.",
      no_boc: "**Hóa Kỵ** ở cung Nô Bộc là lời nhắc chọn bạn mà chơi: dễ gặp người nhờ vả rồi quên ơn, cộng sự không giữ lời, hoặc hiểu lầm trong nhóm. Vì cả nể, bạn có thể nhận phần thiệt về mình. Không cần khép lòng, chỉ cần rõ ràng: thỏa thuận thành văn bản, cho vay trong mức mất được, và giữ khoảng cách với người hay đưa chuyện.",
      thien_di: "**Hóa Kỵ** ở cung Thiên Di cho thấy ra ngoài dễ gặp chuyện không như ý: lời nói bị hiểu sai, đi đường gặp trục trặc, hoặc ở nơi mới thấy khó hòa nhập. Người ngoài có thể nhìn bạn khắt khe hơn thực tế. Hãy chuẩn bị kỹ trước mỗi chuyến đi, cẩn trọng khi cầm lái, và để việc làm nói thay mình ở những môi trường còn lạ.",
      tat_ach: "**Hóa Kỵ** ở cung Tật Ách là lời nhắc theo dõi sức khỏe đều đặn: cơ thể có xu hướng mang những vấn đề âm ỉ, kéo dài hơn là cấp tính. Điều đó không có nghĩa là bệnh nặng, mà là cần kiên nhẫn trong chăm sóc. Khám định kỳ, theo dõi các chỉ số, và đừng tự ý bỏ dở liệu trình là cách giữ cho nút thắt này không siết lại.",
      tai_bach: "**Hóa Kỵ** ở cung Tài Bạch cho thấy tiền bạc là nơi bạn hay bận lòng: tiền vào chậm, bị giữ, nợ khó đòi, hoặc chi tiêu ngoài dự tính. Bạn có thể lo về tiền nhiều hơn mức cần. Mặt tốt là sự cẩn trọng giúp bạn tránh những vụ liều lĩnh. Sổ sách rõ ràng, quỹ dự phòng, và không đứng ra bảo lãnh tùy tiện là ba cái chốt giữ của.",
      tu_tuc: "**Hóa Kỵ** ở cung Tử Tức cho thấy chuyện con cái là nơi bạn hay lo nghĩ: duyên con đến chậm, nuôi dạy vất vả, hoặc khoảng cách thế hệ khó nói thành lời. Đó là dấu của sự quan tâm sâu, không phải điềm xấu. Lắng nghe con nhiều hơn khuyên, chấp nhận con khác mình, bạn sẽ thấy nỗi lo dần chuyển thành sự gắn bó.",
      phu_the: "**Hóa Kỵ** ở cung Phu Thê báo hiệu tình cảm hay vướng ở chỗ hiểu lầm: một người nghĩ mình đã nói rõ, người kia lại hiểu khác. Có thể duyên đến muộn, hoặc phải qua vài lần lỡ dở trước khi yên. Đây không phải bản án, mà là lời nhắc: nói thẳng, nói sớm, đừng để chuyện nhỏ tích lại. Cưới khi đã hiểu nhau đủ lâu thường êm hơn.",
      huynh_de: "**Hóa Kỵ** ở cung Huynh Đệ cho thấy anh chị em dễ có khúc mắc: khác tính, ít gặp, hoặc vướng chuyện tiền nong, chia phần. Bạn có thể là người phải gánh thay nhiều hơn. Hãy tách bạch chuyện tiền với chuyện tình: cho thì cho hẳn, vay thì giấy tờ rõ. Giữ được sự sòng phẳng, tình anh em vẫn còn chỗ để ấm lại."
    }
  };

  /* ======================================================================
   * THÂN CƯ — cung Thân chỉ rơi vào 6 cung này
   * ==================================================================== */
  ND.thanCu = {
    menh: "Khi **Thân cư Mệnh**, tức Mệnh và Thân cùng nằm một cung, con người bẩm sinh và con người bạn trở thành về sau gần như trùng khít. Bạn ít đổi khác theo năm tháng: thời trẻ thế nào thì về sau vẫn giữ cái lõi ấy. Điểm sáng là sự nhất quán, tự lực, ít bị hoàn cảnh xô lệch. Mặt trái là mọi sức nặng dồn vào một cung, nên Mệnh tốt thì rất tốt, mà có chỗ mỏng thì khó bù từ nơi khác. Bạn cần chủ động học thêm những cách sống khác mình để mềm ra theo tuổi.",
    phuc_duc: "**Thân cư Phúc Đức** cho thấy nửa đời sau của bạn đặt nặng vào đời sống tinh thần, sự an lòng và gốc rễ dòng họ. Càng lớn tuổi, bạn càng quan tâm tới chuyện thờ phụng, giữ nếp nhà, hoặc tìm một con đường tu dưỡng riêng. Người có Thân ở đây thường hưởng được phúc của người đi trước và cũng gánh phần trách nhiệm với họ hàng. Điều cần giữ là đừng để những nỗi lo không tên chiếm lấy tâm trí; phúc dày nhất là biết đủ và biết vui.",
    quan_loc: "**Thân cư Quan Lộc** là dấu hiệu bạn dồn sức cho sự nghiệp, nhất là từ khoảng ba mươi tuổi trở đi. Công việc là nơi bạn khẳng định mình, và vị trí ngoài xã hội ảnh hưởng mạnh tới cảm giác về giá trị bản thân. Người như vậy thường lên tay muộn hơn bạn bè cùng lứa nhưng bền. Mặt trái là dễ cuốn vào việc mà quên gia đình, sức khỏe, nhất là khi cung Phu Thê đứng xung chiếu. Hãy đặt cho mình một ranh giới rõ giữa giờ làm và giờ sống.",
    thien_di: "**Thân cư Thiên Di** cho thấy đời bạn gắn với sự dịch chuyển: đi xa, đổi chỗ, làm việc với bên ngoài, có khi lập nghiệp ở nơi khác quê. Càng về sau, bạn càng cần môi trường rộng, nhiều người, nhiều trải nghiệm. Cách xã hội nhìn bạn cũng có sức nặng lớn với bạn. Điểm sáng là khả năng thích nghi và kết nối. Điều cần giữ là một chỗ để về: một mái nhà, vài người thân, để những chuyến đi có điểm tựa.",
    tai_bach: "**Thân cư Tài Bạch** cho thấy nửa đời sau của bạn gắn chặt với chuyện kiếm tiền, giữ tiền và tạo dựng của cải. Bạn coi trọng sự độc lập tài chính, thường có đầu óc tính toán thực tế và biết nắm cơ hội. Tiền với bạn không chỉ là phương tiện mà còn là thước đo cảm giác an toàn. Mặt trái là dễ lo lắng khi dòng tiền chững lại, hoặc đo người bằng con số. Hãy xác định trước ngưỡng đủ, để tiền phục vụ đời sống chứ không phải ngược lại.",
    phu_the: "**Thân cư Phu Thê** cho thấy người bạn đời và đời sống hôn nhân ảnh hưởng rất lớn tới nửa sau cuộc đời bạn. Sau khi lập gia đình, nhiều lựa chọn của bạn sẽ đổi theo: nơi ở, nghề nghiệp, cả cách nhìn đời. Một cuộc hôn nhân hợp có thể nâng bạn lên rõ rệt; ngược lại, một mối quan hệ lệch nhịp dễ làm bạn mỏi mệt. Vì thế, chọn người đi cùng là một trong những quyết định lớn nhất đời bạn. Hãy chọn chậm, và giữ cho mình một khoảng riêng ngay trong hôn nhân."
  };

  /* ======================================================================
   * SINH KHẮC MỆNH – CỤC
   * ==================================================================== */
  ND.sinhKhac = {
    binh_hoa: "Khi bản mệnh và cục cùng một hành, người xưa gọi là **bình hòa**. Giống như hạt giống được gieo đúng loại đất quen: không có gì kéo ngược, cũng chẳng có gì đẩy vọt. Bạn sống khá thuận với môi trường của mình, ít phải giằng co giữa điều mình muốn và điều hoàn cảnh cho phép. Điểm sáng là sự ổn định và nhất quán. Mặt trái là đôi khi thiếu một lực đẩy từ bên ngoài, dễ yên vị lâu ở vùng quen. Hãy chủ động đặt cho mình thử thách mới theo từng chặng, để sự hòa hợp ấy không biến thành đứng yên.",
    cuc_sinh_menh: "Khi **Cục sinh Mệnh**, môi trường sống như mảnh đất màu nuôi hạt giống: hoàn cảnh, thời thế và những người quanh bạn thường bồi đắp cho bạn nhiều hơn lấy đi. Người xưa coi đây là thế thuận nhất giữa hai hành. Bạn dễ được nâng đỡ, cơ hội hay đến đúng lúc, đi đường ít phải cưỡng lại dòng. Tuy vậy, được nuôi dưỡng quá thuận cũng dễ khiến mình chậm trưởng thành, ngại va chạm. Hãy dùng phần lợi ấy để đi xa hơn, thay vì chỉ để đi nhẹ hơn.",
    menh_sinh_cuc: "Khi **Mệnh sinh Cục**, bạn là người cho đi năng lượng vào môi trường: chăm lo, vun đắp, gánh việc cho người quanh mình. Hình ảnh gần nhất là bếp lửa sưởi ấm căn phòng: phòng ấm lên, còn lửa thì hao dần củi. Bạn làm được nhiều, gây dựng được nhiều, nhưng cũng dễ thấy mình mệt mà chưa ai nhận ra. Người xưa xem đây là thế hao tổn nhẹ, đời vất vả hơn mà thành quả thường để lại cho người khác hưởng. Điều cần giữ là tự nạp lại năng lượng: biết nói không, biết nghỉ, và để người khác cùng góp phần.",
    cuc_khac_menh: "Khi **Cục khắc Mệnh**, môi trường sống có chiều ép ngược lên bản mệnh: hoàn cảnh hay đặt ra thử thách, kế hoạch dễ bị đổi, có giai đoạn thấy mình phải bơi ngược dòng. Người xưa xem đây là thế vất vả nhất trong năm thế. Nhưng áp lực cũng rèn nên sức bền: nhiều người mang thế này trưởng thành sớm, chịu được va đập và giỏi xoay xở. Điều quan trọng là nhận ra đâu là sức ép của hoàn cảnh để không tự trách mình, và chọn môi trường hợp hành hơn khi có thể.",
    menh_khac_cuc: "Khi **Mệnh khắc Cục**, bản mệnh đủ sức chế ngự môi trường: bạn có xu hướng tự uốn hoàn cảnh theo ý mình thay vì chờ hoàn cảnh thuận. Giống người khai hoang, đất cằn vẫn trồng được cây, chỉ là tốn mồ hôi hơn. Người xưa cho đây là thế vất vả nhưng làm chủ được, thành quả thường do chính tay mình làm ra. Mặt trái là dễ quen gồng mình, chuyện gì cũng muốn tự giải quyết. Biết lúc nào thuận theo, lúc nào cần cưỡng lại, sức bạn sẽ được dùng đúng chỗ."
  };

  /* ======================================================================
   * Ý NGHĨA CỤC THEO HÀNH
   * ==================================================================== */
  ND.cucHanh = {
    "Thủy": "**Thủy Nhị Cục** là cục của nước: linh hoạt, thấm sâu, đi được đường vòng mà vẫn tới nơi. Người mang cục này thường nhạy với hoàn cảnh, học nhanh, biết lựa thế mà đi. Đại vận đầu tiên khởi từ hai tuổi, sớm nhất trong năm cục, nên đời sớm có những chuyển động; vòng Tràng sinh khởi tại cung Thân. Nước chỉ tốt khi có bờ: điều bạn cần là một mục tiêu đủ rõ để sự uyển chuyển không biến thành trôi dạt.",
    "Mộc": "**Mộc Tam Cục** là cục của cây: lớn lên từng chút, cần gốc, cần thời gian, và luôn vươn về phía có ánh sáng. Người mang cục này thường có sức sống bền, giàu lòng nhân, thích gây dựng và nuôi dưỡng. Đại vận đầu khởi từ ba tuổi; vòng Tràng sinh bắt đầu ở cung Hợi, nơi nước nuôi cây. Cây không thể giục cho mau lớn: điều cần giữ là kiên nhẫn với nhịp tăng trưởng của chính mình, và chọn đất trồng cho kỹ.",
    "Kim": "**Kim Tứ Cục** là cục của kim loại: rắn, sắc, coi trọng nguyên tắc và sự rõ ràng. Người mang cục này thường quyết đoán, nói ít làm nhiều, biết cắt bỏ cái thừa. Đại vận đầu khởi từ bốn tuổi; vòng Tràng sinh bắt đầu ở cung Tỵ, nơi lửa luyện kim. Kim cần được mài mới sáng: những giai đoạn khó khăn thường chính là lúc bạn thành hình rõ nhất. Điều cần giữ là đừng để sự sắc bén làm đau những người gần mình.",
    "Thổ": "**Thổ Ngũ Cục** là cục của đất: dày, chịu đựng, giữ được nước và nuôi được cây. Người mang cục này thường điềm tĩnh, đáng tin, chậm mà chắc, giỏi giữ những gì đã có. Đại vận đầu khởi từ năm tuổi, nên đời thường ổn định muộn hơn nhưng vững hơn; vòng Tràng sinh bắt đầu ở cung Thân. Đất tốt vẫn cần được cày xới: đôi khi bạn phải chủ động thay đổi, để sự vững vàng không thành cứng nhắc.",
    "Hỏa": "**Hỏa Lục Cục** là cục của lửa: sáng, nóng, lan nhanh và cần có chỗ để cháy. Người mang cục này thường nhiệt tình, có sức lan tỏa, làm gì cũng muốn thấy kết quả sớm. Đại vận đầu khởi từ sáu tuổi, muộn nhất trong năm cục, như ngọn lửa cần thời gian nhóm; vòng Tràng sinh bắt đầu ở cung Dần, nơi cây làm củi. Lửa cần củi và cần lò: hãy giữ nhịp nghỉ ngơi, để sức nóng cháy đều thay vì bùng lên rồi tắt."
  };

  /* ======================================================================
   * BẢN MỆNH THEO HÀNH (nạp âm năm sinh)
   * mau: màu của hành mình trước, màu của hành sinh ra mình sau.
   * so: cặp số theo Hà Đồ.
   * ==================================================================== */
  ND.hanhMenh = {
    "Kim": {
      tinh: "Người mệnh Kim thường thẳng thắn, trọng nguyên tắc, quyết đoán và có óc tổ chức; điều cần giữ là sự cứng rắn dễ thành khắt khe với mình và với người.",
      tang: "Hành Kim chủ về phổi, đại tràng và làn da; khi bạn quá tải hoặc gặp thời tiết hanh khô, đường hô hấp và da thường lên tiếng trước.",
      tangDs: ["phổi", "đại tràng", "da"],
      mau: ["trắng", "xám bạc", "ánh kim", "vàng đất", "nâu nhạt"],
      huong: ["Tây", "Tây Bắc"],
      so: [4, 9]
    },
    "Mộc": {
      tinh: "Người mệnh Mộc thường nhân hậu, giàu ý tưởng, thích vươn lên và gây dựng; điều cần giữ là dễ ôm đồm, đã hăng thì khó dừng.",
      tang: "Hành Mộc chủ về gan, mật, gân cơ và đôi mắt; căng thẳng kéo dài, thức khuya hay nóng giận thường dồn tải vào những chỗ này.",
      tangDs: ["gan", "mật", "gân cơ", "mắt"],
      mau: ["xanh lá", "xanh rêu", "xanh dương", "đen"],
      huong: ["Đông", "Đông Nam"],
      so: [3, 8]
    },
    "Thủy": {
      tinh: "Người mệnh Thủy thường mềm mỏng, thông minh, giỏi lắng nghe và thích nghi; điều cần giữ là dễ dao động, nghĩ nhiều mà ngại quyết.",
      tang: "Hành Thủy chủ về thận, bàng quang, xương và tai; thiếu ngủ, uống ít nước hay lạnh kéo dài thường làm những chỗ này mệt trước.",
      tangDs: ["thận", "bàng quang", "xương", "tai"],
      mau: ["đen", "xanh dương đậm", "xanh than", "trắng", "bạc"],
      huong: ["Bắc"],
      so: [1, 6]
    },
    "Hỏa": {
      tinh: "Người mệnh Hỏa thường nhiệt huyết, nhanh nhạy, có sức lôi cuốn; điều cần giữ là nóng vội, dễ bùng lên rồi mau nguội.",
      tang: "Hành Hỏa chủ về tim, ruột non và mạch máu; nhịp sống quá gấp, ngủ chập chờn hay xúc động mạnh thường ảnh hưởng tới vùng này trước.",
      tangDs: ["tim", "ruột non", "mạch máu"],
      mau: ["đỏ", "hồng", "cam", "tím", "xanh lá"],
      huong: ["Nam"],
      so: [2, 7]
    },
    "Thổ": {
      tinh: "Người mệnh Thổ thường điềm đạm, đáng tin, kiên nhẫn và chu đáo; điều cần giữ là dễ bảo thủ, ngại thay đổi.",
      tang: "Hành Thổ chủ về tỳ vị, dạ dày và cơ bắp; ăn uống thất thường hay lo nghĩ nhiều thường khiến hệ tiêu hóa lên tiếng trước.",
      tangDs: ["tỳ", "dạ dày", "cơ bắp"],
      mau: ["vàng", "nâu đất", "be", "đỏ", "hồng"],
      huong: ["Đông Bắc", "Tây Nam", "Trung tâm"],
      so: [5, 10]
    }
  };

  /* ======================================================================
   * 30 NẠP ÂM — hình ảnh tự viết
   * ==================================================================== */
  ND.napAm = {
    "Hải Trung Kim": "Vàng nằm dưới đáy biển: quý mà kín, phải có thời gian và người biết lặn sâu mới thấy được ánh của nó.",
    "Lư Trung Hỏa": "Lửa trong lò rèn: không bùng ra ngoài mà dồn nhiệt vào trong, đủ sức nung mềm sắt thép. Lửa ấy cần củi đều tay và một cái lò vững.",
    "Đại Lâm Mộc": "Cây giữa cánh rừng lớn: không đứng một mình mà lớn lên cùng nhiều tán khác, cùng nhau che bóng cho cả một vùng đất.",
    "Lộ Bàng Thổ": "Đất ven đường cái: chịu bao bước chân qua lại mà vẫn nuôi được cỏ hoa. Có thêm nước mưa, mảnh đất ấy màu mỡ lên trông thấy.",
    "Kiếm Phong Kim": "Mũi kiếm vừa ra lò: sắc, thẳng và quyết. Kiếm cần được mài đều, và cần một cái vỏ để không làm đau chính người cầm.",
    "Sơn Đầu Hỏa": "Ngọn lửa trên đỉnh núi: sáng tới tận xa, làm tín hiệu cho người dưới thung lũng, nhưng cũng dễ bị gió lay.",
    "Giản Hạ Thủy": "Dòng nước chảy dưới khe đá: nhỏ, trong và mát, len qua những chỗ hẹp nhất mà không bao giờ cạn hẳn.",
    "Thành Đầu Thổ": "Đất đắp trên tường thành: được nện chặt từng lớp để che chở cả một vùng dân cư, vững vàng và có kỷ luật.",
    "Bạch Lạp Kim": "Kim loại vừa chảy vào khuôn sáp: còn mềm, còn ánh nóng, đang chờ lửa và bàn tay người thợ để thành hình.",
    "Dương Liễu Mộc": "Cành dương liễu bên bờ nước: mềm mại, rủ theo gió mà không gãy, càng gần nước càng xanh.",
    "Tuyền Trung Thủy": "Mạch nước trong lòng giếng: lặng lẽ ở dưới sâu, múc mãi vẫn đầy, nuôi người mà chẳng cần phô bày.",
    "Ốc Thượng Thổ": "Đất đã nung thành ngói lợp trên mái nhà: qua lửa mới cứng, rồi đứng che mưa nắng cho người bên dưới.",
    "Tích Lịch Hỏa": "Lửa của tia sét: bùng lên trong chớp mắt, mạnh và bất ngờ, đủ sức xé toạc bầu trời đêm.",
    "Tùng Bách Mộc": "Cây tùng, cây bách trên núi cao: chịu sương tuyết mà vẫn xanh, thân thẳng, lớn chậm mà sống lâu.",
    "Trường Lưu Thủy": "Dòng sông chảy dài: không vội, không ồn, nhưng bền bỉ đi qua nhiều vùng đất để tới được biển.",
    "Sa Trung Kim": "Vàng lẫn trong cát: phải đãi nhiều lần mới lộ ra, và giá trị thật của nó cần sự kiên nhẫn mới thấy.",
    "Sơn Hạ Hỏa": "Lửa dưới chân núi: ánh bếp chiều nơi xóm nhỏ, ấm và âm ỉ, không chói mắt mà giữ được rất lâu.",
    "Bình Địa Mộc": "Cây mọc giữa đồng bằng: gần gũi với người, cần được chăm bón, và cho bóng mát nơi ai cũng đi qua.",
    "Bích Thượng Thổ": "Lớp đất trát trên vách nhà: giữ nếp, giữ ấm cho căn phòng, nhưng cần một khung tre vững để tựa vào.",
    "Kim Bạch Kim": "Vàng dát mỏng thành lá: mềm, sáng và tinh tế, quý ở sự khéo léo hơn là ở khối nặng.",
    "Phú Đăng Hỏa": "Ngọn đèn dầu đặt trên bàn: nhỏ mà soi sáng cả căn phòng trong đêm, miễn là có người châm dầu đều tay.",
    "Thiên Hà Thủy": "Nước từ trời rơi xuống thành mưa: không chọn chỗ, thấm khắp đồng ruộng, nuôi muôn loài một cách rộng lượng.",
    "Đại Dịch Thổ": "Đất của con đường lớn nối các trạm dịch: chở người, chở hàng qua lại, là mạch giao thương giữa nhiều vùng.",
    "Thoa Xuyến Kim": "Vàng làm trâm cài và vòng xuyến: tinh xảo, đẹp, gắn với những dịp trang trọng và bàn tay người thợ khéo.",
    "Tang Đố Mộc": "Gỗ và lá cây dâu: âm thầm nuôi tằm nhả tơ, cái lợi lan sang nhiều người mà ít ai nhớ đến gốc cây.",
    "Đại Khê Thủy": "Dòng suối lớn đổ qua ghềnh đá: mạnh, có tiếng, đi xa và mang phù sa về cho vùng hạ lưu.",
    "Sa Trung Thổ": "Đất pha cát ven sông: tơi, mềm, thoát nước nhanh, hợp với những loài cây chịu khó và cần người gom vun.",
    "Thiên Thượng Hỏa": "Lửa trên bầu trời, tức ánh mặt trời: soi khắp, sưởi rộng, không cần ai châm mà vẫn sáng mỗi ngày.",
    "Thạch Lựu Mộc": "Cây lựu mọc giữa kẽ đá: bám rễ ở nơi khó nhất mà vẫn ra hoa đỏ, kết trái nhiều hạt.",
    "Đại Hải Thủy": "Nước của biển lớn: bao dung mọi dòng chảy đổ về, sâu không đo được, có lúc lặng, có lúc sóng cao."
  };

  /* ======================================================================
   * MỆNH CHỦ, THÂN CHỦ (theo chi năm sinh)
   * ==================================================================== */
  ND.menhChu = {
    "Tham Lang": "Mệnh chủ **Tham Lang** cho thấy động lực sâu nhất của bạn là khao khát được sống trọn, được nếm trải và thử nhiều điều; ngọn lửa ấy cần một hướng đi rõ để không tản mát.",
    "Cự Môn": "Mệnh chủ **Cự Môn** đặt sức nặng vào lời nói và óc xét đoán: bạn có xu hướng hỏi tới cùng, nhìn ra chỗ chưa ổn, và cần học cách nói sao cho người khác muốn nghe.",
    "Lộc Tồn": "Mệnh chủ **Lộc Tồn** là bản tính biết giữ: cẩn trọng, tích lũy từng chút, coi trọng sự an toàn; điều cần thêm là lòng rộng mở để những gì giữ được còn có chỗ sinh sôi.",
    "Văn Khúc": "Mệnh chủ **Văn Khúc** cho bạn một tâm hồn mềm, nhạy với cái đẹp, giỏi ăn nói và cảm thụ; nghệ thuật và ngôn từ thường là con đường đưa bạn trở về với chính mình.",
    "Liêm Trinh": "Mệnh chủ **Liêm Trinh** là bản tính coi trọng nguyên tắc và danh dự, bên trong lại cháy một ngọn lửa đam mê mạnh; giữ được ranh giới rõ ràng thì ngọn lửa ấy thành sức bền.",
    "Vũ Khúc": "Mệnh chủ **Vũ Khúc** cho thấy bạn sống bằng hành động và sự quyết đoán, nhạy với chuyện tiền bạc, thực tế; điều cần thêm là chút mềm mỏng với những người gần mình.",
    "Phá Quân": "Mệnh chủ **Phá Quân** là bản tính không chịu đứng yên: muốn phá cái cũ để dựng cái mới, dám bắt đầu lại từ đầu; điều cần giữ là phân biệt cái cần phá với cái nên giữ."
  };

  ND.thanChu = {
    "Hỏa Tinh": "Thân chủ **Hỏa Tinh** cho thấy càng về sau bạn càng làm việc bằng tốc độ và nhiệt lượng: nhanh, mạnh, dứt khoát; điều cần giữ là có chỗ xả nhiệt để sức nóng không quay vào chính mình.",
    "Thiên Tướng": "Thân chủ **Thiên Tướng** cho thấy nửa sau đời bạn thường đứng ra giữ lẽ công bằng, che chắn và dàn xếp cho người khác; chữ tín và sự chỉn chu là tài sản lớn nhất của bạn.",
    "Thiên Lương": "Thân chủ **Thiên Lương** cho thấy bạn dần trở thành chỗ dựa, người khuyên bảo, như một người thầy hay người anh cả; lòng tốt ấy cần đi kèm ranh giới để không bị lạm dụng.",
    "Thiên Đồng": "Thân chủ **Thiên Đồng** cho thấy càng lớn tuổi bạn càng tìm sự êm ả, hòa thuận và niềm vui giản dị; biết hưởng là phúc, miễn đừng để sự dễ chịu thành thói trì hoãn.",
    "Văn Xương": "Thân chủ **Văn Xương** cho thấy nửa sau đời bạn gắn với chữ nghĩa, học hỏi và chuẩn mực; viết, dạy, ghi chép hay những việc cần sự chính xác thường hợp với bạn.",
    "Thiên Cơ": "Thân chủ **Thiên Cơ** cho thấy về sau bạn sống bằng đầu óc tính toán, khả năng lập kế hoạch và xoay chuyển; điều cần giữ là đừng để những suy tính lấy mất giấc ngủ."
  };

  /* ======================================================================
   * CUNG LAI NHÂN (cung có can trùng can năm sinh)
   * ==================================================================== */
  ND.laiNhan = {
    menh: "Lai nhân cung ở Mệnh cho thấy bạn đến với đời này để tự tay làm nên mình: được hay mất phần lớn đều quy về lựa chọn của chính bạn, ít dựa vào người khác.",
    phu_mau: "Lai nhân cung ở Phụ Mẫu cho thấy mối duyên với cha mẹ, thầy và bề trên là sợi chỉ đỏ của đời bạn: nhận ơn từ đó, học bài học từ đó, và trả nghĩa cũng ở đó.",
    phuc_duc: "Lai nhân cung ở Phúc Đức cho thấy gốc rễ dòng họ và đời sống tinh thần là nơi bạn tìm thấy ý nghĩa; bạn thường mang theo một phần việc chưa xong của người đi trước.",
    dien_trach: "Lai nhân cung ở Điền Trạch cho thấy nhà cửa, đất đai và tổ ấm là nơi đời bạn neo lại; bạn sống để gây dựng một chỗ về vững chãi cho mình và người thân.",
    quan_loc: "Lai nhân cung ở Quan Lộc cho thấy sự nghiệp là nơi bạn gửi gắm nhiều nhất: công việc không chỉ để kiếm sống mà là cách bạn trả lời câu hỏi mình là ai.",
    no_boc: "Lai nhân cung ở Nô Bộc cho thấy đời bạn gắn với bạn bè, cộng sự và cộng đồng: được giúp nhờ người, vấp cũng vì người, và giá trị của bạn nằm nhiều ở những mối quan hệ.",
    thien_di: "Lai nhân cung ở Thiên Di cho thấy bạn đến với đời này để đi: rời quê, đổi chỗ, mở rộng tầm nhìn; những chân trời mới là nơi bạn thật sự trưởng thành.",
    tat_ach: "Lai nhân cung ở Tật Ách cho thấy thân thể và sức khỏe là bài học lớn của đời bạn: biết lắng nghe cơ thể, biết chữa lành, và đôi khi giúp người khác chữa lành.",
    tai_bach: "Lai nhân cung ở Tài Bạch cho thấy tiền bạc là trường học của bạn: qua chuyện kiếm, giữ, mất và cho, bạn học ra giá trị thật của mọi thứ.",
    tu_tuc: "Lai nhân cung ở Tử Tức cho thấy con cái, học trò và thế hệ sau là nơi bạn gửi gắm tâm huyết; điều bạn để lại cho người đi sau là phần nặng ký nhất của đời bạn.",
    phu_the: "Lai nhân cung ở Phu Thê cho thấy người bạn đời là mối duyên quan trọng nhất đời bạn: người ấy làm bạn đổi khác, nâng bạn lên, và cũng thử thách bạn nhiều nhất.",
    huynh_de: "Lai nhân cung ở Huynh Đệ cho thấy anh chị em và những người ngang hàng là mối nợ ân tình của bạn: bạn thường là người kết nối, gánh đỡ, giữ cho cả nhóm gắn với nhau."
  };

  /* ======================================================================
   * TUẦN, TRIỆT
   * ==================================================================== */
  ND.tuan = {
    nghia: "**Tuần** (Tuần Trung Không Vong) là một dấu chắn án ngữ trên hai cung kề nhau, không phải một ngôi sao. Người xưa ví Tuần như tấm màn mỏng: làm dịu cả sao tốt lẫn sao xấu trong cung, khiến điều hay đến chậm và điều dở bớt gắt. Sức chắn của Tuần nhẹ hơn Triệt nhưng dai, thường thấy rõ hơn từ khoảng giữa đời trở đi.",
    menh: "Cung Mệnh gặp **Tuần** án ngữ cho thấy những gì bạn có thường không lộ ngay: tài năng cần thời gian mới được nhìn thấy, khởi đầu hay chậm hơn bạn bè. Bù lại, sát tinh nếu có trong Mệnh cũng bị làm dịu, tính cách vì thế trầm và chín hơn. Bạn hợp với lối đi bền, tích lũy lâu, ít hợp với việc cần bứt phá sớm.",
    chung: "Cung {cung} có **Tuần** án ngữ: những điều cung này hứa hẹn thường đến chậm và nhẹ hơn, cả cái hay lẫn cái dở. Hãy cho chuyện ở đây thêm thời gian, đừng vội kết luận sớm."
  };

  ND.triet = {
    nghia: "**Triệt** (Triệt Lộ Không Vong) là dấu chặn mạnh hơn Tuần, cũng án ngữ trên hai cung kề nhau. Hình ảnh gần nhất là con đường bị cắt ngang: điều tốt trong cung khó đi thẳng tới, điều xấu cũng bị bẻ gãy bớt sức. Người xưa cho rằng Triệt tác động rõ nhất ở tuổi trẻ, khoảng trước ba mươi, rồi nhạt dần. Sao hãm gặp Triệt đôi khi lại hóa hay, vì cái dở bị chặn đứng.",
    menh: "Cung Mệnh có **Triệt** án ngữ thường đi cùng một tuổi trẻ nhiều trắc trở: kế hoạch hay bị cắt ngang, phải làm lại từ đầu vài lần, hoặc sớm rời xa nếp nhà. Những va đập ấy rèn cho bạn sự cứng cỏi và khả năng tự đứng dậy. Càng về sau, sức chặn của Triệt càng yếu đi, và những gì bạn gây dựng từ tuổi trung niên thường bền hơn hẳn.",
    chung: "Cung {cung} bị **Triệt** chặn: điều tốt ở đây dễ bị cắt ngang lúc đầu, nhưng điều xấu cũng bị bẻ gãy bớt. Thường càng qua tuổi trẻ, cung này càng thông thoáng."
  };

  /* ======================================================================
   * NHÃN ĐIỂM CUNG — một câu giải cho mỗi nhãn của TV.nhanDiem
   * ==================================================================== */
  ND.diemNhan = {
    "thuận rõ": "Sao trợ lực ở đây nhiều hơn hẳn sao gây cản, như một đoạn đường bằng phẳng nên tận dụng để đi xa.",
    "nghiêng thuận": "Cung nghiêng về phía thuận, có chỗ dựa rõ ràng dù trên đường vẫn còn vài viên đá nhỏ.",
    "cân bằng": "Sao trợ lực và sao gây cản ngang nhau, nên kết quả ở cung này tùy nhiều vào cách bạn chọn và cách bạn giữ.",
    "có lực cản": "Sao gây cản nhỉnh hơn sao trợ lực, đây là chỗ cần bước chậm và chuẩn bị kỹ chứ không phải chỗ xấu.",
    "lực cản lớn": "Đây là cung chịu nhiều sức ép nhất, nên đọc như một lời nhắc cẩn trọng và tìm điểm tựa sớm, không phải một lời phán."
  };

  /* ======================================================================
   * TAM PHƯƠNG TỨ CHÍNH
   * ==================================================================== */
  ND.tamPhuongGiai = "Một căn phòng sáng hay tối không chỉ do ngọn đèn đặt bên trong, mà còn do những ô cửa mở sang các phòng bên cạnh. Lá số cũng vậy: không có cung nào được đọc riêng một mình. Mỗi cung luôn được soi bởi **tam phương tứ chính**, gồm chính cung ấy, hai cung tam hợp cách bốn ô về hai phía, và cung xung chiếu nằm ngay đối diện. Chẳng hạn, cung Mệnh luôn được đọc cùng Quan Lộc, Tài Bạch và Thiên Di. Vì thế, một cung điểm thấp vẫn có thể được đỡ khi tam phương vững, còn một cung sáng cũng có thể bị kéo xuống khi cung đối diện nhiều sát tinh. Đọc tam phương là đọc cả khung nhà, không chỉ một căn phòng.";

})(typeof window !== "undefined" ? window : globalThis);
