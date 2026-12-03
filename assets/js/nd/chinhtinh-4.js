/* Thiên Bàn — nội dung chính tinh (ND-CT4): Thiên Phủ, Thái Âm
   + cặp đồng cung: thien_co+thai_am, liem_trinh+thien_tuong, vu_khuc+thien_tuong.
   Ghi chú: theo lệ phổ biến, Thiên Phủ gần như không có hãm địa; biến thể "ham"
   của Thiên Phủ được viết cho thế yếu của kho (bình hòa kém, gặp Không – Kiếp,
   Tuần – Triệt, tức "kho trống / kho lộ"). */
(function (g) {
  "use strict";
  var ND = g.ND = g.ND || {};
  ND.chinhTinh = ND.chinhTinh || {};
  ND.capChinhTinh = ND.capChinhTinh || {};

  /* ===================== THIÊN PHỦ ===================== */
  ND.chinhTinh.thien_phu = {
    ten: "Thiên Phủ",
    hanh: "Thổ",
    bieuTuong: "kho lúa đầy, chùm chìa khóa, mái nhà vững",
    tuKhoa: ["kho tàng", "giữ gìn", "ôn hậu", "quản trị", "ổn định"],

    nghia: "Trong Tử Vi, **Thiên Phủ** vốn là sao chủ của chòm Nam Đẩu, hành Thổ, được ví như cái kho của trời: nơi cất lúa, giữ của, nuôi người. Nếu Tử Vi là ông vua ngồi giữa triều thì Thiên Phủ là người giữ kho và giữ sổ sách, không ồn ào nhưng thiếu thì cả guồng máy lung lay. Sao này mang tính ôn hòa, phúc hậu, chín chắn, chuộng trật tự và sự đủ đầy. Người có Thiên Phủ mạnh thường biết tích lũy, biết lo xa, giỏi sắp xếp nguồn lực cho người khác cùng dùng. Điều đáng quý nhất của sao không nằm ở chỗ kiếm nhanh, mà ở chỗ giữ được lâu: tiền bạc, nếp nhà, lòng tin, và cả những mối quan hệ bền theo năm tháng.",

    menh_uu: {
      sang: "Bạn có cái vững của một ngôi nhà xây trên nền đất chắc: không cần phô trương mà người xung quanh vẫn tìm tới khi cần chỗ dựa. **Thiên Phủ** {sang} thủ Mệnh cho bạn sự điềm tĩnh, lòng độ lượng và khả năng nhìn ra cái gì nên giữ, cái gì nên buông. Bạn giỏi quản lý: tiền bạc, giấy tờ, lịch làm việc, cả không khí của một tập thể. Người khác giao việc cho bạn vì tin rằng bạn sẽ không để thất thoát. Bạn biết chờ, biết tích, và thường đến đích chậm mà chắc. Đó là kiểu sức mạnh không lóe sáng ngay, nhưng càng về sau càng thấy rõ giá trị, như một kho thóc chỉ được nhắc tới vào năm mất mùa.",
      ham: "Kho vẫn là kho, chỉ là cửa kho chưa chắc. Khi **Thiên Phủ** đứng ở thế yếu hoặc gặp Địa Không, Địa Kiếp, Tuần, Triệt (người xưa gọi là kho trống, kho lộ), điểm mạnh của bạn chuyển từ chỗ “có nhiều để giữ” sang chỗ “biết xoay từ ít ra đủ”. Bạn có óc tiết kiệm, biết chắt chiu, nhìn ra lỗ hổng trong cách người khác chi tiêu hay sắp xếp. Bạn vẫn giữ được phong thái điềm đạm, lịch sự, ít khi để người ngoài thấy mình chật vật. Điểm sáng là sự bền bỉ: bạn chịu được giai đoạn thắt lưng buộc bụng lâu hơn nhiều người, và chính quãng đó dạy bạn cách dựng một cái kho thật sự của riêng mình."
    },

    menh_khuat: {
      sang: "Ngôi nhà càng chắc thì chủ nhà càng ngại sửa. Mặt trái của **Thiên Phủ** sáng là sự an toàn dễ biến thành bảo thủ: bạn tin vào cách đã từng hiệu quả, nên chậm đổi khi hoàn cảnh đã khác. Bạn có thể ôm việc vì nghĩ người khác làm không cẩn thận bằng mình, rồi tự mệt mà không nói. Đôi khi bạn hơi chuộng thể diện, thích được nể, và khó chịu khi bị chất vấn ngay trước đông người. Sao của kho bãi cũng mang chút ham hưởng thụ: ăn ngon, ở đẹp, dùng đồ tốt. Tuy vậy, những điều này đều mềm được nếu bạn cho một người mình tin quyền góp ý thẳng, và định kỳ tự hỏi lối cũ còn đáng giữ hay không.",
      ham: "Khi kho không đầy, người giữ kho dễ sinh lo. Ở thế yếu, **Thiên Phủ** khiến bạn hay tính toán quá kỹ, đếm từng thiệt hơn trong cả những chuyện lẽ ra nên rộng tay, và người gần có thể thấy bạn kín kẽ, khó đoán. Bạn có xu hướng giữ hình ảnh tươm tất bên ngoài trong khi bên trong đang căng, và vì sĩ diện mà không chịu nhờ ai. Có lúc bạn chọn an toàn tới mức bỏ lỡ cơ hội, rồi lại tiếc mãi. Dẫu vậy, đây không phải tính xấu cố định mà là một phản xạ phòng thủ. Việc nên làm là tách rõ đâu là thận trọng, đâu là sợ hãi, và cho phép mình mở cửa kho ở những chỗ thật sự đáng đầu tư."
    },

    nang_khieu: {
      sang: "Bạn có năng khiếu của một người quản gia giỏi: nhìn một mớ nguồn lực lộn xộn là thấy ngay cách xếp cho gọn. **Thiên Phủ** sáng cho bạn trí nhớ tốt về con số, sổ sách, cam kết; khả năng lập ngân sách, chia việc, giữ nhịp cho cả nhóm. Bạn cũng có khiếu nấu nướng, bày biện nhà cửa, chọn đồ vừa bền vừa đẹp. Hãy coi đó là tài thật, đừng nghĩ việc giữ cho mọi thứ chạy êm là chuyện ai cũng làm được.",
      ham: "Năng khiếu của bạn là xoay xở trong khuôn khổ hẹp: ngân sách eo hẹp, đội ngũ mỏng, thời gian gấp, bạn vẫn tìm ra cách để việc không đổ. **Thiên Phủ** ở thế yếu rèn cho bạn con mắt soi chi phí, phát hiện chỗ rò rỉ và đề xuất cách cắt giảm hợp lý. Đây là kỹ năng rất được trọng ở những tổ chức đang cần chấn chỉnh. Điều cần thêm là học cách trình bày, để người khác thấy giá trị của sự chắt chiu ấy."
    },

    chi_huong: {
      sang: "Sâu bên trong, điều bạn muốn không phải là nổi bật mà là một đời sống đủ đầy, có trật tự, có của để dành và có người để lo. **Thiên Phủ** mang chí hướng của người dựng nền: muốn có nhà riêng, có nghề vững, có một vị trí được tin cậy trong tổ chức. Bạn thấy hạnh phúc khi người quanh mình được no ấm nhờ sự sắp xếp của bạn. Hãy đặt mục tiêu bằng con số cụ thể, vì bạn làm tốt nhất khi biết kho cần đầy tới đâu.",
      ham: "Điều bạn thật sự muốn là cảm giác an toàn, một cái nền mà không ai lấy đi được. Với **Thiên Phủ** yếu, chí hướng ấy thường bắt nguồn từ những năm từng thiếu hụt hoặc từng chứng kiến người nhà chật vật. Vì vậy bạn dễ lấy sự ổn định làm thước đo duy nhất của thành công. Dẫu vậy, an toàn không chỉ đến từ tích trữ; nó còn đến từ tay nghề, từ quan hệ, từ sức khỏe. Hãy chia mục tiêu thành nhiều kho nhỏ thay vì dồn hết vào một kho lớn."
    },

    ngoai_hinh: {
      sang: "Người có **Thiên Phủ** sáng thủ Mệnh thường có dáng đầy đặn, khuôn mặt vuông hoặc tròn, da sáng, nét mặt phúc hậu. Thần thái điềm đạm, đi đứng khoan thai, nói năng chậm rãi nhưng rõ ý. Bạn tạo cảm giác đáng tin ngay từ lần gặp đầu, kiểu người mà khách lạ thường chọn để hỏi đường.",
      ham: "Ở thế yếu, dáng người vẫn có nét đậm và chắc, nhưng gương mặt hay mang vẻ suy tính, ánh mắt dè dặt khi gặp người lạ. Bạn chăm chút vẻ ngoài khá kỹ, quần áo gọn gàng, dù có lúc hơi cứng. Khi thật sự thoải mái, nụ cười của bạn ấm và hiền hơn nhiều so với vẻ mặt thường ngày."
    },

    cam_xuc: {
      sang: "Khi áp lực đến, bạn có xu hướng gồng lên và lặng lẽ gánh thêm, không than phiền với ai. **Thiên Phủ** vững nên bạn chịu được lâu, nhưng căng thẳng thường dồn xuống dạ dày: ăn không ngon, đầy bụng, hoặc ngược lại ăn nhiều để tự an ủi. Mệt lâu, bạn trở nên khó tính với những chi tiết nhỏ. Cách xả hợp với bạn là nấu một bữa ăn, dọn lại một góc nhà, rồi mới ngồi nói chuyện. Đừng chờ đến lúc kho cảm xúc đầy tràn mới chịu mở cửa.",
      ham: "Dưới áp lực, bạn dễ lo xa và tính trước mọi kịch bản xấu, đến mức mất ngủ vì những chuyện chưa xảy ra. **Thiên Phủ** yếu khiến cảm giác thiếu an toàn bị khuếch đại: một khoản chi bất ngờ cũng đủ làm bạn bồn chồn cả tuần. Bạn ít khi khóc hay nổi giận, mà thu mình lại, im lặng và tự xoay xở. Hãy tập viết ra con số thật của vấn đề; thường thì nó nhỏ hơn nỗi lo trong đầu bạn rất nhiều."
    },

    than_cu: "Khi cung Thân đóng ở nơi có **Thiên Phủ**, nửa sau cuộc đời bạn có xu hướng dồn sức vào việc gây dựng và giữ gìn: nhà cửa, tài sản, một vị trí ổn định để nương tựa. Tuổi trẻ có thể chao đảo, thử nhiều hướng, nhưng càng về sau bạn càng tìm thấy niềm vui trong việc vun đắp cái đã có. Đây là dấu hiệu của hậu vận khá, càng lớn tuổi càng được tin cậy. Hãy bắt đầu tích lũy sớm, vì kho của bạn đầy theo thời gian chứ không đầy trong một mùa.",

    quan: {
      sang: "Một tổ chức tốt luôn cần người biết đâu là tiền thật, đâu là con số đẹp trên giấy. **Thiên Phủ** {sang} ở cung Quan Lộc (cung về công việc và cách bạn đứng trong nghề) cho thấy bạn hợp những vị trí nắm nguồn lực: tài chính, hành chính, vận hành, kho vận, quản lý tài sản. Bạn thăng tiến không nhờ bứt phá mà nhờ đáng tin, từng bước lên những vị trí được giao chìa khóa. Cấp trên quý bạn vì bạn ít sai sót và biết giữ bí mật. Tuy vậy, sự chắc chắn có thể khiến bạn ngại đề xuất cái mới. Hãy chủ động nhận thêm một mảng cải tiến mỗi năm, để người ta thấy bạn không chỉ giữ được mà còn làm cho lớn lên.",
      ham: "Có những người được giao giữ kho khi kho đã gần cạn, và việc đầu tiên của họ là chặn chỗ rò. **Thiên Phủ** ở thế yếu tại cung Quan Lộc thường đưa bạn vào những công việc phải xoay xở với nguồn lực hạn chế: ngân sách eo hẹp, bộ phận đang tái cấu trúc, doanh nghiệp nhỏ cần người lo đủ thứ. Đường nghề có thể chậm, đôi lúc phải đổi chỗ vài lần mới tìm được nơi ổn. Dẫu vậy, chính những năm ấy rèn cho bạn tay nghề quản trị chi phí thật sự. Hãy chọn tổ chức có quy trình rõ ràng, ghi lại thành tích bằng con số, và đừng nhận trách nhiệm tài sản khi chưa có biên bản bàn giao đầy đủ."
    },

    phong_cach_lam: {
      sang: "Với **Thiên Phủ**, bạn làm việc như người quản gia của một gia đình lớn: có sổ, có lịch, có kế hoạch dự phòng. Bạn thích quy trình rõ ràng, phân quyền minh bạch, mọi thứ đều được ghi lại. Bạn không vội, nhưng hiếm khi để việc rơi. Khi dẫn nhóm, bạn chăm lo quyền lợi cho người dưới và giữ không khí ôn hòa. Điểm cần rèn thêm là tốc độ ra quyết định khi tình thế buộc phải nhanh.",
      ham: "Bạn làm việc cẩn trọng tới mức đôi khi chậm: kiểm tra đi kiểm tra lại, giữ lại một phần thông tin cho chắc, chưa dám giao hết việc cho người khác. Với **Thiên Phủ** yếu, phong cách này là cách bạn tự bảo vệ trước rủi ro. Nó rất hữu ích ở khâu kiểm soát, nhưng dễ làm cả nhóm thấy mình bị nghi ngờ. Hãy đặt ra điểm dừng rõ: kiểm tới mức nào là đủ, và tin người tới mức nào là hợp lý."
    },

    lam_chu: "**Thiên Phủ** là sao của người giữ và quản, nên bạn hợp vai điều hành hơn là vai người khởi xướng liều lĩnh. Làm thuê trong một tổ chức lớn, bạn dễ lên vị trí quản lý tài chính hoặc vận hành. Làm chủ cũng được, nhưng hợp kiểu kinh doanh có tài sản và dòng tiền đều: cho thuê, phân phối, quán ăn, cửa hàng lâu năm. Nếu tự mở việc, hãy có người đồng hành giỏi mở thị trường, còn bạn lo phần giữ cho mọi thứ không thất thoát.",

    nghe_hop: [
      "kế toán trưởng doanh nghiệp",
      "kiểm soát viên nội bộ",
      "quản lý kho và chuỗi cung ứng",
      "chuyên viên tín dụng ngân hàng",
      "quản trị hành chính – nhân sự",
      "quản lý vận hành tòa nhà",
      "thẩm định giá tài sản",
      "chuyên viên quản lý quỹ hưu trí",
      "điều hành nhà hàng – khách sạn",
      "lập kế hoạch ngân sách công",
      "chuyên viên bồi thường bảo hiểm"
    ],
    nghe_tranh: [
      "bán hàng ăn hoa hồng chốt nóng",
      "đầu cơ lướt sóng ngắn hạn",
      "khởi nghiệp không có vốn dự phòng",
      "công việc lưu động liên tục không chỗ ở cố định",
      "nghề biểu diễn cần phô diễn cá nhân mỗi ngày"
    ],

    tai: {
      sang: "Có người kiếm tiền như hứng mưa rào, có người như đào giếng: chậm, nhưng mạch nước không cạn. **Thiên Phủ** {sang} ở cung Tài Bạch thuộc kiểu thứ hai. Trong Tử Vi đây là sao kho, nên rất hợp với chuyện giữ tiền, sinh lời từ tài sản, tích lũy từ nguồn thu đều đặn. Tiền của bạn thường đến từ lương, thưởng, cho thuê, lợi tức của những thứ đã có sẵn, và càng về sau càng dày. Bạn có bản năng để dành, ít khi tiêu hết những gì kiếm được. Dẫu vậy, kho đầy cũng có lúc khiến bạn ngại đem tiền ra làm việc, để tiền nằm yên quá lâu. Hãy chia rõ phần giữ an toàn và phần cho tiền sinh sôi, mỗi năm xem lại một lần.",
      ham: "Kho trống không có nghĩa là không có tiền, mà là tiền qua tay nhưng khó ở lại. Khi **Thiên Phủ** ở thế yếu hoặc bị Không, Kiếp, Tuần, Triệt án ngữ tại cung Tài Bạch, bạn có xu hướng kiếm được nhưng hay gặp những khoản chi ngoài dự tính: sửa nhà, gánh việc cho người thân, cho vay rồi khó đòi. Bạn vẫn là người biết tính, chỉ là cửa kho hay bị mở từ phía người khác. Tuy vậy, chỗ yếu này hoàn toàn giữ được bằng kỷ luật: tách tài khoản, đặt quỹ dự phòng đủ sáu tháng chi tiêu, và có nguyên tắc rõ ràng về chuyện cho mượn. Cái kho của bạn đầy lên nhờ khóa cửa cho chắc, chứ không phải nhờ đào thêm."
    },

    tien_vao: {
      sang: "Tiền vào với bạn thường qua những cửa ổn định: lương của một vị trí tin cậy, phụ cấp trách nhiệm, thu nhập từ tài sản như nhà cho thuê, tiền lãi, cổ tức. **Thiên Phủ** sáng còn mở cửa tiền từ việc quản lý hộ người khác: được trả công vì giữ, vì điều phối, vì đứng ra chịu trách nhiệm. Thu nhập tăng theo bậc, theo năm, hiếm khi đột biến. Hãy cố gắng sở hữu ít nhất một tài sản sinh dòng tiền đều trước tuổi bốn mươi.",
      ham: "Tiền đến với bạn từ nhiều nguồn nhỏ mà bạn phải tự gom lại: lương chính cộng thêm việc làm ngoài giờ, buôn bán nhỏ, nhận quản lý giúp người quen. **Thiên Phủ** yếu không chặn đường tiền, nhưng ít khi để tiền đến dễ. Bạn thường phải chứng minh năng lực trước rồi mới được tăng thu nhập. Điểm sáng là khả năng tìm ra khoản thu từ những chỗ người khác bỏ qua. Hãy ghi lại mọi nguồn, vì gom đủ mạch nhỏ cũng thành một dòng."
    },

    tien_ra: {
      sang: "Tiền rời khỏi kho của bạn chủ yếu qua cửa hưởng thụ có chọn lọc: ăn uống ngon, đồ dùng bền và đẹp, nhà cửa tiện nghi. Bạn cũng hay chi cho gia đình, lo cho người thân như một nghĩa vụ tự nhiên. **Thiên Phủ** sáng ít khi tiêu hoang, nhưng có thể tiêu khá nhiều cho thể diện: quà biếu, tiệc tùng, đồ đắt tiền để giữ hình ảnh. Hãy đặt một mức trần cho phần chi thể diện mỗi tháng, vượt mức thì hoãn sang tháng sau.",
      ham: "Cửa ra lớn nhất của bạn là những khoản bị động: người thân nhờ, bạn bè vay, sửa chữa đột xuất, phí phát sinh do giấy tờ chưa chặt. **Thiên Phủ** yếu khiến bạn ngại từ chối vì sợ mất lòng hoặc mất mặt. Ngoài ra, nỗi lo thiếu hụt đôi khi khiến bạn mua tích trữ những thứ chưa thật cần. Hãy lập danh sách những ai bạn sẵn lòng giúp và giúp tới mức nào, rồi giữ đúng danh sách ấy."
    },

    mao_hiem: "Bản chất **Thiên Phủ** là giữ kho, nên mạo hiểm không phải sân chơi tự nhiên của bạn. Bạn ra quyết định tốt nhất khi có thời gian tìm hiểu, có số liệu và có đường lui. Những kênh như tiết kiệm có kỳ hạn, nhà đất để ở hoặc cho thuê, tích lũy dài hạn đều đặn hợp với nhịp của bạn hơn là lướt sóng hay góp vốn theo lời rủ rê. Nếu muốn thử điều mới, hãy chỉ dùng một phần nhỏ, và xác định trước mức mất mà bạn chấp nhận được.",

    phu_the: {
      sang: "Nếu ví hôn nhân là một ngôi nhà, thì **Thiên Phủ** ở cung Phu Thê là cái móng được đổ kỹ. Người bạn đời của bạn có xu hướng chín chắn, đảm đang, biết vun vén, giỏi lo chuyện tiền nong và nếp nhà. Họ có thể không lãng mạn kiểu ồn ào, nhưng thể hiện tình cảm bằng việc làm: bữa cơm tươm tất, khoản tiết kiệm chung, sự có mặt đúng lúc bạn cần. Người ấy thường có gia cảnh khá hoặc có tài quản lý, giúp bạn đứng vững hơn về vật chất. Tuy vậy, họ cũng muốn vai trò của mình trong nhà được tôn trọng. Hãy bàn bạc minh bạch về tiền và để người ấy có tiếng nói ngang bằng, mái nhà sẽ bền.",
      ham: "Có những mối quan hệ giống như hai người cùng giữ một cái két mà mỗi người cầm nửa chiếc chìa. Khi **Thiên Phủ** ở thế yếu tại cung Phu Thê, người bạn đời của bạn vẫn là người biết lo, nhưng tính toán kỹ, hay giữ ý, ít bộc lộ, đôi khi coi trọng sự an toàn vật chất hơn những cử chỉ ngọt ngào. Chuyện tiền nong dễ thành điểm nhạy cảm giữa hai người: ai giữ, ai chi, chi vào đâu. Dẫu vậy, đây không phải dấu hiệu tan vỡ, chỉ là lời nhắc rằng niềm tin trong nhà phải được xây bằng sự rõ ràng. Hãy có một quỹ chung và một quỹ riêng, thỏa thuận sớm, nói thẳng, và đừng để chuyện tiền đứng chỗ của chuyện thương."
    },

    trong_tinh_cam: "Trong một mối quan hệ, bạn là người lo xa và chăm chút: nhớ những ngày quan trọng, để ý người kia ăn uống thế nào, tính trước cho tương lai chung. **Thiên Phủ** khiến bạn yêu bằng sự bảo bọc và lo liệu nhiều hơn bằng lời nói. Bạn cần cảm giác ổn định, sợ những mối quan hệ chập chờn, nóng lạnh thất thường. Mặt trái là đôi khi bạn quản lý luôn cả người mình thương, góp ý quá nhiều. Hãy nhớ rằng người kia cần được chọn, không chỉ cần được lo.",

    hon_nhan_thu_thach: {
      sang: "Thử thách lớn nhất của bạn trong hôn nhân thường không phải người thứ ba mà là sự nhàm. Với **Thiên Phủ** sáng, đời sống chung dễ đi vào một nếp ổn định, an toàn, đến mức hai người quên mất việc tạo bất ngờ cho nhau. Bạn cũng có thể vô tình giữ vai người quyết mọi chuyện lớn quá lâu, khiến người kia thấy mình chỉ đứng bên lề. Hãy định kỳ đổi vai, cùng đi đâu đó mới, và hỏi thật người kia điều họ đang muốn.",
      ham: "Thử thách của bạn thường xoay quanh tiền và thể diện: so đo đóng góp, lo lắng về tài chính chung, hay khó chịu khi gia đình hai bên can thiệp quá sâu. **Thiên Phủ** yếu khiến bạn dễ im lặng chịu đựng rồi tích tụ, đến một lúc bùng ra bằng những câu tính sổ. Dẫu vậy, những va chạm này giải được nếu hai người cùng ngồi lập kế hoạch tài chính, và giữ một khoảng riêng cho mỗi người."
    },

    tat_ach: {
      sang: "Cơ thể cũng có một cái kho, đó là hệ tiêu hóa, nơi mọi thứ được nhận vào, chia ra và cất giữ. **Thiên Phủ** hành Thổ ở cung Tật Ách (cung về thể chất và những chỗ dễ chịu tải) cho thấy nền sức khỏe nhìn chung khá vững, sức chịu đựng tốt, phục hồi đều. Chỗ cần để ý là tỳ vị, dạ dày và nhịp chuyển hóa: ăn uống thất thường, ăn tối muộn, ngồi lâu ít vận động dễ dẫn tới đầy bụng, tăng cân, mỡ máu hay đường huyết nhích dần theo tuổi. Tuy vậy, đây là xu hướng chứ không phải chẩn đoán. Hãy ăn đúng giờ, giữ cân nặng ổn định, và xét nghiệm máu, kiểm tra tiêu hóa định kỳ mỗi năm.",
      ham: "Khi kho bị lộ, thứ hao trước tiên là phần dự trữ. **Thiên Phủ** ở thế yếu tại cung Tật Ách cho thấy cơ thể bạn có xu hướng chịu tải ở hệ tiêu hóa và chuyển hóa nhiều hơn mức bạn nghĩ: dạ dày nhạy với căng thẳng, dễ đau bụng khi lo âu, ăn uống không đều thì sức xuống nhanh. Cơ bắp có thể mỏi, nặng nề khi phải ngồi nhiều. Dẫu vậy, đây là lời nhắc để chăm sóc sớm, không phải điều đáng sợ. Bạn nên giữ bữa ăn ấm, nhẹ, đúng giờ, hạn chế đồ chiên rán và rượu bia, tập đều để giữ khối cơ, và đi khám tiêu hóa, chuyển hóa định kỳ thay vì chờ có triệu chứng mới đi."
    },
    tang: ["tỳ vị", "dạ dày", "cơ", "chuyển hóa"],

    an_uong: "Cơ địa Thổ của **Thiên Phủ** hợp với bữa ăn đều đặn, ấm, nấu chín, nhiều rau củ và ngũ cốc nguyên hạt. Bạn có khiếu thưởng thức nên dễ ăn ngon quá đà, nhất là ở tiệc tùng và với món nhiều dầu mỡ. Hãy ăn chậm, dừng khi no tám phần, và hạn chế ăn khuya để dạ dày được nghỉ.",

    van_dong: "Bạn hợp những môn vận động đều nhịp, bền bỉ hơn là bùng nổ: đi bộ nhanh, đạp xe, bơi, tập tạ nhẹ để giữ khối cơ. **Thiên Phủ** khiến bạn dễ ngồi yên một chỗ khi bận, nên hãy gắn lịch tập vào giờ cố định như một cuộc hẹn, và đi bộ mười lăm phút sau bữa tối.",

    giac_ngu: "Giấc ngủ của bạn thường sâu khi mọi việc đã được sắp xếp xong, và chập chờn khi còn khoản nào chưa tính xong. Đừng mang sổ sách lên giường. Hãy viết danh sách việc cho ngày mai trước khi ngủ, ăn tối sớm trước giờ ngủ ít nhất ba tiếng, và giữ giờ đi ngủ cố định kể cả cuối tuần.",

    phuc_duc: {
      sang: "**Thiên Phủ** sáng ở cung Phúc Đức cho thấy dòng họ có nền nếp, có của để lại hoặc có tiếng thơm về sự tử tế. Bạn được hưởng phúc âm thầm: gặp khó thường có người giúp, tuổi già an ổn. Hãy giữ phúc bằng cách tiếp tục làm việc thiện và giữ hòa khí trong họ hàng.",
      ham: "Ở thế yếu, nền phúc của dòng họ có nhưng không dày, hoặc từng sa sút rồi gây dựng lại. Bạn có xu hướng phải tự tạo phúc cho mình bằng sự chăm chỉ và tiết độ, và chính vì tự làm ra nên phúc ấy bền. Hãy để tâm hơn tới việc thờ cúng, giữ gìn kỷ vật gia đình và kết nối người thân."
    },

    phu_mau: {
      sang: "Cha mẹ của bạn thường là người chu đáo, có nền tảng kinh tế hoặc có uy tín, lo cho con chu toàn về vật chất. **Thiên Phủ** sáng ở cung Phụ Mẫu cho thấy bạn được nâng đỡ khá tốt lúc đầu đời. Mặt khác, cha mẹ có thể khá nghiêm, đặt nhiều kỳ vọng về sự ổn định. Hãy nhìn đó là cách họ thương bạn.",
      ham: "Cha mẹ bạn là người cần kiệm, tính toán, có thể từng trải qua giai đoạn khó khăn về tiền bạc khi bạn còn nhỏ. Họ thương con nhưng hay lo, đôi khi muốn kiểm soát cả chuyện tiền nong của bạn. **Thiên Phủ** yếu ở đây nhắc bạn học từ họ cách giữ, nhưng tự chọn cách tiêu cho riêng mình."
    },

    huynh_de: {
      sang: "Anh chị em của bạn thường hiền hòa, có người khá giả hoặc giỏi quản lý, sẵn lòng hỗ trợ nhau khi cần. Gia đình ít cảnh tranh giành công khai. **Thiên Phủ** sáng ở cung Huynh Đệ là dấu hiệu tình thân bền, càng lớn càng gần. Hãy giữ sự rõ ràng mỗi khi có chuyện chung tiền hoặc tài sản.",
      ham: "Anh chị em có thể không đông, mỗi người một hướng, quan hệ hòa nhưng không quá thân. Chuyện tài sản chung, thừa kế hoặc góp vốn dễ thành điểm nhạy. **Thiên Phủ** yếu nhắc bạn rằng thương nhau là một chuyện, giấy tờ rõ ràng là chuyện khác, và cả hai đều cần có."
    },

    tu_tuc: {
      sang: "Con cái của bạn có xu hướng ngoan, ổn định, biết giữ gìn, lớn lên thường có nghề vững. **Thiên Phủ** sáng ở cung Tử Tức cho thấy bạn là cha mẹ chu đáo, lo cho con đầy đủ. Hãy cẩn thận đừng bao bọc quá mức; cho con tự quản một khoản tiền nhỏ từ sớm.",
      ham: "Chuyện con cái có thể đến muộn hơn mong muốn, hoặc đòi hỏi bạn lo nghĩ nhiều về điều kiện nuôi dạy. Con có tính tự lập, đôi khi kín đáo, ít chia sẻ với cha mẹ. **Thiên Phủ** yếu ở đây khuyên bạn dành thời gian cho con nhiều hơn là chỉ dành tiền, và kiên nhẫn lắng nghe."
    },

    dien_trach: {
      sang: "Đây là một vị trí rất đẹp cho nhà cửa. **Thiên Phủ** sáng ở cung Điền Trạch (cung về nhà đất và cái kho giữ của) cho thấy bạn có duyên với bất động sản, dễ có nhà riêng, có khi được thừa hưởng. Nhà của bạn thường rộng rãi, ấm, đồ dùng bền. Mua để ở và giữ lâu hợp hơn mua đi bán lại.",
      ham: "Chuyện nhà đất của bạn đến chậm và phải tự gây dựng, có thể phải ở thuê hoặc đổi chỗ vài lần. **Thiên Phủ** yếu ở cung Điền Trạch nhắc bạn kiểm tra kỹ giấy tờ, tránh mua vội hoặc đứng tên hộ người khác. Dẫu vậy, khi đã có, bạn giữ rất chắc. Hãy tích lũy đều và chọn thời điểm vững."
    },

    no_boc: {
      sang: "Người dưới và đồng nghiệp của bạn thường đáng tin, chịu khó, biết giữ của chung. **Thiên Phủ** sáng ở cung Nô Bộc cho thấy bạn dễ có trợ thủ đắc lực, nhất là ở khâu tài chính và vận hành. Hãy đối xử công bằng và trả công xứng đáng, họ sẽ ở lại với bạn lâu.",
      ham: "Quan hệ với người dưới và đồng nghiệp đòi hỏi sự rõ ràng: dễ gặp người tính toán, hoặc người nhận việc mà không giữ trọn trách nhiệm. **Thiên Phủ** yếu khuyên bạn phân quyền có kiểm soát, ghi biên bản bàn giao, và đừng giao chìa khóa quỹ cho ai chỉ vì cả nể."
    },

    thien_di: {
      sang: "Ra ngoài, bạn được nhìn nhận như người đứng đắn, chắc chắn, có của ăn của để. **Thiên Phủ** sáng ở cung Thiên Di giúp bạn gặp nhiều quý nhân khi đi xa, làm ăn ở nơi khác cũng dễ ổn định. Danh tiếng của bạn xây bằng sự tin cậy, nên hãy giữ chữ tín trong từng lời hứa nhỏ.",
      ham: "Khi ra ngoài, bạn dễ bị đánh giá qua vẻ ngoài và tài sản hơn là năng lực thật, khiến bạn có lúc phải gồng để giữ hình ảnh. **Thiên Phủ** yếu ở cung Thiên Di nhắc bạn cẩn trọng với các khoản chi và lời hứa ở nơi lạ, và chọn đối tác bằng kiểm chứng chứ không bằng cảm tình."
    },

    dai_van: {
      sang: "Có những chặng đường giống mùa gặt: không còn cày xới nhiều, mà là lúc thu về, phơi khô, cất vào kho. Mười năm đại vận đi vào cung {cung} có **Thiên Phủ** {sang} thường mang màu sắc ấy. Đây là chặng hợp để ổn định, mua nhà, tích lũy tài sản, củng cố vị trí trong công việc và lo cho gia đình. Bạn có thể được giao quản lý một mảng lớn hơn, hoặc nhận được sự hỗ trợ từ người có điều kiện. Tuy vậy, chặng êm thường dễ làm người ta lơ là việc học cái mới. Hãy dùng mười năm này để vừa xây kho vừa đầu tư cho tay nghề, để chặng sau không bị tụt lại.",
      ham: "Có những chặng đường mà việc chính không phải là thu thêm, mà là sửa lại mái kho bị dột. Mười năm đại vận đi vào cung {cung} có **Thiên Phủ** ở thế yếu thường mang việc chấn chỉnh: sắp xếp lại tài chính, trả bớt nợ, xử lý giấy tờ nhà đất, tái cấu trúc công việc. Thu nhập có thể không giảm, nhưng chi phí tăng và trách nhiệm dày lên. Dẫu vậy, đây là chặng dạy bạn cách quản trị thật sự. Hãy ưu tiên dòng tiền hơn tài sản lớn, giữ quỹ dự phòng, tránh đứng ra bảo lãnh cho người khác, và ghi chép rõ mọi cam kết. Ra khỏi chặng này, cái kho của bạn sẽ chắc hơn trước nhiều."
    },

    luu_nien: "Năm tiểu hạn rơi vào cung có **Thiên Phủ** thường là năm của sự sắp xếp và tích lũy. Đây là lúc hợp để rà lại tài chính, lập quỹ dự phòng, lo chuyện giấy tờ nhà đất, hoặc nhận thêm trách nhiệm quản lý. Công việc có thể không bứt phá nhưng vững, thu nhập có xu hướng đều. Nếu sao sáng và hội cát tinh, năm này dễ có thêm tài sản. Nếu gặp Không, Kiếp hay Tuần, Triệt, hãy giữ chặt chi tiêu và tránh đứng ra bảo lãnh.",

    moc: {
      menh: "Bạn không cần đứng giữa sân khấu, vì bạn là người giữ chìa khóa kho của cả sân khấu ấy.",
      quan: "Nghề của bạn không lên nhờ một cú bật, mà lên nhờ mỗi năm lại được giao thêm một chùm chìa khóa.",
      tai: "Tiền của bạn không chảy như thác đổ, mà đầy dần như kho thóc sau từng mùa gặt.",
      phu_the: "Tình cảm của bạn không cần lời hoa mỹ, nó cần một mái nhà được vun bằng sự rõ ràng.",
      tat_ach: "Sức khỏe của bạn không hỏng vì một cú ngã, mà hao dần từ những bữa ăn vội và những buổi ngồi quá lâu.",
      dai_van: "Có chặng để gieo, có chặng để gặt; chặng mang Thiên Phủ là lúc học cách cất giữ những gì đã gặt."
    }
  };

  /* ===================== THÁI ÂM ===================== */
  ND.chinhTinh.thai_am = {
    ten: "Thái Âm",
    hanh: "Thủy",
    bieuTuong: "vầng trăng, mặt hồ đêm, ngọn đèn trong nhà",
    tuKhoa: ["dịu dàng", "tinh tế", "điền trạch", "mẹ và nữ giới", "tích lũy"],

    nghia: "Trong Tử Vi, **Thái Âm** là mặt trăng, hành Thủy, sao của bóng đêm êm ả và thứ ánh sáng không chói. Nếu Thái Dương tượng trưng cho cha, cho nam giới và những gì phô ra bên ngoài, thì Thái Âm đại diện cho mẹ, cho người vợ, cho nữ giới và những điều được cất giữ bên trong. Sao này chủ về điền trạch, tức nhà cửa, đất đai, và về tài lộc tích tụ chậm mà bền. Tính chất của Thái Âm là dịu dàng, tinh tế, giàu cảm xúc, ưa cái đẹp, kín đáo. Cũng như trăng có tuần tròn tuần khuyết, sức của sao này đổi rõ theo vị trí: sáng ở những cung thuộc về đêm, mờ ở những cung ban ngày, và người sinh ban đêm thường hưởng trọn hơn.",

    menh_uu: {
      sang: "Ánh trăng không làm ai lóa mắt, nhưng đủ để người đi đêm thấy đường. **Thái Âm** {sang} thủ Mệnh cho bạn kiểu sức mạnh như thế: mềm, sâu, bền. Bạn tinh ý, đọc được cảm xúc người khác qua những chi tiết nhỏ, biết cư xử khéo để không ai bị tổn thương. Bạn có óc thẩm mỹ, thích sự gọn gàng, đẹp đẽ, và có tài vun vén nhà cửa, tiền bạc theo kiểu tích tiểu thành đại. Người xung quanh thấy ở bạn sự dịu dàng đáng tin, nên hay tìm đến để tâm sự. Trong công việc, bạn kiên nhẫn, chu đáo, làm đến nơi đến chốn. Đó là thứ ánh sáng càng về khuya càng rõ.",
      ham: "Trăng mờ vẫn là trăng; nó chỉ cần đêm sâu hơn để hiện rõ. Khi **Thái Âm** hãm thủ Mệnh, điểm mạnh của bạn nằm ở chiều sâu nội tâm: bạn nhạy cảm, giàu trực giác, thấu hiểu nỗi buồn của người khác vì chính mình từng đi qua. Bạn có khiếu nghệ thuật, văn chương, âm nhạc, hoặc bất cứ việc gì cần sự tinh tế và lắng nghe. Bạn làm việc tốt khi được yên tĩnh, ở hậu trường, ở những ca làm muộn. Điểm sáng là lòng trắc ẩn và sự tận tụy âm thầm. Khi được đặt đúng chỗ, sự nhạy cảm của bạn không còn là gánh nặng, mà trở thành một tài sản ít người có."
    },

    menh_khuat: {
      sang: "Mặt hồ phẳng lặng không có nghĩa là đáy hồ không có sóng. Mặt trái của **Thái Âm** sáng là bạn giữ nhiều điều trong lòng mà không nói, đến mức người thân cũng không biết bạn đang buồn hay đang giận. Bạn dễ để ý những điều nhỏ, nên cũng dễ chạnh lòng vì những điều nhỏ. Đôi khi bạn chọn im lặng và lùi lại thay vì đối diện, khiến vấn đề kéo dài. Bạn cũng có chút cầu toàn trong chuyện đẹp, hay so sánh mình với người khác. Tuy vậy, chỉ cần tập nói ra cảm xúc khi nó còn nhỏ, những vết gợn ấy sẽ không kịp thành sóng ngầm.",
      ham: "Khi trăng khuyết, bóng tối dễ chiếm chỗ. **Thái Âm** hãm thủ Mệnh khiến bạn có xu hướng đa sầu, hay lo, tâm trạng lên xuống theo hoàn cảnh, thậm chí theo cả thời tiết. Bạn dễ thiếu tự tin, ngại tranh đua, và hay tự trách khi có chuyện không như ý. Đôi lúc bạn thu mình, xa lánh, hoặc trôi theo những mối quan hệ không rõ ràng vì sợ cô đơn. Chuyện tiền bạc và nhà cửa có thể bấp bênh hơn mong muốn. Dẫu vậy, đây là địa hình chứ không phải bản án. Một nhịp sinh hoạt đều, một người bạn tin cậy để chia sẻ và một công việc có cấu trúc sẽ giúp ánh trăng của bạn sáng trở lại."
    },

    nang_khieu: {
      sang: "Bạn có năng khiếu ở những việc cần sự tinh tế và kiên nhẫn: thiết kế, trang trí, viết lách, chăm sóc người khác, quản lý chi tiêu gia đình hay nhà cửa. **Thái Âm** sáng cho bạn con mắt thẩm mỹ và khả năng biến một không gian bình thường thành ấm cúng. Bạn cũng giỏi tích lũy tài sản, nhất là đất đai, nhà ở. Hãy tin vào cảm nhận của mình về cái đẹp, vì nó có giá trị thật.",
      ham: "Năng khiếu của bạn nằm ở chiều sâu cảm xúc: lắng nghe, an ủi, viết ra những điều người khác không nói thành lời được. **Thái Âm** hãm thường đi cùng trực giác tốt và khả năng sáng tạo trong yên tĩnh như vẽ, chụp ảnh, làm nhạc, viết. Bạn làm việc tốt nhất vào buổi tối hoặc khi không bị ai giục. Hãy coi những khoảng lặng là xưởng làm việc của riêng mình."
    },

    chi_huong: {
      sang: "Điều bạn thật sự muốn là một tổ ấm đẹp, một đời sống bình yên, có của để dành và có người để thương. **Thái Âm** sáng mang chí hướng hướng vào bên trong: chăm lo gia đình, gây dựng nhà cửa, tạo ra một không gian mà mọi người đều muốn trở về. Bạn không cần danh tiếng ồn ào, nhưng cần được trân trọng. Hãy đặt mục tiêu có nơi ở của riêng mình càng sớm càng tốt.",
      ham: "Sâu thẳm, bạn mong được hiểu và được che chở, mong một nơi thật sự yên ổn sau những năm tháng chòng chành. **Thái Âm** hãm làm chí hướng ấy khắc khoải hơn, đôi khi khiến bạn tìm sự an toàn ở người khác thay vì ở chính mình. Dẫu vậy, nơi yên ổn bền nhất là nơi bạn tự dựng lên. Hãy bắt đầu từ một căn phòng gọn gàng và một khoản tiết kiệm nhỏ."
    },

    ngoai_hinh: {
      sang: "Người có **Thái Âm** sáng thủ Mệnh thường có nước da sáng, khuôn mặt tròn đầy hoặc thanh tú, đôi mắt hiền và sáng. Dáng điệu nhẹ nhàng, ăn mặc trang nhã, có gu riêng. Giọng nói êm, ít khi lớn tiếng. Bạn toát ra vẻ dịu dàng khiến người khác thấy dễ gần.",
      ham: "Ở thế hãm, dáng người có xu hướng mảnh, gương mặt thanh nhưng hay phảng phất vẻ ưu tư, đôi mắt sâu. Bạn có nét đẹp trầm, cần thời gian mới nhận ra. Khi mệt, sắc mặt dễ nhợt, quầng mắt rõ, nên giấc ngủ phản chiếu lên vẻ ngoài của bạn khá nhanh."
    },

    cam_xuc: {
      sang: "Khi áp lực đến, bạn thường giữ vẻ bình thản bên ngoài nhưng xử lý mọi thứ bên trong, nghĩ đi nghĩ lại về một câu nói hay một ánh nhìn. **Thái Âm** khiến cảm xúc của bạn đi theo nhịp, có lúc đầy lúc vơi như con nước. Bạn cần không gian riêng để hồi phục: một buổi tối yên tĩnh, một bản nhạc, một cuốn sách. Hãy báo cho người thân biết bạn cần một khoảng lặng, để họ không hiểu nhầm là bạn đang giận.",
      ham: "Dưới áp lực, bạn dễ chìm vào buồn bã, mất ngủ, ăn uống thất thường và nghĩ nhiều về những chuyện đã qua. **Thái Âm** hãm làm cảm xúc nhạy hơn, nên một lời chê nhẹ cũng đủ khiến bạn day dứt nhiều ngày. Bạn có xu hướng giấu nỗi buồn để không làm phiền ai. Hãy có một người tin cậy để nói ra, và nếu tâm trạng trùng xuống kéo dài, đừng ngại tìm đến chuyên gia tư vấn tâm lý."
    },

    than_cu: "Khi cung Thân đóng ở nơi có **Thái Âm**, nửa đời sau của bạn có xu hướng xoay quanh tổ ấm, nhà cửa và những người thân yêu. Bạn sẽ dành nhiều tâm sức cho việc gây dựng một nơi ở đẹp, tích lũy tài sản theo kiểu chậm mà chắc, và chăm lo cho gia đình. Ảnh hưởng của mẹ, hoặc của một người phụ nữ quan trọng trong đời bạn, cũng rõ dần theo năm tháng. Hãy đầu tư cho nhà cửa từ sớm, vì đó là nơi vận của bạn trú ngụ.",

    quan: {
      sang: "Có những công việc cần người làm lặng lẽ mà kỹ càng, để rồi cả tổ chức nhờ đó mà chạy êm. **Thái Âm** {sang} ở cung Quan Lộc cho thấy bạn hợp với việc liên quan tới tài chính, nhà đất, thiết kế, văn hóa, giáo dục, chăm sóc con người, hoặc những ngành phục vụ phụ nữ và gia đình. Bạn thăng tiến đều nhờ sự tỉ mỉ, tinh tế và khả năng giữ hòa khí. Bạn có thể giữ vị trí quan trọng mà không cần tranh giành. Tuy vậy, sự kín đáo đôi khi khiến công lao của bạn bị người khác nhận phần. Hãy học cách báo cáo kết quả rõ ràng, có con số, để thành tích của mình được nhìn thấy đúng mức.",
      ham: "Trăng mờ không hợp sân khấu ban ngày, nhưng lại rất hợp những việc cần chăm chút trong yên tĩnh. **Thái Âm** hãm ở cung Quan Lộc cho thấy đường nghề có thể chậm, dễ đổi việc vài lần, hoặc phải làm những việc không đúng sở trường trong một thời gian. Bạn dễ kiệt sức khi phải cạnh tranh gay gắt, phải lên tiếng đòi quyền lợi hay làm việc ở môi trường ồn ào. Dẫu vậy, bạn lại tỏa sáng ở những nghề cần chiều sâu: nghiên cứu, sáng tác, tư vấn, chăm sóc, làm dự án độc lập. Hãy chọn môi trường ôn hòa, có người dẫn dắt tử tế, và đi chậm mà chắc thay vì chạy theo chức danh."
    },

    phong_cach_lam: {
      sang: "Bạn làm việc cẩn thận, chu đáo, luôn chú ý tới cảm nhận của người cùng làm. **Thái Âm** sáng khiến bạn thích chuẩn bị kỹ, hoàn thiện từng chi tiết và giữ mọi thứ gọn gàng. Bạn hợp làm việc theo kế hoạch dài hơi hơn là chạy nước rút. Khi dẫn nhóm, bạn quản lý bằng sự quan tâm nhiều hơn mệnh lệnh. Điều cần rèn thêm là ra quyết định nhanh ở những việc nhỏ.",
      ham: "Năng suất của bạn lên xuống theo tâm trạng và môi trường: có ngày làm rất xuất sắc, có ngày khó tập trung. **Thái Âm** hãm khiến bạn cần sự yên tĩnh và một nhịp làm việc đều để phát huy. Bạn làm tốt khi có thời hạn rõ và không bị giám sát sát sao. Hãy chia việc thành phần nhỏ, làm việc khó vào giờ bạn tỉnh táo nhất, và tránh nhận quá nhiều việc cùng lúc."
    },

    lam_chu: "**Thái Âm** là sao của tích lũy và gìn giữ, hợp với kiểu làm chủ nhỏ mà bền hơn là mở rộng ồ ạt. Làm thuê trong một tổ chức ổn định, bạn dễ được trọng dụng ở khâu tài chính, nhân sự, thiết kế, chăm sóc khách hàng. Nếu làm chủ, bạn hợp những việc gắn với nhà cửa, cái đẹp, ăn uống, giáo dục, chăm sóc: một cửa hàng có không gian riêng, một xưởng nhỏ, nhà cho thuê. Hãy chọn đối tác bù được phần quyết đoán và đối ngoại cho bạn.",

    nghe_hop: [
      "môi giới và quản lý bất động sản",
      "thiết kế nội thất nhà ở",
      "kế toán tổng hợp",
      "biên tập viên xuất bản",
      "nhiếp ảnh và xử lý hậu kỳ hình ảnh",
      "chuyên viên tư vấn tâm lý",
      "giáo viên mầm non",
      "điều dưỡng chăm sóc dài hạn",
      "quản lý cơ sở lưu trú",
      "chuyên viên quan hệ khách hàng ngân hàng",
      "thiết kế thời trang",
      "chuyên viên nhân sự phúc lợi"
    ],
    nghe_tranh: [
      "thu hồi công nợ",
      "bán hàng ép doanh số theo giờ",
      "chỉ huy hiện trường công trường",
      "đàm phán đối đầu cường độ cao",
      "việc phải tranh luận trước đám đông mỗi ngày"
    ],

    tai: {
      sang: "Tiền của người mang **Thái Âm** giống nước trong lòng giếng: không ào ạt, nhưng đều và khó cạn. **Thái Âm** {sang} ở cung Tài Bạch là một trong những vị trí tài lộc đẹp, vì sao này vốn chủ về sự tích tụ và điền sản. Bạn kiếm tiền bằng sự kiên nhẫn, khéo léo, và có bản năng để dành từng phần nhỏ. Tài sản của bạn có xu hướng dồn vào nhà đất, vàng, những thứ cầm nắm được. Bạn cũng có thể có lộc từ mẹ, từ vợ hoặc từ người phụ nữ trong gia đình. Tuy vậy, sự thận trọng đôi khi khiến bạn bỏ lỡ thời điểm. Hãy đặt kế hoạch tích lũy theo năm và mạnh dạn hành động khi đã đủ điều kiện.",
      ham: "Trăng khuyết thì nước triều cũng lúc lên lúc xuống. **Thái Âm** hãm ở cung Tài Bạch cho thấy dòng tiền của bạn có xu hướng thất thường: có tháng dư dả, có tháng hụt hẫng, và nhà đất là chuyện phải gây dựng chậm. Bạn dễ chi tiền theo cảm xúc, nhất là khi buồn hoặc khi muốn làm vui lòng người thân. Cũng có thể gặp chuyện tiền nong dính tới phụ nữ trong nhà cần giải quyết khéo. Dẫu vậy, đây là chỗ giữ được. Hãy để khoản tiết kiệm tự trích ngay khi nhận lương, ghi chép chi tiêu hằng tuần, và hoãn mọi quyết định mua lớn ít nhất ba ngày để cảm xúc kịp lắng xuống."
    },

    tien_vao: {
      sang: "Tiền vào với bạn qua những cửa đều đặn và có tích lũy: lương ổn định, thưởng cuối năm, tiền nhà cho thuê, lãi từ tài sản. **Thái Âm** sáng còn mở cửa tiền từ những công việc gắn với cái đẹp, nhà cửa, chăm sóc, hoặc làm ăn với khách hàng nữ. Thu nhập tăng chậm nhưng ít khi đứt quãng. Hãy chuyển đều một phần thu nhập thành tài sản cụ thể, cầm nắm được.",
      ham: "Thu nhập của bạn dễ đến theo đợt, theo dự án, hoặc từ nhiều nguồn nhỏ ghép lại. **Thái Âm** hãm khiến tiền vào chậm hơn công sức bỏ ra trong giai đoạn đầu, và bạn thường ngại đòi mức giá xứng đáng. Điểm sáng là những nguồn thu từ tay nghề tinh tế, từ việc làm buổi tối hoặc làm từ xa. Hãy định giá công việc rõ ràng và đừng làm không công chỉ vì nể."
    },

    tien_ra: {
      sang: "Tiền rời khỏi túi bạn chủ yếu vào nhà cửa, đồ dùng đẹp, chăm sóc bản thân và chăm lo cho gia đình. **Thái Âm** sáng tiêu có chọn lọc, nhưng khó cưỡng những món vừa mắt. Bạn cũng hay chi cho mẹ, cho chị em, cho người mình thương. Những khoản này đều đáng, chỉ cần có giới hạn. Hãy lập một quỹ riêng cho cái đẹp để nó không lấn sang quỹ tích lũy.",
      ham: "Cửa ra lớn nhất của bạn là chi tiêu theo cảm xúc: mua để vui lên, mua để bù đắp, cho mượn vì thương. **Thái Âm** hãm cũng dễ gặp những khoản hao từ chuyện nhà cửa như sửa chữa, chuyển chỗ ở, đặt cọc rồi đổi ý. Hãy đặt cho mình một quy tắc: đang buồn thì không mua sắm, và mọi khoản cho mượn lớn đều phải ghi rõ thời hạn trả."
    },

    mao_hiem: "**Thái Âm** không phải sao của mạo hiểm. Bạn ra quyết định tiền bạc tốt nhất khi có thời gian, có thông tin và không bị ai thúc ép. Những kênh tích lũy chậm như nhà đất để ở, vàng, tiết kiệm có kỳ hạn, góp vốn vào việc mình hiểu rõ thường hợp với bạn hơn. Bạn dễ bị cuốn theo lời rủ rê của người thân quen. Hãy tự hỏi: nếu mất khoản này, mình có ngủ ngon không? Nếu câu trả lời là không, đừng làm.",

    phu_the: {
      sang: "Nếu ví hôn nhân là một ngôi nhà, thì **Thái Âm** sáng ở cung Phu Thê là ngọn đèn ấm được thắp mỗi tối. Người bạn đời của bạn có xu hướng dịu dàng, tinh tế, chu đáo, khéo vun vén nhà cửa và tiền bạc. Với nam giới, đây thường là dấu hiệu lấy được vợ hiền, đảm đang, có nét duyên; với nữ giới, người chồng thường hiền lành, tình cảm, biết chăm lo. Gia đình đôi bên, nhất là phía mẹ, có thể hỗ trợ nhiều. Tuy vậy, người ấy nhạy cảm, dễ tổn thương vì những lời vô tâm. Hãy dành thời gian lắng nghe và nhớ những chi tiết nhỏ, đó là cách giữ lửa bền nhất.",
      ham: "Có những mối quan hệ giống ánh trăng sau mây: có đó, nhưng không phải lúc nào cũng thấy rõ. **Thái Âm** hãm ở cung Phu Thê cho thấy người bạn đời của bạn có xu hướng nhạy cảm, hay lo, tâm trạng thất thường, hoặc mang những nỗi buồn riêng chưa nói ra. Duyên có thể đến muộn, hoặc phải qua vài lần lỡ dở mới gặp người hợp. Chuyện nhà cửa, tiền bạc chung hay quan hệ với mẹ hai bên dễ thành điểm căng. Dẫu vậy, đây không phải lời phán về đổ vỡ. Những cặp đôi như vậy bền khi cả hai học cách nói thẳng mà nhẹ, và giữ một nhịp sinh hoạt chung ổn định để người kia thấy an tâm."
    },

    trong_tinh_cam: "Trong một mối quan hệ, bạn là người yêu sâu và nhớ lâu. **Thái Âm** khiến bạn thể hiện tình cảm bằng sự chăm sóc tinh tế: một món ăn người kia thích, một tin nhắn đến đúng lúc, một chiếc áo khoác đưa sẵn khi trời trở lạnh. Bạn cần sự dịu dàng và ổn định, rất ngại những trận cãi vã lớn tiếng. Mặt trái là bạn hay mong người kia tự hiểu, rồi chạnh lòng khi họ không hiểu. Hãy nói ra điều mình cần thay vì chờ được đoán.",

    hon_nhan_thu_thach: {
      sang: "Thử thách của bạn trong hôn nhân thường là sự im lặng. **Thái Âm** sáng giữ cho bề mặt gia đình êm ả, nhưng những điều không nói ra có thể tích tụ thành khoảng cách lúc nào không hay. Bạn cũng có thể dồn hết tâm sức vào con cái, nhà cửa mà quên chăm cho chính mối quan hệ hai người. Hãy giữ một buổi hẹn riêng mỗi tháng và tập nói về cảm xúc như một thói quen.",
      ham: "Thử thách của bạn thường đến từ cảm xúc lên xuống và cảm giác thiếu an toàn: dễ ghen, dễ nghi, dễ hiểu nhầm một cử chỉ nhỏ. **Thái Âm** hãm cũng làm chuyện mẹ chồng nàng dâu, hoặc ảnh hưởng của gia đình hai bên, dễ thành điểm nóng. Dẫu vậy, một thỏa thuận rõ về ranh giới với gia đình lớn và một thói quen trò chuyện đều đặn có thể giữ cho mái nhà vững."
    },

    tat_ach: {
      sang: "Mặt trăng kéo thủy triều lên xuống, và trong cơ thể, **Thái Âm** hành Thủy cũng gắn với dòng nước bên trong: thận, bàng quang, hệ nội tiết, nhịp hormone. Ở cung Tật Ách với thế sáng, nền sức khỏe của bạn khá êm, ít bệnh vặt, nhưng cơ thể nhạy với nhịp sinh hoạt. Thức khuya, uống ít nước, để bụng bị lạnh hay căng thẳng kéo dài dễ khiến bạn mỏi vùng thắt lưng, rối nhịp tiểu tiện, hoặc rối loạn chu kỳ với nữ giới. Tai và mắt cũng cần giữ khi làm việc với màn hình nhiều. Đây là xu hướng, không phải chẩn đoán. Hãy uống đủ nước, giữ ấm, ngủ đúng giờ, và khám định kỳ chức năng thận, nội tiết mỗi năm.",
      ham: "Khi trăng khuyết, triều lên xuống thất thường; cơ thể bạn cũng có xu hướng như vậy. **Thái Âm** hãm ở cung Tật Ách cho thấy hệ thận, bàng quang, nội tiết và xương khớp là những chỗ dễ chịu tải trước, nhất là khi bạn ngủ kém, lo âu kéo dài hay để cơ thể bị lạnh. Bạn có thể hay mệt mỏi không rõ lý do, tay chân lạnh, khó ngủ, mắt mỏi. Nữ giới cần để ý chu kỳ và sức khỏe sinh sản. Dẫu vậy, đây là lời nhắc chăm sóc chứ không phải điều đáng sợ. Hãy giữ giờ ngủ đều, uống đủ nước, hạn chế đồ quá lạnh và quá mặn, tập thể dục nhẹ đều đặn, và đi khám định kỳ để có số liệu theo dõi."
    },
    tang: ["thận", "bàng quang", "nội tiết", "tai", "xương"],

    an_uong: "Cơ địa Thủy của **Thái Âm** hợp với đồ ăn ấm, nấu chín, nhiều đạm thực vật, rau xanh đậm, các loại hạt và món canh. Hạn chế đồ quá mặn, quá lạnh và nước đá, nhất là buổi tối. Bạn dễ ăn uống theo tâm trạng, nên hãy giữ bữa đúng giờ và uống nước đều trong ngày, đừng đợi khát mới uống.",

    van_dong: "Bạn hợp với những môn mềm, có nhịp, giúp tâm trí lắng xuống: bơi, yoga, đi bộ buổi tối, khiêu vũ, thái cực quyền. **Thái Âm** không hợp kiểu tập quá sức đến kiệt. Hãy tập đều ba đến bốn buổi mỗi tuần, giữ ấm vùng bụng và lưng sau khi tập, và thêm bài tập sức mạnh nhẹ để giữ xương chắc.",

    giac_ngu: "Bạn là người của ban đêm: đầu óc thường minh mẫn nhất khi mọi thứ đã yên. Chính vì vậy bạn dễ thức khuya, và giấc ngủ là chỗ cần giữ nhất. Hãy đặt một giờ tắt màn hình cố định, giữ phòng ngủ tối và mát vừa phải, và viết ra những điều đang lo trước khi lên giường để đầu óc được nghỉ.",

    phuc_duc: {
      sang: "**Thái Âm** sáng ở cung Phúc Đức cho thấy phúc phần đến nhiều từ phía mẹ và bên ngoại, dòng họ có người hiền hậu, có nền nếp. Bạn có đời sống tinh thần phong phú, dễ tìm thấy bình yên. Hãy giữ phúc bằng sự hiếu thảo với mẹ và lòng tử tế với phụ nữ trong gia đình.",
      ham: "Ở thế hãm, phúc phần bên ngoại có phần mỏng, hoặc từng trải qua chia ly, mất mát. Bạn có xu hướng hay lo nghĩ, khó an lòng. Phúc của bạn cần được bồi đắp bằng những việc tử tế đều đặn, bằng sự tĩnh tâm và việc chăm lo cho người già, người yếu quanh mình."
    },

    phu_mau: {
      sang: "**Thái Âm** sáng ở cung Phụ Mẫu cho thấy mẹ là người có ảnh hưởng lớn, hiền hậu, khéo vun vén, gắn bó nhiều với bạn. Cha mẹ thường lo cho con chu đáo, nhà có nền về vật chất. Bạn thừa hưởng từ mẹ sự tinh tế và khả năng giữ nhà. Hãy dành thời gian cho mẹ khi còn có thể.",
      ham: "Quan hệ với mẹ có thể có khoảng cách: xa nhau về địa lý, khác biệt về cách nghĩ, hoặc mẹ vất vả, sức khỏe cần được quan tâm. **Thái Âm** hãm ở cung Phụ Mẫu nhắc bạn chủ động hỏi han, thăm nom, và nói ra những điều còn giữ trong lòng khi vẫn còn cơ hội."
    },

    huynh_de: {
      sang: "Anh chị em của bạn có xu hướng hiền lành, tình cảm, thường có chị em gái hoặc người có nét khéo léo, mềm mỏng. **Thái Âm** sáng ở cung Huynh Đệ cho thấy anh em thương nhau, hay giúp đỡ chuyện nhà cửa, tiền bạc. Hãy giữ sự gắn bó bằng những lần gặp mặt đều đặn.",
      ham: "Anh chị em có thể ít, hoặc mỗi người một nơi, tình cảm có nhưng ít bày tỏ. Có thể có người trong số họ vất vả, cần bạn đỡ đần. **Thái Âm** hãm nhắc bạn giúp có giới hạn, giữ rõ chuyện tiền bạc và nhà đất chung để tình thân không bị sứt mẻ."
    },

    tu_tuc: {
      sang: "Con cái của bạn có xu hướng hiền, nhạy cảm, có khiếu nghệ thuật, thường gắn bó với mẹ. **Thái Âm** sáng ở cung Tử Tức gợi nhiều duyên với con gái hoặc con có tính cách mềm mỏng. Bạn nuôi con tinh tế và chu đáo. Hãy khuyến khích con tự lập sớm và rèn thêm sự mạnh dạn.",
      ham: "Chuyện con cái có thể cần nhiều kiên nhẫn: đến muộn, con hay ốm vặt lúc nhỏ, hoặc con có tâm tư khó bày tỏ. **Thái Âm** hãm ở cung Tử Tức khuyên bạn quan tâm tới cảm xúc của con nhiều hơn điểm số, và giữ nhịp sinh hoạt gia đình đều để con thấy an toàn."
    },

    dien_trach: {
      sang: "Đây là vị trí mà **Thái Âm** như được ở nhà. Khi sáng ở cung Điền Trạch (cung về nhà đất và cái kho giữ của), sao cho thấy bạn có duyên lớn với bất động sản, dễ có nhà đẹp, có khi được thừa hưởng từ phía mẹ. Mua để ở, giữ lâu và chăm chút sẽ sinh lời bền.",
      ham: "Chuyện nhà cửa của bạn có thể trải qua vài lần chuyển chỗ, ở thuê hoặc ở chung trước khi ổn định. **Thái Âm** hãm ở cung Điền Trạch nhắc bạn kiểm tra kỹ giấy tờ, tránh mua theo cảm xúc, và chú ý chuyện ẩm thấp, dột nát. Tích lũy đều tay, nhà sẽ đến."
    },

    no_boc: {
      sang: "Bạn dễ có đồng nghiệp, cấp dưới tinh tế, tận tụy, đặc biệt là đồng nghiệp nữ hỗ trợ tốt. **Thái Âm** sáng ở cung Nô Bộc cho thấy môi trường làm việc êm, ít va chạm. Hãy đáp lại bằng sự ghi nhận rõ ràng, vì người quanh bạn cần được thấy công sức của mình.",
      ham: "Quan hệ với đồng nghiệp và người dưới dễ có những hiểu lầm âm thầm, lời ra tiếng vào sau lưng, hoặc mặt ngoài êm mà bên trong không phục. **Thái Âm** hãm ở cung Nô Bộc khuyên bạn giao việc bằng văn bản, phản hồi trực tiếp, và đừng để chuyện nhỏ nằm im quá lâu."
    },

    thien_di: {
      sang: "Ra ngoài, bạn được nhìn nhận là người nhã nhặn, dễ mến, đáng tin. **Thái Âm** sáng ở cung Thiên Di giúp bạn gặp quý nhân là phụ nữ hoặc người lớn tuổi hiền hậu, làm ăn xa nhà cũng dễ ổn. Những chuyến đi yên tĩnh, có chuẩn bị thường thuận hơn những chuyến vội vàng.",
      ham: "Khi đi xa, bạn dễ thấy lạc lõng, nhớ nhà, hoặc gặp những chuyện bất tiện nhỏ về chỗ ở. **Thái Âm** hãm ở cung Thiên Di nhắc bạn chuẩn bị kỹ trước mỗi chuyến đi, tránh đi đêm ở nơi lạ, và giữ liên lạc thường xuyên với người thân."
    },

    dai_van: {
      sang: "Có những chặng đời giống đêm rằm: không ồn ào, nhưng mọi thứ hiện ra rõ và đẹp. Mười năm đại vận đi vào cung {cung} có **Thái Âm** {sang} thường là chặng hợp để an cư, mua nhà, tích lũy tài sản, chăm lo gia đình và đi sâu vào chuyên môn. Bạn có thể gặp quý nhân là phụ nữ, hoặc nhận hỗ trợ từ phía mẹ, phía vợ. Đời sống tình cảm có xu hướng êm, dễ có tin vui trong nhà. Tuy vậy, chặng êm cũng dễ khiến bạn thu mình trong vùng quen thuộc. Hãy dùng mười năm này để vừa vun tổ ấm, vừa xây một tài sản cụ thể, và giữ một mối quan tâm mới để tinh thần không chùng xuống.",
      ham: "Có những chặng đường phải đi trong đêm không trăng, khi chỉ có thể bước từng bước chắc. Mười năm đại vận đi vào cung {cung} có **Thái Âm** hãm thường mang nhiều chuyển động âm thầm: thay đổi chỗ ở, lo lắng về nhà đất, sức khỏe của mẹ hoặc người phụ nữ thân thiết, cảm xúc lên xuống. Tiền bạc có thể vào ra thất thường. Dẫu vậy, đây cũng là chặng làm bạn sâu sắc hơn, hiểu mình hơn và học được cách tự đứng vững. Hãy ưu tiên giữ nhịp sinh hoạt, tránh quyết định lớn khi đang buồn, chăm sóc giấc ngủ, và tích lũy từng phần nhỏ. Khi trăng lên lại, bạn sẽ thấy mình đã đi được xa."
    },

    luu_nien: "Năm tiểu hạn rơi vào cung có **Thái Âm** thường là năm của chuyện nhà và chuyện lòng. Đây là lúc hợp để sửa sang, sắm sửa cho nhà cửa, lo cho mẹ hoặc người thân là nữ, và tích lũy thêm. Cảm xúc của bạn trong năm này nhạy hơn, dễ nhớ chuyện cũ. Nếu sao sáng và gặp cát tinh, năm có tin vui về nhà cửa hoặc tình cảm. Nếu sao hãm hoặc gặp Hóa Kỵ, hãy giữ giấc ngủ, cẩn thận giấy tờ nhà đất và tránh chi tiêu theo tâm trạng.",

    moc: {
      menh: "Bạn không cần tỏa sáng như mặt trời, vì ánh sáng của bạn là thứ người khác tìm đến khi trời đã tối.",
      quan: "Công việc hợp với bạn không phải nơi ồn ào nhất, mà là nơi sự tỉ mỉ của bạn được nhìn thấy và trân trọng.",
      tai: "Tiền của bạn không đến như cơn lũ, mà dâng lên như con nước, đều đặn theo từng tuần trăng.",
      phu_the: "Tình cảm của bạn không cần những lời hứa lớn, nó cần những điều nhỏ được nhớ và được nói ra đúng lúc.",
      tat_ach: "Cơ thể bạn không yếu, nó chỉ nhạy; giữ được nhịp ngủ và dòng nước bên trong là giữ được sức.",
      dai_van: "Có chặng đời để chạy, có chặng để trở về; chặng mang Thái Âm là lúc dựng một nơi để trở về."
    }
  };

  /* ===================== CẶP CHÍNH TINH ĐỒNG CUNG ===================== */
  ND.capChinhTinh["thien_co+thai_am"] = {
    ten: "Cơ Nguyệt",
    y: "Khi **Thiên Cơ** và **Thái Âm** cùng đóng một cung, ở Dần hoặc Thân, ta có thế đôi Cơ Nguyệt: một bên là trí tính toán, mưu lược, ưa biến đổi; một bên là sự tinh tế, dịu dàng, biết tích góp. Hai sao cùng thuộc bộ Cơ Nguyệt Đồng Lương, bộ sao của người làm việc bằng đầu óc trong một hệ thống có trật tự. Ở Thân, trăng đang lên nên thế đôi sáng sủa, tài lộc và nhà cửa thuận hơn; ở Dần, trăng nhạt, trí nhiều mà lòng hay bất an. Điểm chung là óc quan sát tinh, khả năng lập kế hoạch và một nội tâm nhiều tầng, ít khi nói hết với người ngoài.",
    menh: "Với Cơ Nguyệt thủ Mệnh, bạn là người nghĩ nhiều, cảm nhiều, và thường đi trước người khác một bước trong việc nhìn ra vấn đề. Bạn khéo léo, hòa nhã, có khiếu sắp xếp, nhưng cũng hay do dự vì thấy quá nhiều phương án. Tâm trạng dễ đổi theo hoàn cảnh, và bạn thích xê dịch, thay môi trường. Tuy vậy, khi có một mục tiêu rõ và một nhịp sống đều, sự nhạy bén ấy trở thành lợi thế lớn. Hãy chọn một hướng đủ lâu để mưu trí của bạn kịp kết trái.",
    quan: "Hợp công việc hành chính, kế hoạch, tài chính, nghiên cứu, giáo dục, thiết kế hoặc dịch vụ có quy trình; làm trong tổ chức lớn thường bền hơn tự lập một mình.",
    tai: "Tiền đến từ lương và trí tuệ, tích góp đều tay; tránh đổi kênh tích lũy liên tục theo cảm hứng.",
    phu_the: "Hợp người điềm đạm, biết lắng nghe; mối quan hệ bền khi cả hai không để những điều chưa nói thành nghi ngờ."
  };

  ND.capChinhTinh["liem_trinh+thien_tuong"] = {
    ten: "Liêm Tướng",
    y: "Khi **Liêm Trinh** và **Thiên Tướng** cùng đóng một cung, ở Tý hoặc Ngọ, ta có thế đôi Liêm Tướng. Liêm Trinh là tù tinh, mang tính cứng, nguyên tắc, ham muốn mạnh và cả nét đào hoa thứ cấp; Thiên Tướng là ấn tinh, sao của con dấu, của sự công bằng và lòng nghĩa hiệp. Ở thế đôi này, Thiên Tướng như người giữ ấn biết đặt khuôn phép cho ngọn lửa Liêm Trinh, nên cái gắt được tiết chế thành kỷ luật. Người mang thế này coi trọng danh dự, làm việc có nguyên tắc, sẵn sàng đứng ra bênh người yếu. Gặp thêm Kình Dương thì nên cẩn trọng hơn với chuyện giấy tờ, pháp lý.",
    menh: "Với Liêm Tướng thủ Mệnh, bạn có vẻ ngoài nghiêm, nói ít nhưng nói là làm, và ghét sự mập mờ. Bạn có tinh thần trách nhiệm cao, chịu được áp lực, và thường được giao những việc cần sự công tâm. Bên trong vẫn có ngọn lửa của Liêm Trinh: lòng tự trọng lớn, dễ bị tổn thương khi bị nghi ngờ, và đôi khi cứng nhắc. Tuy vậy, khi biết mềm ở cách nói mà giữ vững ở cách làm, bạn sẽ là người cả tập thể dựa vào lúc khó.",
    quan: "Hợp pháp chế, thanh tra, kiểm soát chất lượng, lực lượng vũ trang, hành chính công hoặc kỹ thuật có quy chuẩn chặt; thăng tiến nhờ uy tín và sự liêm chính.",
    tai: "Tiền đến từ chức vụ và chuyên môn, ổn định; tránh dính vào việc tiền nong mập mờ hay ký thay người khác.",
    phu_the: "Hợp người hiểu chuyện, tôn trọng nguyên tắc của bạn; cần học cách nói lời mềm để tình cảm không thành một bản nội quy."
  };

  ND.capChinhTinh["vu_khuc+thien_tuong"] = {
    ten: "Vũ Tướng",
    y: "Khi **Vũ Khúc** và **Thiên Tướng** cùng đóng một cung, ở Dần hoặc Thân, ta có thế đôi Vũ Tướng. Vũ Khúc là tài tinh, hành Kim, chủ về tiền bạc, sự quyết đoán và lối làm việc thực tế; Thiên Tướng là ấn tinh, giữ sự công bằng, chữ tín và lòng tốt với người xung quanh. Hai sao hợp thành hình ảnh một người vừa giữ quỹ vừa giữ dấu: cầm tiền mà không tham, có quyền mà biết điều. Thế đôi này thường được coi là vững về tài lộc và địa vị, hợp với môi trường tổ chức lớn. Chỗ cần giữ là tính cương của Vũ Khúc có thể khiến chuyện tình cảm đến muộn hoặc khô.",
    menh: "Với Vũ Tướng thủ Mệnh, bạn thẳng thắn, thực tế, làm việc có kế hoạch và rất coi trọng chữ tín. Bạn có khả năng quản lý tiền bạc và con người cùng lúc, nên dễ được giao những vị trí có trách nhiệm tài chính. Bạn sẵn lòng giúp người, nhưng không thích bị lợi dụng. Dẫu vậy, đôi khi bạn quá lý trí, nói thẳng đến mức người khác thấy lạnh. Hãy thêm một chút mềm mỏng trong lời nói, sự vững vàng của bạn sẽ được đón nhận trọn vẹn hơn.",
    quan: "Hợp ngân hàng, tài chính doanh nghiệp, quản lý dự án, kỹ thuật cơ khí, lực lượng vũ trang hoặc vị trí quản lý có quyền ký duyệt; càng về sau càng được trọng dụng.",
    tai: "Tài lộc vững, kiếm bằng năng lực và giữ bằng kỷ luật; nên tách bạch tiền công và tiền riêng thật rõ.",
    phu_the: "Duyên có thể đến muộn; hợp người mềm mỏng, biết vun vén, và hôn nhân bền khi bạn chịu nhường ở những chuyện nhỏ."
  };
})(typeof window !== "undefined" ? window : globalThis);
