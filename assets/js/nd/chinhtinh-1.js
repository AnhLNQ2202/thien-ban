/* Thiên Bàn — nội dung chính tinh, phần 1 (ND-CT1)
 * Sao: Tử Vi (tu_vi), Thiên Cơ (thien_co)
 * Cặp: tu_vi+thien_phu, tu_vi+thien_tuong, tu_vi+that_sat, tu_vi+pha_quan, tu_vi+tham_lang
 * Toàn bộ câu chữ tự viết theo docs/STYLE.md. Cấu trúc theo docs/SPEC.md §6.1.
 * Ghi chú: Tử Vi theo bảng độ sáng phổ biến không có vị trí hãm địa (thấp nhất là bình hòa),
 * nên biến thể "ham" của Tử Vi được viết cho trường hợp đế tinh kém thế: thiếu sao phụ tá,
 * gặp nhiều sát tinh hoặc bị Tuần, Triệt chặn. Bộ dựng bài vẫn có thể dùng nó như mọi biến thể "ham".
 */
(function (g) {
  "use strict";
  var ND = g.ND = g.ND || {};
  ND.chinhTinh = ND.chinhTinh || {};
  ND.capChinhTinh = ND.capChinhTinh || {};

  /* ======================================================================
   * TỬ VI — đế tinh, hành Thổ
   * ==================================================================== */
  ND.chinhTinh.tu_vi = {
    ten: "Tử Vi",
    hanh: "Thổ",
    bieuTuong: "chiếc ghế giữa sân chầu, con dấu son và tán lọng che",
    tuKhoa: ["uy nghi", "che chở", "tổ chức", "tự trọng", "giải ách"],

    nghia: "Trong Tử Vi, sao **Tử Vi** vốn là đế tinh, ngôi sao đứng đầu chòm Bắc Đẩu, hành Thổ, như vị vua ngồi giữa sân chầu của lá số. Sao chủ về uy quyền, phúc thọ, tài tổ chức và sức che chở; người xưa còn tin Tử Vi có tính **giải ách**, tức là làm dịu bớt sát khí của những sao dữ đứng gần. Tuy vậy, một vị vua chỉ thật sự trị vì khi có triều thần. Tử Vi cần các sao phụ tá như Tả Phù, Hữu Bật, Thiên Khôi, Thiên Việt vây quanh mới phát huy trọn vẹn; thiếu họ, đế tinh dễ thành “cô quân”, có ngôi mà thiếu người, có uy mà thiếu lực. Đọc Tử Vi, vì thế, luôn phải nhìn cả những ai đứng chầu quanh nó.",

    menh_uu: {
      sang: "Có người bước vào một cuộc họp đang rối, chưa nói gì mà không khí đã dịu xuống. **Tử Vi** thủ Mệnh ở vị trí {sang} cho bạn đúng phong thái ấy: điềm đạm, đứng đắn, có sức nặng mà không cần lên giọng. Điểm sáng là bạn nhìn được toàn cục, biết sắp người vào việc, và sẵn lòng nhận phần trách nhiệm nặng nhất khi mọi chuyện còn rối. Bạn giữ chữ tín, ghét điều khuất tất, hay che chở người yếu thế, nên người quanh bạn thường tìm đến khi cần chỗ dựa. Thế mạnh này nở rộ khi bạn có một vai rõ ràng, có quyền quyết và có người cùng gánh. Hãy nhận những vai cần người cầm trịch, đừng phí uy tín vào chuyện hơn thua vụn vặt.",
      ham: "Có những người chẳng được ai nhường cho chiếc ghế nào, nên họ học cách tự kê lấy một chiếc. Khi **Tử Vi** kém thế hoặc thiếu sao phụ tá, chất đế tinh trong bạn không mất đi mà chuyển thành lòng tự trọng bền bỉ và ý chí không chịu đứng dưới mãi. Điểm sáng là bạn tự lập sớm, quen gánh việc một mình, và nhận ra khá nhanh ai thật lòng, ai chỉ đến lúc thuận. Bạn coi danh dự nặng hơn cái lợi trước mắt, nên dù đi chậm vẫn ít khi phải cúi đầu vì điều sai. Hãy coi việc chọn người là việc lớn của đời mình, vì một vị vua đơn độc chỉ cần thêm vài đôi tay là đã khác hẳn."
    },

    menh_khuat: {
      sang: "Người đứng ở chỗ cao thường thấy xa, nhưng cũng khó nghe tiếng nói dưới chân mình nhất. Mặt trái của một **Tử Vi** đắc thế là lòng tự tôn lớn: bạn muốn được tôn trọng đúng mực, và chạnh lòng khá lâu khi bị xem nhẹ trước đám đông. Quen vai người quyết định, bạn đôi khi nghe góp ý như nghe phản đối, và dễ nghiêng về lời êm tai hơn lời thẳng. Tuy vậy, bạn không cố chấp vô lý; bạn chỉ cần thời gian để đổi ý mà không mất thể diện. Hãy giữ quanh mình ít nhất một người dám nói thật. Uy của bạn sẽ dày thêm, không mỏng đi, mỗi lần bạn chịu sửa sai trước mặt người khác.",
      ham: "Có những căn nhà mặt tiền rất đẹp nhưng bên trong còn trống nhiều phòng. Khi **Tử Vi** kém thế, góc khuất lớn nhất của bạn là khoảng cách giữa cái uy mình muốn có và cái lực mình đang có. Bạn dễ vì sĩ diện mà nhận việc quá sức, ôm hết vào tay vì không tin ai làm đủ tốt, rồi mệt mà không nói. Bạn cũng dễ mềm lòng trước người khéo nói, lại khắt khe với người góp ý thẳng. Dẫu vậy, đó không phải tính xấu cố hữu mà là phản xạ tự vệ của người đã đứng một mình quá lâu. Hãy bắt đầu bằng việc giao đi một phần nhỏ, và chấp nhận kết quả chưa hoàn hảo của người khác."
    },

    nang_khieu: {
      sang: "Bạn có năng khiếu tổ chức gần như bẩm sinh: nhìn một đống việc ngổn ngang là thấy ngay thứ tự, ai làm gì, việc nào làm trước. **Tử Vi** đắc thế còn cho bạn tài điều phối con người, biết lúc nào cần cứng, lúc nào cần mềm, và cách nói để người khác tự nguyện làm theo. Bạn có khiếu về nghi lễ, chuẩn mực, biết làm cho một sự kiện hay một tập thể trông có nề nếp. Năng khiếu này lớn dần theo số người bạn được giao dẫn dắt.",
      ham: "Năng khiếu của bạn không nằm ở chỗ ra lệnh mà ở chỗ tự quản: bạn giữ được kỷ luật cho chính mình khi không ai giám sát. **Tử Vi** kém thế vẫn để lại cho bạn con mắt nhìn tổng thể, khả năng sắp xếp lại một việc đang lộn xộn, và sự nhạy bén trước thứ bậc, lề lối trong một tập thể. Bạn hợp với vai người giữ khuôn phép, người rà soát cuối cùng. Rèn thêm kỹ năng nói trước đám đông sẽ đánh thức phần năng khiếu còn đang ngủ."
    },

    chi_huong: {
      sang: "Điều bạn thật sự muốn không hẳn là giàu, mà là được đứng ở vị trí có tiếng nói, nơi quyết định của mình thay đổi được điều gì đó. **Tử Vi** đắc thế mang chí hướng xây dựng: dựng một tổ chức, một gia đình, một nền nếp có thể truyền lại cho người sau. Bạn muốn được nhớ đến như một người đáng tin, không phải một người gặp may. Tuy vậy, đừng để chí lớn khiến bạn coi nhẹ những bước nhỏ bắt buộc phải đi qua.",
      ham: "Sâu trong lòng, bạn muốn được công nhận: một lời ghi nhận đúng lúc có thể nuôi bạn lâu hơn cả một khoản thưởng. Khi **Tử Vi** kém thế, mong muốn ấy dễ bị đẩy lên thành nhu cầu chứng minh, khiến bạn lao vào những cuộc đua không thật sự thuộc về mình. Điều bạn cần là một mục tiêu đủ cụ thể để đo bằng chính kết quả, chứ không bằng ánh mắt người khác. Khi đã tìm ra nó, bạn đi rất bền."
    },

    ngoai_hinh: {
      sang: "Dáng người bạn thường đầy đặn, vững chãi, khuôn mặt vuông hoặc tròn đầy, nước da sáng. **Tử Vi** đắc thế cho bạn dáng đi chậm rãi, ánh mắt điềm tĩnh và một vẻ đạo mạo khiến người lạ dễ đoán bạn lớn tuổi hơn hoặc đang giữ chức phận. Bạn hợp với trang phục gọn gàng, chất liệu tốt, gam màu trầm.",
      ham: "Bạn có thể không cao lớn, nhưng mang một vẻ nghiêm nghị khó nhầm lẫn, nhất là lúc im lặng. Khi **Tử Vi** kém thế, nét mặt dễ phảng phất ưu tư, khóe môi hay mím lại, thân hình dễ tích mỡ vùng bụng khi nhịp sống thất thường. Chăm chút dáng đứng thẳng và giọng nói chậm rãi sẽ giúp vẻ uy của bạn hiện ra rõ hơn."
    },

    cam_xuc: {
      sang: "Khi áp lực dồn tới, phản xạ đầu tiên của bạn là gồng lên và giữ vẻ bình thản, vì bạn đã quen làm chỗ dựa cho người khác. **Tử Vi** đắc thế khiến bạn hiếm khi để lộ mệt mỏi; bạn xử lý xong việc rồi mới cho phép mình thở. Tuy vậy, cảm xúc nén lâu thường tìm lối ra qua cái bao tử: ăn nhiều hơn, ăn khuya, hoặc mất hẳn cảm giác ngon miệng. Hãy cho mình một người hoặc một nơi để đặt gánh xuống mà không cần giữ thể diện.",
      ham: "Khi mệt mỏi, bạn dễ thu mình lại và thấy đơn độc, như thể ai cũng trông vào mình mà chẳng ai hỏi mình cần gì. **Tử Vi** kém thế làm cảm giác bị xem nhẹ trở nên nhói hơn; một câu nói vô ý cũng có thể khiến bạn trằn trọc cả đêm. Bạn hay giận ngầm hơn là nói thẳng. Cách giữ là gọi tên điều làm mình tổn thương thành lời, sớm, khi nó còn nhỏ, trước khi nó kịp lớn thành nỗi tự ái."
    },

    than_cu: "Khi Tử Vi đóng ở cung Thân, nửa đời sau của bạn có xu hướng dồn về chuyện vị thế: càng lớn tuổi, bạn càng được giao vai đứng đầu, dù là trong công việc, dòng họ hay một hội nhóm. Những điều tuổi trẻ còn lưỡng lự sẽ dần kết lại thành nguyên tắc sống vững vàng. Tuy vậy, cái uy đến muộn thường đi kèm trách nhiệm nặng. Hãy chuẩn bị từ sớm bằng cách học chọn người và giao việc, để khi chiếc ghế đến, bạn ngồi được lâu.",

    quan: {
      sang: "Có người làm tốt nhất khi được giao một nhiệm vụ, có người làm tốt nhất khi được giao cả bàn cờ. Bạn thuộc kiểu thứ hai. **Tử Vi** đắc thế ở đường công danh cho thấy khả năng quản lý, điều hành, đứng đầu một bộ phận hay một tổ chức, được cả cấp trên lẫn cấp dưới nể vì sự đứng đắn. Bạn hợp với môi trường có thứ bậc, quy chế rõ, nơi uy tín được tích lũy theo năm tháng. Tuy vậy, bạn dễ ôm nhiều quyền vào một tay và chậm trao lại cho người sau. Hãy đầu tư vào đội ngũ như đầu tư vào chính mình, và chọn nơi có lộ trình lên vị trí quản lý rõ ràng.",
      ham: "Có những người phải đi qua nhiều phòng ban, nhiều chỗ làm rồi mới tìm ra chiếc ghế vừa với mình. Khi **Tử Vi** kém thế ở đường công danh, bạn có tố chất quản lý nhưng dễ rơi vào vị trí có danh mà ít thực quyền, hoặc phải gánh trách nhiệm mà không được trao công cụ. Bạn cũng dễ va chạm với cấp trên khi bị chỉ đạo sai cách. Dẫu vậy, đây là thế đi chậm mà chắc: mỗi lần tự xoay xở được một việc khó, uy tín của bạn dày thêm một lớp. Hãy ưu tiên nơi có người dẫn dắt tử tế hơn nơi có chức danh đẹp, đào sâu chuyên môn trước khi nhận vai quản lý, và ghi lại thành tích bằng con số cụ thể."
    },

    phong_cach_lam: {
      sang: "Bạn làm việc theo lối của người cầm trịch: dựng khung trước, phân vai rõ, rồi theo dõi kết quả ở tầm tổng thể chứ không soi từng chi tiết nhỏ. **Tử Vi** đắc thế cho bạn sự điềm tĩnh khi khủng hoảng và thói quen giữ đúng lời đã hứa. Bạn coi trọng quy trình, lễ nghi, cách làm có tôn ti. Tuy vậy, hãy chừa chỗ cho người dưới được thử cách mới; sự nghiêm của bạn đôi khi khiến họ ngại lên tiếng.",
      ham: "Bạn hay làm theo kiểu tự tay lo trọn: thà ở lại thêm giờ còn hơn giao việc cho người mình chưa tin. Khi **Tử Vi** kém thế, cách làm này giúp từng phần việc chắc chắn nhưng dễ khiến bạn kiệt sức và lỡ mất bức tranh lớn. Bạn cẩn thận, giữ nguyên tắc, khó chấp nhận sự cẩu thả. Cách cải thiện rõ nhất là lập danh sách những việc chỉ mình làm được, rồi mạnh dạn chuyển phần còn lại cho người khác."
    },

    lam_chu: "Tử Vi là sao của người đứng đầu, nên với bạn, câu hỏi ít khi là có làm chủ được không, mà là làm chủ vào lúc nào. Khi sao đắc thế và có đủ phụ tá như Tả Phù, Hữu Bật, Thiên Tướng, bạn hợp dựng cơ nghiệp riêng hoặc giữ vai điều hành. Khi sao kém thế hoặc đứng một mình, nên làm trong một tổ chức lớn trước để tích lũy uy tín và người theo mình. Dẫu chọn đường nào, bạn đều cần một vị trí có quyền quyết thật sự.",

    nghe_hop: [
      "giám đốc điều hành doanh nghiệp vừa và nhỏ",
      "quản lý vận hành chuỗi cửa hàng",
      "trưởng phòng hành chính – nhân sự",
      "cán bộ quản lý trong cơ quan nhà nước",
      "giám đốc dự án xây dựng",
      "quản lý khách sạn, khu nghỉ dưỡng",
      "hiệu trưởng, quản lý cơ sở giáo dục",
      "quản lý tòa nhà và bất động sản cho thuê",
      "giám đốc chi nhánh ngân hàng",
      "điều phối chương trình của tổ chức xã hội",
      "chủ cơ sở kinh doanh gia truyền",
      "tổ chức sự kiện, nghi lễ cấp cao"
    ],
    nghe_tranh: [
      "bán hàng chạy chỉ tiêu từng ngày, phải chèo kéo khách",
      "việc lặp lại không có quyền quyết",
      "trợ lý phục vụ cá nhân lâu năm",
      "trực tổng đài xử lý khiếu nại theo kịch bản",
      "lao động thời vụ dưới sự giám sát sát sao"
    ],

    tai: {
      sang: "Có những gia sản không đến từ một vụ trúng lớn, mà từ chiếc ghế người ta giữ được qua nhiều năm. **Tử Vi** đắc thế ở đường tiền bạc cho thấy tiền của bạn đi theo vị thế: lương, thưởng, quyền lợi gắn với chức phận, hoặc lợi nhuận từ một cơ sở do bạn đứng tên. Bạn biết giữ của và thường có tài sản tích lũy vững từ tuổi trung niên. Tuy vậy, Tử Vi ưa sự đàng hoàng, nên bạn dễ chi mạnh cho thể diện: quà biếu, tiệc tùng, đồ dùng sang hơn mức cần. Hãy đặt một ngưỡng chi cho thể diện mỗi tháng, phần còn lại dồn vào tài sản lâu bền như nhà đất hay phần vốn trong doanh nghiệp.",
      ham: "Có người kiếm được không ít, nhưng cuối năm nhìn lại vẫn thấy túi mình mỏng hơn công sức bỏ ra. Khi **Tử Vi** kém thế ở đường tiền bạc, tiền của bạn dễ bị kéo đi bởi trách nhiệm: lo cho người nhà, gánh thay người khác, hoặc giữ vẻ ngoài đầy đủ trong khi bên trong đang chật. Bạn cũng dễ cho vay vì nể. Dẫu vậy, khả năng tích lũy của bạn không kém, chỉ cần một cấu trúc rõ ràng hơn ý chí. Hãy tách tiền chi tiêu, tiền tiết kiệm và tiền hỗ trợ người thân thành ba nơi riêng, đặt hạn mức cho mỗi lần cho vay, và tập nói “để mình tính đã” trước mọi lời nhờ cậy về tiền."
    },

    tien_vao: {
      sang: "Tiền đến với bạn chủ yếu qua cửa chính danh: lương và thưởng theo chức vụ, phụ cấp trách nhiệm, lợi nhuận từ việc kinh doanh có giấy tờ đàng hoàng. **Tử Vi** đắc thế còn mở thêm cửa từ uy tín, khi người khác sẵn lòng trả cao để có bạn đứng ra điều phối hay bảo chứng. Nguồn tiền này chậm lúc đầu nhưng bền về sau. Hãy chăm chút danh tiếng nghề nghiệp, vì đó chính là cái vòi tiền lớn nhất của bạn.",
      ham: "Tiền của bạn thường đến sau một quãng đường vòng: làm nhiều việc, thử vài nghề, rồi mới có nguồn thu ổn định. Khi **Tử Vi** kém thế, những khoản thu lớn hay đến qua quý nhân giới thiệu, hoặc qua việc bạn nhận gánh những phần người khác ngại. Thu nhập dễ tăng theo bậc thang hơn là theo đường dốc. Hãy kiên nhẫn với một chuyên môn sâu, vì đó là thứ giúp bạn đòi được mức giá xứng đáng."
    },

    tien_ra: {
      sang: "Tiền rời khỏi bạn chủ yếu qua cửa thể diện và trách nhiệm: tiếp khách, biếu tặng, lo việc họ hàng, mua sắm những món đồ xứng với vị thế. **Tử Vi** đắc thế không làm bạn hoang phí, nhưng làm bạn khó nói không khi sự đàng hoàng của mình bị đặt lên bàn cân. Tuy vậy, khoản chi này thường quay lại dưới dạng quan hệ và uy tín. Chỉ cần ghi chép rõ để biết khoản nào là đầu tư, khoản nào chỉ là sĩ diện.",
      ham: "Cửa ra lớn nhất của bạn là lòng cả nể: cho vay không đòi, đứng ra trả thay, nhận phần thiệt để giữ hòa khí. Khi **Tử Vi** kém thế, bạn còn dễ chi để chứng minh mình không thua ai, nhất là trong những dịp có người quen nhìn vào. Từng khoản thì nhỏ, nhưng cộng lại rất đáng kể. Hãy đặt luật riêng: mọi khoản giúp đỡ vượt một mức nhất định phải để qua một đêm rồi mới quyết."
    },

    mao_hiem: "Tử Vi không phải sao của người đánh cược với vận may; sức mạnh của nó nằm ở sự vững chãi và tích lũy. Bạn hợp với những khoản đầu tư có thể kiểm soát, nơi mình có tiếng nói: góp vốn vào việc mình hiểu, mua tài sản thực, mở rộng cơ sở đang chạy tốt. Những cuộc chơi lướt sóng dựa vào tin đồn dễ làm bạn mất cả tiền lẫn thể diện. Nếu muốn mạo hiểm, hãy giới hạn trong một phần nhỏ mà mất đi cũng không ảnh hưởng đến gia đình.",

    phu_the: {
      sang: "Có những cuộc hôn nhân giống một mái nhà có cột cái vững: ngoài trời gió thế nào, bên trong vẫn yên. Khi **Tử Vi** đắc thế ở cung Phu Thê, người bạn đời của bạn thường đàng hoàng, có năng lực, có lòng tự trọng, và hay có địa vị hoặc gia thế khá. Họ biết lo toan, đáng tin, cho bạn cảm giác được che chở. Tuy vậy, người ấy cũng có cái tôi lớn, muốn được tôn trọng và quen làm chủ trong nhiều quyết định. Hôn nhân bền khi hai người chia rõ ai cầm lái ở việc gì, và khi bạn biết ghi nhận đúng chỗ thay vì tranh hơn chuyện nhỏ. Người như vậy nể sự thẳng thắn hơn sự chiều chuộng.",
      ham: "Có những người bạn đời giống một ngọn núi: đứng gần thấy vững, nhưng muốn lên tới đỉnh phải đi đường vòng. Khi **Tử Vi** kém thế ở cung Phu Thê, người ấy thường tự ái cao, coi trọng thể diện, dễ giữ khoảng cách khi bị chạm lòng. Họ có thể có năng lực nhưng chưa gặp thời, nên mang theo sự bất mãn âm thầm. Giữa hai người dễ có cuộc giằng co ai nghe ai. Dẫu vậy, mối gắn bó này có thể rất bền nếu bạn cho họ một chỗ đứng được trân trọng trong nhà. Đừng chê họ trước mặt người khác, hãy bàn chuyện lớn ở chỗ riêng, và tìm cho họ một vai mà họ được làm chủ."
    },

    trong_tinh_cam: "Trong một mối quan hệ, bạn thường là người đứng ra lo toan, đưa ra những quyết định lớn và muốn tổ ấm có trật tự. Tử Vi khiến bạn chung thủy, trọng lời hứa, và coi việc che chở người mình thương là bổn phận tự nhiên. Tuy vậy, bạn hay thể hiện tình cảm bằng việc làm hơn bằng lời, và đôi khi biến sự quan tâm thành sự sắp đặt. Hãy hỏi người kia muốn gì trước khi lo giúp, và thỉnh thoảng để họ được chăm sóc lại bạn.",

    hon_nhan_thu_thach: {
      sang: "Thử thách lớn của bạn trong hôn nhân là cuộc gặp của hai cái tôi. **Tử Vi** đắc thế thường kéo đến một người bạn đời cũng mạnh, nên những bất đồng nhỏ dễ thành cuộc đọ xem ai đúng. Bạn còn hay mang thói quen điều hành ở chỗ làm về nhà. Tuy vậy, khi hai người biết chia vùng quyết định, sức mạnh đôi bên cộng lại rất lớn. Hãy tập nói ra phần đúng của người kia mà không coi đó là thua.",
      ham: "Thử thách của bạn là sự cô đơn ngay cả khi đang có đôi. Khi **Tử Vi** kém thế, bạn dễ ôm hết lo toan, không chia sẻ áp lực, rồi tủi thân vì thấy người kia vô tâm. Lòng tự ái khiến những hiểu lầm kéo dài hơn cần thiết, vì cả hai cùng chờ người kia mở lời. Dẫu vậy, chỉ một thói quen nhỏ như ngồi lại với nhau mỗi tuần để nói chuyện nhà cũng đủ gỡ phần lớn nút thắt. Đừng để im lặng làm thay lời giải thích."
    },

    tat_ach: {
      sang: "Một cỗ máy tốt vẫn hao mòn ở chỗ chịu tải nhiều nhất. **Tử Vi** hành Thổ, nên khi sao đắc thế, thể trạng của bạn nhìn chung vững, sức đề kháng khá, ốm vặt mau lại sức. Tuy vậy, hệ tỳ vị là nơi gánh phần lớn áp lực: dạ dày, đường tiêu hóa, quá trình chuyển hóa đường và mỡ dễ lên tiếng khi bạn ăn theo lịch tiếp khách, ngồi nhiều, ngủ muộn. Bước qua tuổi trung niên, bạn có xu hướng tăng cân ở vùng bụng. Đây là xu hướng cần theo dõi, không phải bệnh định sẵn. Hãy khám sức khỏe định kỳ mỗi năm, chú ý đường huyết, mỡ máu, chức năng tiêu hóa, và giữ giờ ăn như giữ một cuộc hẹn quan trọng.",
      ham: "Có những cơn mệt không đến từ việc nặng, mà từ những bữa ăn vội và những đêm nghĩ ngợi. Khi **Tử Vi** kém thế, sức khỏe của bạn chịu ảnh hưởng nhiều từ tâm trạng: lo lắng, ấm ức dễ chuyển thành đầy bụng, ợ chua, chán ăn, hoặc ăn quá đà để tự xoa dịu. Tỳ vị, cơ bắp và quá trình chuyển hóa là những chỗ dễ mỏng; người hay mỏi cơ, nặng nề, dễ tích nước. Dẫu vậy, nền thể chất Thổ vốn bền, chỉ cần nhịp sống có trật tự là cải thiện rõ. Hãy khám định kỳ đường tiêu hóa và các chỉ số chuyển hóa, ăn chậm, ăn đúng giờ, và tìm một cách xả căng thẳng không đi qua đồ ăn."
    },
    tang: ["dạ dày", "tỳ vị", "cơ bắp", "chuyển hóa"],

    an_uong: "Cơ địa Thổ của Tử Vi hợp với bữa ăn đều giờ, ấm nóng, nhiều rau củ và ngũ cốc nguyên hạt. Bạn nên bớt đồ ngọt, đồ chiên và những bữa tiệc kéo dài đến khuya, vì dạ dày và quá trình chuyển hóa của bạn ghét sự thất thường. Một bữa sáng đàng hoàng đáng giá hơn mọi bữa tối thịnh soạn.",
    van_dong: "Bạn hợp với vận động đều đặn, nhịp vừa phải: đi bộ nhanh, bơi, đạp xe, tập tạ nhẹ để giữ khối cơ. Tử Vi không cần những môn đối kháng dồn dập; điều bạn cần là sự bền bỉ. Mỗi ngày ba mươi phút cử động sau giờ ngồi làm việc giúp tiêu hóa nhẹ nhàng và đầu óc thoáng hơn.",
    giac_ngu: "Giấc ngủ của bạn dễ bị chiếm chỗ bởi những việc còn dang dở, nhất là trách nhiệm với người khác. Tử Vi khiến bạn hay mang việc lên giường. Hãy ăn tối sớm, cách giờ ngủ ít nhất ba tiếng, ghi ra giấy những việc cần lo cho ngày mai, và giữ giờ đi ngủ cố định như một nề nếp không thương lượng.",

    phuc_duc: {
      sang: "**Tử Vi** đắc thế ở cung Phúc Đức cho thấy dòng họ có nền nếp, từng có người giữ vai đứng đầu hoặc được kính trọng. Bạn được hưởng cái phúc của sự che chở âm thầm, thường gặp người giúp lúc khó. Phúc này dày thêm khi bạn tiếp tục giữ gia phong và giúp đỡ người trong họ.",
      ham: "Khi **Tử Vi** kém thế ở cung Phúc Đức, dòng họ có danh tiếng nhưng phúc phần đã mỏng dần qua nhiều đời, hoặc mỗi người một ngả. Bạn phải tự gây dựng phần lớn những gì mình có. Dẫu vậy, đây là chỗ bạn có thể làm người vun lại, và việc thiện âm thầm sẽ là cái nền cho con cháu."
    },
    phu_mau: {
      sang: "Cha mẹ bạn thường là người có uy, nề nếp, có chỗ đứng nhất định trong gia đình hoặc ngoài xã hội. Bạn được dạy dỗ chu đáo, được nâng đỡ khi bước vào đời. Tuy vậy, sự nghiêm khắc của bậc trên đôi khi khiến bạn ngại chia sẻ; hãy chủ động trò chuyện khi họ còn khỏe.",
      ham: "Cha mẹ có lòng tự trọng cao, kỳ vọng lớn, nhưng hoàn cảnh không phải lúc nào cũng cho phép họ nâng đỡ bạn như mong muốn. Giữa bạn và bậc trên dễ có những khoảng lặng vì ai cũng giữ ý. Dẫu vậy, một lời hỏi han đều đặn có thể làm tan lớp băng ấy nhanh hơn bạn nghĩ."
    },
    huynh_de: {
      sang: "Anh chị em của bạn thường có năng lực, trong nhà dễ có người thành đạt nổi bật. **Tử Vi** đắc thế ở cung Huynh Đệ cho thấy họ là chỗ dựa khi cần, dù mỗi người đều có cái tôi riêng. Giữ hòa khí bằng sự tôn trọng ranh giới sẽ khiến mối quan hệ này bền suốt đời.",
      ham: "Anh chị em có cá tính mạnh, dễ có sự so bì ngầm về vị thế hoặc phần được hưởng. Khi **Tử Vi** kém thế ở cung Huynh Đệ, mỗi người giữ một góc riêng và ít khi chịu nhường. Hãy tách bạch chuyện tiền bạc với chuyện tình thân, và đừng ngại là người mở lời trước."
    },
    tu_tuc: {
      sang: "Con cái của bạn thường có chí, có phong thái, dễ thành người dẫn đầu trong nhóm bạn hoặc trong nghề sau này. **Tử Vi** đắc thế ở cung Tử Tức cho thấy bạn có nhiều dịp tự hào về chúng. Hãy dạy con bằng sự tôn trọng, vì đứa trẻ mang sao này rất nhạy với thể diện.",
      ham: "Con cái có cá tính mạnh, sớm có chính kiến và không dễ nghe theo sắp đặt. Khi **Tử Vi** kém thế ở cung Tử Tức, việc nuôi dạy cần nhiều kiên nhẫn hơn, con có thể đến muộn hoặc ít. Dẫu vậy, nếu bạn trao cho con quyền tự quyết từng phần nhỏ, chúng sẽ lớn lên rất vững vàng."
    },
    dien_trach: {
      sang: "**Tử Vi** đắc thế ở cung Điền Trạch thường báo hiệu nhà cửa khang trang, có khả năng sở hữu bất động sản ổn định hoặc thừa hưởng tài sản gia đình. Nơi bạn ở nên rộng rãi, ngăn nắp, có một góc làm việc trang trọng. Nhà đất là kênh tích lũy rất hợp với bạn.",
      ham: "Chuyện nhà cửa đến với bạn chậm, thường phải tự gây dựng thay vì được thừa hưởng, hoặc có tài sản nhưng vướng giấy tờ, tranh chấp trong họ. Khi **Tử Vi** kém thế ở cung Điền Trạch, hãy làm rõ pháp lý trước khi mua, và đừng đứng tên giùm ai chỉ vì nể."
    },
    no_boc: {
      sang: "**Tử Vi** đắc thế ở cung Nô Bộc cho thấy những người quanh bạn trong công việc thường có năng lực, có chỗ đứng. Bạn dễ được người giỏi theo giúp, nhưng cũng dễ gặp cấp dưới có cái tôi lớn, khó sai bảo. Đối đãi bằng sự tôn trọng sẽ giữ chân họ lâu.",
      ham: "Khi **Tử Vi** kém thế ở cung Nô Bộc, người dưới quyền hoặc đồng nghiệp hay tự coi mình là trung tâm, dễ lấn quyền hoặc làm theo ý riêng. Có lúc người mình nâng đỡ lại quay lưng. Hãy giao việc bằng văn bản rõ ràng và giữ khoảng cách vừa đủ giữa tình với việc."
    },
    thien_di: {
      sang: "Ra ngoài xã hội, bạn dễ được người lạ kính nể, được mời vào những vị trí đại diện. **Tử Vi** đắc thế ở cung Thiên Di báo hiệu đi xa gặp quý nhân, làm ăn ở nơi khác có thể thành danh hơn ở quê nhà. Hãy mạnh dạn bước ra một môi trường rộng hơn.",
      ham: "Ở bên ngoài, bạn dễ bị đánh giá qua vẻ nghiêm khắc, nên ban đầu ít người dám đến gần. Khi **Tử Vi** kém thế ở cung Thiên Di, đi xa thường vất vả lúc đầu, phải tự gây dựng uy tín từ con số không. Dẫu vậy, nơi càng lạ lại càng là chỗ để bạn làm lại từ đầu một cách sạch sẽ."
    },

    dai_van: {
      sang: "Có những chặng đời giống như được trao chìa khóa một căn nhà lớn: rộng hơn, đẹp hơn, nhưng cũng nhiều phòng phải coi sóc hơn. Khi đại vận đi vào cung {cung} có **Tử Vi** đắc thế, mười năm này nghiêng về thăng tiến, nhận vai trò dẫn dắt, có tiếng nói hơn trong gia đình lẫn công việc. Người khác bắt đầu nhớ đến bạn bằng vị trí bạn giữ. Tuy vậy, quyền đến thì sự soi xét cũng đến; một sai sót nhỏ lúc này dễ bị phóng đại. Hãy dùng những năm đầu chặng để dựng đội ngũ và nề nếp, những năm giữa để mở rộng, và những năm cuối để chuyển giao dần cho người kế cận.",
      ham: "Có những chặng đời gọi tên bạn trước khi trao quyền thật. Khi đại vận đi vào cung {cung} có **Tử Vi** kém thế, bạn dễ phải nhận trách nhiệm lớn hơn công cụ mình có: đứng đầu một việc khó, làm trụ cột gia đình, hoặc giữ thể diện trong hoàn cảnh chật vật. Mười năm này dễ có cảm giác cô độc mỗi lần ra quyết định. Dẫu vậy, đây là chặng rèn uy tín thật, vì uy tín kiếm được lúc khó là thứ bền nhất. Hãy tìm hai ba người phụ tá đáng tin, giữ sổ sách minh bạch, và đừng ôm thêm những vai trò chỉ để giữ danh."
    },

    luu_nien: "Năm tiểu hạn đi qua cung {cung}, nơi Tử Vi tọa thủ, thường là năm bạn được nhìn thấy nhiều hơn: có cơ hội nhận thêm trách nhiệm, được mời đứng ra tổ chức, hoặc có tin vui về vị thế. Tử Vi còn được xem là sao giải ách, giúp những va vấp trong năm nhẹ đi phần nào. Tuy vậy, nếu cung này gặp nhiều sát tinh, năm đó dễ vướng chuyện thể diện, hơn thua. Hãy nhận việc có chọn lọc và giữ lời nói chừng mực.",

    moc: {
      menh: "Bạn không cần đứng trên cao để được nể, nhưng cần một chỗ đứng đủ vững để người khác tìm đến.",
      quan: "Bạn mạnh nhất không phải khi làm nhiều nhất, mà khi được giao quyền quyết và có người cùng gánh.",
      tai: "Tiền của bạn không đến từ những cú may, mà đến từ vị thế bạn giữ được đủ lâu.",
      phu_the: "Bạn cần một người bạn đời biết tôn trọng mình, và cũng cần học cách không biến tổ ấm thành một triều đình.",
      tat_ach: "Thân thể bạn chịu được nhiều, nhưng dạ dày và nhịp ăn uống là chỗ lên tiếng đầu tiên khi bạn gồng quá lâu.",
      dai_van: "Chặng này không hỏi bạn chạy nhanh đến đâu, mà hỏi bạn có dám đứng ra cầm lái hay không."
    }
  };

  /* ======================================================================
   * THIÊN CƠ — thiện tinh, mưu tinh, hành Mộc
   * ==================================================================== */
  ND.chinhTinh.thien_co = {
    ten: "Thiên Cơ",
    hanh: "Mộc",
    bieuTuong: "bánh răng đang quay, bàn cờ dở và ngọn đèn thư phòng",
    tuKhoa: ["mưu trí", "linh hoạt", "tính toán", "khéo tay", "biến động"],

    nghia: "Trong Tử Vi, **Thiên Cơ** vốn là thiện tinh hành Mộc, được an ngay sát Tử Vi như người mưu sĩ đứng cạnh nhà vua. Sao chủ về trí tuệ, mưu lược, sự linh hoạt và óc tính toán; chữ “cơ” vừa là cơ mưu, vừa là máy móc, vừa là thời cơ xoay chuyển. Sao còn ứng với đôi tay khéo, với anh em và những đổi thay. Khi sáng, Thiên Cơ cho đầu óc sắc bén, nghĩ xa, giỏi lập kế hoạch; khi hãm, cái lanh lợi dễ thành lo nghĩ triền miên, tính toán vụn vặt, thay đổi không dứt. Thiên Cơ cùng Thái Âm, Thiên Đồng, Thiên Lương họp thành bộ **Cơ Nguyệt Đồng Lương**, thiên về công việc ổn định, làm bằng trí, ăn lương trong tổ chức.",

    menh_uu: {
      sang: "Có người nghe câu chuyện mới đến nửa đã đoán được đoạn kết, và đã nghĩ sẵn ba phương án. **Thiên Cơ** thủ Mệnh ở vị trí {sang} cho bạn đúng cái đầu ấy: nhanh, sắc, nhìn ra quy luật ẩn sau những chuyện tưởng như ngẫu nhiên. Điểm sáng là bạn học rất nhanh, thích nghi tốt, và giỏi biến một ý tưởng mơ hồ thành kế hoạch có bước đi rõ ràng. Bạn nhân hậu, ăn nói có duyên, biết lựa lời, nên dễ được tin ở vai người bày cách, người gỡ rối. Thế mạnh này phát huy nhất khi bạn được giao những bài toán chưa có lời giải sẵn. Hãy chọn những nơi đánh giá bạn bằng chất lượng suy nghĩ, chứ không bằng số giờ ngồi ở bàn.",
      ham: "Có những người không có sẵn đường thẳng để đi, nên họ trở nên rất giỏi tìm lối tắt. Khi **Thiên Cơ** ở vị trí {sang}, trí lanh lợi của bạn vẫn còn nguyên, chỉ là nó được rèn trong hoàn cảnh phải xoay xở hơn là trong sách vở. Điểm sáng là bạn nhạy với rủi ro, ứng biến nhanh khi kế hoạch đổ vỡ, và có đôi tay khéo làm được nhiều việc cụ thể. Bạn biết quan sát, đọc được ý ngầm trong câu nói, nên ít khi bị lừa lần thứ hai. Sức của bạn mạnh nhất khi có một khung kỷ luật đủ chặt. Hãy chọn một tay nghề cụ thể và đào sâu vào nó; sự linh hoạt khi đã có gốc sẽ thành lợi thế hiếm."
    },

    menh_khuat: {
      sang: "Một cỗ máy chạy quá nhanh thì nóng lên trước những cỗ máy khác. Mặt trái của **Thiên Cơ** sáng là cái đầu khó tắt: bạn nghĩ trước, nghĩ sau, nghĩ cả những khả năng chưa chắc xảy ra, và đôi khi để việc phân tích thay cho việc hành động. Bạn dễ chán khi mọi thứ đã vào nề nếp, rồi muốn tìm bài toán mới. Người xung quanh có lúc thấy bạn hay đổi ý, khó đoán. Tuy vậy, đó không phải sự hời hợt mà là nhu cầu được kích thích trí óc. Hãy đặt cho mỗi dự án một mốc chốt, qua mốc đó không mở lại bàn cân, và giữ một thói quen tĩnh tâm mỗi ngày để cái đầu được nghỉ thật.",
      ham: "Có những người nằm xuống rồi mà đầu vẫn chạy qua mười chuyện chưa xong. Khi **Thiên Cơ** hãm, góc khuất lớn nhất là sự lo nghĩ không dừng: bạn tính từng đường đi nước bước nhưng lại ngại đặt bước đầu tiên, vì sợ chọn sai. Cái khéo dễ biến thành mánh nhỏ, sự linh hoạt dễ thành thiếu kiên định, làm nhiều việc mà việc nào cũng dở dang. Bạn cũng dễ nghi ngờ ý tốt của người khác, vì đã quen nhìn mặt sau của mọi chuyện. Dẫu vậy, những điều này giảm rõ khi bạn có một mục tiêu đủ lớn để cột cái đầu vào. Hãy viết ra, chọn một, làm đến cùng, và cho phép mình sai ở việc nhỏ."
    },

    nang_khieu: {
      sang: "Bạn có năng khiếu phân tích và lập kế hoạch: nhìn một hệ thống là thấy chỗ nghẽn, nhìn một chuỗi con số là đoán được xu hướng. **Thiên Cơ** sáng còn cho bạn đôi tay khéo với máy móc, công cụ, và khả năng học một kỹ năng mới nhanh hơn người thường. Bạn giỏi giải thích chuyện phức tạp thành lời dễ hiểu. Những lĩnh vực cần tư duy logic, chiến thuật, sửa chữa hay thiết kế đều là đất của bạn.",
      ham: "Năng khiếu của bạn thiên về khéo tay và ứng biến: sửa được thứ người khác bỏ đi, chế ra công cụ tạm từ những gì có sẵn, xoay được việc khi thiếu thốn. Khi **Thiên Cơ** hãm, trí nhanh vẫn còn nhưng dễ tản, nên năng khiếu nở rõ nhất ở những nghề làm ra sản phẩm cầm nắm được. Bạn cũng có khiếu nghe và đoán ý người. Rèn sự kiên trì là cách biến năng khiếu thành tay nghề thật."
    },

    chi_huong: {
      sang: "Điều bạn thật sự muốn là được hiểu cho thấu: hiểu một thứ vận hành ra sao, hiểu vì sao người ta hành xử như vậy, rồi dùng hiểu biết đó để làm mọi thứ tốt hơn. **Thiên Cơ** sáng không chạy theo quyền lực mà theo sự thông tuệ. Bạn muốn trở thành người được hỏi ý kiến. Tuy vậy, hãy nhớ hiểu biết chỉ thành giá trị khi được đem ra dùng, không chỉ được cất kỹ trong đầu.",
      ham: "Sâu trong lòng, bạn muốn một sự yên ổn mà đời chưa từng cho trọn: một nơi đủ an toàn để thôi phải tính toán. Khi **Thiên Cơ** hãm, chí hướng dễ đổi theo hoàn cảnh, hôm nay muốn thế này, mai lại muốn thế khác. Điều bạn cần không phải thêm lựa chọn, mà là một điểm tựa để quay về. Khi tìm được một việc khiến mình quên cả giờ giấc, hãy giữ lấy nó như giữ một mỏ neo."
    },

    ngoai_hinh: {
      sang: "Bạn thường có dáng người thanh, cân đối, chân tay dài, cử chỉ nhanh nhẹn. **Thiên Cơ** sáng cho khuôn mặt sáng, mắt có thần, ánh nhìn linh hoạt như lúc nào cũng đang quan sát. Người ta dễ thấy ở bạn vẻ thông minh, lanh lợi, nói chuyện có duyên và hay kèm điệu bộ tay.",
      ham: "Dáng người bạn thường gầy, nhỏ, hoặc cao mà mảnh, cử động nhanh, ít khi ngồi yên. Khi **Thiên Cơ** hãm, nét mặt dễ mang vẻ đăm chiêu, mắt hay đảo quan sát, đôi khi lộ vẻ mệt vì thiếu ngủ. Giữ nhịp ngủ đều và dáng ngồi thẳng sẽ giúp thần thái của bạn sáng lên rõ rệt."
    },

    cam_xuc: {
      sang: "Khi áp lực đến, phản xạ đầu tiên của bạn là phân tích: lập danh sách, tìm nguyên nhân, nghĩ phương án. Cách này giữ cho bạn bình tĩnh bên ngoài, nhưng **Thiên Cơ** khiến cảm xúc thật bị đẩy lên đầu thay vì được cảm nhận. Mệt lâu, bạn dễ căng thẳng thần kinh, nhức đầu, khó tập trung. Hãy cho phép mình buồn mà không cần giải thích, và tìm một việc chân tay để cái đầu được nghỉ.",
      ham: "Khi mệt mỏi, bạn dễ rơi vào vòng lo nghĩ: một chuyện nhỏ bị phóng to qua nhiều kịch bản xấu, rồi bạn bồn chồn, mất ngủ, cáu với người gần mình nhất. **Thiên Cơ** hãm làm hệ thần kinh nhạy hơn mức cần. Bạn thường không giận lâu nhưng lo rất lâu. Cách giữ là viết điều đang lo ra giấy, tách phần mình làm được và phần không, rồi để phần không ấy nằm yên trên trang giấy."
    },

    than_cu: "Khi Thiên Cơ đóng ở cung Thân, nửa đời sau của bạn có xu hướng gắn với đổi thay: đổi nghề, đổi chỗ ở, hoặc chuyển dần từ làm bằng tay sang làm bằng đầu. Càng lớn tuổi, bạn càng được người khác tìm đến hỏi ý kiến. Tuy vậy, Thiên Cơ ở Thân cũng khiến bạn dễ hao tổn thần kinh nếu ôm quá nhiều việc lặt vặt. Hãy chọn lọc những bài toán đáng nghĩ, và mạnh dạn để phần còn lại cho người khác.",

    quan: {
      sang: "Có người làm việc như thợ xây, có người làm việc như người vẽ bản thiết kế; bạn thuộc nhóm thứ hai. **Thiên Cơ** sáng ở đường công danh hợp với vai tham mưu, lập kế hoạch, nghiên cứu, kỹ thuật, nơi mỗi ngày đều có một bài toán để giải. Bạn thăng tiến nhờ đề xuất được cách làm tốt hơn, và hay được cấp trên tin dùng như cánh tay phải. Đi cùng bộ Cơ Nguyệt Đồng Lương, bạn hợp với tổ chức lớn, lương bổng ổn định. Tuy vậy, bạn dễ đổi việc mỗi khi thấy chán. Hãy chọn nơi có lộ trình chuyên môn sâu, để mỗi lần đổi việc là một bậc lên chứ không phải một vòng tròn.",
      ham: "Có những con đường nghề không thẳng, mà gồm nhiều đoạn ngắn nối vào nhau. Khi **Thiên Cơ** hãm ở đường công danh, bạn dễ đổi việc nhiều lần, làm thêm nghề tay trái, hoặc phải xoay xở giữa những vị trí chưa ổn định. Bạn có nhiều sáng kiến nhưng ít khi được ghi nhận đúng mức, có lúc còn bị người khác lấy mất ý tưởng. Dẫu vậy, chính những lần đổi chỗ đã cho bạn một kho kinh nghiệm hiếm người có. Hãy chọn một chuyên môn kỹ thuật làm trục chính, lưu công việc thành hồ sơ rõ ràng, và gửi ý tưởng bằng văn bản có ngày tháng trước khi chia sẻ rộng."
    },

    phong_cach_lam: {
      sang: "Bạn làm việc theo lối của người thiết kế: hiểu vấn đề trước, vẽ sơ đồ, rồi mới bắt tay. **Thiên Cơ** sáng cho bạn khả năng cải tiến liên tục, lúc nào cũng thấy một cách làm nhanh hơn, gọn hơn. Bạn thích tự chủ, ghét bị giám sát từng bước. Tuy vậy, bạn dễ buông việc khi phần thú vị đã xong. Hãy ghép đôi với một người giỏi hoàn thiện, để ý tưởng của bạn đi được đến tận cùng.",
      ham: "Bạn làm việc theo kiểu ứng biến: giỏi chữa cháy, giỏi xoay xở khi thiếu người thiếu của. Khi **Thiên Cơ** hãm, nhịp làm dễ thất thường, lúc hăng say thức trắng, lúc chán bỏ cả tuần, và bạn hay ôm nhiều đầu việc cùng lúc. Hãy chia việc thành phần nhỏ có hạn chót riêng, làm xong một phần mới mở phần tiếp theo, và đo năng suất bằng việc đã xong chứ không bằng việc đã nghĩ."
    },

    lam_chu: "Thiên Cơ là sao của người bày mưu hơn là người đứng mũi chịu sào, nên với bạn, vị trí tham mưu, chuyên gia hay cộng sự kỹ thuật thường bền hơn vai ông chủ ôm trọn rủi ro. Nếu muốn làm chủ, bạn hợp với mô hình nhỏ dựa trên chuyên môn, như dịch vụ tư vấn, xưởng kỹ thuật, cửa hàng sửa chữa. Hãy tìm một cộng sự giỏi quản lý tiền và con người, còn bạn giữ phần sản phẩm và chiến lược.",

    nghe_hop: [
      "kỹ sư phần mềm",
      "phân tích dữ liệu kinh doanh",
      "lập kế hoạch sản xuất",
      "kỹ thuật viên bảo trì máy móc",
      "tư vấn chiến lược cho doanh nghiệp nhỏ",
      "nghiên cứu thị trường",
      "thiết kế quy trình vận hành",
      "giảng viên các môn kỹ thuật",
      "kỹ sư cơ khí chế tạo",
      "biên tập nội dung chuyên sâu",
      "điều phối chuỗi cung ứng",
      "kỹ thuật viên vật lý trị liệu"
    ],
    nghe_tranh: [
      "việc lặp một thao tác suốt ca",
      "vị trí phải tranh cãi tay đôi mỗi ngày",
      "nghề đòi sức bền cơ bắp kéo dài",
      "bán hàng ép doanh số bằng áp lực",
      "công việc cấm đặt câu hỏi hay đề xuất cải tiến"
    ],

    tai: {
      sang: "Có người kiếm tiền bằng sức, có người bằng vốn, còn bạn kiếm tiền bằng cái đầu. **Thiên Cơ** sáng ở đường tiền bạc cho thấy thu nhập gắn với chuyên môn, ý tưởng và kỹ năng tính toán: lương chuyên gia, phí tư vấn, tiền từ những cải tiến bạn làm ra. Bạn giỏi lập kế hoạch tài chính và thấy cơ hội sớm hơn người khác. Tuy vậy, Thiên Cơ là sao động, nên dòng tiền dễ lên xuống theo những lần đổi việc, đổi hướng. Hãy giữ một quỹ dự phòng đủ sáu tháng chi tiêu, chỉ đặt tiền vào kênh mình thật sự hiểu, và đừng để niềm vui tìm cái mới khiến bạn bỏ rơi khoản đầu tư đang chạy tốt.",
      ham: "Có những dòng tiền như con suối mùa mưa, chảy mạnh rồi cạn nhanh. Khi **Thiên Cơ** hãm ở đường tiền bạc, thu nhập của bạn dễ thất thường, đến từ nhiều nguồn nhỏ, việc làm thêm, việc tay ngang. Bạn có óc tính toán nhưng hay tính quá kỹ khoản nhỏ mà sơ hở khoản lớn, hoặc mất tiền vì những kế hoạch làm giàu nhanh. Dẫu vậy, tài xoay xở giúp bạn hiếm khi rơi vào cảnh kẹt hẳn. Hãy gom các nguồn thu về một tài khoản, trích tiết kiệm ngay ngày nhận tiền, tránh mọi lời mời hứa lời nhanh, và học thêm một nghề kỹ thuật để có một dòng thu đều."
    },

    tien_vao: {
      sang: "Tiền đến với bạn qua cửa chuyên môn: lương ở vị trí cần trí óc, phí tư vấn, thưởng cho sáng kiến, hoặc thu nhập từ sản phẩm kỹ thuật do bạn làm ra. **Thiên Cơ** sáng còn mở thêm cửa từ những công việc nhiều dự án song song. Dòng tiền tăng mạnh khi bạn chuyển từ bán thời gian sang bán giải pháp. Hãy định giá theo giá trị bạn mang lại, chứ đừng chỉ theo số giờ bỏ ra.",
      ham: "Tiền của bạn thường đến qua nhiều cửa nhỏ: việc làm thêm, sửa chữa, môi giới, bán đồ tự làm, những hợp đồng ngắn hạn. Khi **Thiên Cơ** hãm, dòng thu khó đoán trước, có tháng dư có tháng hụt. Bạn kiếm được nhờ sự nhanh nhạy và khéo tay. Cách tăng thu bền là chọn ra một hai nguồn tốt nhất và làm cho chúng đều đặn, thay vì mở thêm nguồn mới."
    },

    tien_ra: {
      sang: "Tiền rời khỏi bạn qua cửa học hỏi và thử nghiệm: sách, khóa học, công cụ, thiết bị mới, những dự án làm thử. **Thiên Cơ** sáng khiến bạn chi cho trí tò mò nhiều hơn cho hưởng thụ. Phần lớn khoản này là đầu tư, nhưng cũng có những món mua về rồi để đó. Hãy đặt một luật nhỏ: chỉ sắm công cụ mới khi đã dùng hết công suất cái cũ.",
      ham: "Cửa ra lớn nhất của bạn là những lần đổi hướng: bỏ dở một kế hoạch đã rót tiền, chuyển sang việc khác, rồi lại bắt đầu từ đầu. Khi **Thiên Cơ** hãm, bạn còn dễ chi vì lo: mua đồ dự phòng, thuốc bổ, những gói bảo đảm quá mức cần. Những khoản này lặng lẽ mà lớn. Hãy ghi chép chi tiêu hằng tuần và tự hỏi trước mỗi khoản lớn: mình mua vì cần hay vì lo."
    },

    mao_hiem: "Thiên Cơ cho bạn khả năng tính rủi ro khá tốt, nhưng đây cũng là sao động, ưa biến chuyển, nên bạn dễ bị cuốn vào những cuộc chơi đòi phản xạ nhanh. Bạn hợp với mạo hiểm có tính toán: đầu tư vào lĩnh vực mình hiểu tường tận, thử nhỏ trước khi rót vốn lớn. Hãy tránh những khoản lướt ngắn dựa vào cảm giác, vì cái đầu nhanh của bạn rất dễ tìm ra lý do để tin. Viết lý do đầu tư ra giấy trước khi xuống tiền là một tấm phanh tốt.",

    phu_the: {
      sang: "Có những cuộc trò chuyện sau bữa tối kéo đến khuya mà không ai thấy chán. Khi **Thiên Cơ** sáng ở cung Phu Thê, người bạn đời của bạn thường thông minh, nhanh nhẹn, ăn nói có duyên, có thể nhỏ tuổi hơn hoặc trông trẻ hơn tuổi. Họ chu đáo, khéo lo việc nhà, biết tính toán chi tiêu. Tuy vậy, người ấy cũng hay suy nghĩ, dễ đổi tâm trạng, và cần được trò chuyện thường xuyên mới thấy gắn bó. Hôn nhân bền nhờ sự đồng hành về trí tuệ: cùng học, cùng bàn kế hoạch, cùng thay đổi. Đừng để những ngày bận rộn khiến hai người chỉ còn nói với nhau về hóa đơn.",
      ham: "Có những mối duyên phải đi qua vài khúc quanh mới tìm được đường thẳng. Khi **Thiên Cơ** hãm ở cung Phu Thê, người bạn đời thường lanh lợi nhưng hay lo, tâm tính thất thường, dễ nghi ngờ hoặc tính toán trong tình cảm. Chuyện tình cảm của bạn dễ đến muộn, có thay đổi, hoặc trải qua một lần lỡ dở trước khi ổn định. Hai người dễ hiểu lầm vì đoán ý nhau thay vì hỏi thẳng. Dẫu vậy, nếu cùng có một dự án chung để hướng tới, sự lanh lợi của đôi bên sẽ thành sức mạnh. Hãy nói rõ điều mình cần, và đừng thử lòng nhau bằng những câu hỏi gài."
    },

    trong_tinh_cam: "Trong một mối quan hệ, bạn là người tinh ý: nhớ những chi tiết nhỏ, đoán được tâm trạng người kia chỉ qua một tin nhắn. Thiên Cơ khiến bạn yêu bằng cái đầu không kém trái tim, cần được trò chuyện, được trao đổi ý tưởng. Tuy vậy, bạn hay phân tích tình cảm quá kỹ, đôi khi đọc ra những điều người kia không hề có ý. Hãy hỏi thay vì đoán, và để có những lúc chỉ ở bên nhau mà không cần bàn chuyện gì.",

    hon_nhan_thu_thach: {
      sang: "Thử thách của bạn trong hôn nhân là sự đơn điệu. **Thiên Cơ** sáng cần cái mới, nên khi cuộc sống chung đi vào lặp lại, bạn dễ thấy ngột ngạt và tìm sự kích thích ở công việc hay sở thích riêng, khiến người kia cảm thấy bị bỏ ra ngoài. Tuy vậy, chỉ cần cùng nhau thay đổi vài thứ nhỏ như một chuyến đi, một thói quen mới, hôn nhân sẽ luôn có chuyện để kể.",
      ham: "Thử thách của bạn là sự nghi ngờ và lo xa. Khi **Thiên Cơ** hãm, bạn dễ tưởng tượng ra những kịch bản xấu, đọc tin nhắn của người kia theo nghĩa tiêu cực, rồi phản ứng với điều chưa hề xảy ra. Nhiều cuộc cãi vã bắt đầu chỉ từ một suy đoán. Dẫu vậy, khi đã có cam kết rõ ràng và thói quen nói thật, nỗi lo này giảm đi rất nhiều. Hãy hỏi trực tiếp, hỏi sớm và hỏi nhẹ nhàng."
    },

    tat_ach: {
      sang: "Một sợi dây đàn căng vừa thì cho tiếng hay, căng quá thì dễ đứt. **Thiên Cơ** hành Mộc, nên khi sao sáng, thể trạng của bạn nhanh nhẹn, linh hoạt, hồi phục khá. Tuy vậy, gan mật, gân cơ, mắt và hệ thần kinh là những chỗ chịu tải trước: bạn dễ nhức đầu, mỏi mắt, căng cơ vai gáy khi làm việc trí óc kéo dài, tay chân dễ va chạm nhỏ khi vội. Đây là xu hướng về chỗ dễ mỏi, không phải bệnh định sẵn. Hãy khám sức khỏe định kỳ, chú ý chức năng gan và thị lực, nghỉ mắt sau mỗi giờ nhìn màn hình, và bớt rượu bia như một món quà cho lá gan của mình.",
      ham: "Có những cơn mệt không nằm ở cơ bắp mà ở những sợi thần kinh căng suốt ngày. Khi **Thiên Cơ** hãm, sức khỏe của bạn chịu ảnh hưởng mạnh từ lo nghĩ: dễ mất ngủ, đau nửa đầu, căng thẳng kéo dài, tiêu hóa thất thường mỗi khi áp lực. Hành Mộc khiến gan mật, gân và mắt là những chỗ dễ mỏng; tay chân cũng dễ trầy xước, bong gân, nhất là khi vừa làm vừa nghĩ chuyện khác. Dẫu vậy, khi cái đầu được nghỉ, cơ thể bạn hồi phục rất nhanh. Hãy khám định kỳ gan mật và mắt, để ý những dấu hiệu căng thẳng kéo dài, và dùng đồ bảo hộ đầy đủ khi làm việc tay chân."
    },
    tang: ["gan", "mật", "gân", "mắt", "thần kinh"],

    an_uong: "Cơ địa Mộc của Thiên Cơ hợp với rau xanh, vị chua nhẹ, bữa ăn thanh và uống đủ nước. Bạn nên bớt rượu bia, đồ chiên rán và cà phê vào buổi chiều, vì gan và thần kinh của bạn khá nhạy với chúng. Ăn đúng giờ quan trọng hơn ăn nhiều; đừng để mải nghĩ mà quên bữa.",
    van_dong: "Bạn hợp với những môn vừa dùng thân vừa dùng đầu: cầu lông, bóng bàn, leo núi nhẹ, võ thuật có bài quyền. Thiên Cơ cần sự dẻo dai của gân cốt, nên yoga hay vài động tác kéo giãn mỗi tối rất có ích. Đổi bài tập theo mùa giúp bạn không chán và giữ được thói quen lâu.",
    giac_ngu: "Giấc ngủ là chỗ yếu của người mang Thiên Cơ, vì cái đầu khó dừng khi nằm xuống. Hãy tắt màn hình trước giờ ngủ một tiếng, ghi ra giấy những ý tưởng còn chạy trong đầu, và giữ phòng ngủ tối, mát. Nếu mất ngủ kéo dài, nên đi khám thay vì tự tìm thuốc.",

    phuc_duc: {
      sang: "**Thiên Cơ** sáng ở cung Phúc Đức cho thấy dòng họ có người học hành, khéo tay hoặc làm nghề cần trí óc. Bạn được hưởng phúc từ sự thông minh truyền lại và từ những lời khuyên đúng lúc của người lớn. Phúc này dày thêm khi bạn đem hiểu biết của mình ra giúp người.",
      ham: "Khi **Thiên Cơ** hãm ở cung Phúc Đức, phúc phần dòng họ hay biến động, người trong họ dễ tản mát mỗi người một nơi. Bạn có thể trải qua nhiều lần đổi thay chỗ ở hay hoàn cảnh. Dẫu vậy, tâm thiện và sự chịu khó học hỏi là cách bạn tự vun lại phúc cho mình."
    },
    phu_mau: {
      sang: "Cha mẹ bạn thường là người hiểu biết, khéo léo, có óc tính toán và biết cách dạy con. **Thiên Cơ** sáng ở cung Phụ Mẫu cho thấy bạn nhận được nhiều lời khuyên thực tế từ bậc trên. Tuy vậy, cha mẹ cũng hay lo xa, nên đôi khi bạn thấy mình bị can thiệp hơi nhiều.",
      ham: "Mối quan hệ với cha mẹ có nhiều đổi thay: có giai đoạn gần, có giai đoạn xa, hoặc cha mẹ phải đi làm xa, xoay xở vất vả. Khi **Thiên Cơ** hãm ở cung Phụ Mẫu, bạn tự lập sớm. Dẫu vậy, vài lần ngồi lại trò chuyện thẳng thắn sẽ giúp hai bên hiểu nhau hơn nhiều năm im lặng."
    },
    huynh_de: {
      sang: "Thiên Cơ vốn là sao chủ về anh em, nên khi sáng ở cung Huynh Đệ, anh chị em của bạn thường thông minh, lanh lợi, biết giúp nhau bằng lời khuyên và các mối quan hệ. Mỗi người có thể đi một hướng nhưng vẫn giữ liên lạc. Đây là nguồn trợ lực đáng quý của bạn.",
      ham: "Khi **Thiên Cơ** hãm ở cung Huynh Đệ, anh chị em dễ sống xa nhau, ít khi đồng lòng, hoặc có người hay tính thiệt hơn. Số anh em có thể ít, tình cảm có lúc nhạt. Dẫu vậy, đừng để chuyện tiền bạc chen vào giữa; giữ ranh giới rõ ràng chính là cách giữ tình."
    },
    tu_tuc: {
      sang: "Con cái của bạn thường thông minh, hiếu học, nhanh nhẹn, có thể theo những ngành cần trí óc hoặc kỹ thuật. **Thiên Cơ** sáng ở cung Tử Tức cho thấy bạn hợp với cách dạy con bằng trò chuyện và đặt câu hỏi. Hãy nuôi trí tò mò của con thay vì ép chúng vào một khuôn.",
      ham: "Con cái lanh lợi nhưng hiếu động, khó ngồi yên, dễ đổi sở thích. Khi **Thiên Cơ** hãm ở cung Tử Tức, việc nuôi dạy cần nhiều kiên nhẫn, có thể có con muộn hoặc con sống xa. Dẫu vậy, nếu bạn cho chúng một khung nề nếp rõ và nhiều cơ hội thử, chúng sẽ tìm được hướng đi riêng."
    },
    dien_trach: {
      sang: "**Thiên Cơ** sáng ở cung Điền Trạch cho thấy bạn có khả năng tự tạo dựng nhà cửa, thường đổi chỗ ở vài lần rồi mới ổn định. Bạn thích nhà có cây xanh, bố trí thông minh, tiện dụng. Mua bán nhà đất hợp với bạn khi có tính toán kỹ lưỡng.",
      ham: "Khi **Thiên Cơ** hãm ở cung Điền Trạch, chuyện nhà cửa dễ biến động: hay dọn nhà, thuê nhà lâu, hoặc mua rồi lại bán. Tài sản đất đai khó giữ nếu thiếu kế hoạch. Dẫu vậy, mỗi lần đổi chỗ đều có thể là một bước tốt hơn nếu bạn chọn kỹ và giấy tờ rõ ràng."
    },
    no_boc: {
      sang: "**Thiên Cơ** sáng ở cung Nô Bộc cho thấy đồng nghiệp và người dưới quyền của bạn thường lanh lợi, có chuyên môn, biết góp ý hay. Bạn dễ có những người bạn giỏi giúp mình bằng ý tưởng. Hãy tạo khoảng trống để họ đề xuất, vì đó là nguồn lực quý.",
      ham: "Khi **Thiên Cơ** hãm ở cung Nô Bộc, những người quanh bạn trong công việc dễ thay đổi, đến rồi đi, hoặc có người khéo nói mà tính toán riêng. Bạn nên dè dặt khi chia sẻ những ý tưởng chưa được bảo vệ. Giao việc rõ ràng và kiểm tra định kỳ sẽ giữ được trật tự."
    },
    thien_di: {
      sang: "Ra ngoài, bạn được nhìn nhận là người thông minh, nhiều ý tưởng, ăn nói khéo. **Thiên Cơ** sáng ở cung Thiên Di báo hiệu đi xa dễ gặp cơ hội, hợp với công việc di chuyển, giao lưu, học tập ở nơi khác. Mỗi chuyến đi thường mang về cho bạn thêm một ý tưởng mới.",
      ham: "Khi **Thiên Cơ** hãm ở cung Thiên Di, bạn hay phải đi lại, đổi môi trường, có lúc vất vả trên đường. Ở bên ngoài, bạn dễ bị hiểu lầm là người khôn khéo quá mức. Hãy giữ chữ tín bằng những việc cụ thể, và cẩn trọng khi lái xe hay di chuyển lúc đang mệt."
    },

    dai_van: {
      sang: "Có những chặng đời giống như bước vào một thành phố mới, con đường nào cũng mở ra một khả năng. Khi đại vận đi vào cung {cung} có **Thiên Cơ** sáng, mười năm này nghiêng về học hỏi, đổi mới, chuyển hướng có tính toán: đổi nghề, học thêm, mở dự án, hoặc lên vai chuyên gia. Trí óc của bạn được dùng nhiều và được trả công xứng đáng hơn. Tuy vậy, chặng này nhiều lựa chọn đến mức dễ dàn trải. Hãy chọn một hướng chính ở những năm đầu, dùng những năm giữa để đào sâu và tạo thành tích, rồi để những năm cuối kết lại thành một tay nghề hay một sản phẩm có tên.",
      ham: "Có những chặng đời như con đường nhiều ngã ba, ngã nào cũng bắt mình dừng lại suy tính. Khi đại vận đi vào cung {cung} có **Thiên Cơ** hãm, mười năm này dễ có nhiều đổi thay ngoài ý muốn: đổi chỗ làm, dọn nhà, kế hoạch phải làm lại, tâm trí hay bồn chồn. Dẫu vậy, đây cũng là chặng rèn khả năng thích nghi, và những gì học được lúc chật vật sẽ thành vốn quý về sau. Hãy giữ một trục cố định giữa mọi đổi thay, như một nghề, một thói quen sức khỏe hay một mối quan hệ tin cậy; chăm giấc ngủ, và tránh quyết định lớn khi đang lo âu."
    },

    luu_nien: "Năm tiểu hạn đi qua cung {cung}, nơi Thiên Cơ tọa thủ, thường là năm của đổi thay và tính toán: có việc mới, có kế hoạch phải điều chỉnh, có những cuộc gặp mở ra ý tưởng. Đây là năm hợp để học một kỹ năng, sửa một quy trình hoặc chuyển hướng nhỏ. Tuy vậy, nếu sao hãm hoặc gặp sát tinh, năm đó dễ lo nghĩ, đi lại nhiều, va chạm nhỏ ở tay chân. Hãy chốt kế hoạch sớm và đừng đổi ý giữa chừng.",

    moc: {
      menh: "Đầu óc bạn luôn đi trước bước chân một nhịp; cái khó không phải là nghĩ ra, mà là dừng nghĩ để bắt tay làm.",
      quan: "Bạn không hợp một chỗ ngồi đứng yên, bạn hợp một bài toán vẫn còn chỗ để cải tiến.",
      tai: "Tiền của bạn chảy theo những ý tưởng nhỏ được làm đến nơi, không theo những phi vụ lớn bỏ dở nửa chừng.",
      phu_the: "Bạn cần một người đủ lanh để theo kịp câu chuyện, và đủ điềm để kéo bạn ra khỏi vòng lo nghĩ.",
      tat_ach: "Gan, mật và hệ thần kinh là nơi gánh phần lo nghĩ mà bạn chưa kịp nói thành lời.",
      dai_van: "Mười năm này đổi nhiều hơn giữ; được hay mất tùy bạn có chọn được một hướng để bám hay không."
    }
  };

  /* ======================================================================
   * CẶP CHÍNH TINH ĐỒNG CUNG (key theo thứ tự SPEC §3, nối bằng "+")
   * ==================================================================== */
  ND.capChinhTinh["tu_vi+thien_phu"] = {
    ten: "Tử Phủ",
    y: "Hai sao lớn cùng ngồi một cung: Tử Vi là vua, Thiên Phủ là kho, một bên giữ quyền, một bên giữ của. Bộ **Tử Phủ** chỉ đồng cung ở Dần và Thân, nơi cả hai đều sáng, nên được xem là thế vững bậc nhất. Người có cách này đôn hậu, đứng đắn, biết lo xa, vừa giỏi điều hành vừa giỏi tích lũy. Tuy vậy, khi quyền và của ở cùng một chỗ, thứ dễ mất nhất lại là sự linh hoạt: bạn ngại đổi thay, chọn giữ hơn chọn mở. Thế đôi này cần thêm Tả Phù, Hữu Bật hay Lộc Tồn mới thật sự nở; gặp Địa Không, Địa Kiếp hoặc Tuần, Triệt thì kho dễ hở, ngôi dễ lung lay.",
    menh: "Nhìn bề ngoài, bạn là người điềm đạm, chắc chắn, ít khi để ai thấy mình bối rối. **Tử Phủ** thủ Mệnh cho bạn tầm nhìn dài, óc tổ chức và sự cẩn trọng với tiền bạc, nên dễ được giao giữ việc lớn. Bạn coi trọng nề nếp, danh dự và sự an toàn của gia đình. Dẫu vậy, sự vững chãi cũng khiến bạn chậm thích nghi khi thời thế đổi nhanh, hơi dè dặt với cái mới. Hãy tự thử một điều mới mỗi năm, để kho của mình không chỉ đầy mà còn được làm mới.",
    quan: "Hợp với vai điều hành, quản lý tài chính, hành chính công hoặc đứng đầu một tổ chức ổn định; thăng tiến đều, ít đột phá nhưng hiếm khi đổ.",
    tai: "Tiền vào đều và giữ được lâu, tài sản dày dần theo tuổi; chỉ cần đừng để sự thận trọng biến thành bỏ lỡ cơ hội.",
    phu_the: "Bạn đời thường đàng hoàng, có gia giáo, nhưng cả hai đều quen làm chủ, nên cần chia rõ vùng quyết định trong nhà."
  };

  ND.capChinhTinh["tu_vi+thien_tuong"] = {
    ten: "Tử Tướng",
    y: "Một người giữ ngôi, một người giữ ấn: Tử Vi mang uy quyền, Thiên Tướng mang danh nghĩa chính thức và tinh thần công bằng. Bộ **Tử Tướng** đồng cung ở Thìn và Tuất, hai cung xưa gọi là Thiên La, Địa Võng, nên cái tài thường phải qua một thời bị bó buộc mới tỏa ra được. Người có cách này trọng lẽ phải, thích bênh vực, làm việc có quy củ. Cung đối diện luôn có Phá Quân chiếu về, nên đời sống hay chịu áp lực phải đổi mới. Tuy vậy, chính áp lực đó giữ cho uy của bạn không đóng băng. Gặp Tuần, Triệt hay Kình Dương, ấn dễ bị lấm, cần cẩn trọng với giấy tờ, chữ ký.",
    menh: "Bạn có phong thái của người được tin giao con dấu: đứng đắn, chu đáo, giữ phép tắc, và sẵn lòng lên tiếng khi thấy điều bất công. **Tử Tướng** thủ Mệnh cho bạn khả năng làm cầu nối giữa người trên và người dưới, được cả hai phía nể. Tuổi trẻ dễ thấy mình bị trói giữa nhiều ràng buộc, nhưng càng về sau đường càng mở. Dẫu vậy, bạn hay ôm việc bênh người mà quên giữ sức cho mình. Hãy chọn trận để đứng ra, đừng nhận hết mọi cuộc.",
    quan: "Hợp với hành chính, pháp chế, quản lý nhân sự, thanh tra, những vai cần chữ ký và sự công tâm; con đường thường chậm ở đầu rồi vững dần.",
    tai: "Tiền đến qua chức vụ và uy tín, đều mà không ồ ạt; nên cẩn trọng khi đứng ra bảo lãnh hay ký thay người khác.",
    phu_the: "Bạn đời thường chu đáo, ưa nhìn, biết vun vén; hai người hợp khi cùng giữ chữ tín và không để người ngoài xen vào chuyện nhà."
  };

  ND.capChinhTinh["tu_vi+that_sat"] = {
    ten: "Tử Sát",
    y: "Một vị vua cầm gươm: Tử Vi mang uy, Thất Sát mang khí quyết liệt của vị tướng ngoài trận. Bộ **Tử Sát** đồng cung ở Tỵ và Hợi, và sách xưa nói Tử Vi có thể “hóa sát vi quyền”, tức là biến sát khí dữ dằn của Thất Sát thành quyền lực có kỷ luật. Người có cách này chí lớn, hành động nhanh, dám nhận việc khó. Cung đối diện có Thiên Phủ chiếu về như một kho hậu phương, nên càng xông pha càng có chỗ lùi. Tuy vậy, bộ sao này mạnh nhưng cứng, đời dễ có những khúc quanh gắt. Gặp Kình Dương, Đà La hay Hỏa Tinh, cần tiết chế nóng nảy để khỏi tự gây tổn thương.",
    menh: "Bạn là người không thích chờ: thấy việc là muốn làm, thấy đường là muốn đi trước. **Tử Sát** thủ Mệnh cho bạn uy lực tự nhiên, khả năng quyết khi người khác còn chần chừ, và sức chịu áp lực rất cao. Tuổi trẻ thường vất vả, phải tự mở đường, nhưng càng va chạm càng vững. Dẫu vậy, sự quyết đoán dễ thành độc đoán, và bạn ít khi chịu nhận mình mệt. Hãy học cách lắng nghe trước khi ra lệnh, và coi việc nghỉ ngơi là một phần của kế hoạch.",
    quan: "Hợp với vai đứng đầu, mở thị trường mới, xử lý khủng hoảng, lực lượng vũ trang hay kỹ thuật nặng; sự nghiệp đi theo những bước nhảy lớn.",
    tai: "Tiền đến theo đợt, sau những lần dám làm; nên tách riêng phần dự trữ để những lần thử sai không chạm vào nền.",
    phu_the: "Bạn đời thường có cá tính mạnh hoặc gắn bó với bạn sau nhiều thăng trầm; nên cưới khi cả hai đã đủ chín để biết nhường nhau."
  };

  ND.capChinhTinh["tu_vi+pha_quan"] = {
    ten: "Tử Phá",
    y: "Một vị vua muốn cải cách: Tử Vi giữ ngôi, Phá Quân mang sức phá cũ dựng mới. Bộ **Tử Phá** đồng cung ở Sửu và Mùi, cung đối diện có Thiên Tướng chiếu về như người giữ ấn nhắc chuyện luật lệ. Người có cách này nhiều tham vọng, không chịu sống theo khuôn cũ, dám gây dựng lại từ đổ nát. Tử Vi phần nào thu phục tính hao tán của Phá Quân, biến nó thành năng lực cải tổ. Tuy vậy, thế đôi này hay đi kèm biến động: đổi nghề, đổi chỗ, đập đi làm lại nhiều lần. Có Tả Phù, Hữu Bật, Hóa Quyền, Hóa Lộc thì phá để dựng; gặp nhiều sát tinh thì dễ phá mà chưa kịp dựng.",
    menh: "Bạn có cái nhìn của người cải tổ: thấy chỗ nào cũ kỹ là muốn làm lại, thấy luật nào vô lý là muốn đổi. **Tử Phá** thủ Mệnh cho bạn ý chí mạnh, sự can đảm khi bắt đầu từ con số không, và sức hút với những người cũng muốn thay đổi. Đường bạn đi ít khi thẳng, nhưng mỗi khúc quanh đều để lại dấu ấn. Dẫu vậy, bạn dễ nôn nóng, dễ đập bỏ cả những thứ còn dùng được. Trước mỗi lần làm lại, hãy liệt kê những gì nên giữ.",
    quan: "Hợp với khởi nghiệp, tái cấu trúc doanh nghiệp, kỹ thuật xây dựng, kinh doanh nhiều biến động; sự nghiệp đi qua vài lần làm lại rồi mới đứng vững.",
    tai: "Tiền vào mạnh mà ra cũng mạnh, dễ dồn vốn vào việc mới; nên giữ một phần tài sản cố định không bao giờ động đến.",
    phu_the: "Tình cảm dễ có sóng gió hoặc cưới muộn; hợp với người bạn đời kiên nhẫn, biết giữ nhịp những lúc bạn muốn thay đổi mọi thứ."
  };

  ND.capChinhTinh["tu_vi+tham_lang"] = {
    ten: "Tử Tham",
    y: "Một vị vua giữa vườn hoa: Tử Vi mang phong thái, Tham Lang mang ham muốn sống, sự khéo léo, sức quyến rũ. Bộ **Tử Tham** đồng cung ở Mão và Dậu, sách xưa gọi là thế “đào hoa phạm chủ”, nghĩa là sức hút và dục vọng của Tham Lang dễ lấn át sự đoan chính của Tử Vi. Người có cách này đa tài, giao thiệp rộng, có duyên với nghệ thuật và hưởng thụ. Tuy vậy, khi ham muốn chưa có chỗ đặt, sức dễ tản vào nhiều cuộc vui. Điều ít ai thấy là bộ sao này cũng có duyên với triết lý, tôn giáo, tu dưỡng, nhất là khi gặp Địa Không, Địa Kiếp hay Hoa Cái: cái ham được chuyển thành cái tìm.",
    menh: "Bạn có duyên với người: nói chuyện cuốn hút, biết làm đẹp không gian và cuộc vui quanh mình, học nhiều thứ một lúc mà thứ gì cũng có chút khéo. **Tử Tham** thủ Mệnh cho bạn tài giao tế và sức sống dồi dào. Dẫu vậy, bạn dễ bị cám dỗ bởi những thứ làm mình vui ngay, và khó nói không trước lời mời. Trung niên thường là lúc bạn quay về tìm chiều sâu. Hãy chọn một nghề cho phép bạn dùng sức hút của mình một cách có kỷ luật.",
    quan: "Hợp với nghề giao tế, giải trí, ẩm thực, thời trang, làm đẹp, kinh doanh hàng cao cấp, hoặc giảng dạy về văn hóa, tâm linh.",
    tai: "Tiền đến nhờ quan hệ và tài khéo, nhưng cũng dễ ra cho hưởng thụ; nên đặt một ngân sách riêng cho những cuộc vui.",
    phu_the: "Đường tình nhiều duyên, dễ có người để ý; hôn nhân bền khi bạn chủ động giữ ranh giới rõ với những mối quan hệ bên ngoài."
  };

})(typeof window !== "undefined" ? window : globalThis);
