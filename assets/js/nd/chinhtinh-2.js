/* Thiên Bàn — nội dung chính tinh (ND-CT2)
 * Sao: Thái Dương (thai_duong), Vũ Khúc (vu_khuc)
 * Cặp: thai_duong+thai_am, thai_duong+cu_mon, thai_duong+thien_luong, vu_khuc+thien_phu
 * Toàn bộ câu chữ tự viết theo docs/STYLE.md. Cấu trúc theo docs/SPEC.md §6.1.
 */
(function (g) {
  "use strict";
  var ND = g.ND = g.ND || {};
  ND.chinhTinh = ND.chinhTinh || {};
  ND.capChinhTinh = ND.capChinhTinh || {};

  /* ================================================================
   * THÁI DƯƠNG — Hỏa — mặt trời, quang minh, người cha, nam giới
   * ================================================================ */
  ND.chinhTinh.thai_duong = {
    ten: "Thái Dương",
    hanh: "Hỏa",
    bieuTuong: "mặt trời giữa trưa, ngọn đèn treo trước hiên nhà",
    tuKhoa: ["quang minh", "cho đi", "danh tiếng", "người cha", "lan tỏa"],

    nghia: "Hãy nghĩ tới vệt nắng sớm rọi qua khe cửa: nó không chọn soi ai, cứ có mặt là cả căn phòng sáng lên. Trong Tử Vi, **Thái Dương** vốn là mặt trời của lá số, thuộc hành Hỏa, chủ về sự quang minh, lòng hào sảng và danh tiếng. Sao này còn tượng trưng cho người cha, người chồng, con trai và nói rộng ra là những người nam giới quanh bạn. Thái Dương ưa được sáng: an ở các cung ban ngày thì rực rỡ, rơi vào vùng cung ban đêm thì phải tự thắp lửa mà đi. Tuy vậy, mặt trời nào cũng có lúc gắt, nên điều quan trọng không phải là sáng thật nhiều, mà là sáng đúng chỗ và biết giữ lửa cho riêng mình.",

    menh_uu: {
      sang: "Có những người bước vào một cuộc họp đang bế tắc, nói vài câu thẳng thắn là không khí thông ra ngay. Khi **Thái Dương** đứng ở thế {sang} nơi cung Mệnh, điểm sáng lớn nhất của bạn là sự minh bạch: nghĩ gì nói nấy, làm gì cũng muốn rõ ràng trước mặt mọi người. Bạn có lòng tốt chủ động, thấy ai lúng túng là xắn tay vào trước cả khi được nhờ. Người ta tin bạn vì bạn không giấu bài. Năng lượng của bạn dễ lan sang người đứng cạnh, nên ở đâu có bạn thì ở đó có người dám đứng mũi chịu sào. Hãy dùng ưu thế này cho những việc cần một người đứng ra công khai nhận phần.",
      ham: "Mặt trời lúc chiều tà vẫn là mặt trời, chỉ là ánh sáng phải đi xa hơn mới tới nơi. **Thái Dương** hãm địa thủ Mệnh cho bạn một tấm lòng tốt không hề kém ai, nhưng là thứ tốt bền bỉ, lặng lẽ hơn là rực rỡ. Bạn thường âm thầm gánh việc, chịu khó hơn chịu nói, và hiểu rõ cảm giác phải tự thắp đèn cho mình. Chính vì từng đi qua chỗ tối, bạn nhạy với nỗi khó của người khác và giúp họ đúng chỗ, không phô trương. Sức chịu đựng là ưu điểm đáng kể nhất: những gì bạn có được đều do tay mình làm ra. Điểm sáng của bạn thường lộ ra muộn, khi người ta nhìn lại cả chặng đường."
    },

    menh_khuat: {
      sang: "Ngọn đèn sáng quá đôi khi làm người ngồi gần chói mắt. Mặt trái của **Thái Dương** sáng là cái tôi lớn đi kèm lòng tốt: bạn dễ cho rằng cách của mình là cách đúng, và giúp người theo kiểu mình nghĩ họ cần chứ chưa chắc là điều họ muốn. Bạn ghét bị nghi ngờ, nên khi bị phản bác công khai thì phản ứng nhanh, giọng dễ cao. Bạn cũng hay ôm việc thiên hạ, nhận lời trước rồi mới tính sức. Tuy vậy, đây là phần sửa được: tập hỏi “bạn đang cần gì” trước khi đưa tay, tập để người khác tỏa sáng ở chỗ của họ. Mặt trời không cần chiếu vào mọi ngóc ngách mới chứng minh được mình là mặt trời.",
      ham: "Người quen lo cho người khác thường quên rằng mình cũng cần được lo. Với **Thái Dương** hãm địa, góc khuất lớn nhất là thói tự gồng: bạn làm nhiều mà ít được ghi nhận, rồi đâm ra chạnh lòng, lại không chịu nói ra. Bạn dễ để danh dự lấn át thực tế, cố giữ thể diện ở những chỗ đáng lẽ nên lùi. Đôi khi bạn sốt sắng hứa hẹn để bù cho cảm giác mình chưa đủ sáng, rồi chịu thiệt vì chính lời hứa đó. Dẫu vậy, góc khuất này không phải định sẵn: khi bạn thôi đo giá trị bản thân bằng lời khen của người ngoài, phần lửa còn lại sẽ dành được cho những việc thật sự đáng làm."
    },

    nang_khieu: {
      sang: "Có người nói một câu ai cũng nhớ, có người giải thích ba lần vẫn chẳng ai hiểu. Bạn thuộc nhóm thứ nhất. **Thái Dương** sáng cho bạn năng khiếu truyền đạt và dẫn dắt: biến điều phức tạp thành điều ai cũng nắm được, đứng trước đám đông mà không run. Bạn cũng có khiếu tổ chức việc chung, gom người về một mối. Những vai cần lên tiếng, trình bày, đại diện cho tập thể là chỗ năng khiếu này được dùng trọn vẹn nhất.",
      ham: "Có những tài năng không cần sân khấu mà vẫn đủ sức nuôi người. **Thái Dương** hãm cho bạn khiếu quan sát và khiếu thấu hiểu: bạn nhìn ra chỗ người khác đang vướng, biết nói câu vừa đủ để họ đứng dậy. Bạn hợp với việc kèm cặp, hướng dẫn từng người hơn là diễn thuyết trước đám đông. Tuy vậy, năng khiếu này chỉ lộ ra khi bạn chịu để người ta thấy, nên đừng giấu nó quá lâu sau lưng người khác."
    },

    chi_huong: {
      sang: "Điều bạn thật sự muốn không phải là nhiều tiền nhất, mà là được người ta nhìn nhận mình đã làm được việc có ích. **Thái Dương** sáng hướng bạn tới một cái tên sạch sẽ và một vai trò có tiếng nói: dạy được người, dựng được việc, để lại dấu chân rõ ràng. Bạn muốn sống công khai, không phải che giấu điều gì. Tuy vậy, hãy phân biệt mong muốn được ghi nhận với nhu cầu được vỗ tay, vì cái thứ hai không bao giờ thấy đủ.",
      ham: "Sâu bên trong, bạn mong được thấy, được hiểu đúng công sức của mình mà không phải tự kể. **Thái Dương** hãm khiến khát vọng này lặng lẽ nhưng dai dẳng: bạn muốn có một chỗ đứng vững, một mái nhà yên, một người tin mình vô điều kiện. Bạn không cần đèn sân khấu, chỉ cần ánh sáng đủ ấm. Dẫu vậy, đừng chờ người khác soi rọi; tự viết ra giấy mình muốn gì là bước đầu tiên để đi tới."
    },

    ngoai_hinh: {
      sang: "Người có **Thái Dương** sáng thủ Mệnh thường có khuôn mặt đầy đặn, trán rộng, nước da sáng hoặc hồng hào, ánh mắt có thần. Dáng đi thẳng, cử chỉ dứt khoát, giọng nói rõ và ấm. Ở chỗ đông người, bạn dễ là người được nhìn thấy trước dù không hề cố gây chú ý.",
      ham: "Với **Thái Dương** hãm, dáng người thường gọn hoặc hơi gầy, nét mặt hiền nhưng phảng phất vẻ mệt, nước da kém tươi mỗi khi thiếu ngủ. Đôi mắt là chỗ cần để ý vì dễ mỏi, dễ khô. Bạn có nét duyên chậm, càng tiếp xúc lâu người ta càng thấy ấm."
    },

    cam_xuc: {
      sang: "Lửa mạnh thì bốc nhanh mà cũng tắt nhanh. Khi bị áp lực, người có **Thái Dương** sáng thường phản ứng ra bên ngoài: nói to, làm nhanh, muốn giải quyết ngay cho xong. Cơn nóng qua đi khá nhanh và bạn ít để bụng. Tuy vậy, những lời nói lúc nóng dễ khiến người khác nhớ lâu hơn bạn tưởng. Khi thấy mặt nóng, tim đập nhanh, hãy cho mình mười phút đi bộ trước khi trả lời bất cứ ai.",
      ham: "Khi mệt, bạn không bùng lên mà tắt dần: ít nói, rút về, làm việc như một cỗ máy. **Thái Dương** hãm khiến cảm xúc dồn vào trong, dễ chuyển thành đau đầu, nặng ngực, mỏi mắt hay khó ngủ. Bạn hay tự trách vì chưa làm đủ cho người khác. Dẫu vậy, nỗi buồn của bạn tan rất nhanh khi được ra nắng, được nói chuyện với một người tin cậy. Đừng đợi tới lúc kiệt sức mới cho phép mình nghỉ."
    },

    than_cu: "Khi **Thái Dương** đóng ở cung Thân (nơi nửa đời sau dồn sức), con đường về sau của bạn nghiêng về việc gây dựng tiếng nói và vị thế. Càng lớn tuổi, bạn càng có xu hướng nhận phần trách nhiệm chung: gánh cho gia đình, đứng đầu một nhóm, làm chỗ dựa cho người trẻ. Nếu sao sáng, danh và việc đi cùng nhau; nếu sao tối, bạn phải bền hơn mới thấy quả. Tuy vậy, chặng này cũng đòi bạn học cách nghỉ, vì mặt trời cũng cần có đêm.",

    quan: {
      sang: "Có những người đi làm như đi thắp đèn: chỗ nào họ đi qua, việc ở chỗ đó rõ ràng hơn. **Thái Dương** sáng ở cung Quan Lộc (cung về công việc và cách bạn chịu áp lực nghề) là một trong những dấu hiệu đẹp của đường công danh. Bạn hợp với môi trường có cấu trúc rõ, có tầng bậc, nơi đóng góp được nhìn thấy và ghi nhận công khai. Bạn có xu hướng lên vị trí đại diện, quản lý hoặc làm người phát ngôn của tập thể. Tuy vậy, sao càng sáng thì càng dễ ôm đồm; người hợp với bạn nhất là một cấp phó kỹ tính lo phần chi tiết. Hãy chọn nơi có lộ trình thăng tiến minh bạch thay vì nơi chỉ trả lương cao.",
      ham: "Có những người làm việc rất giỏi nhưng luôn đứng ở rìa ánh đèn. **Thái Dương** hãm ở cung Quan Lộc cho thấy đường nghề của bạn nhiều công sức hơn danh tiếng: bạn hay làm phần khó, phần nền, rồi người khác đứng ra nhận. Bạn dễ đổi việc vì bất mãn với cấp trên, hoặc thăng tiến chậm hơn năng lực thật. Dẫu vậy, sao hãm không có nghĩa là nghề kém, mà là bạn cần chủ động hơn trong việc ghi dấu: lưu lại thành quả, lên tiếng đúng lúc, chọn người dẫn đường có tâm. Nghề chuyên môn sâu, làm lâu năm, có chứng chỉ rõ ràng thường hợp với bạn hơn những chỗ chỉ sống bằng quan hệ."
    },

    phong_cach_lam: {
      sang: "Bạn làm việc theo kiểu mở cửa: muốn mọi người cùng biết mục tiêu, cùng thấy tiến độ. **Thái Dương** sáng giúp bạn lôi cuốn người khác bằng nhiệt tình, nhận việc khó về mình trước. Bạn hợp với họp ngắn, quyết nhanh, nói thẳng. Tuy vậy, bạn dễ bỏ qua chi tiết nhỏ và dễ nhận quá sức. Cách giữ: mỗi tuần chỉ nhận thêm một việc mới, và luôn có người soát lại phần số liệu.",
      ham: "Bạn làm việc bền và kỹ, thường xong trước hạn nhưng ít khi kể công. **Thái Dương** hãm khiến bạn quen gánh phần nền và ngại đòi hỏi. Bạn làm tốt nhất khi có quy trình rõ và một người tin tưởng giao việc cho mình. Dẫu vậy, nếu cứ im lặng mãi, người ta sẽ quên rằng phần việc đó là của bạn. Hãy tập báo cáo kết quả bằng con số, đều đặn, không chờ ai hỏi."
    },

    lam_chu: "Với **Thái Dương**, câu hỏi làm thuê hay làm chủ nằm ở chỗ bạn có được đứng ở vị trí dẫn dắt hay không. Sao sáng hợp làm chủ hoặc làm quản lý cấp cao, nhất là những mô hình cần uy tín cá nhân như trường học, phòng khám, văn phòng tư vấn. Sao hãm nên đi đường làm thuê ở vị trí chuyên môn vững trước, góp vốn sau, tránh tự mở cơ sở chỉ vì muốn được làm sếp. Dù ở đâu, bạn vẫn cần một người giữ sổ sách giỏi hơn mình.",

    nghe_hop: [
      "giáo viên trung học",
      "giảng viên đại học",
      "biên tập viên thời sự",
      "người dẫn chương trình truyền hình",
      "chuyên viên quan hệ công chúng",
      "cán bộ hành chính công",
      "chuyên viên đối ngoại",
      "luật sư tranh tụng",
      "kỹ sư điện lực",
      "kỹ sư năng lượng mặt trời",
      "quản lý chi nhánh",
      "điều phối dự án cộng đồng"
    ],
    nghe_tranh: [
      "làm ca đêm triền miên",
      "nhập liệu lặp lại một mình",
      "môi giới ăn chênh lệch thiếu minh bạch",
      "giữ kho khép kín ít người qua lại",
      "việc hậu trường không bao giờ được ghi tên"
    ],

    tai: {
      sang: "Có những người kiếm tiền như mặt trời làm ấm đất: không ồn ào, nhưng ai cũng thấy. **Thái Dương** sáng ở cung Tài Bạch (cung về dòng tiền và cách bạn giữ của) cho thấy tiền thường đến từ danh tiếng và vị trí: lương cao nhờ chức vụ, thu nhập nhờ uy tín, khách tìm đến vì tên tuổi. Bạn kiếm tiền khá đàng hoàng, ít đi đường tắt. Tuy vậy, Thái Dương là sao của sự cho đi: tiền đến nhanh thì cũng ra nhanh, vì bạn hào phóng với gia đình, bạn bè, và thích chi cho thể diện. Hãy tách riêng một tài khoản mà bạn không cho phép mình dùng để giúp ai, kể cả người thân.",
      ham: "Có những đồng tiền phải đi qua nhiều nắng gió mới về tới túi. **Thái Dương** hãm ở cung Tài Bạch thường cho thấy tiền đến bằng công sức nhiều hơn bằng danh tiếng: làm thêm giờ, nhận việc ngoài, thu nhập lên xuống theo mùa. Bạn dễ hao tiền vì nể nang, vì cho mượn mà không đòi, hoặc vì muốn giữ thể diện trước người khác. Dẫu vậy, sao hãm thường dạy bạn biết quý đồng tiền sớm hơn người. Nếu có kỷ luật, chặng sau của đời bạn về tài chính sẽ vững hơn chặng đầu. Nguyên tắc nên giữ: không cho vay quá số tiền mình sẵn sàng mất."
    },

    tien_vao: {
      sang: "Tiền của bạn thường bước vào qua cửa chính: lương, thưởng, phụ cấp chức vụ, phí chuyên môn, những khoản gắn với tên tuổi. **Thái Dương** sáng khiến người khác dễ tin bạn, nên càng được biết đến thì thu nhập càng tăng. Bạn cũng có thể có thêm nguồn từ dạy học, nói chuyện, viết lách. Tuy vậy, đừng để toàn bộ thu nhập dựa vào một vị trí duy nhất; hãy dựng thêm một mạch nhỏ độc lập bên cạnh.",
      ham: "Tiền của bạn thường đến qua cửa phụ: việc làm thêm, hợp đồng ngắn hạn, những khoản phải chạy mới có. **Thái Dương** hãm khiến thu nhập ít khi đến đúng lúc mình cần, nhưng cộng dồn lại thì không hề ít. Bạn hợp với nghề có tay nghề rõ để không phải phụ thuộc vào ai. Dẫu vậy, hãy đổi dần từ kiểu kiếm tiền bằng sức sang kiếm tiền bằng chuyên môn, vì sức người có hạn."
    },

    tien_ra: {
      sang: "Cửa ra lớn nhất của bạn là lòng hào phóng. **Thái Dương** sáng khiến bạn thích bao, thích tặng, thích lo cho gia đình chu đáo hơn khả năng. Bạn cũng dễ chi cho thể diện: xe cộ, đồ dùng, những buổi tiệc mời người. Tuy vậy, không vì thế mà bạn phải sống keo kiệt; chỉ cần đặt một hạn mức cho mục “cho đi” mỗi tháng, hết là thôi. Cho có giới hạn thì mới cho được lâu.",
      ham: "Tiền của bạn hay rời đi qua những khe nhỏ khó thấy: cho mượn không ghi, giúp người rồi ngại đòi, chi tiêu vì sợ người ta nghĩ mình kém. **Thái Dương** hãm còn nhắc tới khoản chi cho sức khỏe, nhất là mắt và đầu, nếu bạn làm việc quá sức. Dẫu vậy, những khe này bịt được bằng thói quen đơn giản: ghi lại mọi khoản cho mượn, và tự hẹn một ngày để đòi."
    },

    mao_hiem: "**Thái Dương** không phải sao của canh bạc. Sao này mạnh ở nơi sáng sủa, có luật chơi rõ, có người nhìn thấy. Bạn hợp với kiểu mạo hiểm có tính toán: mở rộng việc mình đã giỏi, đầu tư vào chuyên môn, góp vốn với người mình biết rõ. Tuy vậy, những thứ mập mờ, hứa lãi nhanh, nghe qua lời rủ rê là chỗ bạn dễ thua vì cả tin. Quy tắc gọn: không hiểu thì không bỏ tiền, chưa thấy sổ sách thì chưa ký.",

    phu_the: {
      sang: "Hình dung một người mà khi bạn kể chuyện xong, họ liền hỏi “vậy giờ mình làm gì”. **Thái Dương** sáng ở cung Phu Thê (cung về người bạn đời và cách hai người sống cùng nhau) thường vẽ ra một người bạn đời đàng hoàng, thẳng tính, có chỗ đứng trong xã hội, hay lo việc chung. Với nữ mệnh, đây thường là dấu hiệu chồng có công danh; với nam mệnh, người vợ thường năng động, có tiếng nói. Tuy vậy, hai người cùng muốn được sáng thì dễ tranh phần quyết. Mối quan hệ bền khi bạn để họ giữ vai dẫn ở việc họ giỏi, và họ cũng nhường bạn ở việc bạn giỏi.",
      ham: "Có những người bạn đời không ồn ào, nhưng luôn có mặt khi bạn cần. **Thái Dương** hãm ở cung Phu Thê thường cho thấy người bạn đời chịu khó, giàu trách nhiệm, nhưng hay bận rộn hoặc phải gánh nhiều việc bên ngoài, ít thời gian dành cho hai người. Có xu hướng gặp nhau muộn, hoặc trải qua một hai lần lỡ hẹn trước khi yên bề. Dẫu vậy, sao hãm không có nghĩa là duyên mỏng; chỉ là ngọn lửa cần người giữ. Những bữa cơm chung, những buổi trò chuyện không điện thoại, một chuyến đi ngắn mỗi năm là cách giữ ấm hiệu quả hơn mọi lời hứa lớn."
    },

    trong_tinh_cam: "Trong tình yêu, bạn là người cho trước: chủ động hỏi han, lo từ chuyện ăn đến chuyện đi, muốn người kia không phải thiếu gì. **Thái Dương** khiến bạn yêu một cách công khai, ghét mập mờ, không thích giấu chuyện. Tuy vậy, bạn dễ nhầm việc chăm sóc với việc quyết thay, và dễ tự ái khi lòng tốt không được đáp lại. Mối quan hệ của bạn êm hơn nhiều khi bạn học cách hỏi trước, nhận lại, và để người kia có chỗ chăm lo cho bạn.",

    hon_nhan_thu_thach: {
      sang: "Thử thách của bạn trong hôn nhân thường không đến từ thiếu tình, mà từ thừa việc. **Thái Dương** sáng khiến bạn dồn sức cho sự nghiệp, cho đại gia đình, cho bạn bè, rồi người ở nhà thành người cuối hàng. Cái tôi cũng là điểm vướng: hai người cãi nhau ít khi vì chuyện lớn, mà vì ai phải nhường trước. Hãy giữ một nguyên tắc: chuyện trong nhà nói trong nhà, và đừng bao giờ thắng nhau trước mặt người ngoài.",
      ham: "Thử thách lớn nhất là khoảng cách: xa nhau vì công việc, vì lịch làm lệch giờ, hoặc vì mỗi người tự gánh mà không nói. **Thái Dương** hãm còn khiến bạn hay so người bạn đời với hình mẫu người cha hay người mẹ trong ký ức. Dẫu vậy, điều này hoàn toàn gỡ được bằng sự rõ ràng: nói thẳng mình cần gì, chia việc nhà thành bảng, đặt một khung giờ cố định chỉ dành cho hai người."
    },

    tat_ach: {
      sang: "Lửa giữ ấm cho căn nhà, nhưng đun quá thì nồi cạn. **Thái Dương** thuộc hành Hỏa, nên khi đóng ở cung Tật Ách (cung về thể trạng và chỗ cơ thể dễ chịu tải), các hệ có xu hướng làm việc nặng là tim mạch, huyết áp, mắt và ruột non. Sao sáng cho bạn thể lực tốt, sức hồi phục nhanh, nhưng chính vì khỏe nên bạn hay chủ quan, làm liền ngày đêm không nghỉ. Tuy vậy, cơ thể vẫn ghi lại từng lần quá sức: đau đầu khi căng thẳng, mặt đỏ bừng, nhịp tim nhanh. Hãy đo huyết áp định kỳ, khám mắt mỗi năm, và giữ giờ ngủ trước nửa đêm.",
      ham: "Ngọn đèn thiếu dầu vẫn sáng, nhưng chập chờn. **Thái Dương** hãm ở cung Tật Ách cho thấy thể trạng dễ hao khi làm việc kéo dài, đặc biệt các hệ thuộc Hỏa như tim, tuần hoàn, huyết áp và mắt. Bạn có xu hướng mỏi mắt, nhức đầu, tay chân lạnh, tiêu hóa thất thường khi căng thẳng kéo dài. Dẫu vậy, đây là xu hướng để phòng, không phải lời chẩn đoán. Ngủ đủ, ra nắng sáng, giảm màn hình buổi tối là ba việc đem lại hiệu quả rõ nhất. Hãy khám sức khỏe định kỳ và kiểm tra mắt, tim mạch sớm hơn người cùng tuổi một chút."
    },

    tang: ["tim", "mạch máu", "huyết áp", "mắt", "ruột non"],

    an_uong: "Cơ địa thiên Hỏa dễ nóng trong, nên bạn hợp với rau xanh, trái cây mọng nước, các món hấp, luộc, canh thanh. Hạn chế đồ chiên rán, cay nồng, rượu bia và cà phê buổi chiều. Uống đủ nước dù chưa thấy khát. Bữa tối nhẹ và sớm giúp tim và giấc ngủ của bạn dịu đi nhiều.",

    van_dong: "Bạn hợp với vận động ngoài trời, có nắng sớm: đi bộ nhanh, đạp xe, bơi lội, chơi môn đồng đội. Tránh tập dồn dập đến kiệt sức chỉ vì muốn thắng. Nên khởi động kỹ, giữ nhịp tim ở mức vẫn nói chuyện được. Ba buổi đều đặn mỗi tuần quý hơn một buổi cố quá sức.",

    giac_ngu: "Nhịp sinh học của **Thái Dương** gắn với mặt trời: dậy sớm thì khỏe, thức khuya thì hao nhanh. Bạn dễ ngủ muộn vì đầu còn nghĩ việc. Hãy tắt màn hình trước giờ ngủ một tiếng, để phòng tối và mát. Dậy cùng một giờ mỗi ngày, kể cả cuối tuần, là cách giữ lửa bền nhất.",

    phuc_duc: {
      sang: "**Thái Dương** sáng ở cung Phúc Đức cho thấy cái nền của bạn có ánh sáng từ bên nội, từ người cha hoặc ông, những người sống ngay thẳng, được làng xóm nể. Phúc này thường hiện ra qua danh dự gia đình. Giữ phúc bằng cách sống tử tế công khai, không làm điều phải giấu.",
      ham: "**Thái Dương** hãm ở cung Phúc Đức gợi ra một cái nền phải tự bồi: họ hàng bên nội có thể ly tán, hoặc người đi trước từng vất vả. Dẫu vậy, phúc không chỉ được thừa hưởng mà còn tích lại được. Những việc tốt lặng lẽ bạn làm hôm nay chính là phần nền cho con cháu sau này."
    },

    phu_mau: {
      sang: "Cha thường là người có tiếng nói, có chỗ đứng, và ảnh hưởng mạnh tới cách bạn nhìn đời. **Thái Dương** sáng ở cung Phụ Mẫu cho thấy bạn được bề trên nâng đỡ, học được nhiều từ người lớn. Tuy vậy, đôi khi kỳ vọng của cha cũng là sức ép; hãy biết ơn mà vẫn đi đường của mình.",
      ham: "Với **Thái Dương** hãm ở cung Phụ Mẫu, sự gắn bó với cha có thể thưa thớt: cha bận, ở xa, hoặc sức khỏe của cha cần được quan tâm sớm. Bạn tự lập từ sớm. Dẫu vậy, khoảng cách ấy thu hẹp được bằng những lần chủ động hỏi han, nhất là khi cả hai đã có tuổi."
    },

    huynh_de: {
      sang: "Anh chị em của bạn thường có người thành đạt, nhất là anh em trai, và sẵn lòng chìa tay khi bạn cần. **Thái Dương** sáng ở cung Huynh Đệ cho thấy quan hệ cởi mở, ít giấu nhau. Tuy vậy, ai cũng muốn làm anh cả, nên chuyện chung cần một người đứng ra phân xử.",
      ham: "**Thái Dương** hãm ở cung Huynh Đệ cho thấy anh chị em mỗi người một ngả, ít khi tụ lại, hoặc bạn phải gánh thay phần của người khác. Dẫu vậy, tình thân không mất đi; nó chỉ cần được hẹn gặp. Một cuộc gọi đều đặn quan trọng hơn những món quà lớn."
    },

    tu_tuc: {
      sang: "**Thái Dương** sáng ở cung Tử Tức cho thấy con cái thường lanh lợi, tự tin, sớm có chí hướng; con trai đầu lòng dễ mang dáng dấp của cha. Bạn có nhiều dịp tự hào về con. Tuy vậy, đừng biến con thành tấm gương cho người ngoài soi; hãy để con được quyền sai.",
      ham: "**Thái Dương** hãm ở cung Tử Tức gợi ra chuyện con cái đến muộn, hoặc nuôi con vất vả hơn dự tính. Con có thể nhạy cảm, cần được trò chuyện nhiều. Dẫu vậy, những đứa trẻ được nuôi bằng kiên nhẫn thường rất hiểu chuyện. Hãy dành cho con thời gian hơn là quà cáp."
    },

    dien_trach: {
      sang: "**Thái Dương** sáng ở cung Điền Trạch thường gợi ra nhà cửa thoáng đãng, nhiều ánh sáng, dễ hợp hướng đông hoặc nam. Bạn có xu hướng tự gây dựng nhà cửa khá sớm. Tuy vậy, đừng mua nhà to chỉ để người khác nhìn; hãy chọn căn vừa sức trả.",
      ham: "Với **Thái Dương** hãm ở cung Điền Trạch, chuyện nhà cửa đến chậm hoặc phải đổi chỗ vài lần. Nhà có thể thiếu nắng, cần sửa sang. Dẫu vậy, khi đã yên chỗ, bạn giữ nhà rất bền. Mua nhà sau khi có quỹ dự phòng sẽ an toàn hơn vay quá sức."
    },

    no_boc: {
      sang: "**Thái Dương** sáng ở cung Nô Bộc cho thấy bạn dễ có bạn bè, đồng nghiệp tốt bụng, nhiệt tình, sẵn sàng giới thiệu cơ hội. Người dưới quý bạn vì bạn công bằng. Tuy vậy, nhiều người quanh mình cũng có nghĩa là nhiều người nhờ vả; biết từ chối là kỹ năng cần có.",
      ham: "**Thái Dương** hãm ở cung Nô Bộc nhắc bạn rằng giúp người không phải lúc nào cũng được đáp lại. Bạn có thể bị người dưới làm phiền lòng, hoặc gặp bạn bè nhận nhiều cho ít. Dẫu vậy, vài người bạn thật vẫn là đủ. Hãy chọn bạn chậm, và giữ bạn lâu."
    },

    thien_di: {
      sang: "Ra ngoài là lúc bạn sáng nhất. **Thái Dương** sáng ở cung Thiên Di (cung về cách người ngoài nhìn bạn) cho thấy bạn dễ được quý mến khi xa nhà, dễ gặp quý nhân là nam giới, danh tiếng lan nhanh. Đi xa, làm việc ở nơi đông người thường có lợi hơn ngồi yên một chỗ.",
      ham: "**Thái Dương** hãm ở cung Thiên Di cho thấy ra ngoài bạn vất vả hơn ở nhà, dễ bị hiểu lầm hoặc mang tiếng thay người khác. Đi đường xa nên cẩn trọng giờ giấc, nhất là đi đêm. Dẫu vậy, uy tín xây chậm thì cũng mất chậm; hãy để việc làm nói thay bạn."
    },

    dai_van: {
      sang: "Có những chặng đời giống như bước ra khỏi con hẻm tối để tới một quảng trường đầy nắng. Mười năm đi vào cung có **Thái Dương** sáng thường là chặng bạn được nhìn thấy: được giao vai trò lớn hơn, được cất nhắc, được mời lên tiếng, được tin cậy. Đây là chặng hợp để thi cử, lấy bằng cấp, xây danh tiếng và mở rộng quan hệ. Chuyện của cha, của nam giới trong gia đình cũng nổi lên, có thể là được nhờ hoặc phải lo. Tuy vậy, nắng nhiều thì cũng dễ cháy: hãy giữ sức khỏe tim và mắt, và đừng nhận lời mọi lời mời. Chọn hai ba việc lớn rồi làm cho đến nơi.",
      ham: "Có những chặng đời giống như đi đường đêm: vẫn đi được, nhưng phải mang đèn theo. Mười năm qua cung có **Thái Dương** hãm thường là chặng bạn làm nhiều mà danh chưa tới, công sức dễ bị che lấp hoặc phải gánh thêm việc của người khác. Chuyện của cha hoặc nam giới trong nhà có thể cần bạn lo nhiều hơn. Dẫu vậy, đây là chặng tích lũy tốt: học thêm, rèn tay nghề, làm việc bền mà không cần khán giả. Nếu có **Tuần**, **Triệt** hay cát tinh hội về, bóng tối dịu đi nhiều. Hãy giữ giấc ngủ, tránh tranh cãi vì danh dự, và để thành quả lên tiếng ở chặng sau."
    },

    luu_nien: "Năm tiểu hạn đi vào cung có **Thái Dương** thường là năm có chuyện phải ra mặt: nhận một vai trò mới, đứng ra lo việc chung, hoặc được nhắc tên nhiều hơn. Nếu sao sáng, năm này thuận cho thi cử, thăng chức, công bố việc mình làm. Nếu sao hãm, dễ gặp chuyện tranh cãi, hao tiền vì nể nang, hoặc mỏi mắt, nhức đầu. Tuy vậy, cả hai trường hợp có chung một lời khuyên: làm rõ ràng, giấy tờ đầy đủ, nói thật ngay từ đầu.",

    moc: {
      menh: "Bạn không cần ai thắp đèn cho mình; điều bạn cần học là đừng đốt cạn dầu để soi đường cho cả thiên hạ.",
      quan: "Công việc hợp với bạn không phải chỗ trả nhiều nhất, mà là chỗ công sức của bạn được nhìn thấy và gọi đúng tên.",
      tai: "Tiền của bạn đến từ tiếng thơm nhiều hơn từ mánh khóe, và rời đi qua lòng hào phóng nhiều hơn qua sự hoang phí.",
      phu_the: "Hôn nhân của bạn không thiếu hơi ấm; nó chỉ cần hai người biết lúc nào nên sáng, lúc nào nên nhường.",
      tat_ach: "Cơ thể bạn không yếu, nó chỉ hay bị bạn bỏ quên; hãy coi giờ ngủ là cuộc hẹn quan trọng nhất trong ngày.",
      dai_van: "Chặng mười năm này không hỏi bạn sáng tới đâu, mà hỏi bạn giữ được ngọn lửa ấy trong bao lâu."
    }
  };

  /* ================================================================
   * VŨ KHÚC — Kim — tài tinh, quyết đoán, kỷ luật, cô khắc
   * ================================================================ */
  ND.chinhTinh.vu_khuc = {
    ten: "Vũ Khúc",
    hanh: "Kim",
    bieuTuong: "thanh kiếm thép nằm trong vỏ, chiếc két sắt khóa chặt",
    tuKhoa: ["tài tinh", "quyết đoán", "kỷ luật", "tự lập", "thực tế"],

    nghia: "Hãy nghĩ tới một chiếc két sắt: lạnh, nặng, không nói gì, nhưng ai cũng yên tâm khi biết nó ở đó. Trong Tử Vi, **Vũ Khúc** vốn là tài tinh, ngôi sao chủ về tiền bạc, thuộc hành Kim, mang tính cương nghị, quyết đoán và rất thực tế. Sao này thiên về hành động hơn lời nói, về con số hơn cảm xúc, nên người có Vũ Khúc nổi bật thường giỏi quản lý tài chính, kỹ thuật và giữ kỷ luật. Sách cũ còn xếp Vũ Khúc vào hàng sao cô khắc, ý chỉ tính tự lập đến mức đôi khi lẻ bóng. Tuy vậy, cái lạnh của kim loại là để giữ cho chắc chứ không phải để đẩy người ra xa; biết mở két đúng lúc mới là cách dùng sao này.",

    menh_uu: {
      sang: "Có những người khi cả nhóm còn đang bàn tán, họ đã ngồi xuống tính xong con số và đặt ra phương án. **Vũ Khúc** đứng ở thế {sang} nơi cung Mệnh cho bạn đúng phẩm chất ấy: quyết đoán, nói ít làm nhiều, coi trọng kết quả hơn lời hứa. Bạn có đầu óc tài chính bẩm sinh, nhìn ra giá trị thật của một việc rất nhanh, biết chỗ nào đáng bỏ tiền, chỗ nào phải dừng. Bạn chịu được áp lực lớn, càng khó càng tỉnh. Kỷ luật của bạn là thứ người khác nể: đã hẹn là làm, đã nhận là xong. Đây là nền móng để bạn tự lập sớm và gây dựng tài sản bằng chính đôi tay mình.",
      ham: "Có những thanh thép phải qua lửa nhiều lần mới cứng. **Vũ Khúc** hãm địa thủ Mệnh cho bạn sức chịu đựng hiếm có: bạn quen làm việc nặng, quen tự xoay xở từ khi còn trẻ, ít khi kêu ca. Bạn thực tế tới mức chỉ tin vào những gì cầm được trong tay, và nhờ vậy ít bị lừa bởi lời ngon ngọt. Bạn có tay nghề, thích việc cụ thể, làm ra sản phẩm thấy được. Dù đường đi gập ghềnh, bạn có thói quen đứng dậy rất nhanh sau mỗi lần vấp. Điểm sáng của bạn nằm ở sự lì lợm có ích: không bỏ cuộc giữa chừng, và học được từ chính những lần hụt tiền."
    },

    menh_khuat: {
      sang: "Kim loại cứng thì bền, nhưng cũng khó uốn. Mặt trái của **Vũ Khúc** sáng là sự cứng rắn đôi khi thành lạnh lùng: bạn nói thẳng tới mức người nghe tổn thương, và hay cân đo mọi thứ bằng hiệu quả, kể cả chuyện tình cảm. Bạn ngại thể hiện yêu thương bằng lời, nên người thân có thể thấy bạn xa cách. Bạn cũng dễ ôm hết quyền quyết, khó tin người khác làm được bằng mình. Tuy vậy, chỗ này sửa được: tập nói lời cảm ơn thành tiếng, tập giao việc và chấp nhận kết quả chưa hoàn hảo. Két sắt quý vì giữ được của, nhưng căn nhà chỉ ấm khi cửa còn mở.",
      ham: "Người từng thiếu thường sợ thiếu lâu hơn người khác. Với **Vũ Khúc** hãm địa, góc khuất lớn nhất là nỗi lo tiền bạc thường trực: bạn có thể chi li quá mức, hoặc ngược lại, liều một lần để gỡ hết. Tính bướng khiến bạn khó nghe góp ý, dễ va chạm với cấp trên và người thân. Bạn hay tự giải quyết một mình, đến lúc kiệt mới chịu nói. Dẫu vậy, góc khuất này mềm đi rõ rệt khi bạn có một kế hoạch tài chính viết ra giấy và một người tin cậy để bàn bạc. Bớt đi một chút cứng, bạn sẽ thấy con đường rộng hơn hẳn."
    },

    nang_khieu: {
      sang: "Đưa cho bạn một bảng số rối, bạn sẽ tìm ra chỗ lệch trước khi người khác kịp hỏi. **Vũ Khúc** sáng cho bạn năng khiếu tính toán, quản trị nguồn lực và đánh giá giá trị. Bạn cũng khéo với máy móc, kim khí, những việc cần độ chính xác cao. Bạn có khiếu thương lượng về tiền: biết giá trần, giá sàn, biết khi nào nên rời bàn. Những năng khiếu này nuôi bạn bền nhất trong tài chính, kỹ thuật và quản lý.",
      ham: "Bạn học bằng tay nhanh hơn học bằng sách. **Vũ Khúc** hãm cho bạn khiếu kỹ thuật thực hành: sửa, lắp, chế tạo, xử lý sự cố ngay tại chỗ. Bạn có trực giác về giá cả, biết món nào đáng tiền dù chưa học bài bản. Tuy vậy, năng khiếu này cần một tấm bằng hay chứng chỉ để được trả đúng giá. Đầu tư vào một kỹ năng chuyên sâu sẽ biến sự khéo tay thành một cái nghề vững."
    },

    chi_huong: {
      sang: "Điều bạn thật sự muốn là tự chủ: tự kiếm, tự quyết, không phải xin ai. **Vũ Khúc** sáng hướng bạn tới một nền tài chính vững và một vị trí có quyền điều hành. Bạn muốn xây thứ gì đó lâu bền, đo được bằng con số. Tuy vậy, hãy tự hỏi: khi đã đủ, bạn sẽ dùng sự tự chủ ấy cho ai. Câu trả lời đó quyết định bạn sống hạnh phúc hay chỉ sống an toàn.",
      ham: "Sâu bên trong, bạn muốn một sự yên ổn chắc chắn: không còn lo tháng sau lấy gì chi tiêu, không phải nhìn sắc mặt ai. **Vũ Khúc** hãm khiến mong muốn này mạnh tới mức bạn có thể hy sinh nhiều thứ khác để đạt được. Dẫu vậy, an toàn không chỉ là tiền trong tài khoản; nó còn là sức khỏe và vài người đứng cạnh bạn. Đừng đánh đổi tất cả cho một con số."
    },

    ngoai_hinh: {
      sang: "Người có **Vũ Khúc** sáng thủ Mệnh thường có thân hình chắc, vai ngang, khuôn mặt vuông hoặc tròn cứng cáp, xương hàm rõ. Giọng nói vang, dứt khoát. Ánh mắt nghiêm, ít cười khi mới gặp, nhưng đã cười thì rất thật. Đứng ở đâu, bạn cũng toát ra vẻ đáng tin và khó lay chuyển.",
      ham: "Với **Vũ Khúc** hãm, dáng người thường nhỏ gọn hoặc gầy rắn, nước da hơi sẫm, nét mặt căng như đang tính việc. Trên người có thể có vết sẹo nhỏ từ va chạm. Bạn trông khó gần hơn con người thật của mình, nên một nụ cười chủ động sẽ giúp rất nhiều."
    },

    cam_xuc: {
      sang: "Khi áp lực tăng, bạn không khóc mà siết lại: làm nhiều hơn, nói ít hơn, kiểm soát chặt hơn. **Vũ Khúc** sáng giúp bạn bình tĩnh trong khủng hoảng, nhưng cảm xúc dồn nén dễ chuyển thành căng vai gáy, tức ngực, thở nông. Tuy vậy, cứng rắn không có nghĩa là không cần xả. Hãy chọn một cách xả bằng thân thể, như chạy bộ hay đấm bao cát, thay vì xả vào người thân.",
      ham: "Khi mệt, bạn dễ cáu gắt, nói lời sắc như dao, rồi lại hối hận một mình. **Vũ Khúc** hãm khiến cảm xúc liên quan tới tiền và sự công bằng rất nhạy: chỉ cần thấy mình bị thiệt là bạn khó ngủ. Dẫu vậy, nhận ra điểm kích hoạt đã là một nửa cách giữ. Khi thấy mình bắt đầu tính thiệt hơn với người thân, đó là lúc cần dừng lại và nghỉ."
    },

    than_cu: "Khi **Vũ Khúc** đóng ở cung Thân (nơi nửa đời sau dồn sức), sức lực của bạn về sau nghiêng hẳn về việc gây dựng tài sản và tự chủ tài chính. Càng lớn tuổi, bạn càng thực tế, càng ít mơ mộng, càng muốn mọi thứ nằm trong tầm kiểm soát. Đây là dấu hiệu tốt cho tích lũy, nhất là khi sao sáng. Tuy vậy, chặng sau cũng là lúc dễ cô đơn nếu bạn chỉ lo giữ của. Hãy để dành một phần sức cho những mối quan hệ không đo được bằng tiền.",

    quan: {
      sang: "Có những người vào công ty nào cũng được giao giữ chìa khóa két, giữ ngân sách, giữ những việc mà sai một ly là hỏng cả. **Vũ Khúc** sáng ở cung Quan Lộc cho thấy bạn hợp với những vị trí như thế: tài chính, ngân hàng, kiểm soát, kỹ thuật, quản lý vận hành. Bạn được tin vì chính xác và vì dám quyết. Bạn có xu hướng đi lên đều, không bay nhanh nhưng chắc từng bậc. Tuy vậy, sao này đòi một môi trường có luật rõ; nơi chỉ sống bằng quan hệ và cảm tính sẽ làm bạn bức bối. Hãy chọn tổ chức đo người bằng kết quả.",
      ham: "Có những người đi làm như đi rèn sắt: phải nóng, phải đập, phải chịu nhiều lần mới thành hình. **Vũ Khúc** hãm ở cung Quan Lộc cho thấy đường nghề của bạn nhiều thay đổi, có thể đổi việc vài lần hoặc làm nghề tay chân kỹ thuật trước khi tìm được chỗ đứng. Bạn dễ va chạm với cấp trên vì tính thẳng và không chịu bị ép. Dẫu vậy, sao hãm lại hợp với nghề chuyên môn cụ thể, có sản phẩm thấy được, như cơ khí, xây dựng, sửa chữa, sản xuất. Khi đã có một tay nghề vững, bạn rất ít khi thiếu việc."
    },

    phong_cach_lam: {
      sang: "Bạn làm việc theo kiểu kế hoạch rõ, mục tiêu đo được, hạn chót cứng. **Vũ Khúc** sáng khiến bạn ghét họp dài và lời nói suông. Bạn quyết nhanh, giao việc gọn, theo dõi bằng số liệu. Tuy vậy, cách làm này dễ khiến cấp dưới thấy áp lực và ít dám đề xuất. Một câu hỏi “bạn nghĩ sao” trước khi chốt sẽ giúp đội của bạn mạnh hơn nhiều.",
      ham: "Bạn làm tốt nhất khi được giao một việc cụ thể và được để yên cho mình làm. **Vũ Khúc** hãm khiến bạn ngại phối hợp, thích tự tay xử lý, khó chịu khi người khác làm chậm. Bạn bền bỉ, chịu được việc nặng. Dẫu vậy, làm một mình mãi sẽ chạm trần; hãy tập viết lại quy trình của mình để người khác làm theo được."
    },

    lam_chu: "Với **Vũ Khúc**, làm chủ là một con đường tự nhiên, vì bạn muốn tự quyết dòng tiền của mình. Sao sáng hợp tự kinh doanh trong lĩnh vực có tài sản cụ thể như sản xuất, kim khí, vật liệu, dịch vụ tài chính; nếu làm thuê thì nên ở vị trí nắm ngân sách. Sao hãm nên làm thuê để tích lũy vốn và tay nghề trước, làm chủ nhỏ sau, tránh vay lớn khi mới bắt đầu. Dù chọn đường nào, hợp đồng rõ ràng là tấm khiên của bạn.",

    nghe_hop: [
      "kiểm toán nội bộ",
      "kế toán trưởng",
      "chuyên viên phân tích tài chính",
      "quản lý ngân quỹ doanh nghiệp",
      "chuyên viên quản trị rủi ro tín dụng",
      "chuyên viên thẩm định giá tài sản",
      "kỹ sư cơ khí chế tạo",
      "kỹ sư kết cấu thép",
      "thợ kim hoàn",
      "quản lý chuỗi cung ứng",
      "kỹ sư vận hành nhà máy",
      "sĩ quan hậu cần"
    ],
    nghe_tranh: [
      "chăm sóc khách hàng phải chiều lòng liên tục",
      "sáng tác nghệ thuật không có thước đo",
      "bán hàng ăn hoa hồng bấp bênh",
      "việc giao tế xã giao triền miên",
      "lướt sóng đầu cơ theo tin đồn"
    ],

    tai: {
      sang: "Có những người cầm tiền như cầm một dụng cụ: biết rõ nó dùng để làm gì và cất ở đâu. **Vũ Khúc** sáng ở cung Tài Bạch là một trong những vị trí đẹp nhất của tài tinh: bạn có khả năng kiếm tiền lớn bằng chính sức mình, giỏi giữ, giỏi tính. Tiền của bạn thường đến từ việc quản lý tài sản, kinh doanh hàng thật, hoặc nghề chuyên môn được trả cao. Bạn tích lũy đều và có xu hướng khá giả dần theo thời gian. Tuy vậy, mặt trái là bạn dễ biến tiền thành thước đo mọi thứ, kể cả tình thân. Hãy đặt ra một khoản chi riêng cho niềm vui, để tiền phục vụ đời sống chứ không phải ngược lại.",
      ham: "Có những dòng tiền chảy như suối mùa mưa: lúc đầy lúc cạn. **Vũ Khúc** hãm ở cung Tài Bạch cho thấy bạn vẫn có khả năng kiếm tiền, nhưng thu chi thất thường, dễ có giai đoạn hụt hơi. Bạn có xu hướng kiếm bằng sức lao động nặng hoặc nghề kỹ thuật, và dễ mất tiền vì hợp tác không rõ ràng hoặc vì một lần liều. Dẫu vậy, sao hãm thường dạy bài học sớm, để chặng sau bạn cẩn trọng hơn người. Ba nguyên tắc nên giữ: có quỹ dự phòng đủ sống ít nhất sáu tháng, không đứng tên vay hộ, không dồn tiền vào một chỗ."
    },

    tien_vao: {
      sang: "Tiền của bạn vào qua cửa chuyên môn và cửa tài sản: lương ở vị trí nắm tiền, lợi nhuận từ kinh doanh hàng thật, thu nhập từ tài sản tích lũy. **Vũ Khúc** sáng cho bạn khả năng nhìn ra giá trị đang bị định thấp. Bạn kiếm được nhiều khi làm việc gắn trực tiếp với dòng tiền. Tuy vậy, đừng dồn hết vào một nguồn; một mạch thu nhập phụ ổn định sẽ cho bạn tự do hơn.",
      ham: "Tiền của bạn vào chủ yếu qua đôi tay: tay nghề, giờ làm, những việc cần sức và kỹ thuật. **Vũ Khúc** hãm khiến thu nhập gắn chặt với sức khỏe và số giờ làm. Bạn có thể có những đợt kiếm khá rồi lại chững. Dẫu vậy, đây là điểm khởi đầu tốt nếu bạn biến tay nghề thành dịch vụ có giá, có khách quen, có người phụ việc."
    },

    tien_ra: {
      sang: "Bạn ít khi hoang phí, nên cửa ra lớn nhất thường là những khoản đầu tư lớn quyết quá nhanh vì tự tin. **Vũ Khúc** sáng khiến bạn tin vào phán đoán của mình tới mức bỏ qua bước kiểm tra. Bạn cũng có thể chi nhiều cho công cụ, máy móc, những thứ bền chắc. Tuy vậy, chỉ cần một quy tắc chờ ba ngày trước mọi khoản chi lớn là bạn tránh được phần lớn thiệt hại.",
      ham: "Tiền của bạn hay ra qua ba cửa: hợp tác làm ăn thiếu giấy tờ, chi phí sửa chữa hay tai nạn nhỏ, và những lần muốn gỡ nhanh sau khi hụt. **Vũ Khúc** hãm khiến cửa thứ ba nguy hiểm nhất. Dẫu vậy, cửa nào cũng khép được: làm hợp đồng kể cả với người quen, mua bảo hiểm cơ bản, và không bao giờ vay tiền để đi gỡ."
    },

    mao_hiem: "**Vũ Khúc** là tài tinh, nên mạo hiểm về tiền không xa lạ với bạn, nhưng là kiểu mạo hiểm có sổ sách. Bạn hợp với rủi ro đo được: mở rộng sản xuất, mua tài sản thật, bỏ vốn vào việc mình hiểu tận gốc. Sao sáng gan và có tầm nhìn; sao hãm dễ liều đúng vào lúc tâm lý đang bất ổn. Tuy vậy, dù sáng hay hãm, nguyên tắc vẫn chỉ có một: chỉ đặt cược phần tiền mình mất được, và luôn biết trước điểm dừng.",

    phu_the: {
      sang: "Hình dung một người bạn đời mà lời hứa của họ có giá như một tờ hợp đồng. **Vũ Khúc** sáng ở cung Phu Thê thường vẽ ra một người vợ hoặc chồng thực tế, giỏi giữ tiền, cương quyết, có khả năng gánh vác kinh tế gia đình. Họ ít nói lời ngọt, nhưng thể hiện tình cảm bằng việc làm: lo chỗ ở, lo tương lai, lo những thứ cụ thể. Tuy vậy, hai người dễ va chạm vì ai cũng muốn quyết, nhất là chuyện tiền. Sách cũ hay khuyên người có Vũ Khúc ở Phu Thê nên lập gia đình muộn một chút, để cả hai đủ chín mà nhường nhau.",
      ham: "Có những người bạn đời cứng như thép, che được bão nhưng chạm vào thì lạnh tay. **Vũ Khúc** hãm ở cung Phu Thê thường cho thấy người bạn đời tính khí mạnh, hay lo về tiền, ít khi bày tỏ cảm xúc, và hai người dễ lạnh nhạt hoặc xa cách một thời gian. Duyên có thể đến muộn, hoặc có một lần đổ vỡ trước khi gặp đúng người. Dẫu vậy, đây là xu hướng, không phải bản án. Một mối quan hệ như vậy bền nhờ sự minh bạch: tiền chung rõ ràng, việc nhà chia rõ, và mỗi người có khoảng riêng của mình."
    },

    trong_tinh_cam: "Trong tình yêu, bạn không giỏi nói lời đường mật, nhưng rất giỏi giữ lời. **Vũ Khúc** khiến bạn yêu bằng hành động: sửa cho người kia chiếc xe, lo khoản tiền nhà, nhớ hạn đóng bảo hiểm. Bạn cần thời gian để tin, nhưng đã tin thì rất bền. Tuy vậy, người kia có thể thấy bạn khô và thiếu quan tâm tới cảm xúc. Thỉnh thoảng nói thành tiếng điều mình nghĩ trong đầu sẽ làm mối quan hệ ấm lên rõ rệt.",

    hon_nhan_thu_thach: {
      sang: "Thử thách của bạn thường nằm ở quyền quyết định, nhất là chuyện tiền. **Vũ Khúc** sáng khiến bạn quen làm chủ, khó chấp nhận người bạn đời chi tiêu khác cách mình. Những cuộc cãi vã hay bắt đầu từ một hóa đơn. Tuy vậy, cách gỡ khá đơn giản: chia rõ tiền chung, tiền riêng, và thống nhất một hạn mức mỗi người được tự quyết mà không cần hỏi.",
      ham: "Thử thách lớn là sự lạnh nhạt: hai người ở cạnh nhau mà mỗi người một nỗi lo, nhất là lo tiền. **Vũ Khúc** hãm khiến bạn dễ khép lòng khi gặp khó, không chia sẻ, rồi người kia thấy mình bị gạt ra ngoài. Kết hôn muộn một chút thường êm hơn. Dẫu vậy, khi hai người cùng nhìn vào một kế hoạch tài chính chung, nỗi lo được chia đôi và khoảng cách ngắn lại."
    },

    tat_ach: {
      sang: "Kim loại bền nhưng vẫn rỉ nếu để nơi ẩm lâu ngày. **Vũ Khúc** thuộc hành Kim, nên ở cung Tật Ách các hệ có xu hướng chịu tải là phổi, đường hô hấp, đại tràng và da. Sao sáng cho bạn thể chất khá rắn rỏi, chịu đựng tốt, nhưng thói quen gồng việc dễ làm bạn bỏ qua những dấu hiệu nhỏ như ho kéo dài, da khô, đi ngoài thất thường. Tuy vậy, đây là xu hướng để phòng, không phải điều chắc chắn. Hãy giữ phổi sạch bằng cách tránh khói thuốc, đeo khẩu trang nơi bụi, và khám hô hấp, tiêu hóa định kỳ theo lời khuyên của bác sĩ.",
      ham: "Thanh thép mảnh dễ cong khi bị đè quá sức. **Vũ Khúc** hãm ở cung Tật Ách cho thấy các hệ thuộc Kim như phổi, phế quản, đại tràng và da dễ là chỗ yếu, nhất là khi thời tiết hanh khô hoặc tinh thần căng thẳng. Sao này còn nhắc tới va chạm với vật sắc nhọn, kim khí, máy móc, nên cẩn trọng khi làm việc tay chân hay lái xe. Dẫu vậy, chỉ cần chủ động là giảm được phần lớn rủi ro. Dùng đồ bảo hộ đầy đủ, giữ ấm cổ họng, ăn nhiều chất xơ, và khám sức khỏe định kỳ mỗi năm."
    },

    tang: ["phổi", "phế quản", "mũi họng", "đại tràng", "da"],

    an_uong: "Cơ địa Kim dễ khô, nên bạn hợp với món nhiều nước như canh, cháo, cùng củ quả màu trắng như lê, củ cải, ngó sen và nhiều rau xanh để đường ruột êm. Hạn chế đồ nướng cháy, đồ khô cay và rượu. Ăn đúng giờ quan trọng với bạn hơn ăn ngon, vì bạn hay bỏ bữa mỗi khi bận.",

    van_dong: "Bạn hợp với vận động có nhịp thở sâu: bơi, chạy bộ nhẹ, đạp xe, thái cực quyền, các bài tập thở. Các môn sức mạnh như tạ hay võ thuật cũng hợp, nhưng cần người hướng dẫn kỹ thuật để tránh chấn thương. Nên tập ở nơi không khí sạch, tránh giờ khói bụi cao điểm.",

    giac_ngu: "Bạn dễ mất ngủ vì đầu vẫn chạy những con số và những việc chưa xong. **Vũ Khúc** cần một ranh giới rõ giữa làm và nghỉ. Hãy viết ra giấy ba việc cho ngày mai trước khi lên giường, để đầu được buông. Phòng ngủ nên thoáng, đủ ẩm, ít đồ đạc. Ngủ trước mười một giờ giúp phổi và da hồi phục tốt hơn.",

    phuc_duc: {
      sang: "**Vũ Khúc** sáng ở cung Phúc Đức cho thấy cái nền của bạn gắn với sự cần cù và nề nếp: dòng họ có người giỏi làm ăn, biết giữ của. Phúc này thể hiện qua việc bạn ít khi rơi vào cảnh túng quẫn thật sự. Giữ phúc bằng cách giúp người đúng lúc, đúng chỗ.",
      ham: "**Vũ Khúc** hãm ở cung Phúc Đức gợi ra một dòng họ từng trải qua giai đoạn khó khăn về kinh tế, hoặc người thân ít gắn kết. Bạn phải tự đứng trên đôi chân mình. Dẫu vậy, chính sự tự lập ấy là phúc bạn để lại cho đời sau, nếu bạn biết sẻ chia."
    },

    phu_mau: {
      sang: "Cha mẹ của bạn thường là người nghiêm khắc, thực tế, coi trọng kỷ luật và tiền bạc. **Vũ Khúc** sáng ở cung Phụ Mẫu cho thấy bạn được dạy cách làm việc và giữ của từ sớm. Tuy vậy, tình thương trong nhà ít được nói ra; hãy là người mở lời trước.",
      ham: "**Vũ Khúc** hãm ở cung Phụ Mẫu gợi ra không khí gia đình nhiều lo toan về kinh tế, cha mẹ ít thời gian bên con, hoặc giữa bạn và cha mẹ có khoảng cách quan điểm. Dẫu vậy, khi bạn trưởng thành, những va chạm ấy có thể chuyển thành sự thấu hiểu nếu cả hai chịu nói chuyện."
    },

    huynh_de: {
      sang: "Anh chị em của bạn thường giỏi làm ăn, tự lập, mỗi người một cơ ngơi. **Vũ Khúc** sáng ở cung Huynh Đệ cho thấy có thể hợp tác với nhau về tài chính. Tuy vậy, chuyện tiền giữa anh em nên rõ ràng giấy trắng mực đen để giữ được tình.",
      ham: "**Vũ Khúc** hãm ở cung Huynh Đệ gợi ra anh chị em ít, hoặc ít hợp tính, dễ va chạm vì chuyện tiền bạc, tài sản chung. Dẫu vậy, tình thân vẫn giữ được nếu bạn tách bạch chuyện tiền khỏi chuyện tình. Đừng làm ăn chung khi chưa có thỏa thuận rõ."
    },

    tu_tuc: {
      sang: "**Vũ Khúc** sáng ở cung Tử Tức cho thấy con cái thường cứng cỏi, có chí, sớm tự lập, giỏi việc thực tế. Số con có xu hướng không đông nhưng được việc. Tuy vậy, con giống bạn ở chỗ bướng; hãy dạy bằng gương nhiều hơn bằng lệnh.",
      ham: "**Vũ Khúc** hãm ở cung Tử Tức gợi ra chuyện con cái đến muộn hoặc nuôi dạy vất vả, giữa cha mẹ và con dễ có xung đột về cách sống. Dẫu vậy, sự nghiêm khắc có tình thương đi kèm sẽ giúp con nên người. Hãy lắng nghe con nhiều hơn là ra lệnh."
    },

    dien_trach: {
      sang: "**Vũ Khúc** sáng ở cung Điền Trạch là dấu hiệu tốt cho tài sản: bạn có xu hướng tự mua được nhà đất bằng sức mình, và giữ tài sản rất chắc. Nhà cửa thường kiên cố, gọn gàng. Tuy vậy, đừng biến nhà thành nhà kho; hãy để lại chỗ cho người sống.",
      ham: "**Vũ Khúc** hãm ở cung Điền Trạch cho thấy chuyện nhà đất dễ trắc trở: mua bán phát sinh tranh chấp, sửa nhà tốn kém hơn dự tính. Dẫu vậy, nếu kiểm tra giấy tờ kỹ và không vay quá sức, bạn vẫn an cư được, chỉ là muộn hơn một chút."
    },

    no_boc: {
      sang: "**Vũ Khúc** sáng ở cung Nô Bộc cho thấy bạn hay gặp đồng nghiệp, cộng sự làm việc nghiêm túc, giỏi tiền bạc, có thể hợp tác làm ăn. Người dưới nể bạn vì công bằng. Tuy vậy, quan hệ dễ khô; một bữa ăn chung đôi khi giữ người tốt hơn tiền thưởng.",
      ham: "**Vũ Khúc** hãm ở cung Nô Bộc nhắc bạn cẩn trọng với chuyện tiền bạc trong các mối quan hệ bạn bè, đồng nghiệp: cho mượn khó đòi, hợp tác dễ vỡ. Dẫu vậy, không phải ai cũng như vậy. Giữ nguyên tắc rõ ràng, bạn sẽ lọc ra được người thật."
    },

    thien_di: {
      sang: "**Vũ Khúc** sáng ở cung Thiên Di cho thấy ra ngoài là cơ hội kiếm tiền: làm ăn xa, công tác, buôn bán ở nơi khác thường có lợi. Người ngoài nhìn bạn là người đáng tin, nói được làm được. Hãy mạnh dạn đi, nhưng nhớ mang theo hợp đồng.",
      ham: "**Vũ Khúc** hãm ở cung Thiên Di nhắc bạn cẩn trọng khi đi xa: va chạm giao thông, mất đồ, tranh chấp tiền bạc với người lạ. Người ngoài dễ thấy bạn khó gần. Dẫu vậy, đi đúng giờ, giữ giấy tờ kỹ, và mỉm cười trước là đủ để đường xa êm hơn."
    },

    dai_van: {
      sang: "Có những chặng đời giống như mùa gặt: thứ đã gieo bao năm giờ đổ về kho. Mười năm đi vào cung có **Vũ Khúc** sáng thường là chặng tài chính lên tay: thu nhập tăng, có cơ hội mua tài sản, mở việc kinh doanh, hoặc được giao giữ phần việc quan trọng về tiền. Đây là chặng hợp để tích lũy, bỏ vốn vào tài sản thật, xây nền cho về sau. Tuy vậy, Vũ Khúc là sao cô khắc: lo tiền nhiều quá dễ làm nhạt chuyện nhà, chuyện tình. Hãy dành hẳn thời gian cho người thân, giữ gìn phổi và da, và đặt mục tiêu bằng con số cụ thể để biết lúc nào là đủ.",
      ham: "Có những chặng đời giống như rèn kiếm: nóng, nặng, nhiều tiếng búa. Mười năm qua cung có **Vũ Khúc** hãm thường là chặng tiền bạc nhiều biến động: có lúc kiếm được, có lúc hụt, dễ hao tổn vì hợp tác hoặc vì quyết định vội. Công việc đòi sức nhiều, có thể phải đổi hướng nghề. Dẫu vậy, đây cũng là chặng rèn tay nghề và bản lĩnh tài chính tốt nhất của đời bạn. Hãy giữ quỹ dự phòng, tránh vay lớn, cẩn thận với máy móc và đường xa. Qua được chặng này, bạn sẽ hiểu đồng tiền theo cách mà ít người hiểu được."
    },

    luu_nien: "Năm tiểu hạn đi vào cung có **Vũ Khúc** thường là năm có chuyện tiền phải quyết: một khoản thu, một khoản chi lớn, một hợp đồng cần ký. Nếu sao sáng, đây là năm thuận để mua sắm tài sản, đàm phán lương, mở rộng việc làm ăn. Nếu sao hãm, dễ có hao tài, va chạm hoặc tranh cãi về tiền. Tuy vậy, trong cả hai trường hợp, năm này thưởng cho người làm việc có sổ sách: ghi chép rõ, đọc kỹ trước khi ký, không cho vay theo cảm tính.",

    moc: {
      menh: "Bạn không lạnh lùng, bạn chỉ cất hơi ấm trong két sắt; điều cần học là mở khóa trước khi người thân phải gõ cửa.",
      quan: "Nghề hợp với bạn không cần nói hay, mà cần làm đúng; nơi đo người bằng kết quả chính là nơi bạn được trả đúng giá.",
      tai: "Tiền không đến với bạn như cơn mưa bất chợt, mà như mạch nước ngầm, càng đào kiên nhẫn càng chảy đều.",
      phu_the: "Tình của bạn không nằm ở lời ngọt, mà ở những việc cụ thể; điều cần thêm chỉ là đôi khi nói nó ra thành tiếng.",
      tat_ach: "Cơ thể bạn bền như thép, nhưng thép cũng rỉ nếu không được lau; hơi thở và đường ruột là chỗ cần chăm trước.",
      dai_van: "Chặng này không hỏi bạn kiếm được bao nhiêu, mà hỏi bạn giữ được bao nhiêu và giữ cho ai."
    }
  };

  /* ================================================================
   * CẶP CHÍNH TINH ĐỒNG CUNG
   * ================================================================ */

  // Thái Dương + Thái Âm — chỉ gặp ở Sửu, Mùi
  ND.capChinhTinh["thai_duong+thai_am"] = {
    ten: "Nhật Nguyệt",
    y: "Hãy hình dung buổi chiều muộn, mặt trời chưa lặn mà trăng đã lên: bầu trời có hai thứ ánh sáng. Trong Tử Vi, **Thái Dương** và **Thái Âm** đồng cung chỉ gặp ở Sửu hoặc Mùi, gọi là thế Nhật Nguyệt. Mặt trời là cha, là việc bên ngoài; mặt trăng là mẹ, là việc trong nhà và của cải tích góp. Hai ánh sáng này không bao giờ cùng rực rỡ: ở Sửu đêm còn dài nên trăng nhỉnh hơn, ở Mùi ngày chưa tắt nên mặt trời nhỉnh hơn. Vì thế người có thế này thường vừa cương vừa nhu, vừa hướng ngoại vừa trầm lặng. Tuy vậy, chính sự song hành ấy giúp bạn hiểu được cả hai phía của một câu chuyện.",
    menh: "Có những người ban ngày sôi nổi giữa đám đông, tối về lại cần ngồi một mình mới lấy lại sức. Thế Nhật Nguyệt thủ Mệnh khiến bạn đa tài, nhạy cảm, dễ thích nghi, làm được cả việc cần lý trí lẫn việc cần cảm xúc. Mặt trái là sự dao động: dễ đổi ý, khó theo một hướng đến cùng, tâm trạng lên xuống theo người xung quanh. Sách cũ cho rằng thế này gặp **Tuần**, **Triệt** hoặc **Văn Xương**, **Văn Khúc** thì sáng hẳn lên. Lời khuyên dùng được: chọn một trục chính cho đời mình, phần còn lại để làm sở thích.",
    quan: "Hợp với nghề cần cả lý lẫn tình như giáo dục, y tế, truyền thông, ngoại giao, hoặc vai trung gian giữa hai bên; nên chọn môi trường ổn định để không đổi việc theo cảm hứng.",
    tai: "Tiền đến từ hai nguồn, việc ngoài và việc trong, nhưng cũng dễ vào ra thất thường theo tâm trạng; giữ của tốt nhất khi có một quỹ riêng không bao giờ đụng tới.",
    phu_the: "Bạn cần một người bạn đời vững vàng làm điểm tựa cho những lúc dao động; mối quan hệ êm khi hai người chia rõ ai lo việc ngoài, ai giữ việc trong."
  };

  // Thái Dương + Cự Môn — gặp ở Dần, Thân
  ND.capChinhTinh["thai_duong+cu_mon"] = {
    ten: "Cự Nhật",
    y: "Hãy hình dung một căn phòng tối vừa được kéo rèm: mọi góc khuất bỗng hiện rõ. Trong Tử Vi, **Thái Dương** và **Cự Môn** đồng cung gặp ở Dần hoặc Thân, gọi là thế Cự Nhật. Cự Môn vốn là ám tinh, chủ về lời nói, lý luận và thị phi; Thái Dương là ánh sáng soi tỏ. Đứng cạnh nhau, mặt trời làm tan bóng tối ấy, biến tài ăn nói thành uy tín. Ở Dần, mặt trời đang lên nên thế này đẹp hơn: lời nói có sức nặng, danh tiếng đi xa. Ở Thân, mặt trời đã ngả về tây, bóng Cự Môn lộ ra nên dễ vướng khẩu thiệt. Tuy vậy, ở cả hai nơi, bạn đều sống bằng giọng nói và lý lẽ.",
    menh: "Có những người tranh luận với cả phòng họp, nhưng cuối buổi ai cũng phục. Thế Cự Nhật thủ Mệnh cho bạn tài hùng biện, đầu óc phân tích sắc, thích tranh luận để tìm ra lẽ phải, và có tiếng nhờ lời nói. Bạn hợp làm người giải thích, người bảo vệ, người phản biện. Dẫu vậy, cái miệng vừa là vũ khí vừa là chỗ hở: bạn dễ mất lòng vì nói thẳng quá, hoặc bị đồn đại sau lưng. Hãy học cách nói đúng lúc, và nhớ rằng thắng lý không phải lúc nào cũng thắng được người.",
    quan: "Hợp với nghề sống bằng lời và lý lẽ như luật sư, giảng viên, biên tập viên, nhà ngoại giao, chuyên viên tư vấn, truyền thông; nhất là khi đóng ở Dần, đường công danh có thể đi xa nhờ uy tín.",
    tai: "Tiền đến từ lời nói và chuyên môn như phí tư vấn, thù lao giảng dạy, những hợp đồng do bạn thuyết phục được; cần cẩn thận hao tài vì tranh chấp, kiện tụng.",
    phu_the: "Hai người dễ nói nhiều mà nghe ít; mối quan hệ bền khi bạn biết dừng tranh luận trước lúc biến người thương thành đối thủ."
  };

  // Thái Dương + Thiên Lương — gặp ở Mão, Dậu
  ND.capChinhTinh["thai_duong+thien_luong"] = {
    ten: "Dương Lương",
    y: "Hãy hình dung một cây cổ thụ đứng trong nắng, tán lá thành bóng mát cho người ngồi dưới. Trong Tử Vi, **Thái Dương** và **Thiên Lương** đồng cung gặp ở Mão hoặc Dậu, gọi là thế Dương Lương. Thiên Lương là ấm tinh, chủ về che chở, đạo đức, tuổi thọ và tư chất người thầy; Thái Dương mang quang minh và danh tiếng. Ở Mão, mặt trời vừa mọc, thế này đẹp cho học vấn và thi cử; hội thêm **Văn Xương**, **Lộc Tồn** thì sách cũ coi là cách đỗ đạt. Ở Dậu, mặt trời đã lặn, công danh đến chậm hơn và bạn thiên về đời sống tinh thần. Tuy vậy, ở đâu thế này cũng mang dáng một người biết lo cho người khác.",
    menh: "Có những người mà ai gặp chuyện cũng muốn tìm đến hỏi ý. Thế Dương Lương thủ Mệnh khiến bạn mang dáng dấp của người thầy, người anh cả: chính trực, thích giúp đỡ, có kiến thức, nói có sách mách có chứng. Bạn hợp với giáo dục, y tế, công tác xã hội, nơi lòng tốt được dùng đúng chỗ. Tuy vậy, bạn dễ ôm việc của người khác, đôi khi thành người dạy dỗ khi chẳng ai nhờ. Đóng ở Dậu, bạn cần để ý cảm giác cô đơn khi về chiều. Hãy giúp người khi được hỏi, và để dành sức cho chính mình.",
    quan: "Hợp với giáo dục, y tế, nghiên cứu, hành chính công, tư vấn chính sách, những nghề cần bằng cấp và đạo đức nghề nghiệp; ở Mão, đường thi cử và thăng tiến thường hanh thông.",
    tai: "Tiền đến đều nhờ chuyên môn và danh tiếng, ít khi đột biến; bạn giàu uy tín trước rồi tiền mới theo sau, nên đừng đổi uy tín lấy lợi nhanh.",
    phu_the: "Bạn hay che chở người bạn đời như che chở học trò; mối quan hệ ấm hơn khi bạn để họ được làm người ngang hàng chứ không phải người được dạy."
  };

  // Vũ Khúc + Thiên Phủ — gặp ở Tý, Ngọ
  ND.capChinhTinh["vu_khuc+thien_phu"] = {
    ten: "Vũ Phủ",
    y: "Hãy hình dung một kho lúa có người canh giữ cẩn thận: thóc đầy, cửa khóa, sổ sách rõ ràng. Trong Tử Vi, **Vũ Khúc** và **Thiên Phủ** đồng cung gặp ở Tý hoặc Ngọ, gọi là thế Vũ Phủ. Vũ Khúc là tài tinh, giỏi kiếm và giỏi quyết; Thiên Phủ là kho, giỏi giữ và giỏi tích. Một sao làm ra, một sao cất giữ, nên đây là một trong những thế đẹp nhất cho tiền bạc, dấu hiệu của sự khá giả bền và ổn định. Người có thế này thận trọng và đáng tin trong việc giữ tiền. Tuy vậy, kho đầy dễ sinh tâm lý sợ mất, nên đôi khi bạn bảo thủ hoặc quá dè dặt trước cơ hội mới.",
    menh: "Có những người không cần nói về tiền, chỉ cần nhìn cách họ sắp xếp đồ đạc là biết họ giữ của giỏi. Thế Vũ Phủ thủ Mệnh cho bạn tính cách vững chãi, thực tế, cẩn thận, có tầm nhìn dài hạn về tài chính, giỏi quản lý và được người khác tin giao việc lớn. Bạn ít khi rơi vào cảnh túng thiếu. Dẫu vậy, mặt trái là sự cứng nhắc và thói kiểm soát: khó thay đổi thói quen, khó chấp nhận cách làm khác mình. Hãy để riêng một phần tài sản và một phần thời gian cho những thử nghiệm nhỏ.",
    quan: "Hợp với ngân hàng, quản lý quỹ, kế toán, quản trị tài sản, bất động sản, quản lý vận hành doanh nghiệp lớn; bạn lên đều nhờ được tin giao giữ phần quan trọng.",
    tai: "Tiền đến đều và được giữ chắc, có xu hướng khá giả dần theo thời gian; chỉ cần tránh tiếc tiền tới mức bỏ lỡ những khoản đáng đầu tư cho chính mình.",
    phu_the: "Bạn chăm lo gia đình bằng sự ổn định vật chất; mối quan hệ cần thêm chút mềm mại, để người bạn đời thấy mình được thương chứ không chỉ được lo."
  };
})(typeof window !== "undefined" ? window : globalThis);
