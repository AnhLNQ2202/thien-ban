/* Thiên Bàn — nội dung chính tinh, phần 7 (ND-CT7)
 * Sao: Thất Sát (that_sat), Phá Quân (pha_quan)
 * Cặp: liem_trinh+that_sat, liem_trinh+pha_quan, vu_khuc+pha_quan
 * Toàn bộ câu chữ tự viết theo docs/STYLE.md. Cấu trúc theo docs/SPEC.md §6.1.
 * Ghi chú: Thất Sát luôn xung chiếu Thiên Phủ; Thất Sát, Phá Quân, Tham Lang luôn tam hợp
 * thành bộ Sát Phá Tham. Biến thể "sang" dùng chung cho miếu, vượng, đắc (và bình hòa kèm câu rào);
 * biến thể "ham" viết riêng cho hãm địa.
 */
(function (g) {
  "use strict";
  var ND = g.ND = g.ND || {};
  ND.chinhTinh = ND.chinhTinh || {};
  ND.capChinhTinh = ND.capChinhTinh || {};

  /* ================================================================
   * THẤT SÁT — tướng tinh, hành Kim
   * ================================================================ */
  ND.chinhTinh.that_sat = {
    ten: "Thất Sát",
    hanh: "Kim",
    bieuTuong: "thanh đao vừa rút khỏi vỏ, lá cờ lệnh đầu trận, con ngựa chiến không chịu đứng chuồng",
    tuKhoa: ["tướng tinh", "quyết liệt", "độc lập", "uy dũng", "thành bại nhanh"],

    nghia: "Trong Tử Vi, **Thất Sát** vốn là sao Nam Đẩu hành Kim, được gọi là **tướng tinh**, sao của người cầm quân nơi tiền tuyến. Sao chủ về uy dũng, quyết đoán, tính độc lập và sức chịu va đập; chữ “Sát” còn hàm ý dám cắt, dám bỏ, dám đi tới cùng. Thất Sát luôn đứng đối diện **Thiên Phủ** (cái kho) và tam hợp với **Phá Quân**, **Tham Lang** thành bộ **Sát Phá Tham**, thế của biến động và khai phá. Khi miếu vượng, nhất là ở Dần, Thân, Tý, Ngọ, sao cho người lập công bằng gan và sức. Tuy vậy, khi hãm hoặc gặp sát tinh như Kình Dương, Hỏa Tinh, sự quyết liệt dễ thành nóng vội và va chạm. Đọc Thất Sát là đọc xem lưỡi đao ấy đã có vỏ hay chưa.",

    menh_uu: {
      sang: "Có những người chỉ thật sự tỉnh táo khi mọi thứ xung quanh đang rối: lúc kế hoạch đổ vỡ, lúc ai cũng chần chừ, họ là người đứng dậy nói “làm thế này”. **Thất Sát** {sang} thủ Mệnh cho bạn đúng khí chất ấy. Bạn quyết nhanh, chịu trách nhiệm cho quyết định của mình, và không ngại đi một mình nếu con đường đó đúng. Điểm sáng là sức bật: ngã ở đâu, bạn đứng dậy ở đó, thường còn vững hơn trước. Bạn ghét vòng vo, nói ít làm nhiều, giữ lời như giữ quân lệnh. Người quanh bạn có thể thấy bạn hơi khó gần, nhưng khi có biến, họ biết phải tìm ai. Hãy đặt mình vào nơi cần người mở đường, nơi tốc độ và gan dạ được trả công xứng đáng.",
      ham: "Có loại cây mọc lên từ kẽ đá: không ai tưới, không ai che, vậy mà rễ bám chặt hơn cây trong vườn. **Thất Sát** hãm địa thủ Mệnh thường cho tuổi trẻ nhiều va đập, phải tự lo sớm và học bằng chính những lần vấp. Điểm mạnh của bạn là sự lì: không dễ khuất phục, không dễ bỏ cuộc, chịu được cảnh thiếu thốn mà người khác đã bỏ chạy. Bạn nhạy với nguy hiểm, phản ứng nhanh, và rất trung thành với người từng giúp mình lúc khó. Sức chiến đấu ấy, nếu được đặt vào một nghề có kỷ luật, sẽ thành tay nghề khó ai theo kịp. Hãy chọn cho mình một trận đáng đánh, thay vì lao vào mọi trận vừa đến trước mặt."
    },

    menh_khuat: {
      sang: "Một vị tướng giỏi ra trận thì ai cũng cần, nhưng về đến nhà vẫn giữ giọng hô quân thì người thân sẽ thấy mệt. Mặt trái của **Thất Sát** đắc thế là sự cứng và sự vội: bạn quyết trước rồi mới nghe, và khó chịu khi người khác chậm hơn mình. Bạn ít chia sẻ khó khăn, coi việc than thở là yếu đuối, nên nhiều khi gánh một mình đến kiệt. Lòng tự ái cao khiến bạn khó nhận sai trước đám đông. Tuy vậy, sự cứng ấy chỉ là lớp giáp của người quen đứng mũi chịu sào. Hãy tập chờ thêm một nhịp trước mỗi quyết định lớn, và để ít nhất một người được nhìn thấy lúc bạn mệt.",
      ham: "Lưỡi đao không có vỏ thì dễ làm đứt tay chính người mang nó. **Thất Sát** hãm địa khiến bạn dễ nóng, dễ liều, đôi khi lao vào một việc chỉ vì bị thách thức hoặc vì không chịu thua. Bạn có xu hướng đi đường tắt, đổi hướng giữa chừng, và cắt đứt quan hệ nhanh hơn mức cần. Cuộc đời vì thế hay lên xuống thất thường: có lúc rất lên, rồi trượt dài chỉ vì một quyết định vội. Dẫu vậy, đây không phải số phận mà là thói quen phản ứng, và thói quen thì sửa được. Hãy đặt luật cho mình: không quyết chuyện tiền và chuyện tình khi đang giận, và luôn hỏi một người điềm tĩnh trước khi đặt cược lớn."
    },

    nang_khieu: {
      sang: "Bạn có năng khiếu xử lý khủng hoảng: tình huống càng gấp, đầu óc càng sáng, tay càng nhanh. **Thất Sát** sáng còn cho khả năng chỉ huy trực tiếp, dẫn một nhóm nhỏ đi qua việc khó bằng chính tấm gương của mình. Bạn có khiếu với những môn đòi thể lực và phản xạ, với kỹ thuật, máy móc, kim khí, và với đàm phán ở thế căng. Năng khiếu này nở rộ khi được giao mục tiêu rõ và quyền tự quyết. Hãy tìm những vai có “chiến trường” thật để thử sức.",
      ham: "Năng khiếu của bạn nằm ở sức chịu đựng và sự khéo tay trong hoàn cảnh thiếu thốn. **Thất Sát** hãm cho phản xạ nhanh, gan lớn, hợp với những nghề làm bằng tay chân, với dao kéo, máy móc, hay với rủi ro có kiểm soát. Bạn học nhanh nhất khi làm thật, ít hợp với lý thuyết dài dòng. Tuy vậy, tài ấy cần thầy và cần khuôn phép. Hãy theo một người giỏi đủ lâu để biến cái gan thành tay nghề."
    },

    chi_huong: {
      sang: "Điều bạn thật sự muốn là tự mình làm chủ một mặt trận: có quyền quyết, có mục tiêu đáng chinh phục, và được đánh giá bằng kết quả chứ không bằng lời khen. **Thất Sát** sáng không thích đi theo đường kẻ sẵn; bạn muốn để lại dấu chân của riêng mình. Tuy vậy, chinh phục mãi cũng mỏi. Hãy tự hỏi sau trận này bạn muốn giữ lại điều gì, để những thắng lợi có chỗ tích lũy thay vì trôi qua.",
      ham: "Sâu bên trong, bạn muốn thoát khỏi cảm giác bị dồn vào chân tường, muốn tự đứng được mà không phải nhờ ai. **Thất Sát** hãm làm khát vọng ấy rất mạnh, đôi khi thành nóng lòng muốn đổi đời thật nhanh. Dẫu vậy, đường nhanh thường là đường lắm đá. Hãy đặt một đích xa nhưng chia thành những chặng ngắn, mỗi chặng có một kết quả đo được, để sức bạn không bị đốt vào những cú liều."
    },

    ngoai_hinh: {
      sang: "**Thất Sát** sáng thường cho dáng người rắn chắc, vai ngang, xương cứng, gương mặt có góc cạnh và ánh mắt sắc, nhìn thẳng. Giọng nói dứt khoát, bước đi nhanh. Thần thái có uy, khiến người lạ hơi dè dặt lúc đầu nhưng tin cậy về sau.",
      ham: "**Thất Sát** hãm hay cho nét mặt cương, mắt lộ, mày rậm hoặc xếch, da dễ sạm và có thể mang sẹo nhỏ do va chạm từ bé. Dáng người gọn, động tác nhanh, ít khi ngồi yên. Vẻ ngoài có chút gai góc, khó đoán, dễ khiến người khác giữ khoảng cách."
    },

    cam_xuc: {
      sang: "Khi áp lực tăng, bạn chuyển sang chế độ ra trận: nói ngắn, làm nhanh, cắt bỏ mọi thứ thừa. **Thất Sát** sáng giúp bạn giữ được cái đầu lạnh, nhưng cơ thể thì nóng lên: ngủ ít, ăn vội, thở gấp mà không để ý. Lâu ngày, căng thẳng dồn vào ngực và hơi thở. Dẫu vậy, bạn hồi phục rất nhanh khi được xả bằng vận động. Hãy coi một buổi tập nặng là cách hạ nhiệt chủ động, đừng đợi đến lúc bùng.",
      ham: "Khi mệt hoặc bị chèn ép, bạn dễ phản ứng bằng cách tấn công: lời nói sắc, quyết định cắt đứt, hoặc bỏ đi không báo. **Thất Sát** hãm làm cơn giận đến như lưỡi đao rút khỏi vỏ, nhanh và khó thu lại. Sau đó bạn thường im lặng chịu hậu quả một mình. Tuy vậy, cơn nóng luôn có dấu báo trước. Hãy để ý những tín hiệu đầu tiên như hàm nghiến, tay nắm chặt, và rời khỏi chỗ đó vài phút trước khi nói."
    },

    than_cu: "Khi **Thất Sát** đóng ở cung Thân, nửa đời sau của bạn dồn vào việc tự mình đứng ra gánh một phần trận: một cơ nghiệp, một đội nhóm, hay một trách nhiệm mà người khác ngại nhận. Càng lớn tuổi, bạn càng ít chịu phụ thuộc, càng muốn tự quyết. Đời thường có một hai lần đổi hướng lớn, mỗi lần đều đòi can đảm. Tuy vậy, hãy chăm phổi, hơi thở và để ý va chạm, nhất là sau tuổi bốn mươi, vì thân thể là con ngựa chiến duy nhất bạn có.",

    quan: {
      sang: "Có những vị trí mà người ngồi vào phải chịu được tiếng ồn của trận mạc: chỉ tiêu gắt, đối thủ mạnh, quyết định không chờ được đến mai. **Thất Sát** {sang} ở cung Quan Lộc thường đưa bạn vào đúng những chỗ như thế. Bạn hợp với môi trường cạnh tranh, có mục tiêu rõ và được tự quyết: quân đội, công an, kỹ thuật nặng, xây dựng, kinh doanh mở thị trường mới. Bạn thăng tiến nhờ lập công, thường bằng những bước nhảy hơn là leo đều từng bậc. Tuy vậy, tính thẳng dễ va với cấp trên thích êm. Hãy chọn nơi đo người bằng kết quả, và học cách báo cáo đủ kỹ để người trên yên tâm giao thêm quyền.",
      ham: "Có những con đường nghề giống lối mòn qua núi: đi được, nhưng mỗi khúc quanh đều có thể gặp đá lở. **Thất Sát** hãm ở cung Quan Lộc thường cho sự nghiệp nhiều lần đứt nối: đổi việc, đổi ngành, có lúc thăng nhanh rồi rơi vì một va chạm hay một quyết định liều. Bạn có năng lực thực chiến, nhưng dễ mất điểm vì nói thẳng quá đà hoặc làm trước khi xin phép. Dẫu vậy, khi có một tay nghề cứng và một môi trường kỷ luật, đường bạn ổn lại rõ rệt. Hãy ưu tiên nghề kỹ thuật có chứng chỉ, giữ an toàn lao động, và tránh những vụ làm ăn nhanh mà người khác không dám nhận."
    },

    phong_cach_lam: {
      sang: "Bạn làm việc như dẫn một mũi tiến công: chọn mục tiêu, dồn lực, đánh nhanh rồi rút ra bài học. **Thất Sát** sáng ghét họp dài và ghét chờ chữ ký. Bạn làm gương bằng cách xông vào phần khó nhất trước. Điều cần bổ sung là phần hậu cần: theo dõi, ghi chép, bàn giao. Hãy có một người tỉ mỉ đi cùng, lo phần giữ thành sau khi bạn đã chiếm được.",
      ham: "Bạn làm việc theo cơn: có ngày làm bằng ba người, có ngày chẳng muốn chạm vào việc gì. **Thất Sát** hãm khiến bạn dễ bỏ ngang khi thấy chán hoặc khi bị góp ý gắt. Tuy vậy, chỉ cần có một nhịp cố định, bạn đi rất xa. Hãy chia việc thành từng đợt ngắn có hạn chót rõ ràng, và đừng bao giờ bỏ một việc khi nó chỉ còn mười phần trăm cuối."
    },

    lam_chu: "**Thất Sát** có máu làm chủ, nhưng là kiểu chủ của một mặt trận hơn là chủ của một cái kho. Bạn hợp với việc tự mở đường: khai thác thị trường mới, dựng xưởng, nhận công trình, lập đội kỹ thuật. Thời gian làm thuê nên coi như giai đoạn rèn quân và học nghề. Tuy vậy, bạn mạnh ở tấn công, yếu ở giữ của. Nếu làm chủ, hãy có một cộng sự giỏi quản lý tài chính, tách bạch tiền công ty với tiền riêng, và giữ quỹ dự phòng cho những trận thua.",

    nghe_hop: [
      "sĩ quan quân đội, công an",
      "kỹ sư cơ khí, luyện kim",
      "chỉ huy trưởng công trình xây dựng",
      "bác sĩ ngoại khoa, phẫu thuật",
      "trưởng nhóm phát triển thị trường mới",
      "quản lý dự án ở giai đoạn khó",
      "lính cứu hỏa, cứu hộ cứu nạn",
      "huấn luyện viên thể thao đối kháng",
      "kỹ sư khai thác mỏ, dầu khí",
      "chuyên viên xử lý khủng hoảng",
      "phóng viên hiện trường, điều tra",
      "vận hành máy móc hạng nặng"
    ],
    nghe_tranh: [
      "việc văn phòng lặp lại không có mục tiêu",
      "vị trí phải chiều lòng khách vô điều kiện",
      "công việc chờ duyệt qua quá nhiều tầng",
      "đầu cơ, cờ bạc, làm ăn kiểu ăn xổi",
      "môi trường nhiều bè phái, nói sau lưng"
    ],

    tai: {
      sang: "Tiền của bạn giống chiến lợi phẩm: không chảy đều như lương tháng, mà về theo từng trận thắng. **Thất Sát** {sang} ở cung Tài Bạch thường cho tài lộc đến từ sức lực, gan dạ và những việc người khác ngại làm: mở thị trường, nhận công trình khó, xử lý vụ việc gấp. Có năm thu rất lớn, có năm gần như đứng yên. Điểm sáng là bạn kiếm lại rất nhanh sau mỗi lần hụt. Tuy vậy, Thất Sát luôn xung chiếu Thiên Phủ, nghĩa là cái kho của bạn nằm ở phía bên kia: kiếm giỏi chưa chắc đã giữ giỏi. Hãy biến mỗi khoản thu lớn thành tài sản khó tiêu ngay, như đất, vàng hay quỹ dài hạn, và trích phần giữ trước khi tiêu.",
      ham: "Có những người kiếm tiền như đi săn giữa mùa mưa: bắt được con mồi lớn, nhưng đường về lắm dốc trơn. **Thất Sát** hãm ở cung Tài Bạch thường cho tiền bạc lên xuống gắt, dễ hao vì va chạm, kiện cáo, tai nạn hoặc vì một lần liều. Bạn có sức kiếm, nhưng hay bị cám dỗ bởi những món lời nhanh, những cuộc đặt cược để gỡ. Dẫu vậy, đây là thế phải kiếm bằng tay nghề, không phải thế nghèo. Hãy dựa vào một nguồn thu ổn định dù khiêm tốn, tránh vay để đầu tư, không đứng ra bảo lãnh cho ai, và giữ một quỹ phòng thân đủ sáu tháng chi tiêu. Có lưới an toàn, cái gan của bạn mới thành lợi thế."
    },

    tien_vao: {
      sang: "Tiền vào chủ yếu qua thưởng theo kết quả, hoa hồng, hợp đồng theo vụ, và những vị trí có phụ cấp trách nhiệm cao. **Thất Sát** sáng giúp bạn được giao việc khó, mà việc khó thường trả công tốt. Bạn cũng có thể có thu nhập từ kỹ thuật, cơ khí, kim khí, hoặc từ nghề cần sức bền. Hãy đàm phán thu nhập gắn với kết quả, vì ở bạn, lương cố định thường thấp hơn giá trị bạn mang lại.",
      ham: "Tiền vào thường phải giành: qua cạnh tranh, qua việc nặng nhọc hoặc nguy hiểm hơn mức trung bình. **Thất Sát** hãm vẫn cho bạn sức kiếm, nhưng thu nhập thất thường và hay đến từ nhiều việc tay trái. Tuy vậy, một chứng chỉ nghề vững có thể đổi hẳn tình thế. Hãy chọn nguồn thu có hợp đồng, có bảo hiểm lao động, và đừng đánh đổi an toàn thân thể để lấy thêm chút tiền công."
    },

    tien_ra: {
      sang: "Tiền rời đi qua cửa của khí thế: mua sắm cho những dự định mới, thiết bị, xe cộ, hoặc chi rộng tay cho anh em, đồng đội. **Thất Sát** sáng ghét tính toán lặt vặt nên ít khi theo dõi những khoản chi nhỏ. Dẫu vậy, những khoản nhỏ không ghi chép cộng lại thành lỗ lớn. Hãy để tiền cho dự định mới đi qua một tài khoản riêng có hạn mức, và chỉ mở rộng khi trận trước đã có lãi.",
      ham: "Cửa tiền ra đáng ngại nhất là những tổn thất bất ngờ: sửa xe, chữa thương, đền bù sau va chạm, hoặc những lần dốc vốn để gỡ một khoản đã mất. **Thất Sát** hãm còn hay kéo theo chi phí cho những quyết định lúc nóng. Tuy vậy, phần lớn khoản hao này phòng được. Hãy mua bảo hiểm thân thể và tài sản, đặt quy tắc không gỡ lỗ bằng tiền vay, và chờ ba ngày trước mọi khoản chi lớn."
    },

    mao_hiem: "**Thất Sát** là sao của người dám thúc ngựa lên trước hàng quân, nên chuyện mạo hiểm với bạn không hề xa lạ. Bạn hợp với loại rủi ro mà mình hiểu và nắm được: mở một mảng kinh doanh mới, nhận công trình khó, đổi nghề khi tay nghề đã chắc. Tuy vậy, cung đối diện của Thất Sát luôn là Thiên Phủ, cái kho cần được giữ. Hãy chỉ đặt cược bằng phần tiền đã sẵn sàng mất, chia vốn thành nhiều đợt, và định sẵn điểm dừng lỗ trước khi bước vào trận.",

    phu_the: {
      sang: "Có những cặp đôi giống hai người cùng leo núi: ít lời ngọt, nhưng lúc một người trượt chân thì tay người kia luôn nắm chặt. **Thất Sát** {sang} ở cung Phu Thê thường cho người bạn đời có cá tính mạnh, tự lập, quyết đoán, có thể làm nghề đòi sức bền hoặc giữ vai có uy trong công việc. Hai người dễ va nhau vì ai cũng muốn cầm lái, nhưng cũng chính vì thế mà nể nhau. Sách xưa hay khuyên người có Thất Sát ở Phu Thê nên lập gia đình muộn một chút, khi cả hai đã qua giai đoạn hiếu thắng. Tuy vậy, muộn không có nghĩa là lỡ. Hãy chọn người có chí hướng riêng, chia rõ ai quyết việc gì, và giữ thói quen nói thẳng thay vì im lặng giận nhau.",
      ham: "Có những mối duyên đến như một cơn giông: nhanh, mạnh, cuốn người ta đi trước khi kịp nghĩ. **Thất Sát** hãm địa ở cung Phu Thê thường báo hiệu chuyện tình cảm nhiều sóng: dễ gặp người nóng tính, hay tranh hơn thua, hoặc phải sống xa nhau vì công việc. Cãi nhau dễ leo thang thành lời nặng, mà ai cũng khó xuống nước trước. Dẫu vậy, đây là xu hướng cần giữ, không phải bản án. Nhiều người có cách này vẫn êm ấm khi cưới muộn, chọn người điềm tĩnh hơn mình, và đặt luật rõ cho những lúc giận: không quyết gì trong đêm cãi vã, không nhắc chuyện cũ để thắng. Mái nhà vững không phải nơi chưa từng có giông, mà là nơi hai người vẫn chung một mái che."
    },

    trong_tinh_cam: "Trong tình cảm, bạn yêu theo kiểu của người bảo vệ: ít nói lời hoa mỹ, nhưng sẵn sàng đứng chắn phía trước khi người mình thương gặp chuyện. **Thất Sát** thủ Mệnh khiến bạn thẳng thắn, ghét giả vờ, và muốn mọi chuyện rõ ràng ngay. Tuy vậy, bạn hay quen quyết định thay cho cả hai, và đôi khi quên hỏi người kia muốn gì. Người bạn yêu không phải đồng đội cần chỉ huy. Một câu hỏi đơn giản như “còn bạn thấy sao?” đôi lúc giữ lửa tốt hơn mọi việc lớn bạn làm.",

    hon_nhan_thu_thach: {
      sang: "Thử thách lớn nhất của hôn nhân với **Thất Sát** sáng là cuộc giành tay lái: hai người đều mạnh, đều có lý, và không ai muốn lùi. Công việc bận rộn cũng dễ khiến bạn coi gia đình là hậu phương tự vận hành. Tuy vậy, hậu phương nào cũng cần được tiếp tế. Hãy dành một khoảng thời gian cố định mỗi tuần chỉ cho hai người, và tập nhường ở việc nhỏ để giữ sức cho những việc thật sự lớn.",
      ham: "Thử thách của bạn là những cơn nóng và những lần xa cách: lời nói lúc giận để lại vết, còn những chặng phải sống xa nhau dễ làm nguội lòng. **Thất Sát** hãm khiến cả hai dễ cắt đứt nhanh hơn mức cần. Dẫu vậy, phần lớn đổ vỡ bắt đầu từ chuyện nhỏ không được nói ra. Hãy tập gọi tên điều làm bạn bực ngay khi nó còn nhỏ, và khi đã hẹn tạm dừng cho nguội thì nhất định quay lại nói cho xong."
    },

    tat_ach: {
      sang: "Thân thể người mang **Thất Sát** như một cỗ máy công suất lớn: chạy khỏe, nhưng mòn nhanh nếu không bao giờ tắt máy. Khi Thất Sát {sang} ở cung Tật Ách (cung về thân thể và những chỗ dễ chịu tải), sức đề kháng nhìn chung khá, ốm mau hồi. Theo hành Kim của sao, phổi, đường hô hấp, đại tràng và da là nơi dễ lên tiếng khi bạn quá sức: ho kéo dài, da khô nổi mẩn, tiêu hóa thất thường lúc căng thẳng. Thất Sát còn nhắc về va chạm, trầy xước, vết thương do vật sắc. Tuy vậy, đây chỉ là xu hướng. Hãy khám hô hấp và tiêu hóa định kỳ, đeo đồ bảo hộ khi làm việc với máy móc, và đừng coi một cơn ho dai dẳng là chuyện nhỏ.",
      ham: "Có những chiếc xe chạy tốt trên đường thẳng nhưng hay trầy xước ở những khúc cua gấp. **Thất Sát** hãm ở cung Tật Ách thường nhắc về những chỗ chịu tải đột ngột hơn là bệnh âm ỉ: va chạm, té ngã, vết thương do dao kéo, máy móc, hoặc những đợt viêm cấp ở đường hô hấp. Theo hành Kim, phổi, phế quản, đại tràng và da là vùng cần để ý; nếu hút thuốc hay làm nơi bụi khói càng phải cẩn trọng. Sách xưa còn nói Thất Sát hãm dễ để lại sẹo trên người. Dẫu vậy, phần lớn rủi ro này phòng được. Hãy khám sức khỏe định kỳ, kiểm tra phổi theo chỉ định của bác sĩ, đi đường chậm lại một nhịp, và tuyệt đối không cầm lái khi đang giận."
    },
    tang: ["phổi", "đại tràng", "da", "đường hô hấp"],

    an_uong: "Cơ địa hành Kim của **Thất Sát** hợp với bữa ăn đủ nước, nhiều rau xanh, những món củ quả màu trắng như củ cải, lê, ngó sen, cùng đủ chất xơ để đại tràng làm việc đều. Bạn hay ăn vội, ăn đứng, ăn trong lúc nghĩ việc. Hãy bớt đồ cay nóng, rượu và thuốc lá, và giữ ít nhất một bữa mỗi ngày được ngồi ăn chậm.",
    van_dong: "Bạn cần vận động có cường độ để xả bớt khí nóng: chạy bộ, bơi, võ thuật, đạp xe đường dài. Bơi lội và các bài tập thở đặc biệt tốt cho phổi. Tuy vậy, **Thất Sát** dễ đẩy bạn quá giới hạn. Hãy khởi động kỹ, xen kẽ ngày nghỉ, và đừng thi thố hơn thua khi cơ thể chưa sẵn sàng.",
    giac_ngu: "Giấc ngủ của bạn thường ngắn mà sâu, nhưng dễ bị cắt ngang khi đầu còn đầy việc. **Thất Sát** khiến bạn hay thức khuya để làm cho xong. Hãy đặt giờ tắt màn hình cố định, giữ phòng ngủ thoáng khí, và tập vài phút thở chậm trước khi ngủ; phổi và tâm trí bạn đều cần khoảng lặng ấy.",

    phuc_duc: {
      sang: "**Thất Sát** sáng ở cung Phúc Đức (cung về cái nền tổ tiên và sự yên trong lòng) cho thấy dòng họ có người lập nghiệp bằng sức lực, nghề võ hay nghề kỹ thuật. Phúc của bạn không phải phúc ngồi hưởng, mà là sức bền được truyền lại. Hãy giữ nề nếp và tự vun phúc bằng việc làm tử tế.",
      ham: "**Thất Sát** hãm ở cung Phúc Đức gợi một cái nền nhiều xáo trộn: họ hàng ly tán, mỗi người một ngả, ít nơi nương tựa. Lòng bạn cũng khó yên, hay bồn chồn không rõ vì sao. Dẫu vậy, phúc có thể tự vun. Hãy giữ một nghi thức nhỏ hướng về gốc gác và làm việc thiện đều đặn."
    },
    phu_mau: {
      sang: "Cha mẹ hoặc người nuôi dạy bạn thường nghiêm, cứng rắn, đặt kỷ luật cao. **Thất Sát** sáng ở cung Phụ Mẫu cho bạn học được tính tự lập từ sớm, dù tình thương ít khi được nói thành lời. Khi trưởng thành, hãy chủ động hỏi han; cha mẹ kiểu này thương bằng việc làm nhiều hơn bằng lời.",
      ham: "**Thất Sát** hãm ở cung Phụ Mẫu thường cho thấy khoảng cách với cha mẹ: bất đồng quan điểm, xa nhà sớm, hoặc gia đình có giai đoạn khó khăn. Bạn phải tự lo sớm hơn bạn bè cùng tuổi. Tuy vậy, khoảng cách có thể thu hẹp. Hãy nói chuyện bằng việc làm cụ thể thay vì tranh lý lẽ."
    },
    huynh_de: {
      sang: "Anh chị em của bạn thường không đông nhưng có cá tính, mỗi người tự lập một phương. **Thất Sát** sáng ở cung Huynh Đệ cho thấy lúc nguy cấp, họ có thể đứng ra giúp bạn rất quyết liệt. Tuy vậy, ngày thường ít khi gần gũi. Hãy giữ liên lạc đều đặn, đừng đợi có việc mới tìm nhau.",
      ham: "**Thất Sát** hãm ở cung Huynh Đệ dễ cho anh chị em xa cách hoặc va chạm, vì tính ai cũng cứng. Tiền bạc và tài sản chung là chỗ hay sinh hiềm khích. Dẫu vậy, tình thân vẫn giữ được nếu mọi thứ rạch ròi. Hãy tránh hùn vốn với anh em, và ghi rõ mọi thỏa thuận ra giấy."
    },
    tu_tuc: {
      sang: "**Thất Sát** sáng ở cung Tử Tức (cung về con cái và những gì bạn tạo ra) cho thấy con cái có cá tính mạnh, có chí, sớm tự lập. Số con thường không đông, đứa đầu có thể đến muộn hoặc vất vả hơn. Hãy dạy con bằng nguyên tắc rõ ràng, nhưng để con được tự chọn đường.",
      ham: "**Thất Sát** hãm ở cung Tử Tức gợi những năm nuôi con nhiều lo lắng: con hiếu động, bướng, dễ va chạm, hoặc cha mẹ con cái ít hợp tính. Dẫu vậy, đứa trẻ bướng thường là đứa trẻ có lửa. Hãy kiên nhẫn, giữ an toàn cho con khi chơi đùa, và đừng dùng sức ép để dạy."
    },
    dien_trach: {
      sang: "Nhà cửa của bạn thường phải tự gây dựng, ít trông vào của để lại. **Thất Sát** sáng ở cung Điền Trạch (cái kho giữ của) cho thấy bạn mua được nhà đất bằng sức mình, thường sau một lần dồn lực lớn. Hãy coi bất động sản là chỗ cất thành quả của mỗi trận thắng.",
      ham: "**Thất Sát** hãm ở cung Điền Trạch dễ khiến chuyện nhà cửa nhiều xáo động: đổi chỗ ở liên tục, nhà cũ hư hỏng, hoặc vướng tranh chấp đất đai. Dẫu vậy, bạn vẫn an cư được nếu đi chậm. Hãy kiểm tra giấy tờ thật kỹ, tránh mua bán lúc vội, và để dành tiền sửa chữa định kỳ."
    },
    no_boc: {
      sang: "Người làm cùng và làm dưới quyền bạn thường mạnh mẽ, có năng lực, nhưng không dễ bảo. **Thất Sát** sáng ở cung Nô Bộc cho bạn những cộng sự dám xông pha. Bạn giữ họ bằng sự công bằng và uy tín, không phải bằng mệnh lệnh. Thưởng phạt rõ thì quân sẽ theo.",
      ham: "**Thất Sát** hãm ở cung Nô Bộc nhắc bạn cẩn trọng với người dưới quyền và bạn bè làm ăn: dễ có người trở mặt, bỏ đi lúc khó, hoặc kéo bạn vào rắc rối. Tuy vậy, không phải ai cũng thế. Hãy chọn người qua thời gian, giao quyền từng phần, và giữ hợp đồng rõ ràng."
    },
    thien_di: {
      sang: "Ra ngoài, bạn được nhớ đến nhờ sự quyết đoán và dám nhận việc. **Thất Sát** sáng ở cung Thiên Di (cung về đường xa và cách người ngoài nhìn bạn) cho thấy đi xa lập nghiệp dễ thành hơn ở quê nhà. Môi trường cạnh tranh bên ngoài chính là nơi bạn tỏa sáng.",
      ham: "**Thất Sát** hãm ở cung Thiên Di khiến đường xa nhiều sóng gió: dễ gặp đối thủ, va chạm, hoặc trục trặc khi di chuyển. Người ngoài có thể thấy bạn khó gần. Dẫu vậy, đi xa vẫn mở ra cơ hội. Hãy chuẩn bị kỹ trước mỗi chuyến đi, cầm lái cẩn trọng, và mềm giọng hơn khi ở nơi lạ."
    },

    dai_van: {
      sang: "Có những chặng đời giống mùa ra quân: trống đã nổi, đường đã mở, chỉ còn chờ người dám bước lên đầu. Đại vận (chặng mười năm) đi vào cung có **Thất Sát** {sang} thường là thời kỳ như thế. Bạn có cơ hội lập công, nhận trách nhiệm lớn hơn, đổi nghề hoặc tự đứng ra làm riêng. Mọi thứ diễn ra nhanh: thăng tiến nhanh, thay đổi nhanh, và đòi bạn quyết nhanh. Đây cũng là chặng dựng uy tín bằng kết quả thật. Tuy vậy, chặng ra quân cũng là chặng hao sức. Hãy chọn một hai mặt trận chính thay vì đánh khắp nơi, giữ quỹ dự phòng, và đều đặn kiểm tra sức khỏe, nhất là phổi và hơi thở, để khi trận khép lại bạn vẫn còn đủ sức hưởng thành quả.",
      ham: "Có những chặng đường giống băng qua vùng đồi đá: không bằng phẳng, nhiều khúc ngoặt, nhưng ai đi qua được thì chân cứng hẳn. Đại vận đi vào cung có **Thất Sát** hãm địa thường mang nhiều biến động: đổi việc ngoài ý muốn, cạnh tranh gắt, va chạm với người có quyền, hoặc phải tự xoay xở khi chỗ dựa cũ rời đi. Tiền bạc dễ lên xuống, sức khỏe cần để ý va chạm và các đợt bệnh cấp. Dẫu vậy, đây cũng là chặng rèn người. Nhiều người bước ra khỏi mười năm này với tay nghề và bản lĩnh đã qua thử lửa. Hãy giữ nguyên tắc không liều bằng tiền vay, tránh kiện tụng, mua bảo hiểm đầy đủ, và hỏi ý một người đi trước mỗi khi định rẽ hướng lớn."
    },

    luu_nien: "Năm tiểu hạn đi qua cung {cung}, nơi **Thất Sát** tọa thủ, thường là năm của những quyết định dứt khoát: bạn muốn thay đổi, muốn bứt ra khỏi một tình thế đã kéo dài quá lâu. Đây là năm hợp để nhận thử thách mới, mở một hướng làm ăn, hoặc thể hiện năng lực trước cấp trên. Tuy vậy, Thất Sát cũng nhắc chuyện va chạm, tranh cãi và rủi ro khi di chuyển, nhất là khi gặp Kình Dương hay Hỏa Tinh. Hãy quyết nhanh nhưng đừng quyết lúc nóng, và đi đường chậm lại một nhịp.",

    moc: {
      menh: "Bạn không sinh ra để đi theo đường kẻ sẵn, bạn sinh ra để mở đường; cái khó là biết trận nào thật sự đáng đánh.",
      quan: "Bạn không cần một chiếc ghế êm, bạn cần một mặt trận rõ ràng và đủ quyền tự quyết để thắng.",
      tai: "Tiền của bạn đến theo từng trận thắng; giữ được hay không là nhờ cái kho bạn dựng sau mỗi trận.",
      phu_the: "Bạn không cần một người chiều theo mình, bạn cần một người đủ vững để đứng ngang hàng mà không phải giành tay lái.",
      tat_ach: "Thân thể bạn chịu được nhiều trận, nhưng phổi, hơi thở và những cú va chạm là chỗ cần được che chắn trước.",
      dai_van: "Mười năm này không thưởng cho người đứng chờ; nó thưởng cho người dám ra quân và biết lúc nào thu quân."
    }
  };

  /* ================================================================
   * PHÁ QUÂN — hao tinh, hành Thủy
   * ================================================================ */
  ND.chinhTinh.pha_quan = {
    ten: "Phá Quân",
    hanh: "Thủy",
    bieuTuong: "con sóng lớn tràn qua bờ đê cũ, chiếc búa dỡ nhà để dựng lại, lá cờ cắm trên vùng đất chưa ai đặt chân",
    tuKhoa: ["hao tinh", "phá cũ dựng mới", "tiên phong", "biến động", "cải cách"],

    nghia: "Trong Tử Vi, **Phá Quân** vốn là sao Bắc Đẩu hành Thủy, được gọi là **hao tinh**: sao của sự tiêu hao, của việc phá cũ dựng mới. Phá Quân là vị tướng xung phong đi đầu, chủ về thay đổi, cải cách, khai phá và những lần làm lại từ đầu. Sao luôn đứng đối diện **Thiên Tướng** (ấn tinh, khuôn phép) và tam hợp với **Thất Sát**, **Tham Lang** thành bộ **Sát Phá Tham**. Khi miếu ở Tý, Ngọ, sao cho người có chí lớn, dám đi trước thời thế, có thể dựng nghiệp từ đống đổ nát. Tuy vậy, khi hãm, tính phá dễ thành phá tán: hao tiền, bỏ dở, đổi hướng liên tục. Đọc Phá Quân là đọc xem sau mỗi lần đập bỏ, bạn có dựng lại được gì vững hơn hay không.",

    menh_uu: {
      sang: "Có những người bước vào một căn nhà cũ và lập tức thấy chỗ nào nên đập, chỗ nào nên trổ thêm cửa sổ, trong khi người khác chỉ thấy tường cũ. **Phá Quân** {sang} thủ Mệnh cho bạn con mắt ấy. Bạn nhìn ra cái lỗi thời trước người khác, dám đề xuất điều mới và dám làm lại từ đầu khi cần. Điểm sáng là óc sáng tạo đi kèm lá gan: bạn không ngại thất bại, không ngại bị chê là khác người. Bạn hào phóng, thẳng tính, sống hết mình với đam mê và với bạn bè. Trong một tập thể đang trì trệ, bạn là người khuấy động để mọi thứ chuyển mình. Hãy tìm đến những nơi đang cần đổi mới; ở đó, tính phá của bạn được gọi đúng tên là khai phá.",
      ham: "Có những dòng sông chảy qua vùng đất cằn, vừa đi vừa xói lở, nhưng cũng chính nó mở ra những lối mà đường bộ không tới được. **Phá Quân** hãm địa thủ Mệnh thường cho đời bạn nhiều lần bắt đầu lại: đổi chỗ ở, đổi nghề, đổi cả những mối quan hệ quan trọng. Điểm mạnh của bạn là sức thích nghi hiếm có; ở đâu bạn cũng sống được, việc gì cũng chịu học. Bạn tháo vát, khéo tay, xoay xở giỏi lúc thiếu thốn, và không ngại làm những việc người khác chê. Sau mỗi lần đổ vỡ, bạn đứng dậy nhanh hơn người thường. Hãy giữ lại một thứ không bao giờ phá, có thể là một nghề, một thói quen hay một người bạn, làm mỏ neo cho những lần trôi."
    },

    menh_khuat: {
      sang: "Người thợ giỏi biết đập tường, nhưng người thợ cả biết lúc nào không nên đập. Mặt trái của **Phá Quân** đắc thế là sự nóng lòng thay đổi: bạn dễ chán cái đã ổn, muốn làm khác chỉ vì cái cũ đã quen. Bạn có thể bỏ một việc đang tốt để chạy theo một ý tưởng chưa chín, hoặc nói thẳng đến mức mất lòng người có ích cho mình. Tiền qua tay bạn cũng nhanh, vì bạn sống rộng và ít khi tính xa. Tuy vậy, đó là cái giá của người dám đi trước. Hãy tập hỏi ba câu trước mỗi lần đập bỏ: cái gì sẽ thay vào, ai sẽ chịu ảnh hưởng, và mình mất gì nếu sai.",
      ham: "Khi cái búa không có bản vẽ, nó chỉ để lại gạch vụn. **Phá Quân** hãm địa khiến bạn dễ bốc đồng, dễ chán, làm nhiều việc nhưng ít việc đến nơi. Bạn có xu hướng tiêu xài theo cảm hứng, tin người nhanh rồi vỡ mộng cũng nhanh, và hay cắt đứt khi thấy ngột ngạt. Có lúc bạn nổi loạn chỉ để chứng minh mình không bị trói. Dẫu vậy, đó là nếp phản ứng đã quen, không phải bản chất cố định. Hãy đặt cho mình luật “xong việc này rồi mới đổi”, giữ một tài khoản tiết kiệm khó rút, và chọn một người bạn điềm tĩnh làm người phản biện cho những quyết định lớn."
    },

    nang_khieu: {
      sang: "Bạn có năng khiếu nhìn ra chỗ cần đổi và dám thử cách làm chưa ai làm. **Phá Quân** sáng cho đầu óc cải tiến, khả năng sắp xếp lại cả một hệ thống, và sức xông xáo của người mở đường. Bạn hợp với những việc mang chữ “mới”: sản phẩm mới, thị trường mới, phương pháp mới. Bạn cũng khéo với máy móc, kỹ thuật, và các nghề gắn với nước, với vận tải. Hãy rèn thêm kỹ năng lập kế hoạch để ý tưởng không dừng ở bản phác.",
      ham: "Tài của bạn nằm ở khả năng xoay xở: sửa cái hỏng, tận dụng cái cũ, làm ra thứ dùng được từ những gì còn sót lại. **Phá Quân** hãm cho đôi tay khéo, óc thực tế và sức chịu khổ tốt. Bạn hợp với nghề sửa chữa, tái chế, cải tạo, buôn bán nhỏ linh hoạt. Tuy vậy, năng khiếu ấy cần một chỗ đứng lâu dài. Hãy chọn một nghề để bám ít nhất năm năm, đủ lâu để tay nghề thành tài sản."
    },

    chi_huong: {
      sang: "Điều bạn thật sự muốn là để lại một dấu ấn đổi thay: một cách làm mới, một tổ chức được vực dậy, một con đường do chính mình mở ra. **Phá Quân** sáng không chịu nổi cảm giác mọi thứ cứ lặp lại mãi. Tuy vậy, cái mới cũng cần thời gian để đứng vững. Sau mỗi cuộc đổi mới, hãy tự hỏi: mình đã ở lại đủ lâu để thấy nó lớn lên chưa?",
      ham: "Sâu bên trong, bạn muốn được tự do: không bị ràng buộc bởi khuôn phép, nợ nần hay kỳ vọng của người khác. **Phá Quân** hãm khiến khát khao ấy mạnh đến mức đôi khi bạn phá luôn cả những thứ đang che chở mình. Dẫu vậy, tự do thật cần một cái nền vững. Hãy dựng trước một nguồn thu ổn và một chỗ ở yên, rồi hãy đi tìm những chân trời khác."
    },

    ngoai_hinh: {
      sang: "**Phá Quân** sáng thường cho dáng người đậm, lưng dày, vai rộng, lông mày rậm, mắt to hoặc sâu, ánh nhìn mạnh. Phong thái tự nhiên, hơi bất cần, ăn mặc theo ý mình. Khi nói chuyện, cử chỉ rộng, giọng vang, dễ thu hút chú ý ở chỗ đông người.",
      ham: "**Phá Quân** hãm hay cho dáng người gầy chắc, xương lộ, nét mặt có điểm riêng dễ nhận ra như răng không đều, mắt sâu hoặc một vết sẹo nhỏ. Dáng đi nhanh, tay chân ít khi yên. Vẻ ngoài phóng khoáng, hơi bụi bặm, khó đoán tuổi."
    },

    cam_xuc: {
      sang: "Khi áp lực tăng, phản xạ đầu tiên của bạn là muốn đổi: đổi kế hoạch, đổi chỗ làm, đổi cả cách sống. **Phá Quân** sáng cho bạn khả năng thoát bế tắc nhanh, nhưng cũng dễ khiến bạn rời đi khi chỉ cần gắng thêm chút nữa. Cơ thể bạn thường báo mệt qua lưng, thận và giấc ngủ. Hãy phân biệt cái cần đổi với cái chỉ cần nghỉ; đôi khi một tuần nghỉ thật sự hiệu quả hơn một lần đập đi làm lại.",
      ham: "Khi mệt hoặc bị dồn ép, bạn dễ phản ứng bằng cách phá: tiêu xài quá tay, buông những lời cạn tàu ráo máng, hoặc biến mất một thời gian. **Phá Quân** hãm làm cảm xúc đến như nước vỡ bờ. Qua cơn, bạn thường hối hận nhưng khó mở lời. Tuy vậy, nước dâng luôn có dấu báo trước. Hãy tìm một cái van xả lành mạnh như bơi, chạy, viết, và hẹn với mình không quyết chuyện lớn trong hai mươi bốn giờ sau cơn giận."
    },

    than_cu: "Khi **Phá Quân** đóng ở cung Thân, nửa đời sau của bạn thường gắn với một lần làm lại lớn: đổi nghề, chuyển nơi sống, hoặc dựng lại một cơ nghiệp từ đầu. Càng lớn tuổi, bạn càng không chịu sống theo khuôn người khác vẽ sẵn. Đó có thể là chặng rực rỡ nhất nếu bạn mang theo kinh nghiệm của nửa đời trước. Tuy vậy, hãy giữ gìn thận, xương khớp và nhịp nghỉ ngơi, vì sức của người hay làm lại cần được bồi đắp liên tục.",

    quan: {
      sang: "Có những công trình phải dỡ phần móng mục trước khi xây tầng mới, và luôn cần một người dám cầm búa đầu tiên. **Phá Quân** {sang} ở cung Quan Lộc thường đặt bạn vào vai ấy. Bạn hợp với những nơi đang chuyển mình: tái cấu trúc doanh nghiệp, mở mảng kinh doanh mới, khởi nghiệp, cải tiến quy trình, kỹ thuật, quân sự, vận tải biển hay ngành gắn với nước. Sự nghiệp của bạn đi theo những cú rẽ lớn, mỗi lần rẽ mở một tầng mới. Tuy vậy, Phá Quân luôn xung chiếu Thiên Tướng, nghĩa là bạn cần học khuôn phép để đổi mới không bị coi là phá rối. Hãy chọn tổ chức trao quyền cho người cải cách, và ở lại mỗi vị trí đủ lâu để thành quả được ghi nhận.",
      ham: "Có những con đường nghề giống chuyến đò qua sông mùa nước lớn: phải chèo liên tục, có lúc trôi lệch khỏi bến định cập. **Phá Quân** hãm ở cung Quan Lộc thường cho sự nghiệp nhiều lần dang dở: hăng hái lúc đầu rồi chán, đổi việc vì va với cấp trên, hoặc theo những dự án chưa có nền. Bạn có tay nghề và sức làm, nhưng dễ bị đánh giá là thiếu kiên định. Dẫu vậy, khi đã có một nghề kỹ thuật cụ thể, bạn có thể đi rất xa nhờ sự tháo vát. Hãy ưu tiên những nghề có tay nghề rõ như sửa chữa, cơ khí, xây dựng, thủy sản, vận tải; tránh hùn hạp với người mới quen, và đừng bỏ việc cũ khi việc mới chưa chắc."
    },

    phong_cach_lam: {
      sang: "Bạn làm việc theo kiểu người mở công trường: dọn mặt bằng, dỡ chỗ hỏng, dựng khung mới thật nhanh. **Phá Quân** sáng thích bắt đầu và thích giải những bài toán chưa có lời giải. Bạn dễ chán phần duy trì, phần giấy tờ lặp lại. Hãy ghép mình với người giỏi vận hành, giao cho họ phần giữ nhịp, còn bạn lo phần mở đường và cải tiến.",
      ham: "Bạn làm việc theo cảm hứng và dễ bị cuốn sang việc mới khi việc cũ chưa xong. **Phá Quân** hãm khiến bàn làm việc của bạn lúc nào cũng có vài dự án dang dở. Tuy vậy, khi có hạn chót thật, bạn làm rất nhanh. Hãy giới hạn mỗi lúc chỉ ba việc lớn, và chỉ tự thưởng khi một việc đã khép lại trọn vẹn."
    },

    lam_chu: "**Phá Quân** có máu làm chủ mạnh, vì bạn khó chịu khi phải làm theo khuôn người khác. Bạn hợp với khởi nghiệp, nhận cải tạo, tái cấu trúc, hoặc kinh doanh những thứ mới mẻ. Tuy vậy, sao này là hao tinh: vốn ra nhanh, chi phí dễ phình, và bạn hay mở rộng trước khi có lãi. Nếu làm chủ, hãy có một người giữ sổ sách thật nghiêm, chia giai đoạn rõ ràng, và chỉ dùng vốn tự có ở chặng đầu. Những năm làm thuê đáng giá như một lớp học về quy trình.",

    nghe_hop: [
      "chuyên viên tái cấu trúc doanh nghiệp",
      "kỹ sư cải tiến quy trình sản xuất",
      "người sáng lập công ty khởi nghiệp",
      "kiến trúc sư cải tạo công trình cũ",
      "sĩ quan hải quân, cảnh sát biển",
      "thuyền trưởng, điều phối vận tải biển",
      "kỹ sư cấp thoát nước, xử lý nước thải",
      "thợ cả sửa chữa, phục hồi máy móc",
      "kỹ thuật viên phá dỡ, thu hồi vật liệu",
      "phóng viên điều tra, phóng sự",
      "chuyên viên phát triển sản phẩm thử nghiệm",
      "kỹ sư nuôi trồng thủy sản ven biển"
    ],
    nghe_tranh: [
      "việc hành chính lặp lại năm này qua năm khác",
      "vị trí giữ quỹ, thủ kho, kế toán thu chi",
      "nghề phải ngồi yên một chỗ, không được đề xuất",
      "đầu cơ ngắn hạn, vay nóng để làm ăn",
      "môi trường cứng nhắc, nặng thủ tục và thứ bậc"
    ],

    tai: {
      sang: "Tiền của bạn giống con nước thủy triều: lên rất cao, rút cũng rất nhanh, hiếm khi đứng yên. **Phá Quân** {sang} ở cung Tài Bạch thường cho tài lộc đến từ cái mới, từ khả năng đi trước một bước: mở một thị trường chưa ai để ý, nhận một dự án cải tạo, chuyển hướng đúng lúc. Bạn có thể kiếm lớn sau khi dám bỏ cái cũ. Tuy vậy, Phá Quân là hao tinh, tiền vào lớn thì tiền ra cũng lớn: tiêu rộng tay, đầu tư dàn trải, cho mượn vì nể. Hãy đặt quy tắc chia đôi mỗi khoản thu lớn: một nửa vào tài sản khó tiêu như nhà đất, vàng, quỹ dài hạn; nửa còn lại mới dành cho trận tiếp theo.",
      ham: "Có những chiếc thuyền chở được nhiều hàng nhưng đáy có lỗ nhỏ, càng đi xa càng phải tát nước. **Phá Quân** hãm ở cung Tài Bạch thường cho tiền bạc hay hao hụt: tiêu vượt dự tính, làm ăn thua lỗ, cho người quen vay rồi không đòi được, hoặc mất tiền vào những ý tưởng chưa chín. Bạn kiếm được, nhưng giữ khó. Dẫu vậy, đây là thế cần kỷ luật, không phải thế nghèo. Hãy cài tiết kiệm tự động trích ngay khi nhận lương, không hùn vốn với người mới quen, và tránh mọi khoản vay để đầu tư. Khi đáy thuyền đã được vá, sức kiếm của bạn mới thật sự thành của để dành."
    },

    tien_vao: {
      sang: "Tiền vào qua những thay đổi đúng lúc: chuyển sang vị trí cao hơn, nhận dự án cải tạo, ra mắt sản phẩm mới, hoặc làm trong ngành vận tải, kỹ thuật, ngành gắn với nước. **Phá Quân** sáng cho bạn khả năng thấy cơ hội ở chỗ người khác chỉ thấy đổ nát. Hãy đầu tư vào kỹ năng, để mỗi lần đổi là một lần tăng giá trị, chứ không phải bắt đầu lại từ con số không.",
      ham: "Tiền vào thường từ nhiều nguồn nhỏ: việc tay trái, việc thời vụ, ít khi có một dòng lương đều. **Phá Quân** hãm cho bạn sức xoay xở, nhưng thu nhập dễ đứt quãng. Tuy vậy, một nghề có tay nghề sẽ đổi hẳn cục diện. Hãy chọn một nguồn thu chính đủ ổn để gánh các khoản chi cố định, coi những khoản khác là phần thêm, đừng lấy chúng làm nền."
    },

    tien_ra: {
      sang: "Tiền rời đi qua cửa của những khởi đầu: thiết bị mới, dự án mới, chuyến đi mới, và sự hào phóng với bạn bè. **Phá Quân** sáng không tiếc tiền cho thứ mình tin. Dẫu vậy, nhiều khởi đầu cùng lúc là nhiều cái van cùng mở. Hãy đặt mức trần cho mỗi dự án mới, và chỉ mở dự án tiếp theo khi dự án trước đã tự nuôi được mình.",
      ham: "Cửa tiền ra lớn nhất là sự bốc đồng: mua theo cảm xúc, cho vay vì nể, bỏ vốn vào việc chưa tìm hiểu kỹ, hoặc đền bù sau những lần đổ vỡ. **Phá Quân** hãm còn hay kéo theo chi phí sửa chữa, dọn nhà, làm lại giấy tờ. Tuy vậy, phần lớn những khoản này chặn được. Hãy ghi lại mọi khoản chi trong ba tháng để thấy rõ chỗ rò, rồi khóa đúng những chỗ đó."
    },

    mao_hiem: "**Phá Quân** là sao của người dám bỏ cái đã yên ổn để đi tìm cái mới, nên bạn có máu mạo hiểm thật. Bạn hợp với loại rủi ro gắn với đổi mới: thử mô hình kinh doanh mới, chuyển ngành, đầu tư vào điều mình hiểu sâu. Tuy vậy, hao tinh khiến bạn dễ đánh giá thấp chi phí và đánh giá cao tốc độ thành công. Hãy luôn giữ một phần tài sản an toàn không động tới, thử nhỏ trước khi làm lớn, và đừng mạo hiểm bằng tiền vay hay tiền của gia đình.",

    phu_the: {
      sang: "Có những cuộc hôn nhân không giống ngôi nhà xây xong là thôi, mà giống ngôi nhà được sửa lại sau mỗi mùa mưa bão. **Phá Quân** {sang} ở cung Phu Thê thường cho người bạn đời có cá tính mạnh, phóng khoáng, thích đổi mới, có thể làm kỹ thuật hoặc hay đi xa. Hai người dễ cùng qua những thay đổi lớn: chuyển nhà, đổi nghề, làm lại từ đầu. Tình cảm thường nồng, nhưng cũng nhiều khúc quanh. Sách xưa hay khuyên người có Phá Quân ở Phu Thê nên kết hôn muộn, hoặc chọn người chín chắn hơn mình. Tuy vậy, điều quan trọng là cả hai cùng thích làm mới chứ không cùng thích phá. Hãy cùng nhau đổi mới thói quen, không gian sống, để cái mới luôn đến từ bên trong mái nhà.",
      ham: "Có những mối duyên giống chiếc cầu tre qua suối: đi được, nhưng phải đi chậm và thỉnh thoảng buộc lại từng nút lạt. **Phá Quân** hãm ở cung Phu Thê thường báo hiệu tình duyên nhiều trắc trở: yêu nhanh, chán nhanh, dễ gặp người không hợp, hoặc hôn nhân có giai đoạn rạn vì tiền bạc, vì xa cách hay vì cái tôi. Người bạn đời có thể hay thay đổi, khó nắm bắt. Dẫu vậy, đây là lời nhắc chứ không phải bản án. Nhiều người có cách này vẫn giữ được mái ấm khi lập gia đình muộn, lúc cả hai đã qua tuổi bốc đồng. Hãy tìm hiểu đủ lâu trước khi cưới, rạch ròi tiền bạc chung, và coi những lần hàn gắn là chuyện bình thường của mọi gia đình."
    },

    trong_tinh_cam: "Trong tình cảm, bạn yêu hết mình và yêu bằng hành động: những chuyến đi bất ngờ, những thay đổi táo bạo vì người mình thương. **Phá Quân** thủ Mệnh khiến bạn ghét sự nhàm chán, ghét bị kiểm soát, và cần một người đủ rộng lòng để bạn được là chính mình. Tuy vậy, bạn dễ nhầm giữa hết yêu và hết mới. Khi cảm giác chán xuất hiện, hãy thử đổi cách hai người ở bên nhau trước khi nghĩ tới chuyện rời đi.",

    hon_nhan_thu_thach: {
      sang: "Thử thách lớn nhất của hôn nhân với **Phá Quân** sáng là nhịp thay đổi: bạn muốn chuyển, muốn thử, muốn làm lại, trong khi người kia có thể cần sự yên ổn. Những quyết định lớn như đổi việc, dọn nhà mà bạn đưa ra một mình sẽ dễ thành mầm giận. Hãy coi người bạn đời là đồng sự trong mọi cuộc đổi mới, bàn trước khi quyết, và chừa lại vài thói quen chung không bao giờ đổi.",
      ham: "Thử thách của bạn nằm ở tiền bạc và sự bốc đồng: chi tiêu thiếu bàn bạc, những lời nói lúc giận, hoặc ý muốn bỏ đi khi thấy ngột ngạt. **Phá Quân** hãm khiến bạn dễ cắt nhanh thay vì sửa. Dẫu vậy, một mối quan hệ được hàn gắn qua nhiều lần thường bền hơn mối quan hệ chưa từng qua thử thách. Hãy tách quỹ chung với quỹ riêng, và tập ở lại nói cho hết trước khi bước ra cửa."
    },

    tat_ach: {
      sang: "Thân thể người mang **Phá Quân** giống một con đê lớn: chịu được nước lên nhiều mùa, nhưng nếu không kiểm tra thì chỗ thấm nhỏ có thể thành chỗ vỡ. Khi Phá Quân {sang} ở cung Tật Ách (cung về thân thể và những chỗ dễ chịu tải), sức bền của bạn khá, ốm thì hồi nhanh. Theo hành Thủy của sao, thận, bàng quang, hệ nội tiết, tai và xương khớp là nơi dễ lên tiếng khi bạn sống thất thường: đau lưng, tiểu đêm, ù tai, mỏi gối. Phá Quân còn nhắc về xây xát, va chạm, hoặc những lần phải can thiệp y khoa nhỏ. Tuy vậy, đây chỉ là xu hướng. Hãy uống đủ nước, khám thận và nội tiết định kỳ theo lời bác sĩ, và giữ lưng thẳng khi mang vác.",
      ham: "Có những ngôi nhà không hỏng vì một trận bão, mà hỏng vì nhiều năm không ai sửa mái dột. **Phá Quân** hãm ở cung Tật Ách thường nhắc rằng sức khỏe của bạn hao mòn qua thói quen: thức khuya, ăn uống thất thường, dùng chất kích thích, làm quá sức rồi nghỉ bù quá đà. Theo hành Thủy, thận, bàng quang, tai, xương khớp và hệ nội tiết là vùng dễ chịu tải trước, cùng với nguy cơ trầy xước, té ngã khi vội vàng. Dẫu vậy, những điều này đều phòng được. Hãy khám sức khỏe tổng quát mỗi năm, giữ nhịp ngủ đều, hạn chế rượu bia, và đừng trì hoãn đi khám khi cơ thể báo đau kéo dài."
    },
    tang: ["thận", "bàng quang", "tai", "xương khớp", "nội tiết"],

    an_uong: "Cơ địa hành Thủy của **Phá Quân** cần giữ ấm vùng lưng và bụng dưới, hợp với đồ ăn nấu chín, canh ấm, đậu đen, mè đen, rau củ theo mùa. Bạn hay ăn thất thường, lúc bỏ bữa, lúc ăn quá đà. Hãy bớt muối, bớt đồ ướp mặn và rượu bia, và uống nước rải đều trong ngày thay vì uống dồn một lúc.",
    van_dong: "Bạn cần vận động có chút khám phá để khỏi chán: leo núi, bơi, chèo thuyền, đạp xe trên những cung đường mới. Bơi lội rất hợp với hành Thủy. Tuy vậy, **Phá Quân** dễ khiến bạn tập dồn rồi bỏ ngang. Hãy giữ ít nhất hai buổi cố định mỗi tuần, thêm bài tập cho lưng và khớp gối, và khởi động kỹ trước môn mạo hiểm.",
    giac_ngu: "Nhịp ngủ của bạn hay bị đảo: có tuần ngủ rất muộn vì một dự án mới, có tuần ngủ bù cả ngày. **Phá Quân** khiến bạn ít chịu theo giờ giấc. Hãy giữ giờ thức dậy cố định kể cả cuối tuần, bớt uống nhiều nước sát giờ ngủ, và để phòng ngủ yên, tối, ấm vừa phải.",

    phuc_duc: {
      sang: "**Phá Quân** sáng ở cung Phúc Đức (cung về cái nền tổ tiên và sự yên trong lòng) cho thấy dòng họ có người dám rời quê lập nghiệp, dựng cơ đồ từ hai bàn tay. Phúc của bạn là tinh thần tự lực ấy. Hãy giữ mối dây với gốc gác, dù bạn đi xa đến đâu.",
      ham: "**Phá Quân** hãm ở cung Phúc Đức gợi một dòng họ từng ly tán, tổ nghiệp có lúc hao hụt, mỗi nhánh một phương. Trong lòng bạn cũng hay xao động, khó tìm được sự yên. Dẫu vậy, phúc có thể tự xây lại. Hãy sống tử tế, giúp người đúng lúc, và giữ một nơi để trở về."
    },
    phu_mau: {
      sang: "Cha mẹ bạn thường có cá tính mạnh, từng trải qua nhiều thay đổi trong đời. **Phá Quân** sáng ở cung Phụ Mẫu cho thấy bạn sớm được để tự lập và học từ những lần cha mẹ làm lại từ đầu. Quan điểm hai thế hệ có thể khác, nhưng tình thương vẫn ở đó.",
      ham: "**Phá Quân** hãm ở cung Phụ Mẫu thường cho thấy duyên với cha mẹ ít gần gũi: xa nhà sớm, gia cảnh có biến động, hoặc khác biệt khó dung hòa. Tuy vậy, khoảng cách không có nghĩa là vô tình. Hãy chủ động thăm hỏi bằng việc nhỏ, và học cách nhìn cha mẹ như những người cũng từng vấp."
    },
    huynh_de: {
      sang: "Anh chị em của bạn thường mỗi người một hướng, ai cũng tự lập và thích thay đổi. **Phá Quân** sáng ở cung Huynh Đệ cho thấy ít khi sống gần nhau, nhưng có người dám nghĩ dám làm, có thể kéo bạn vào một cơ hội mới. Hãy giữ tình thân bằng những lần gặp gỡ đều đặn.",
      ham: "**Phá Quân** hãm ở cung Huynh Đệ dễ cho anh chị em bất đồng, ly tán, hoặc vướng chuyện chia tài sản. Mỗi người một tính, khó ngồi chung một mâm. Dẫu vậy, tình thân không cần giống nhau mới giữ được. Hãy rạch ròi chuyện tiền, tránh hùn vốn, và giữ lời lẽ mềm mỏng."
    },
    tu_tuc: {
      sang: "**Phá Quân** sáng ở cung Tử Tức (cung về con cái và những gì bạn tạo ra) cho thấy con cái thông minh, cá tính, thích tự khám phá, có thể chọn con đường khác hẳn cha mẹ. Con có thể đến muộn. Hãy cho con không gian thử nghiệm, kèm vài nguyên tắc cố định để con có chỗ bám.",
      ham: "**Phá Quân** hãm ở cung Tử Tức gợi những năm nuôi dạy con nhiều thử thách: con hiếu động, bướng bỉnh, hoặc cha mẹ con cái hay va nhau vì khác quan điểm. Dẫu vậy, đứa con bướng thường có tài riêng. Hãy kiên nhẫn lắng nghe, giữ an toàn cho con, và đừng ép con theo khuôn của mình."
    },
    dien_trach: {
      sang: "**Phá Quân** sáng ở cung Điền Trạch (cái kho giữ của) cho thấy nhà cửa thường do bạn tự dựng, có thể phải rời nhà tổ để lập nghiệp. Bạn thích sửa sang, cải tạo, biến chỗ cũ thành chỗ mới. Mua nhà cũ ở vị trí tốt rồi cải tạo là cách rất hợp với sao này.",
      ham: "**Phá Quân** hãm ở cung Điền Trạch dễ khiến nhà cửa nhiều lần thay đổi: chuyển chỗ ở liên tục, bán đi mua lại, hoặc tốn kém vì sửa chữa. Của tổ để lại khó giữ nguyên. Dẫu vậy, an cư vẫn trong tầm tay. Hãy mua khi đủ tiền, kiểm tra kỹ pháp lý, và đừng bán nhà để gỡ nợ."
    },
    no_boc: {
      sang: "Bạn bè và cộng sự của bạn thường năng động, thích cái mới, đến từ nhiều môi trường khác nhau. **Phá Quân** sáng ở cung Nô Bộc cho bạn những người cùng dám xông pha. Tuy vậy, quan hệ có đến có đi. Hãy giữ những người đã cùng bạn đi qua một lần khó; họ mới là đồng đội thật.",
      ham: "**Phá Quân** hãm ở cung Nô Bộc nhắc bạn cẩn trọng với người làm chung và bạn bè làm ăn: dễ bị bỏ dở giữa chừng, bị vay không trả, hoặc bị kéo vào việc mạo hiểm. Dẫu vậy, không phải ai cũng thế. Hãy giao việc rõ ràng, giữ giấy tờ, và chậm tin người mới quen."
    },
    thien_di: {
      sang: "**Phá Quân** sáng ở cung Thiên Di (cung về đường xa và cách người ngoài nhìn bạn) cho thấy bạn hợp đi xa lập nghiệp, nhất là đến nơi đang đổi mới. Người ngoài nhìn bạn như người dám nghĩ khác, dám làm trước. Môi trường lạ thường mở ra cho bạn nhiều cơ hội hơn quê nhà.",
      ham: "**Phá Quân** hãm ở cung Thiên Di khiến những chuyến đi xa hay có trục trặc: lỡ chuyến, mất đồ, va chạm, hoặc kế hoạch bị đảo lộn. Người lạ có thể hiểu lầm bạn. Dẫu vậy, đi xa vẫn đáng. Hãy chuẩn bị kỹ giấy tờ, mua bảo hiểm cho chuyến đi, và giữ sự khiêm tốn ở nơi mới."
    },

    dai_van: {
      sang: "Có những chặng đời giống mùa đổi gió: thuyền phải chỉnh buồm, có khi đổi cả hải trình, nhưng chính cơn gió mới đưa nó đi xa hơn. Đại vận (chặng mười năm) đi vào cung có **Phá Quân** {sang} thường là thời kỳ như thế. Bạn có thể đổi nghề, chuyển nơi sống, khởi nghiệp, hoặc vực dậy một việc đang trì trệ. Cái cũ được dỡ đi, nhường chỗ cho cái mới. Đây là chặng hợp để cải tổ, học kỹ năng mới và dám đi trước. Tuy vậy, Phá Quân vẫn là hao tinh, đổi mới luôn tốn kém hơn dự tính. Hãy lập kế hoạch tài chính cho cả mười năm, đổi từng phần thay vì đập bỏ tất cả cùng lúc, và giữ lại những người đã chứng minh giá trị.",
      ham: "Có những chặng đường giống đi qua mùa lũ: nước dâng, cầu cũ trôi, người đi phải tìm lối mới khi chân còn ướt. Đại vận đi vào cung có **Phá Quân** hãm địa thường mang nhiều xáo trộn: công việc đổi ngoài ý muốn, tiền bạc hao hụt, nhà cửa hay các mối quan hệ phải sắp xếp lại. Bạn có thể phải bắt đầu lại ở một điểm thấp hơn trước. Dẫu vậy, đây cũng là chặng dọn đi những thứ đã mục, để chừa chỗ cho điều đúng hơn. Hãy giữ chi tiêu ở mức tối thiểu, tránh vay mượn và bảo lãnh, không đặt cược vào điều chưa hiểu, chăm sóc thận và xương khớp. Và kiên nhẫn: lũ nào rồi cũng rút, để lại phù sa cho mùa sau."
    },

    luu_nien: "Năm tiểu hạn đi qua cung {cung}, nơi **Phá Quân** tọa thủ, thường là năm của đổi thay: bạn muốn bỏ một thói quen, một công việc hay một khuôn khổ đã trở nên chật. Đây là năm hợp để cải tổ, dọn dẹp, sửa nhà, học điều mới hoặc chuyển hướng có chuẩn bị. Tuy vậy, Phá Quân là hao tinh, năm này dễ tốn kém ngoài dự tính, dễ mất đồ hoặc có việc phải làm lại. Hãy để dành một khoản dự phòng ngay từ đầu năm, và đổi có kế hoạch thay vì đổi theo cơn.",

    moc: {
      menh: "Bạn không sinh ra để giữ nguyên mọi thứ, bạn sinh ra để làm mới; cái khó là biết dừng tay trước khi phá cả phần còn tốt.",
      quan: "Bạn không mạnh ở chỗ giữ một chiếc ghế thật lâu, bạn mạnh ở chỗ biến một nơi trì trệ thành một nơi đang lớn.",
      tai: "Tiền của bạn đến từ những lần dám đổi, và rời đi ở những lần đổi mà không có kế hoạch.",
      phu_the: "Bạn không cần một người đứng yên chờ bạn, bạn cần một người cùng làm mới mà không cùng phá.",
      tat_ach: "Thân thể bạn chịu được nhiều lần làm lại, nhưng thận, xương và nhịp ngủ là nơi ghi lại mọi lần bạn quá sức.",
      dai_van: "Mười năm này dỡ bỏ cái cũ; được hay mất tùy bạn dựng lại được gì trên khoảng đất vừa trống."
    }
  };

  /* ================================================================
   * CẶP CHÍNH TINH ĐỒNG CUNG (key theo thứ tự SPEC §3, nối bằng "+")
   * ================================================================ */
  ND.capChinhTinh["liem_trinh+that_sat"] = {
    ten: "Liêm Sát",
    y: "Một người thợ rèn đứng trước lò: Liêm Trinh mang lửa, Thất Sát mang thép, mỗi nhát búa là một lần tôi luyện. Bộ **Liêm Sát** đồng cung ở Sửu và Mùi, cung đối diện luôn có **Thiên Phủ** chiếu về như một kho hậu cần. Liêm Trinh vốn là tù tinh, giữ khuôn phép; Thất Sát là tướng tinh, ưa xông pha; hai sao gặp nhau cho người vừa có kỷ luật vừa có gan, chịu khó tích lũy từ hai bàn tay. Sách xưa xem đây là cách của người làm giàu bằng mồ hôi. Tuy vậy, Hỏa khắc Kim nên bên trong luôn có sức ép; gặp Kình Dương, Đà La hay Hỏa Tinh thì cần đề phòng va chạm, thương tích và chuyện pháp lý.",
    menh: "Bạn là người ít nói về kế hoạch, chỉ lặng lẽ làm cho đến khi xong. **Liêm Sát** thủ Mệnh cho bạn tính nghiêm với bản thân, sức bền hiếm có và khả năng chịu cực ở giai đoạn đầu để hưởng thành quả về sau. Tuổi trẻ thường vất vả, phải tự lập sớm, nhưng càng về sau càng vững. Dẫu vậy, bạn dễ ôm việc, khó tin người, và cứng nhắc khi bị ép. Hãy học cách giao bớt việc, và để ngọn lửa trong lòng nung chí chứ đừng đốt chính mình.",
    quan: "Hợp với nghề kỹ thuật, cơ khí, kim khí, xây dựng, quân đội, công an hay pháp chế; tiến lên bằng tay nghề và kỷ luật hơn là bằng quan hệ.",
    tai: "Tiền đến chậm mà chắc, tích từng phần qua nhiều năm; nên giữ của ở nhà đất và quỹ dài hạn, tránh mọi việc làm ăn vội vàng hay mờ ám.",
    phu_the: "Nên lập gia đình khi sự nghiệp đã có nền; người bạn đời hợp nhất là người kiên nhẫn, biết làm mềm sự cứng rắn của bạn."
  };

  ND.capChinhTinh["liem_trinh+pha_quan"] = {
    ten: "Liêm Phá",
    y: "Một ngọn lửa cháy giữa dòng nước xiết: Liêm Trinh hành Hỏa, Phá Quân hành Thủy, hai khí trái chiều cùng ở một căn phòng. Bộ **Liêm Phá** đồng cung ở Mão và Dậu, cung đối diện có **Thiên Tướng** chiếu về như con dấu nhắc chuyện khuôn phép. Ở vị trí này cả hai sao đều không đắc thế, nên tính cách dễ cương, nóng, nhiều lần phá đi làm lại. Đổi lại, người có cách này gan dạ, tháo vát, chịu được hoàn cảnh khắc nghiệt, giỏi những nghề cần cả tay nghề lẫn can đảm. Tuy vậy, gặp sát tinh hay Hóa Kỵ thì dễ vướng thị phi, kiện tụng, va chạm; gặp Hóa Lộc, Hóa Quyền, Lộc Tồn thì sức phá chuyển thành sức dựng.",
    menh: "Bạn sống như người đi trên dây: ưa thử thách, ghét khuôn khổ, và thấy mình sống động nhất khi có chút rủi ro. **Liêm Phá** thủ Mệnh cho bạn cá tính mạnh, phản ứng nhanh, dám nói dám làm, và khả năng gượng dậy sau những cú ngã nặng. Đời bạn thường có vài lần làm lại từ đầu. Dẫu vậy, sự nóng vội và cái tôi lớn là chỗ hay khiến bạn trả giá. Hãy chọn một nghề kỹ thuật để bám thật sâu, tránh xa những việc mờ ám, và đếm đến mười trước khi đáp trả.",
    quan: "Hợp với nghề kỹ thuật nặng, quân sự, cứu hộ, sửa chữa, phá dỡ hay cải tạo; nên ở nơi có kỷ luật rõ để sức phá được dẫn đúng đường.",
    tai: "Tiền vào ra thất thường, dễ hao vì liều hoặc vì va chạm; nên có một nguồn thu cố định và tránh mọi việc làm ăn không minh bạch.",
    phu_the: "Tình duyên dễ trắc trở, nên kết hôn muộn và chọn người điềm tĩnh, độ lượng, đủ kiên nhẫn trước những cơn nóng của bạn."
  };

  ND.capChinhTinh["vu_khuc+pha_quan"] = {
    ten: "Vũ Phá",
    y: "Một người thợ bạc đem nung lại những món trang sức cũ để đúc thành món mới: Vũ Khúc là tài tinh, Phá Quân là hao tinh, tiền vào tay rồi lại tan ra để thành hình khác. Bộ **Vũ Phá** đồng cung ở Tỵ và Hợi, cung đối diện có **Thiên Tướng** chiếu về. Kim của Vũ Khúc sinh Thủy của Phá Quân, nên sức kiếm luôn nuôi sức tiêu. Sách xưa nói cách này dễ rời quê, xa tổ nghiệp, tự mình lập nghiệp ở nơi khác. Người có bộ sao này cương quyết, giỏi kỹ thuật và giỏi xoay tiền, chịu được việc nặng. Tuy vậy, tiền đến nhanh thì đi cũng nhanh; có Lộc Tồn, Hóa Lộc hội về mới giữ được của bền.",
    menh: "Bạn có đầu óc tính toán của người làm tài chính, nhưng lại mang trái tim của người thích làm lại từ đầu. **Vũ Phá** thủ Mệnh cho bạn sự cứng cỏi, quyết đoán, giỏi xoay vốn và không sợ bắt đầu ở nơi xa lạ. Đời bạn hay có những lần đổi nghề hoặc chuyển chỗ sống để tìm cơ hội tốt hơn. Dẫu vậy, bạn dễ tiêu mạnh tay, dễ đầu tư vội, và ít chịu nghe lời khuyên. Hãy tách bạch tiền kiếm với tiền giữ, và để một người cẩn thận cùng duyệt những khoản chi lớn.",
    quan: "Hợp với tài chính doanh nghiệp, kỹ thuật kim khí, cơ khí, khai khoáng, xuất nhập khẩu hay vận tải; sự nghiệp thường thành ở nơi xa quê.",
    tai: "Kiếm giỏi nhưng hao cũng nhanh; mỗi khoản thu lớn nên chuyển ngay một phần vào tài sản khó rút để của không tan theo những lần đổi hướng.",
    phu_the: "Hôn nhân cần sự rạch ròi về tiền bạc và lòng nhường nhịn; nên cưới muộn, khi cả hai đã có nền tài chính riêng vững vàng."
  };
})(typeof window !== "undefined" ? window : globalThis);
