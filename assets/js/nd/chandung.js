/* Thiên Bàn — hình mẫu chân dung (ND-CD)
 * Theo docs/SPEC.md §6.5:
 *   ND.chanDung              mảng 50 hình mẫu: 30 Tử Vi (14 chính tinh × {sang, ham} + vô chính diệu × {thường, Tuần/Triệt})
 *                            và 20 Bát Tự (10 nhật chủ × {vượng, nhược}).
 *   ND.chanDungChon(laSo, batTu) → { tuVi: key, batTu: key | null }
 * Thêm (ngoài SPEC, dùng hay không tùy bộ dựng):
 *   mỗi phần tử có thêm  sao: key chính tinh | null,  can: tên can | undefined,
 *                        bac: "sang" | "ham" | "thuong" | "tt" | "vuong" | "nhuoc"
 *   ND.chanDungTim(key) → đối tượng hình mẫu hoặc null.
 * Toàn bộ danh xưng và câu chữ tự viết theo docs/STYLE.md.
 */
(function (g) {
  "use strict";
  var ND = g.ND = g.ND || {};

  var DS = [];

  /* ======================================================================
   * TỬ VI — 14 chính tinh × {sang, ham}, theo thứ tự SPEC §3
   * ==================================================================== */
  /* --- Tử Vi --- */
  DS.push({
    key: "tu_vi_sang", he: "Tử Vi", sao: "tu_vi", bac: "sang",
    ten: "Thiên Tử Ngự Triều",
    phu: "Người đứng ở giữa, quen nhìn toàn cục và để mọi việc xoay quanh một trục vững.",
    cau: "Bạn giống như một vị thiên tử ngồi giữa triều đình buổi sớm: không cần lên tiếng nhiều, chỉ cần có mặt là cả gian điện tự sắp lại hàng lối. Bạn nhìn việc từ trên cao, thấy ai hợp chỗ nào, việc nào nên làm trước. Người quanh bạn thường tìm đến để xin một quyết định, một cái gật đầu. Sức nặng của bạn không nằm ở giọng nói, mà ở cảm giác yên tâm bạn để lại trong căn phòng.",
    luu: "Mặt trái của vị thiên tử là thói quen tự mình gánh phần quyết. Ở công sở hiện đại, bạn dễ thành người duyệt mọi thứ, để rồi việc ùn ở bàn mình và cấp dưới quen ngồi chờ. Bạn ghét bị qua mặt, nên đôi khi im lặng thay vì hỏi thẳng, khiến người khác phải đoán ý. Lòng tự trọng cao làm bạn khó nói câu “tôi cần giúp”, kể cả khi đã mệt rã rời.",
    bienThe: "Khi Tử Vi rơi vào thế hãm, hình mẫu này chuyển thành Hoàng Tử Xa Kinh: vẫn cốt cách ấy, nhưng phải tự dựng triều đình của riêng mình.",
    net: [["Phản xạ đầu", "Đứng lùi một bước nhìn toàn cục rồi mới ra lệnh"], ["Sức bền", "Giữ nhịp lâu dài, càng nhiều người dựa càng vững"], ["Điểm mù", "Quên rằng người khác cũng cần được tự quyết"], ["Nơi hợp", "Vị trí điều phối, nơi cần một người chốt việc"]],
    neo: "Bạn không cần nói to; bạn chỉ cần ngồi đúng chỗ.",
    kyTu: "帝", mau: "#7A5A22"
  });
  DS.push({
    key: "tu_vi_ham", he: "Tử Vi", sao: "tu_vi", bac: "ham",
    ten: "Hoàng Tử Xa Kinh",
    phu: "Cốt cách của người cầm trịch, nhưng phải tự dựng chỗ đứng ở nơi chưa ai biết tên mình.",
    cau: "Bạn giống như một vị hoàng tử lớn lên xa kinh thành: mang dòng máu của người cầm trịch nhưng không được trao sẵn ngai ghế. Bạn có khí chất khiến người lạ phải dè chừng, có con mắt nhìn ra cái lớn, song phải tự đi từng bước để được công nhận. Chính quãng đường xa ấy rèn cho bạn sự lì đòn, biết đọc lòng người ở cả nơi sang lẫn nơi hèn, và hiểu rằng uy thật đến từ việc làm được.",
    luu: "Mặt trái là cảm giác mình xứng đáng hơn chỗ đang đứng, và cảm giác ấy lộ ra nhanh hơn bạn tưởng. Trong đời sống hiện đại, nó hiện thành sự sốt ruột với cấp trên kém mình, những lần nhảy việc vì tự ái, hay thói khoe chút danh để lấp khoảng trống bên trong. Bạn dễ tin những người tâng bốc đúng chỗ ngứa, và dễ ôm việc quá sức chỉ để chứng minh mình không tầm thường.",
    bienThe: "Khi Tử Vi đắc thế, hình mẫu này trở về làm Thiên Tử Ngự Triều: không còn phải chứng minh, chỉ còn việc giữ nhịp cho người khác.",
    net: [["Phản xạ đầu", "Ngẩng cao đầu trước, tính đường lui sau"], ["Sức bền", "Lì đòn, càng bị coi thường càng quyết làm cho bằng được"], ["Điểm mù", "Nhạy với lời khen, nhẹ dạ với người khéo chiều"], ["Nơi hợp", "Chỗ mới, cần người tự gây dựng từ con số không"]],
    neo: "Ngai không được trao sẵn thì bạn tự đóng lấy, từng tấm ván một.",
    kyTu: "紫", mau: "#6F5228"
  });

  /* --- Thiên Cơ --- */
  DS.push({
    key: "thien_co_sang", he: "Tử Vi", sao: "thien_co", bac: "sang",
    ten: "Kỳ Thủ Đọc Trời",
    phu: "Đầu óc luôn đi trước vài nước, thích tháo rời mọi thứ để hiểu nó vận hành ra sao.",
    cau: "Bạn giống như một kỳ thủ ngồi trước bàn cờ trải dưới bầu trời: trong khi người khác mới nhìn quân trước mặt, bạn đã thấy ba bốn nước sau và cả những luồng gió sắp đổi chiều. Bạn thích tháo rời một vấn đề như tháo một chiếc đồng hồ, rồi lắp lại gọn hơn lúc đầu. Ý tưởng đến với bạn nhanh và nhiều, và bạn có biệt tài biến một mớ rối thành một kế hoạch có bước, có mốc.",
    luu: "Mặt trái của kỳ thủ là đầu óc không chịu nghỉ. Giữa thời của thông báo liên tục, bạn dễ mở mười thẻ trình duyệt, ôm năm dự án, và đêm nằm vẫn chạy lại các phương án. Bạn hay đổi kế hoạch khi vừa thấy một nước hay hơn, khiến người cùng làm hụt hơi. Đôi khi bạn tính kỹ đến mức lỡ thời điểm ra quân, và nhầm việc nghĩ xong với việc đã làm xong.",
    bienThe: "Khi Thiên Cơ hãm, hình mẫu này thành Kỳ Thủ Đa Nghi: vẫn tính giỏi, nhưng nghi cả nước đi của chính mình.",
    net: [["Phản xạ đầu", "Hỏi “vì sao” và “nếu thế thì sao” trước khi làm"], ["Sức bền", "Bền ở việc cần nghĩ, mau chán ở việc lặp lại"], ["Điểm mù", "Tính quá nhiều đường mà quên chọn một đường để đi"], ["Nơi hợp", "Phòng kế hoạch, nghiên cứu, nơi cần cải tiến quy trình"]],
    neo: "Bạn không thiếu nước cờ; bạn chỉ cần dám đặt quân xuống.",
    kyTu: "機", mau: "#4A6339"
  });
  DS.push({
    key: "thien_co_ham", he: "Tử Vi", sao: "thien_co", bac: "ham",
    ten: "Kỳ Thủ Đa Nghi",
    phu: "Nhạy bén và lanh trí, nhưng hay nghi ngờ chính những nước đi mình vừa chọn.",
    cau: "Bạn giống như một kỳ thủ ngồi ở góc chợ, đánh cờ thế với khách qua đường: lanh tay, lanh mắt, xoay xở được trong những thế cờ người khác đã bỏ cuộc. Bạn học nhanh, bắt chước khéo, nhìn ra kẽ hở mà người cẩn trọng bỏ qua. Cái tài của bạn sống trong những tình huống thiếu thông tin, nơi cần ứng biến hơn là quy trình. Bạn có thể đổi nghề, đổi chỗ, và lần nào cũng tìm ra cách để đứng được.",
    luu: "Mặt trái là một tiếng nói trong đầu không ngừng hỏi “lỡ sai thì sao”. Trong đời sống hiện đại, nó biến thành việc đọc đi đọc lại một tin nhắn, so giá ở mười nơi rồi vẫn không mua, hay đổi ý vào phút chót. Bạn dễ nghi người khác có ý đồ, rồi thủ thế trước khi bị ai tấn công. Tâm trí làm việc quá ca cũng ăn dần vào giấc ngủ và hệ thần kinh của bạn.",
    bienThe: "Khi Thiên Cơ đắc địa, hình mẫu này lên thành Kỳ Thủ Đọc Trời: cái lanh lợi có bàn cờ lớn để bày, có thời gian để tính trọn.",
    net: [["Phản xạ đầu", "Dò xét tình hình, tìm kẽ hở trước khi tin"], ["Sức bền", "Ứng biến tốt trong ngắn hạn, dễ hao trong dài hạn"], ["Điểm mù", "Nghi quá mức làm mất cả người lẫn cơ hội"], ["Nơi hợp", "Việc linh hoạt, nhiều tình huống, có người giúp chốt hướng"]],
    neo: "Không phải nước nào cũng cần tính lại lần thứ mười.",
    kyTu: "棋", mau: "#3F5A3A"
  });

  /* --- Thái Dương --- */
  DS.push({
    key: "thai_duong_sang", he: "Tử Vi", sao: "thai_duong", bac: "sang",
    ten: "Chủ Lễ Bình Minh",
    phu: "Người mở cửa cho ngày mới, sáng lên bằng cách soi đường cho người khác.",
    cau: "Bạn giống như vị chủ lễ đánh hồi trống đầu tiên lúc bình minh: tiếng trống vang ra là cả làng thức dậy, bếp nhóm lửa, ruộng có người. Bạn sống hướng ra ngoài, thích làm việc có ích cho nhiều người và không ngại đứng ở chỗ ai cũng nhìn thấy. Bạn nói thẳng, cho thật, và có sức truyền lửa tự nhiên. Ở đâu có bạn, ở đó công việc bớt u ám và người ta dám bắt đầu.",
    luu: "Mặt trái của người đánh trống sớm là quên mất mình cũng cần lúc tắt đèn. Bạn dễ nhận lời quá nhiều, làm việc chung đến khuya, để việc nhà và sức khỏe xếp hàng sau cùng. Trên mạng xã hội hay ở chỗ làm, bạn thích được thấy, và dễ chạnh lòng khi công sức không ai ghi nhận. Tính nóng thẳng đôi khi khiến bạn nói đúng mà người nghe vẫn tổn thương.",
    bienThe: "Khi Thái Dương hãm, hình mẫu này thành Chủ Lễ Hoàng Hôn: vẫn muốn soi đường, nhưng ánh sáng cần được giữ gìn và dùng có chừng.",
    net: [["Phản xạ đầu", "Xắn tay giúp trước, hỏi được gì sau"], ["Sức bền", "Bùng mạnh, kéo nhiều người theo, cần thời gian nạp lại"], ["Điểm mù", "Cho đi quá tay rồi chạnh lòng vì không ai đáp lại"], ["Nơi hợp", "Việc chung, việc dạy, nơi có đông người cần dẫn dắt"]],
    neo: "Bạn soi cho người khác thấy đường; nhớ chừa một ngọn đèn cho chính mình.",
    kyTu: "日", mau: "#9A3526"
  });
  DS.push({
    key: "thai_duong_ham", he: "Tử Vi", sao: "thai_duong", bac: "ham",
    ten: "Chủ Lễ Hoàng Hôn",
    phu: "Ánh sáng dịu và muộn, ấm áp nhưng hay cháy hết mình cho những việc không ai thấy.",
    cau: "Bạn giống như vị chủ lễ thắp đèn lúc hoàng hôn: khi trời đã ngả màu và mọi người vội về, bạn là người ở lại châm từng ngọn đèn dọc sân đình. Ánh sáng của bạn không chói, nhưng đủ ấm để người đi muộn tìm được lối. Bạn tốt bụng theo kiểu lặng lẽ, hay lo cho người khác hơn lo cho mình, và có chiều sâu của người từng đi qua những chặng tối.",
    luu: "Mặt trái là bạn dễ làm việc quá sức mà vẫn thấy mình chưa đủ. Trong nhịp sống hiện đại, bạn có thể thành người gánh phần việc không tên ở chỗ làm, lo cho cả nhà mà ít ai hỏi bạn có mệt không. Lòng tự trọng khiến bạn ngại kể khổ, rồi ấm ức dồn lại thành một cơn bùng bất ngờ. Mắt, đầu và huyết áp là những chỗ cần để ý khi bạn thức khuya liên tục.",
    bienThe: "Khi Thái Dương đắc thế, hình mẫu này trở thành Chủ Lễ Bình Minh: ánh sáng có chỗ tỏa rộng, công sức có người thấy.",
    net: [["Phản xạ đầu", "Ôm việc về mình để người khác đỡ khổ"], ["Sức bền", "Dai dẳng, chịu được lâu nhưng âm thầm hao"], ["Điểm mù", "Ngại đòi phần ghi nhận xứng đáng"], ["Nơi hợp", "Việc chăm sóc, hỗ trợ, môi trường ít phô trương"]],
    neo: "Ánh sáng muộn vẫn là ánh sáng; chỉ đừng đốt nó cạn vì người khác.",
    kyTu: "暮", mau: "#7E2F24"
  });

  /* --- Vũ Khúc --- */
  DS.push({
    key: "vu_khuc_sang", he: "Tử Vi", sao: "vu_khuc", bac: "sang",
    ten: "Đốc Xưởng Đúc Tiền",
    phu: "Cứng, gọn và thực tế; biến công sức thành thứ có giá trị đếm được.",
    cau: "Bạn giống như viên đốc xưởng đúc tiền ngày trước: biết lửa phải nóng bao nhiêu, khuôn phải chuẩn thế nào, và mỗi đồng tiền ra lò phải đủ cân đủ lượng. Bạn không thích nói suông, thích con số rõ, việc rõ, người rõ. Khi đã quyết, bạn làm đến nơi đến chốn, chịu được áp lực mà nhiều người né. Tiền bạc với bạn là thước đo của kỷ luật, không phải thứ để khoe.",
    luu: "Mặt trái là bạn dễ đo mọi thứ bằng hiệu quả, kể cả tình cảm. Ở thời của chỉ số và hạn chót, bạn có thể làm việc như máy, ít khi hỏi han, và nói những câu đúng nhưng lạnh. Người thân có lúc thấy bạn xa cách, dù bạn lo cho họ bằng hành động. Bạn khó chấp nhận sai sót, của mình lẫn của người, và hay giữ căng thẳng trong vai, trong hơi thở ngắn.",
    bienThe: "Khi Vũ Khúc hãm, hình mẫu này thành Thợ Đúc Lỡ Khuôn: tay nghề vẫn có, nhưng mẻ đúc dễ hỏng vì vội và vì nóng.",
    net: [["Phản xạ đầu", "Hỏi “làm sao cho xong” trước “mọi người thấy sao”"], ["Sức bền", "Chịu áp lực tốt, làm lâu không kêu"], ["Điểm mù", "Cứng nhắc, coi nhẹ cảm xúc của người cùng làm"], ["Nơi hợp", "Tài chính, kỹ thuật, vận hành, nơi trọng con số"]],
    neo: "Bạn đúc ra giá trị bằng kỷ luật; hãy chừa vài khe hở cho hơi ấm lọt vào.",
    kyTu: "武", mau: "#4C575F"
  });
  DS.push({
    key: "vu_khuc_ham", he: "Tử Vi", sao: "vu_khuc", bac: "ham",
    ten: "Thợ Đúc Lỡ Khuôn",
    phu: "Tay cứng, ý chí mạnh, nhưng hay vội rót kim loại khi khuôn chưa kịp khô.",
    cau: "Bạn giống như người thợ đúc từng làm hỏng vài mẻ đầu: biết rõ cái giá của sự vội vàng, vì đã có lúc đổ lửa vào khuôn chưa khô. Chính những lần lỡ ấy làm bạn bền bỉ hơn người. Bạn chịu khó, tự lập từ sớm, và một khi đã hiểu ra quy luật thì làm rất chắc tay. Tiền đến với bạn qua mồ hôi, nên bạn quý từng đồng và nhớ rõ từng khoản đã mất.",
    luu: "Mặt trái là xu hướng quyết nhanh rồi sửa lâu. Trong đời sống hiện đại, bạn dễ vay để làm lớn, góp vốn với người chưa hiểu rõ, hay dồn cả khoản tiết kiệm vào một ý tưởng đang nóng. Khi gặp trục trặc, bạn gồng mình chịu một mình, nói ít, cáu nhiều. Sự cứng cỏi giúp bạn qua khó, nhưng cũng làm những người muốn đỡ bạn thấy khó lại gần.",
    bienThe: "Khi Vũ Khúc đắc địa, hình mẫu này lên làm Đốc Xưởng Đúc Tiền: lửa đủ, khuôn chuẩn, sức mạnh thành ra giá trị.",
    net: [["Phản xạ đầu", "Lao vào làm ngay, tính sau"], ["Sức bền", "Chịu khổ giỏi, tự đứng dậy sau va vấp"], ["Điểm mù", "Coi nhẹ rủi ro tiền bạc khi đang hăng"], ["Nơi hợp", "Nghề kỹ thuật có tay nghề cao, kinh doanh nhỏ có kế hoạch rõ"]],
    neo: "Khuôn chưa khô thì đừng rót lửa; chậm một nhịp là giữ được cả mẻ.",
    kyTu: "鑄", mau: "#5A6168"
  });

  /* --- Thiên Đồng --- */
  DS.push({
    key: "thien_dong_sang", he: "Tử Vi", sao: "thien_dong", bac: "sang",
    ten: "Mục Đồng Thổi Sáo",
    phu: "Hồn nhiên và dễ mến, biết làm cho những việc nặng nề trở nên nhẹ tênh.",
    cau: "Bạn giống như cậu mục đồng ngồi trên lưng trâu thổi sáo giữa đồng chiều: không vội, không tranh, mà ai đi ngang cũng dừng lại nghe một chút. Bạn có khả năng làm dịu không khí, hòa giải những người đang căng, và tìm ra niềm vui trong việc nhỏ. Bạn dễ được yêu quý vì không đe dọa ai. Phúc của bạn nằm ở chỗ biết đủ và biết tận hưởng, điều nhiều người cả đời chưa học được.",
    luu: "Mặt trái là cái dễ chịu đôi khi thành ngại va chạm. Trong đời sống hiện đại, bạn có thể trì hoãn việc khó, lướt điện thoại thay vì đối mặt hạn chót, hay để người khác quyết thay cho êm chuyện. Bạn thích tiện nghi và dễ chi cho những niềm vui nhỏ, cộng dồn thành khoản lớn. Khi bị ép quá, bạn không cãi mà lặng lẽ rút đi, để người khác ngơ ngác không hiểu.",
    bienThe: "Khi Thiên Đồng hãm, hình mẫu này thành Mục Đồng Lạc Trâu: vẫn hồn nhiên, nhưng dễ mải chơi mà lạc mất thứ mình cần giữ.",
    net: [["Phản xạ đầu", "Làm dịu không khí, tìm cách cho mọi người cùng vui"], ["Sức bền", "Bền nhờ biết nghỉ, ít khi kiệt sức vì tham việc"], ["Điểm mù", "Né việc khó, để chuyện cần nói trôi qua"], ["Nơi hợp", "Dịch vụ, chăm sóc, giáo dục trẻ, môi trường thân thiện"]],
    neo: "Tiếng sáo của bạn hay nhất khi đàn trâu vẫn còn trong tầm mắt.",
    kyTu: "同", mau: "#1E4C6B"
  });
  DS.push({
    key: "thien_dong_ham", he: "Tử Vi", sao: "thien_dong", bac: "ham",
    ten: "Mục Đồng Lạc Trâu",
    phu: "Tâm hồn mềm và nhiều mơ ước, hay đổi hướng theo cảm hứng rồi phải quay lại tìm đường.",
    cau: "Bạn giống như cậu mục đồng mải đuổi chuồn chuồn mà để trâu đi lạc: không phải vì vô trách nhiệm, mà vì thế giới quanh bạn có quá nhiều điều đáng ngắm. Bạn giàu cảm xúc, dễ rung động, có khiếu với cái đẹp và những thú vui tinh tế. Đời bạn thường đi qua vài lần làm lại, và mỗi lần đi tìm trâu là một lần bạn hiểu thêm mình. Sự mềm mỏng ấy khiến người khác dễ mở lòng.",
    luu: "Mặt trái là dễ bắt đầu, khó theo đến cùng. Trong đời sống hiện đại, bạn có thể mua khóa học rồi bỏ dở, đổi việc vì một lời hứa đẹp, hay sống theo tâm trạng nhiều hơn theo kế hoạch. Bạn dễ dựa vào người khác để được che chở, rồi hụt hẫng khi họ bận. Ăn uống thất thường, ngủ muộn và thói quen tìm vui để quên buồn là những chỗ cần giữ.",
    bienThe: "Khi Thiên Đồng đắc địa, hình mẫu này thành Mục Đồng Thổi Sáo: vẫn là đứa trẻ ham vui, nhưng biết giữ đàn trâu trong tầm mắt.",
    net: [["Phản xạ đầu", "Đi theo cảm hứng, thấy vui là làm"], ["Sức bền", "Hồi phục tinh thần nhanh, nhưng dễ bỏ ngang"], ["Điểm mù", "Hứa nhiều hơn sức theo đuổi"], ["Nơi hợp", "Nghề sáng tạo nhẹ nhàng, việc có người đồng hành nhắc nhịp"]],
    neo: "Lạc trâu không đáng sợ; đáng sợ là quên đường về chuồng.",
    kyTu: "笛", mau: "#2F3E5C"
  });

  /* --- Liêm Trinh --- */
  DS.push({
    key: "liem_trinh_sang", he: "Tử Vi", sao: "liem_trinh", bac: "sang",
    ten: "Quan Phê Son Đỏ",
    phu: "Ngay thẳng, kỷ luật, có nguyên tắc riêng và không dễ bị lay chuyển.",
    cau: "Bạn giống như vị quan cầm bút son phê duyệt giấy tờ: mỗi nét son là một lời cam kết, nên bạn không bao giờ ký bừa. Bạn có thước đo đúng sai rõ ràng, làm việc có trình tự, và giữ chữ tín như giữ con dấu. Bên trong bạn là một ngọn lửa đam mê được kìm bằng kỷ luật, nên khi dồn vào việc gì, bạn làm tới tận cùng. Người ta tin bạn vì biết bạn không đổi trắng thay đen.",
    luu: "Mặt trái của cây bút son là sự khắt khe. Trong đời sống hiện đại, bạn dễ thành người bắt lỗi trong mọi văn bản, khó chịu với ai đến trễ năm phút, và tự dằn vặt vì một sai sót nhỏ. Bạn kìm cảm xúc giỏi đến mức người thân không biết bạn đang buồn. Khi bị phản bội, bạn khó tha thứ, và có thể lặng lẽ cắt đứt một mối quan hệ mà không giải thích.",
    bienThe: "Khi Liêm Trinh hãm, hình mẫu này thành Thư Lại Nhòe Son: vẫn thuộc luật, nhưng tay dễ dính vào những vùng xám.",
    net: [["Phản xạ đầu", "Kiểm tra lại cho chắc rồi mới gật"], ["Sức bền", "Kỷ luật cao, chịu được việc khó và dài"], ["Điểm mù", "Đòi người khác theo chuẩn của mình"], ["Nơi hợp", "Pháp chế, kiểm soát, kỷ luật, việc cần sự liêm chính"]],
    neo: "Nét son của bạn có giá vì bạn không phê bừa.",
    kyTu: "廉", mau: "#8C3A2B"
  });
  DS.push({
    key: "liem_trinh_ham", he: "Tử Vi", sao: "liem_trinh", bac: "ham",
    ten: "Thư Lại Nhòe Son",
    phu: "Sắc sảo, nhiều đam mê, biết lách qua kẽ luật nhưng cũng dễ bị cuốn vào rắc rối.",
    cau: "Bạn giống như một viên thư lại ngồi giữa chồng giấy tờ của cả nha môn: thuộc từng kẽ hở của luật, biết việc nào nên nhanh, việc nào nên chậm. Bạn sắc sảo, nhạy với quyền lực và lòng người, giỏi xoay xở khi tình thế chật hẹp. Đam mê trong bạn mạnh và nhiều hướng, từ công việc tới tình cảm. Khi tìm được một khuôn phép mình thật lòng tin, bạn trở thành người làm việc rất đáng nể.",
    luu: "Mặt trái là ranh giới đúng sai dễ nhòe khi bạn mệt hoặc bị thúc ép. Trong đời sống hiện đại, đó có thể là một lần ký tắt cho xong, một mối quan hệ mập mờ ở chỗ làm, hay một khoản chi khó giải thích. Bạn dễ dính thị phi, giấy tờ, kiện cáo nếu lơ là. Cảm xúc dồn nén lâu ngày có thể bật ra thành nóng nảy hoặc những quyết định liều.",
    bienThe: "Khi Liêm Trinh đắc địa, hình mẫu này lên làm Quan Phê Son Đỏ: cái sắc sảo được đặt trong khuôn phép, nét son trở nên đáng tin.",
    net: [["Phản xạ đầu", "Tìm đường tắt, tìm kẽ hở của quy định"], ["Sức bền", "Lì và bền khi có mục tiêu rõ"], ["Điểm mù", "Coi nhẹ những rắc rối nhỏ về giấy tờ, cam kết"], ["Nơi hợp", "Việc có quy trình rõ và người giám sát công bằng"]],
    neo: "Giữ tay sạch son là giữ cho mình một giấc ngủ yên.",
    kyTu: "朱", mau: "#6E2A22"
  });

  /* --- Thiên Phủ --- */
  DS.push({
    key: "thien_phu_sang", he: "Tử Vi", sao: "thien_phu", bac: "sang",
    ten: "Chủ Phủ Trăm Gian",
    phu: "Rộng lượng, vững vàng, biết gom góp và giữ cho cả một nếp nhà ấm no.",
    cau: "Bạn giống như vị chủ một tòa phủ trăm gian: gian nào để tiếp khách, gian nào để lúa, gian nào cho con cháu, bạn đều sắp đặt đâu ra đấy. Bạn có tài quán xuyến, biết nuôi người và giữ của, không thích phô trương mà thích chắc chắn. Người quanh bạn cảm thấy được che chở. Bạn tiến chậm nhưng ít khi lùi, và cái bạn gây dựng thường đứng được lâu hơn những thứ dựng vội.",
    luu: "Mặt trái của tòa phủ lớn là nỗi sợ mất. Trong đời sống hiện đại, bạn dễ để tiền nằm yên trong tài khoản vì ngại rủi ro, bám vào một công việc ổn định dù đã chật, hay ngại đổi thói quen cũ. Bạn thích nắm chuyện trong nhà, và đôi khi sự lo xa biến thành can thiệp. Ăn ngon, ngồi nhiều, ít vận động là những thói quen bạn cần để mắt khi đời đã ổn định.",
    bienThe: "Khi Thiên Phủ yếu thế, hình mẫu này thành Quản Gia Phủ Cũ: vẫn giỏi quán xuyến, nhưng phải giữ một cơ ngơi không hẳn của mình.",
    net: [["Phản xạ đầu", "Tính đường giữ trước, đường tiến sau"], ["Sức bền", "Rất bền, càng lâu càng vững"], ["Điểm mù", "Bảo thủ, ngại đổi mới khi cần đổi"], ["Nơi hợp", "Quản lý tài sản, hành chính, nơi cần người giữ nếp"]],
    neo: "Bạn không xây nhanh; bạn xây để còn.",
    kyTu: "府", mau: "#8A6A35"
  });
  DS.push({
    key: "thien_phu_ham", he: "Tử Vi", sao: "thien_phu", bac: "ham",
    ten: "Quản Gia Phủ Cũ",
    phu: "Chu đáo, biết điều, gánh việc giữ nếp cho người khác mà ít khi giữ cho riêng mình.",
    cau: "Bạn giống như người quản gia lâu năm của một tòa phủ cũ: biết chìa nào mở cửa nào, biết món nào khách quý thích, biết khi nào cần im lặng. Bạn có tài thu xếp, khéo léo trong cư xử, và là người ai cũng muốn có bên cạnh khi việc lớn đổ xuống. Dù không phải chủ nhà, bạn vẫn giữ cho mọi thứ chạy êm. Kinh nghiệm tích lũy từ việc giữ của người rồi sẽ thành vốn của mình.",
    luu: "Mặt trái là bạn dễ sống trong cơ ngơi của người khác quá lâu. Trong đời sống hiện đại, đó là trung thành với một nơi không nâng bạn lên, chăm cho đại gia đình mà quên dành dụm riêng, hay giữ thể diện bằng những khoản chi vượt túi. Bạn hay giữ đồ cũ, giữ cả những mối quan hệ đã nhạt. Nỗi lo về tiền có thể âm ỉ trong bạn dù bề ngoài vẫn điềm tĩnh.",
    bienThe: "Khi Thiên Phủ vững vàng, hình mẫu này lên làm Chủ Phủ Trăm Gian: tài quán xuyến có cơ ngơi của chính mình để vun.",
    net: [["Phản xạ đầu", "Thu xếp cho êm, giữ thể diện cho mọi người"], ["Sức bền", "Bền bỉ, nhẫn nại, giỏi chờ thời"], ["Điểm mù", "Quên dựng phần riêng cho mình"], ["Nơi hợp", "Hành chính, hậu cần, dịch vụ chu đáo, quản lý gia sản"]],
    neo: "Đến một lúc nào đó, chùm chìa khóa bạn cầm nên có một chiếc cho nhà mình.",
    kyTu: "宅", mau: "#6B5434"
  });

  /* --- Thái Âm --- */
  DS.push({
    key: "thai_am_sang", he: "Tử Vi", sao: "thai_am", bac: "sang",
    ten: "Thi Nhân Lầu Trăng",
    phu: "Tinh tế, dịu dàng, giàu trực giác, làm giàu bằng sự kiên nhẫn và lòng chăm chút.",
    cau: "Bạn giống như một thi nhân ngồi trên lầu trăng đêm rằm: nhìn thấy ánh sáng ở những chỗ người khác chỉ thấy bóng tối, nghe ra nỗi lòng mà người ta chưa kịp nói. Bạn tinh tế, giàu trực giác, có con mắt thẩm mỹ và biết chăm chút cho nơi mình sống. Sự sung túc của bạn đến chậm mà đều, như trăng tròn dần qua từng đêm. Ai ở gần bạn cũng thấy được an ủi.",
    luu: "Mặt trái của ánh trăng là sự lệ thuộc vào tâm trạng. Trong đời sống hiện đại, bạn dễ để một lời nhận xét trên mạng làm hỏng cả ngày, hay suy diễn quá nhiều từ một tin nhắn trả lời chậm. Bạn ngại xung đột trực tiếp nên hay giữ trong lòng, rồi tổn thương âm ỉ. Thức khuya, giấc ngủ chập chờn và sự nhạy cảm với thời tiết là những điều cần được chăm sóc.",
    bienThe: "Khi Thái Âm hãm, hình mẫu này thành Thi Nhân Trăng Khuyết: vẫn tinh tế, nhưng ánh sáng bị che lấp và lòng dễ chùng xuống.",
    net: [["Phản xạ đầu", "Cảm nhận không khí trước, lựa lời sau"], ["Sức bền", "Bền nhờ nhẫn nại, tích lũy chậm mà chắc"], ["Điểm mù", "Để cảm xúc người khác chiếm chỗ cảm xúc của mình"], ["Nơi hợp", "Nghệ thuật, thiết kế, nhà đất, tài chính cá nhân, chăm sóc"]],
    neo: "Trăng không cần chói như mặt trời; nó chỉ cần tròn đúng hẹn.",
    kyTu: "月", mau: "#34495E"
  });
  DS.push({
    key: "thai_am_ham", he: "Tử Vi", sao: "thai_am", bac: "ham",
    ten: "Thi Nhân Trăng Khuyết",
    phu: "Đa cảm, sâu sắc, hay nhìn đời qua lớp sương nỗi niềm của chính mình.",
    cau: "Bạn giống như một thi nhân viết dưới vầng trăng khuyết: những câu thơ hay nhất của bạn sinh ra từ cảm giác thiếu, từ những đêm không ngủ. Bạn hiểu nỗi buồn của người khác vì đã đi qua nỗi buồn của chính mình. Sự nhạy cảm cho bạn chiều sâu, khả năng lắng nghe, và một thế giới bên trong phong phú. Khi tìm được người và nơi đủ an toàn, bạn lớn dần như trăng đầu tháng.",
    luu: "Mặt trái là bạn dễ chìm vào cảm giác mình thiếu, mình chưa đủ. Trong đời sống hiện đại, nó hiện ra thành thói so sánh với đời người khác trên mạng, mua sắm để vỗ về, hay ở lì trong những mối quan hệ làm mình hao. Bạn ngại xin giúp vì sợ làm phiền. Nhịp ngủ đảo lộn, lo âu về tiền và chuyện nhà cửa có thể lặp lại nếu bạn không tự đặt cho mình một nhịp.",
    bienThe: "Khi Thái Âm sáng, hình mẫu này lên làm Thi Nhân Lầu Trăng: nỗi niềm hóa thành tầm nhìn, sự nhạy cảm hóa thành tài sản.",
    net: [["Phản xạ đầu", "Thu mình lại, quan sát trước khi mở lòng"], ["Sức bền", "Chịu đựng được lâu, nhưng hao âm thầm"], ["Điểm mù", "Đọc ý người khác theo nỗi sợ của mình"], ["Nơi hợp", "Viết, tư vấn, nghệ thuật, công việc yên tĩnh có nhịp đều"]],
    neo: "Trăng khuyết không phải trăng hỏng; nó chỉ đang ở giữa hai lần tròn.",
    kyTu: "影", mau: "#243B55"
  });

  /* --- Tham Lang --- */
  DS.push({
    key: "tham_lang_sang", he: "Tử Vi", sao: "tham_lang", bac: "sang",
    ten: "Chủ Tiệc Đèn Lồng",
    phu: "Đa tài, đa giao, biết biến mọi cuộc gặp thành cơ hội và mọi căn phòng thành bữa tiệc.",
    cau: "Bạn giống như vị chủ tiệc treo đèn lồng khắp sân: khách nào đến cũng thấy mình được chào đón, câu chuyện nào cũng có người nối tiếp. Bạn có sức hút tự nhiên, ham học hỏi, thích thử nhiều thứ và học cái gì cũng nhanh. Bạn giỏi kết nối người với người, biến mối quen thành cơ hội làm ăn. Khao khát sống mạnh mẽ là động cơ đưa bạn đi xa hơn những người an phận.",
    luu: "Mặt trái của bữa tiệc là khó biết khi nào nên tắt đèn. Trong đời sống hiện đại, bạn dễ ôm quá nhiều mối quan hệ, nhận lời mọi cuộc hẹn, và chi tiêu theo hứng cho những trải nghiệm mới. Ham nhiều thứ cùng lúc khiến năng lượng bị chia nhỏ. Rượu, đồ ngọt, thức khuya và những cuộc vui kéo dài là chỗ cơ thể bạn lên tiếng sớm nhất.",
    bienThe: "Khi Tham Lang hãm, hình mẫu này thành Khách Say Đèn Lồng: vẫn mê đời, nhưng dễ ở lại bữa tiệc quá lâu.",
    net: [["Phản xạ đầu", "Bắt chuyện, kết nối, thử ngay cái mới"], ["Sức bền", "Năng lượng dồi dào nhưng dễ phân tán"], ["Điểm mù", "Muốn nhiều thứ một lúc, khó chọn một"], ["Nơi hợp", "Kinh doanh, bán hàng, giải trí, ẩm thực, nghề cần giao tế"]],
    neo: "Bữa tiệc vui nhất là bữa tiệc có giờ tan.",
    kyTu: "宴", mau: "#8B3A3A"
  });
  DS.push({
    key: "tham_lang_ham", he: "Tử Vi", sao: "tham_lang", bac: "ham",
    ten: "Khách Say Đèn Lồng",
    phu: "Khao khát sống mãnh liệt, nhiều tài vặt, nhưng dễ bị cuộc vui cuốn đi xa hơn dự định.",
    cau: "Bạn giống như người khách say giữa phố đèn lồng: mắt sáng lên trước mọi màu sắc, tai mở ra với mọi tiếng nhạc, chân muốn đi hết mọi ngõ. Bạn có khả năng thích nghi đáng kinh ngạc, xoay xở được ở những nơi phức tạp và hiểu rõ lòng ham muốn của con người. Chính vì đã từng say, bạn biết cái giá của men rượu, và nếu tỉnh đúng lúc, bạn sẽ thành người thấu đời hiếm có.",
    luu: "Mặt trái là ham muốn dễ dẫn đường thay cho lý trí. Trong đời sống hiện đại, đó có thể là chi tiêu bốc đồng, cờ bạc, những mối quan hệ mập mờ, hay thói lướt mạng tìm kích thích không dứt. Bạn dễ hứa với người này, hẹn với người kia rồi tự làm mình rối. Khi chán, bạn bỏ đi rất nhanh. Gan, thận, giấc ngủ và các chất kích thích là chỗ bạn cần đặt giới hạn rõ.",
    bienThe: "Khi Tham Lang sáng, hình mẫu này thành Chủ Tiệc Đèn Lồng: từ người bị cuộc vui cuốn đi thành người bày cuộc vui cho người khác.",
    net: [["Phản xạ đầu", "Theo cái hấp dẫn trước mắt"], ["Sức bền", "Thích nghi giỏi, đứng dậy nhanh sau vấp ngã"], ["Điểm mù", "Không biết điểm dừng trong cuộc vui và chi tiêu"], ["Nơi hợp", "Nghề cần khéo léo, giao tế, có khung giờ và kỷ luật rõ"]],
    neo: "Say một lần để biết, tỉnh cả đời để dùng.",
    kyTu: "醉", mau: "#6E3B2F"
  });

  /* --- Cự Môn --- */
  DS.push({
    key: "cu_mon_sang", he: "Tử Vi", sao: "cu_mon", bac: "sang",
    ten: "Thầy Kiện Cửa Quan",
    phu: "Lý lẽ sắc, trí nhớ tốt, biết dùng lời nói để mở những cánh cửa đang khép.",
    cau: "Bạn giống như một thầy kiện đứng trước cửa quan: trong tay chỉ có lời nói và lý lẽ, nhưng đủ để lật lại một vụ việc tưởng đã xong. Bạn nghe kỹ, nhớ lâu, nhìn ra chỗ vênh trong câu chuyện của người khác. Bạn thích tranh luận vì tin rằng sự thật cần được nói ra. Khi lời của bạn đặt đúng chỗ, nó mở được cửa cho cả những người không biết tự bênh mình.",
    luu: "Mặt trái của cái miệng sắc là dễ thắng lý mà thua tình. Trong đời sống hiện đại, bạn có thể tranh cãi đến cùng trong các cuộc họp, bình luận gay gắt trên mạng, hay sửa lời người khác ngay trong bữa cơm. Bạn hoài nghi trước khi tin, nên người mới quen thấy khó gần. Những lời nói lúc giận có thể ở lại lâu hơn bạn muốn, và cổ họng, dạ dày là nơi căng thẳng hay đọng lại.",
    bienThe: "Khi Cự Môn hãm, hình mẫu này thành Thầy Kiện Lời Gai: lý lẽ vẫn sắc, nhưng lời dễ thành gai đâm cả người lẫn mình.",
    net: [["Phản xạ đầu", "Đặt câu hỏi, soi chỗ chưa hợp lý"], ["Sức bền", "Bền trong tranh luận, nhớ dai chi tiết"], ["Điểm mù", "Nói đúng nhưng chưa đúng lúc, chưa đúng cách"], ["Nơi hợp", "Luật, truyền thông, giảng dạy, nghiên cứu, nghề dùng lời nói"]],
    neo: "Lời của bạn là chìa khóa; đừng dùng nó như cái búa.",
    kyTu: "門", mau: "#2B3A55"
  });
  DS.push({
    key: "cu_mon_ham", he: "Tử Vi", sao: "cu_mon", bac: "ham",
    ten: "Thầy Kiện Lời Gai",
    phu: "Nhạy với điều khuất tất, nói thẳng đến mức gai góc, hay vướng vào thị phi.",
    cau: "Bạn giống như một thầy kiện quen nhận những vụ khó: không có gì sẵn trong tay, chỉ có sự lì lợm và đôi tai bắt được mọi điều khuất tất. Bạn không dễ tin, và chính vì thế ít khi bị lừa hai lần. Bạn chịu được tiếng, đứng vững trước dư luận, và nói ra điều người khác chỉ dám nghĩ. Khi biết bọc lời gai bằng sự thấu hiểu, bạn trở thành người bảo vệ đáng tin cậy.",
    luu: "Mặt trái là lời nói dễ thành nguồn rắc rối. Trong đời sống hiện đại, đó có thể là những tin nhắn gửi đi lúc nóng, chuyện nói sau lưng bị truyền lại, hay các cuộc cãi vã kéo dài trong nhà. Bạn hay nghi người khác không thật lòng, rồi tự tạo khoảng cách. Thị phi, hiểu lầm, giấy tờ tranh chấp là những thứ cần phòng. Cái miệng làm việc nhiều cũng nhắc bạn chăm họng, răng và dạ dày.",
    bienThe: "Khi Cự Môn sáng, hình mẫu này thành Thầy Kiện Cửa Quan: lời gai được mài thành lý lẽ, dùng để mở cửa chứ không để đâm.",
    net: [["Phản xạ đầu", "Nghi trước, tin sau"], ["Sức bền", "Chịu được áp lực dư luận"], ["Điểm mù", "Nói cho hả rồi phải đi dọn hậu quả"], ["Nơi hợp", "Việc cần soi xét, kiểm tra, phản biện trong khung rõ ràng"]],
    neo: "Gai bảo vệ được hoa, nhưng cũng làm xước tay người hái.",
    kyTu: "舌", mau: "#3A3F4B"
  });

  /* --- Thiên Tướng --- */
  DS.push({
    key: "thien_tuong_sang", he: "Tử Vi", sao: "thien_tuong", bac: "sang",
    ten: "Thị Vệ Lọng Vàng",
    phu: "Đứng đắn, công bằng, có khí chất che chở và luôn giữ thể diện cho người mình phò.",
    cau: "Bạn giống như người thị vệ cầm lọng vàng đi cạnh kiệu lớn: luôn đứng đúng vị trí, giữ bóng mát cho người khác mà vẫn toát lên vẻ đường hoàng. Bạn có óc công bằng, ghét bất công, sẵn lòng đứng ra bênh người yếu thế. Bạn chỉn chu trong ăn mặc, đáng tin trong lời hứa, và là cánh tay phải mà ai cũng muốn có. Sức mạnh của bạn nằm ở sự tận tâm và chừng mực.",
    luu: "Mặt trái là bạn dễ sống cho vai trò hơn cho chính mình. Trong đời sống hiện đại, đó là ôm việc thay cấp trên, đỡ đòn cho đồng nghiệp, hay chi tiền để giữ hình ảnh tươm tất. Bạn ngại từ chối, nhất là với người mình kính trọng. Lòng công bằng có thể khiến bạn ôm bức xúc thay người khác. Nếu người bạn phò không xứng, bạn mệt mà chưa chắc đã chịu buông.",
    bienThe: "Khi Thiên Tướng hãm, hình mẫu này thành Thị Vệ Lọng Rách: vẫn giữ thể diện, nhưng chiếc lọng đã sờn mà chưa dám nghỉ.",
    net: [["Phản xạ đầu", "Đứng ra che chắn, giữ trật tự"], ["Sức bền", "Tận tụy, giữ lời, theo việc tới cùng"], ["Điểm mù", "Không dám đặt nhu cầu của mình lên trước"], ["Nơi hợp", "Quản lý, nhân sự, pháp lý, dịch vụ chỉn chu, thời trang"]],
    neo: "Che lọng cho người là đức; nhớ có lúc đứng dưới bóng mát của chính mình.",
    kyTu: "相", mau: "#315270"
  });
  DS.push({
    key: "thien_tuong_ham", he: "Tử Vi", sao: "thien_tuong", bac: "ham",
    ten: "Thị Vệ Lọng Rách",
    phu: "Hào hiệp, trọng nghĩa, cố giữ thể diện ngay cả khi chiếc lọng đã sờn.",
    cau: "Bạn giống như người thị vệ vẫn cầm chiếc lọng đã rách mép, đứng thẳng lưng bên đường: điều kiện không còn như xưa nhưng khí phách thì không đổi. Bạn có lòng nghĩa hiệp, sẵn sàng giúp người dù chính mình đang khó. Bạn biết cách làm cho mọi thứ trông tươm tất từ những gì ít ỏi. Qua nhiều va vấp, bạn hiểu rằng phẩm giá nằm ở cách đứng, không nằm ở chiếc lọng mới.",
    luu: "Mặt trái là gánh thể diện nặng hơn gánh tiền. Trong đời sống hiện đại, bạn có thể cố gánh tiệc tùng, quà cáp, hay hình ảnh trên mạng vượt khả năng thật. Bạn dễ bị nhờ vả rồi bị lợi dụng, và ngại nói không vì sợ mất lòng. Những lần đứng ra bênh vực có lúc kéo bạn vào chuyện không phải của mình. Đôi khi, bạn cần hạ chiếc lọng xuống mà nghỉ một chút.",
    bienThe: "Khi Thiên Tướng sáng, hình mẫu này thành Thị Vệ Lọng Vàng: lòng nghĩa hiệp có chỗ đứng chính danh và được đền đáp xứng đáng.",
    net: [["Phản xạ đầu", "Ra tay giúp, giữ thể diện cho người và mình"], ["Sức bền", "Chịu thiệt mà không than"], ["Điểm mù", "Gồng quá khả năng để không mất hình ảnh"], ["Nơi hợp", "Công việc phục vụ, hỗ trợ, có người dẫn dắt tử tế"]],
    neo: "Lọng rách vẫn che được mưa, nhưng người cầm lọng cũng cần một mái nhà.",
    kyTu: "傘", mau: "#3B4A5A"
  });

  /* --- Thiên Lương --- */
  DS.push({
    key: "thien_luong_sang", he: "Tử Vi", sao: "thien_luong", bac: "sang",
    ten: "Ông Đồ Gốc Đa",
    phu: "Hiền hậu, chín chắn, có sức che chở và thói quen dạy người khác bằng chính cách sống.",
    cau: "Bạn giống như ông đồ ngồi dạy chữ dưới gốc đa đầu làng: bóng cây che cho đám trẻ, lời giảng ôn tồn mà thấm. Bạn có chiều sâu của người từng trải từ khi còn trẻ, biết khuyên đúng lúc, biết đỡ người khác qua lúc khó. Bạn coi trọng nguyên tắc và đạo lý, và thường được nhờ làm người hòa giải. Phúc của bạn là hay gặp chuyện dữ hóa lành, gặp nạn có người đỡ.",
    luu: "Mặt trái của bóng đa là thói quen che cả những người đã đủ lớn. Trong đời sống hiện đại, bạn có thể thành người khuyên răn không ngừng, sửa từng việc nhỏ của con cái hay đồng nghiệp trẻ. Bạn tin mình đúng về lẽ phải, nên khó nghe ý kiến trái chiều. Lo việc thiên hạ nhiều có khi khiến chuyện nhà bị lơ. Đôi lúc bạn cần ngồi nghe hơn là ngồi giảng.",
    bienThe: "Khi Thiên Lương hãm, hình mẫu này thành Ông Đồ Lỡ Bến: vẫn mang chữ nghĩa và lòng tốt, nhưng phải phiêu bạt mới tìm được chỗ ngồi dạy.",
    net: [["Phản xạ đầu", "Che chở, khuyên giải, tìm lẽ phải"], ["Sức bền", "Bền bỉ, chín chắn, càng lớn tuổi càng có uy"], ["Điểm mù", "Giảng nhiều hơn người khác muốn nghe"], ["Nơi hợp", "Y tế, giáo dục, tư vấn, công tác xã hội, pháp lý"]],
    neo: "Bóng đa che mát được cả làng vì nó không vội lớn.",
    kyTu: "蔭", mau: "#556B2F"
  });
  DS.push({
    key: "thien_luong_ham", he: "Tử Vi", sao: "thien_luong", bac: "ham",
    ten: "Ông Đồ Lỡ Bến",
    phu: "Tốt bụng, nhiều lý tưởng, hay đi xa và hay gánh việc của người khác dọc đường.",
    cau: "Bạn giống như ông đồ lỡ chuyến đò cuối ngày, đành dạy chữ cho bọn trẻ ở một bến sông lạ: không được ngồi ở chỗ của mình, nhưng đi đến đâu cũng để lại một chút chữ nghĩa và tình người. Bạn có lý tưởng, có lòng muốn giúp đời, và chịu được cảnh thiếu thốn. Những chuyến đi xa, những lần đổi chỗ khiến bạn rộng hiểu biết hơn người chỉ ở yên một nơi.",
    luu: "Mặt trái là lòng tốt thiếu điểm dừng. Trong đời sống hiện đại, bạn có thể cho vay mà không đòi, nhận việc không công vì ngại từ chối, hay theo đuổi một lý tưởng mà quên đường mưu sinh. Bạn dễ thấy đời bất công và trở nên cô độc với nỗi bất bình của mình. Cảm giác lỡ thời có thể làm bạn chán nản, trong khi thứ bạn cần chỉ là một bến đỗ đủ lâu.",
    bienThe: "Khi Thiên Lương sáng, hình mẫu này về ngồi làm Ông Đồ Gốc Đa: lòng tốt có chốn, lời khuyên có người nghe.",
    net: [["Phản xạ đầu", "Giúp trước, hỏi điều kiện sau"], ["Sức bền", "Chịu thiếu thốn tốt, lạc quan về đường dài"], ["Điểm mù", "Thiếu ranh giới với người nhờ vả"], ["Nơi hợp", "Công tác cộng đồng, thiện nguyện, nghề phải đi xa, nghiên cứu"]],
    neo: "Lỡ một chuyến đò không phải lỡ cả đời, miễn bạn chọn được một bến để dừng.",
    kyTu: "梁", mau: "#4F5D3A"
  });

  /* --- Thất Sát --- */
  DS.push({
    key: "that_sat_sang", he: "Tử Vi", sao: "that_sat", bac: "sang",
    ten: "Hiệu Úy Trấn Ải",
    phu: "Quyết đoán, độc lập, sinh ra để đứng ở tiền tuyến và giữ những nơi người khác ngại đến.",
    cau: "Bạn giống như viên hiệu úy được cử ra trấn giữ một cửa ải biên cương: nơi gió lớn, ít người, mọi quyết định phải đưa ra nhanh và tự chịu trách nhiệm. Bạn không cần ai thúc, tự đặt mục tiêu rồi lao tới. Khó khăn càng lớn, bạn càng tỉnh táo. Bạn quen làm việc một mình, giỏi mở đường ở những vùng chưa có lối, và người dưới quyền nể bạn vì bạn luôn đi trước họ.",
    luu: "Mặt trái là bạn khó lùi và khó chờ. Trong đời sống hiện đại, bạn dễ va chạm với cấp trên chậm chạp, bỏ việc khi thấy bị kìm, hay làm đến kiệt sức chỉ vì không chịu thua. Bạn ít khi chia sẻ yếu đuối, nên người thân có lúc thấy bạn lạnh. Tính nóng và sự liều có thể dẫn đến chấn thương, va chạm khi lái xe, chơi thể thao hay làm việc nặng.",
    bienThe: "Khi Thất Sát hãm, hình mẫu này thành Lính Thú Lạc Đồn: vẫn gan dạ, nhưng phải chiến đấu ở nơi không phải trận của mình.",
    net: [["Phản xạ đầu", "Xông lên trước, hành động thay lời nói"], ["Sức bền", "Chịu áp lực cực tốt, càng khó càng lì"], ["Điểm mù", "Đánh giá thấp cái giá của sự liều"], ["Nơi hợp", "Khởi nghiệp, kỹ thuật hiện trường, thể thao, xử lý khủng hoảng"]],
    neo: "Bạn giữ ải giỏi nhất khi biết ải nào thật sự đáng giữ.",
    kyTu: "關", mau: "#555E66"
  });
  DS.push({
    key: "that_sat_ham", he: "Tử Vi", sao: "that_sat", bac: "ham",
    ten: "Lính Thú Lạc Đồn",
    phu: "Gan dạ, chịu khổ, nhưng hay phải chiến đấu ở những trận không do mình chọn.",
    cau: "Bạn giống như người lính thú lạc khỏi đồn mình giữa vùng biên: không có lệnh, không có đồng đội, chỉ có bản năng sinh tồn và ý chí đi tiếp. Bạn quen tự lo cho mình từ sớm, chịu được gian khổ mà nhiều người không tưởng tượng nổi. Bạn trải qua nhiều thăng trầm, và mỗi lần ngã là một lần học cách đứng vững hơn. Khi tìm được đồn của mình, bạn là người lính không ai thay được.",
    luu: "Mặt trái là cảm giác lúc nào cũng phải phòng thủ. Trong đời sống hiện đại, bạn dễ đổi nghề liên tục, đi làm xa, hay rơi vào những công việc nặng nhọc mà ít được ghi nhận. Bạn phản ứng gắt khi bị dồn, và có thể đốt cầu với cả người từng giúp mình. Chấn thương, tai nạn khi vội và những quyết định bốc đồng về tiền là thứ bạn cần giảm tốc để tránh.",
    bienThe: "Khi Thất Sát đắc địa, hình mẫu này về làm Hiệu Úy Trấn Ải: sự gan dạ có đúng chiến tuyến và có quyền chỉ huy.",
    net: [["Phản xạ đầu", "Phòng thủ, đáp trả ngay khi bị dồn"], ["Sức bền", "Chịu đựng phi thường"], ["Điểm mù", "Coi ai cũng là đối thủ khi đang mệt"], ["Nơi hợp", "Nghề hiện trường, kỹ thuật, vận tải, tự kinh doanh có người cố vấn"]],
    neo: "Người lính lạc đồn chưa thua; anh ta chỉ chưa tìm thấy lá cờ của mình.",
    kyTu: "戍", mau: "#5E5A55"
  });

  /* --- Phá Quân --- */
  DS.push({
    key: "pha_quan_sang", he: "Tử Vi", sao: "pha_quan", bac: "sang",
    ten: "Thợ Rìu Mở Lối",
    phu: "Dám phá cái cũ để dựng cái mới, thấy con đường ở nơi người khác chỉ thấy rừng rậm.",
    cau: "Bạn giống như người thợ rìu đi đầu đoàn khai hoang: chỗ người khác thấy rừng rậm, bạn thấy một con đường đang chờ được mở. Bạn không ngại phá bỏ những thứ đã cũ, kể cả nếp nghĩ của chính mình. Bạn mạnh mẽ, cảm xúc dồi dào, thích thay đổi và có duyên với những khởi đầu. Nhiều bước ngoặt lớn của đời bạn đến từ một lần dám chặt bỏ thứ đang níu chân.",
    luu: "Mặt trái của chiếc rìu là dễ chặt quá tay. Trong đời sống hiện đại, bạn có thể bỏ việc khi đang giận, đập đi làm lại cả một dự án chỉ vì chán, hay tiêu một khoản lớn cho một cú làm lại cuộc đời. Bạn dễ mất kiên nhẫn với người chậm, và tình cảm có lúc đến nhanh đi nhanh. Sự mạnh tay cũng làm cơ thể bạn hao, nhất là thận, khí huyết và giấc ngủ.",
    bienThe: "Khi Phá Quân hãm, hình mẫu này thành Thợ Rìu Chặt Cầu: vẫn sức mạnh ấy, nhưng dễ chặt luôn cả lối về.",
    net: [["Phản xạ đầu", "Đập bỏ cái không ổn, làm lại từ đầu"], ["Sức bền", "Bùng nổ mạnh, hồi phục nhanh sau đổ vỡ"], ["Điểm mù", "Phá nhanh hơn dựng"], ["Nơi hợp", "Cải tổ, khởi nghiệp, xây dựng, kỹ thuật, nghề sáng tạo đột phá"]],
    neo: "Rìu để mở lối, không phải để chặt mọi cái cây trên đường.",
    kyTu: "開", mau: "#1F3A4D"
  });
  DS.push({
    key: "pha_quan_ham", he: "Tử Vi", sao: "pha_quan", bac: "ham",
    ten: "Thợ Rìu Chặt Cầu",
    phu: "Mạnh mẽ, bốc đồng, hay chặt đứt những gì làm mình khó chịu, kể cả lối về.",
    cau: "Bạn giống như người thợ rìu qua sông rồi chặt luôn chiếc cầu sau lưng: một hành động vừa liều vừa dứt khoát, buộc bạn chỉ còn đường tiến. Bạn có sức sống mãnh liệt, dám làm lại từ con số không nhiều lần. Bạn hiểu đổ vỡ không phải là hết, và từ những lần trắng tay, bạn học được cách sống gọn và tự lập. Khi giữ lại được một chiếc cầu, bạn sẽ thấy mình đi xa hơn.",
    luu: "Mặt trái là thói cắt đứt thay vì hàn gắn. Trong đời sống hiện đại, đó là nghỉ việc không báo trước, chặn liên lạc sau một trận cãi, hay bán tháo khi mất bình tĩnh. Những khởi đầu liên tục làm vốn liếng khó tích tụ. Bạn có thể thấy cô đơn sau những lần đốt cầu. Va chạm, tai nạn khi vội, và những cơn giận bùng lên đều cần một cái van xả lành mạnh.",
    bienThe: "Khi Phá Quân sáng, hình mẫu này thành Thợ Rìu Mở Lối: sức phá được dùng để mở đường, và cầu cũ được giữ lại cho người sau.",
    net: [["Phản xạ đầu", "Cắt đứt, rời đi, làm lại"], ["Sức bền", "Sống sót qua đổ vỡ, đứng dậy từ trắng tay"], ["Điểm mù", "Không giữ lại chiếc cầu nào để quay về"], ["Nơi hợp", "Nghề cần dám làm, có quy tắc an toàn và người cùng giữ nhịp"]],
    neo: "Qua sông rồi hãy để chiếc cầu đứng yên; biết đâu có ngày bạn cần quay lại.",
    kyTu: "破", mau: "#3A4450"
  });

  /* ======================================================================
   * TỬ VI — cung Mệnh vô chính diệu
   * ==================================================================== */
  DS.push({
    key: "vcd_thuong", he: "Tử Vi", sao: null, bac: "thuong",
    ten: "Kép Hát Trăm Vai",
    phu: "Linh hoạt, dễ thích nghi, mượn màu của hoàn cảnh và đóng được nhiều vai.",
    cau: "Bạn giống như người kép hát đã từng diễn trăm vai: hôm nay là tướng, mai là thư sinh, mốt là lão nông, vai nào cũng có hồn. Cung Mệnh không có chính tinh tọa thủ khiến bạn không bị đóng khung trong một tính cách cố định, mà mượn sức của cung đối diện. Bạn đọc được người xung quanh, tận dụng được hoàn cảnh, và sống được ở nhiều kiểu môi trường. Sự rộng mở ấy là một tài sản hiếm.",
    luu: "Mặt trái của trăm vai là đôi khi quên mất gương mặt thật. Trong đời sống hiện đại, bạn dễ chạy theo kỳ vọng của gia đình, của cấp trên, của mạng xã hội, rồi giật mình không biết mình thật sự muốn gì. Bạn dễ bị ảnh hưởng bởi người ở gần nhất. Quyết định lớn thường chần chừ vì thấy cái hay của mọi phương án. Đặt cho mình vài điều không đổi sẽ giúp bạn đứng vững hơn.",
    bienThe: "Khi cung Mệnh vô chính diệu gặp Tuần hoặc Triệt, hình mẫu này thành Kép Hát Sau Màn: chậm lộ diện, nhưng càng về sau càng có vai chính.",
    net: [["Phản xạ đầu", "Quan sát, nhập vai theo hoàn cảnh"], ["Sức bền", "Thích nghi tốt, ít khi gãy"], ["Điểm mù", "Dễ đánh mất chính kiến trước người mạnh"], ["Nơi hợp", "Nghề cần linh hoạt: truyền thông, dịch vụ, đối ngoại, nghệ thuật"]],
    neo: "Bạn đóng được trăm vai; hãy chọn lấy một vai để là chính mình.",
    kyTu: "鏡", mau: "#5B5F63"
  });
  DS.push({
    key: "vcd_tt", he: "Tử Vi", sao: null, bac: "tt",
    ten: "Kép Hát Sau Màn",
    phu: "Khởi đầu lặng lẽ, nhiều tài năng chưa lộ, nở muộn mà bền.",
    cau: "Bạn giống như người kép hát đứng sau tấm màn nhung: khán giả chưa thấy mặt, nhưng bạn đã thuộc lòng mọi lời thoại, mọi bước diễn. Cung Mệnh vô chính diệu lại có Tuần hoặc Triệt án ngữ, như tấm màn che bớt ánh đèn những năm đầu đời. Chính quãng chờ ấy cho bạn thời gian quan sát, rèn nghề và hiểu người. Khi màn kéo lên, thường sau tuổi ba mươi, bạn bước ra với sự chín chắn ít ai có.",
    luu: "Mặt trái của quãng sau màn là cảm giác mình chậm hơn bạn bè. Trong đời sống hiện đại, khi ai cũng khoe thành tích sớm, bạn dễ tự ti, so sánh, hoặc vội nhận một vai không hợp chỉ để được lên sân khấu. Những năm đầu có thể nhiều lần dang dở, đổi hướng. Bạn ngại bộc lộ, nên có khi cơ hội đi qua mà người ta không biết bạn đã sẵn sàng.",
    bienThe: "Khi cung Mệnh vô chính diệu không bị Tuần, Triệt chắn, hình mẫu này thành Kép Hát Trăm Vai: lên sân khấu sớm hơn và đổi vai linh hoạt hơn.",
    net: [["Phản xạ đầu", "Lùi lại quan sát, chờ thời điểm"], ["Sức bền", "Nhẫn nại, nở muộn mà bền"], ["Điểm mù", "Tự ti vì so nhịp mình với người khác"], ["Nơi hợp", "Nghề cần tích lũy lâu: chuyên môn sâu, nghiên cứu, thủ công, nghệ thuật"]],
    neo: "Màn kéo lên muộn không có nghĩa là vai nhỏ.",
    kyTu: "幕", mau: "#5A5550"
  });

  /* ======================================================================
   * BÁT TỰ — 10 nhật chủ × {vượng, nhược}
   * ==================================================================== */
  /* --- Giáp Mộc --- */
  DS.push({
    key: "bt_giap_vuong", he: "Bát Tự", can: "Giáp", bac: "vuong",
    ten: "Lý Trưởng Rừng Lim",
    phu: "Thẳng như cây lim, vững như rừng già, quen đứng mũi chịu sào cho người khác.",
    cau: "Bạn giống như vị lý trưởng của một làng ven rừng lim: thẳng lưng như gỗ quý, nói một là một, và ai trong làng có chuyện cũng tìm đến. Nhật chủ Giáp Mộc vượng cho bạn sức vươn lên mạnh, lòng tự tôn cao và tinh thần trách nhiệm tự nhiên. Bạn thích dựng những thứ lâu bền, ghét việc nửa vời. Ở đâu cần một cột trụ, ở đó bạn đứng vào mà không cần ai mời.",
    luu: "Mặt trái của cây lim là khó uốn. Trong đời sống hiện đại, bạn dễ cứng đầu trong tranh luận, khó chấp nhận cấp trên kém mình, và ôm việc vì nghĩ không ai làm tốt bằng. Bạn hay coi lời khuyên là sự can thiệp. Khi sức quá dư mà không có chỗ thoát, bạn dễ cáu gắt, căng cơ vai gáy, gan mật làm việc quá tải. Bạn cần một việc đủ lớn để sức có chỗ tỏa ra.",
    bienThe: "Khi Giáp Mộc nhược, hình mẫu này thành Đồng Tử Giữ Rừng: vẫn dáng thẳng ấy, nhưng cần đất và nước nâng đỡ để lớn.",
    net: [["Phản xạ đầu", "Đứng ra nhận trách nhiệm, dựng khung cho việc"], ["Sức bền", "Rất bền, càng gió càng đứng thẳng"], ["Điểm mù", "Cứng, khó cúi xuống nghe người khác"], ["Nơi hợp", "Vai trò dẫn dắt, xây dựng tổ chức, giáo dục, dự án dài hạn"]],
    neo: "Cây thẳng nhất rừng cũng cần biết nghiêng theo gió một chút để khỏi gãy.",
    kyTu: "甲", mau: "#3E5B33"
  });
  DS.push({
    key: "bt_giap_nhuoc", he: "Bát Tự", can: "Giáp", bac: "nhuoc",
    ten: "Đồng Tử Giữ Rừng",
    phu: "Một mầm cây thẳng đang lớn, nhiều chí hướng nhưng cần đất tốt và người nâng đỡ.",
    cau: "Bạn giống như cậu đồng tử được giao giữ một khu rừng non: vóc còn nhỏ mà việc thì lớn, nhưng trong lòng có một ý chí vươn lên rất thẳng. Nhật chủ Giáp Mộc nhược nghĩa là cái cây của bạn có gốc tốt nhưng chưa đủ đất, đủ nước. Bạn học nhanh khi có thầy giỏi, lớn nhanh khi gặp môi trường lành. Lòng tự trọng và tính ngay thẳng là vốn quý bạn mang theo từ đầu.",
    luu: "Mặt trái là bạn dễ ôm những việc lớn hơn sức trước khi kịp đủ gốc. Trong đời sống hiện đại, đó là nhận trách nhiệm quá sớm, gánh kỳ vọng của cả gia đình, hay so mình với những cây đã cao. Bạn ngại xin giúp vì sợ bị coi là yếu. Khi kiệt sức, bạn dễ mất phương hướng, thấy mình nhỏ bé. Gan, mắt, gân cơ và giấc ngủ là chỗ cần chăm khi bạn căng.",
    bienThe: "Khi Giáp Mộc vượng, hình mẫu này thành Lý Trưởng Rừng Lim: mầm non đã thành rừng, có thể che cho người khác.",
    net: [["Phản xạ đầu", "Cố đứng thẳng, ngại tựa vào ai"], ["Sức bền", "Bền khi có người thầy, nguồn học và nơi bám rễ"], ["Điểm mù", "Nhận việc vượt sức để chứng minh mình"], ["Nơi hợp", "Môi trường có người dìu dắt, tổ chức lớn, nghề có lộ trình rõ"]],
    neo: "Cây non không cần vội cao; nó cần rễ đâm đủ sâu.",
    kyTu: "苗", mau: "#4E6640"
  });

  /* --- Ất Mộc --- */
  DS.push({
    key: "bt_at_vuong", he: "Bát Tự", can: "Ất", bac: "vuong",
    ten: "Chủ Vườn Trăm Lan",
    phu: "Mềm mà dai, khéo léo, biết lan tỏa và kết nối như một khu vườn trăm loài.",
    cau: "Bạn giống như người chủ một khu vườn trăm giò lan: biết giò nào ưa nắng sớm, giò nào cần bóng râm, biết khi nào tưới, khi nào để khô. Nhật chủ Ất Mộc vượng cho bạn sự mềm dẻo, khéo léo và khả năng len vào những nơi người cứng rắn không tới được. Bạn có con mắt thẩm mỹ, giỏi vun đắp các mối quan hệ, và sống dai như dây leo qua mọi mùa.",
    luu: "Mặt trái là sự khéo léo đôi khi thành lắt léo. Trong đời sống hiện đại, bạn dễ ôm quá nhiều mối quan hệ, khó dứt khoát nói không, và để mọi người phải đoán ý. Khi sức dư mà không có hướng, bạn dễ ganh đua ngầm, so bì với người cùng lứa. Bạn hay giữ chuyện trong lòng, tích tụ thành mệt mỏi ở gan, vai gáy và hệ thần kinh.",
    bienThe: "Khi Ất Mộc nhược, hình mẫu này thành Môn Khách Vườn Lan: vẫn tinh tế, nhưng cần một giàn đỡ vững mới vươn được.",
    net: [["Phản xạ đầu", "Mềm mỏng, đi đường vòng để đạt mục đích"], ["Sức bền", "Dai dẳng, chịu được thời tiết xấu"], ["Điểm mù", "Vòng vo quá mức, người khác khó hiểu ý"], ["Nơi hợp", "Thiết kế, đối ngoại, nhân sự, chăm sóc, nghề cần sự khéo léo"]],
    neo: "Lan không mọc thẳng như lim, nhưng nó nở ở những nơi lim không đứng nổi.",
    kyTu: "乙", mau: "#4F6B3F"
  });
  DS.push({
    key: "bt_at_nhuoc", he: "Bát Tự", can: "Ất", bac: "nhuoc",
    ten: "Môn Khách Vườn Lan",
    phu: "Tinh tế, khéo chiều lòng, cần một chỗ dựa tốt để tài năng có giàn mà leo.",
    cau: "Bạn giống như một môn khách sống trong vườn lan của một nhà quyền quý: tài hoa, nhã nhặn, được quý vì sự tinh tế và biết điều. Nhật chủ Ất Mộc nhược nghĩa là sợi dây leo của bạn cần một giàn đỡ, có thể là một người thầy, một tổ chức hay một người bạn đời vững chãi. Bạn biết lắng nghe, biết uyển chuyển, và làm đẹp cho mọi thứ mình chạm vào khi được đặt đúng chỗ.",
    luu: "Mặt trái là bạn dễ phụ thuộc vào chỗ dựa. Trong đời sống hiện đại, bạn có thể ở lại quá lâu trong một công việc an toàn nhưng không lớn thêm, hay để người khác quyết thay những chuyện quan trọng. Bạn hay lo bị bỏ rơi, và vì thế chiều người quá mức. Áp lực nhiều có thể khiến bạn mất ngủ, tiêu hóa kém, và dễ bị cuốn theo cảm xúc của người gần nhất.",
    bienThe: "Khi Ất Mộc vượng, hình mẫu này thành Chủ Vườn Trăm Lan: từ người tựa giàn thành người dựng giàn cho người khác.",
    net: [["Phản xạ đầu", "Chiều lòng, tìm chỗ dựa an toàn"], ["Sức bền", "Mềm mà không gãy, chịu được thay đổi"], ["Điểm mù", "Đánh mất tiếng nói riêng để giữ hòa khí"], ["Nơi hợp", "Tổ chức có văn hóa tốt, vai phụ tá, nghệ thuật, chăm sóc"]],
    neo: "Tựa giàn không phải là yếu; chỉ cần nhớ hoa là của bạn.",
    kyTu: "蘭", mau: "#5A6B48"
  });

  /* --- Bính Hỏa --- */
  DS.push({
    key: "bt_binh_vuong", he: "Bát Tự", can: "Bính", bac: "vuong",
    ten: "Trưởng Hội Rước Đuốc",
    phu: "Rực rỡ, hào phóng, đi đến đâu là thắp sáng đến đó.",
    cau: "Bạn giống như vị trưởng hội rước đuốc trong đêm lễ lớn: giơ cao ngọn lửa, đi đầu đoàn người, và cả con đường sáng rực theo bước chân. Nhật chủ Bính Hỏa vượng cho bạn sự nhiệt tình, cởi mở và sức lan tỏa mạnh. Bạn nói thẳng, cho hào phóng, thích làm việc lớn có nhiều người cùng góp tay. Ở bạn có sức hút của một ngày nắng đẹp, khiến người khác muốn bước ra ngoài.",
    luu: "Mặt trái của ngọn đuốc lớn là dễ cháy lan và cháy nhanh. Trong đời sống hiện đại, bạn dễ hăng hái nhận việc rồi bỏ dở khi hết hứng, nói trước khi nghĩ, và chi tiêu rộng tay để giữ hình ảnh. Bạn ghét bị lu mờ. Khi lửa quá vượng mà không có chỗ dùng, bạn dễ nóng nảy, mất ngủ; huyết áp và tim mạch là chỗ cần theo dõi định kỳ.",
    bienThe: "Khi Bính Hỏa nhược, hình mẫu này thành Phu Đuốc Đêm Mưa: vẫn mang lửa, nhưng phải che chắn cho ngọn lửa khỏi tắt.",
    net: [["Phản xạ đầu", "Nhiệt tình nhận lời, đi đầu"], ["Sức bền", "Bùng mạnh, cần nạp lại thường xuyên"], ["Điểm mù", "Nói thẳng quá đà, hứa nhanh hơn làm"], ["Nơi hợp", "Truyền thông, giảng dạy, tổ chức sự kiện, kinh doanh hướng ngoại"]],
    neo: "Ngọn đuốc đẹp nhất khi nó soi đường, không phải khi nó đốt cháy.",
    kyTu: "丙", mau: "#A0412D"
  });
  DS.push({
    key: "bt_binh_nhuoc", he: "Bát Tự", can: "Bính", bac: "nhuoc",
    ten: "Phu Đuốc Đêm Mưa",
    phu: "Ấm áp, nhiều thiện chí, giữ ngọn lửa của mình qua những đêm mưa gió.",
    cau: "Bạn giống như người phu đuốc đi trong đêm mưa: một tay cầm đuốc, một tay che, cố giữ cho ngọn lửa không tắt để đoàn người phía sau khỏi lạc. Nhật chủ Bính Hỏa nhược nghĩa là ánh sáng của bạn có thật nhưng dễ bị dập. Bạn có lòng tốt, có tinh thần trách nhiệm, và hiểu giá trị của sự ấm áp vì từng biết lạnh. Khi được tiếp sức đúng lúc, bạn tỏa sáng rất bất ngờ.",
    luu: "Mặt trái là bạn dễ dốc hết lửa cho người khác rồi tự nguội. Trong đời sống hiện đại, đó là lúc bạn cố tỏ ra vui vẻ trong khi kiệt sức, nhận lời giúp khi chính mình đang khó, hay dễ chán nản khi bị phê bình. Năng lượng của bạn lên xuống theo mùa và theo người quanh mình. Tim, mắt, tuần hoàn và thân nhiệt là những chỗ cần được giữ ấm.",
    bienThe: "Khi Bính Hỏa vượng, hình mẫu này thành Trưởng Hội Rước Đuốc: ngọn lửa gặp gió thuận, soi được cả con đường dài.",
    net: [["Phản xạ đầu", "Giúp người khác trước, che lửa cho mình sau"], ["Sức bền", "Bền nhờ có người đồng hành tiếp sức"], ["Điểm mù", "Dễ nản khi môi trường lạnh nhạt"], ["Nơi hợp", "Môi trường ấm áp, đội nhóm gắn bó, nghề chăm sóc, giáo dục"]],
    neo: "Đuốc nhỏ trong mưa quý hơn lửa lớn giữa trưa.",
    kyTu: "炬", mau: "#8A4B3A"
  });

  /* --- Đinh Hỏa --- */
  DS.push({
    key: "bt_dinh_vuong", he: "Bát Tự", can: "Đinh", bac: "vuong",
    ten: "Thủ Từ Đèn Nến",
    phu: "Ấm, sâu và bền như ngọn nến trong đền, soi rõ những góc người khác bỏ qua.",
    cau: "Bạn giống như vị thủ từ trông coi hàng trăm ngọn đèn nến trong một ngôi đền cổ: biết ngọn nào sắp tàn để thay, biết góc nào cần thêm ánh sáng. Nhật chủ Đinh Hỏa vượng cho bạn trí tuệ tinh tế, sự tận tâm và khả năng soi thấu chi tiết. Bạn không ồn ào, nhưng ánh sáng của bạn bền và ấm. Người đến gần bạn thấy được dẫn đường mà không bị chói mắt.",
    luu: "Mặt trái của người giữ nến là dễ lo toan quá mức. Trong đời sống hiện đại, bạn hay soi kỹ đến mức khó buông, giữ ý kiến riêng mà không nói, rồi nung nấu bên trong. Khi lửa quá vượng, bạn dễ nhạy cảm, tự ái, và đốt mình bằng những suy nghĩ lặp đi lặp lại. Tim, giấc ngủ và đôi mắt là chỗ cần được nghỉ sau những đêm làm việc muộn.",
    bienThe: "Khi Đinh Hỏa nhược, hình mẫu này thành Chú Tiểu Khêu Đèn: vẫn tận tâm, nhưng ngọn lửa nhỏ cần được che và tiếp dầu.",
    net: [["Phản xạ đầu", "Quan sát kỹ, soi từng chi tiết"], ["Sức bền", "Bền bỉ, cháy lâu mà đều"], ["Điểm mù", "Nung nấu trong lòng thay vì nói ra"], ["Nơi hợp", "Nghiên cứu, tư vấn, y học, văn chương, nghề cần sự tinh tế"]],
    neo: "Ngọn nến không cần soi cả bầu trời; nó chỉ cần soi đủ trang sách.",
    kyTu: "丁", mau: "#93432F"
  });
  DS.push({
    key: "bt_dinh_nhuoc", he: "Bát Tự", can: "Đinh", bac: "nhuoc",
    ten: "Chú Tiểu Khêu Đèn",
    phu: "Hiền lành, chăm chỉ, kiên nhẫn giữ một ngọn lửa nhỏ qua đêm dài.",
    cau: "Bạn giống như chú tiểu thức khuya khêu bấc cho ngọn đèn dầu trên bàn thờ: việc nhỏ, ít ai thấy, nhưng nếu không có chú thì gian chính tối om. Nhật chủ Đinh Hỏa nhược cho bạn sự nhẫn nại, lòng tận tụy và trực giác tốt. Bạn biết lắng nghe, biết quan tâm đến người yếu thế. Ngọn lửa của bạn nhỏ nhưng thật, và lớn dần khi gặp đúng người thầy, đúng người bạn.",
    luu: "Mặt trái là bạn dễ tự coi nhẹ mình. Trong đời sống hiện đại, bạn có thể làm việc phía sau rất lâu mà không dám đòi vị trí, hay để người khác nhận phần công của mình. Bạn dễ lo lắng, bồn chồn, ngủ không sâu khi có chuyện chưa xong. Năng lượng xuống thấp vào mùa lạnh và khi phải ở giữa đám đông ồn ào lâu, nên bạn cần những khoảng yên tĩnh để nạp lại.",
    bienThe: "Khi Đinh Hỏa vượng, hình mẫu này thành Thủ Từ Đèn Nến: từ người giữ một ngọn đèn thành người giữ cả gian đền sáng.",
    net: [["Phản xạ đầu", "Lặng lẽ làm, không đòi hỏi"], ["Sức bền", "Nhẫn nại, bền nếu được nghỉ đúng lúc"], ["Điểm mù", "Tự hạ thấp giá trị của mình"], ["Nơi hợp", "Nghề cần sự tỉ mỉ, chăm sóc, hỗ trợ, môi trường yên tĩnh"]],
    neo: "Ngọn lửa nhỏ vẫn đủ để một người khác tìm thấy đường.",
    kyTu: "燭", mau: "#8E4A36"
  });

  /* --- Mậu Thổ --- */
  DS.push({
    key: "bt_mau_vuong", he: "Bát Tự", can: "Mậu", bac: "vuong",
    ten: "Quan Đê Mùa Lũ",
    phu: "Vững như núi, đáng tin như con đê, quen đứng chặn những dòng nước dữ.",
    cau: "Bạn giống như vị quan đê đứng trên mặt đê giữa mùa lũ: nước dâng tới đâu, bạn có mặt tới đó, lệnh ra chắc chắn và người ta tin vì biết bạn không bỏ chạy. Nhật chủ Mậu Thổ vượng cho bạn sự vững chãi, đáng tin và sức chịu tải lớn. Bạn giữ lời, trọng chữ tín, và là chỗ dựa cho cả gia đình lẫn đồng nghiệp. Khi bạn đã đứng vào, việc lớn tự nhiên yên.",
    luu: "Mặt trái của con đê là cứng và chậm thay đổi. Trong đời sống hiện đại, bạn dễ bảo thủ với cách làm cũ, chậm làm quen với công nghệ mới, hay ôm hết trách nhiệm mà không chia bớt. Bạn ít thể hiện cảm xúc, nên người thân đôi khi thấy bạn khó gần. Ăn nhiều, ít vận động, dạ dày và tỳ vị là những chỗ cần chú ý khi bạn ngồi một chỗ quá lâu.",
    bienThe: "Khi Mậu Thổ nhược, hình mẫu này thành Phu Đê Đội Đất: vẫn kiên nhẫn đắp đê, nhưng cần thêm người, thêm đất mới chặn được lũ.",
    net: [["Phản xạ đầu", "Giữ vững vị trí, ổn định tình hình"], ["Sức bền", "Chịu tải rất lớn, kiên trì hiếm có"], ["Điểm mù", "Cứng nhắc, chậm đổi khi cần đổi"], ["Nơi hợp", "Xây dựng, nhà đất, quản trị, hành chính, nghề cần uy tín lâu dài"]],
    neo: "Đê cao không phải để ngăn sông chảy, mà để sông chảy đúng chỗ.",
    kyTu: "戊", mau: "#7F6230"
  });
  DS.push({
    key: "bt_mau_nhuoc", he: "Bát Tự", can: "Mậu", bac: "nhuoc",
    ten: "Phu Đê Đội Đất",
    phu: "Chăm chỉ, nhẫn nại, góp từng gánh đất để dựng lên một nền móng vững.",
    cau: "Bạn giống như người phu đê đội từng gánh đất lên mặt đê trước mùa nước: mỗi gánh nhỏ, nhưng góp lại thành con đê giữ cả làng. Nhật chủ Mậu Thổ nhược nghĩa là nền đất của bạn cần được bồi thêm, bằng kiến thức, sức khỏe, người đồng hành và thời gian. Bạn chịu khó, thực tế, ít đòi hỏi, và hiểu rằng mọi thứ bền đều được xây chậm, từng lớp một.",
    luu: "Mặt trái là bạn dễ gánh quá vai trong khi nền chưa chắc. Trong đời sống hiện đại, đó là làm thêm nhiều nơi, gửi tiền về cho cả nhà mà quên dành phần cho mình, hay lo âu triền miên về chuyện an toàn. Bạn ngại thay đổi vì sợ mất chỗ đứng. Dạ dày, tiêu hóa, cơ bắp và cảm giác nặng nề là tín hiệu cơ thể đang cần được bồi lại.",
    bienThe: "Khi Mậu Thổ vượng, hình mẫu này thành Quan Đê Mùa Lũ: nền đất đã dày, đủ sức chỉ huy cả đoạn đê dài.",
    net: [["Phản xạ đầu", "Gánh trước, kêu sau, thường là không kêu"], ["Sức bền", "Bền bỉ với việc lặp lại"], ["Điểm mù", "Quên bồi đất cho chính nền móng của mình"], ["Nơi hợp", "Tổ chức ổn định, nghề có tay nghề, nông nghiệp, xây dựng, hậu cần"]],
    neo: "Đê không dựng bằng một gánh; bạn cũng vậy.",
    kyTu: "堤", mau: "#7A6440"
  });

  /* --- Kỷ Thổ --- */
  DS.push({
    key: "bt_ky_vuong", he: "Bát Tự", can: "Kỷ", bac: "vuong",
    ten: "Lão Nông Bãi Bồi",
    phu: "Màu mỡ, bao dung, biết nuôi người và việc lớn lên từ chính mình.",
    cau: "Bạn giống như người lão nông canh tác trên bãi bồi phù sa: biết đất mùa nào cần cày, mùa nào cần nghỉ, và vụ nào cũng gặt được thứ gì đó. Nhật chủ Kỷ Thổ vượng cho bạn sự bao dung, thực tế và khả năng nuôi dưỡng. Bạn tỉ mỉ, biết tính toán, và rất giỏi biến cái nhỏ thành cái đủ đầy. Người quanh bạn lớn lên nhờ sự chăm chút mà bạn ít khi kể công.",
    luu: "Mặt trái của mảnh đất màu mỡ là ai cũng muốn gieo lên. Trong đời sống hiện đại, bạn dễ bị nhờ vả, lo toan cho quá nhiều người, và giữ những lo âu nhỏ quá lâu. Bạn có thể đa nghi, tính thiệt hơn cả trong quan hệ thân thiết. Khi đất quá dày, bạn chậm và ngại thử cái mới. Dạ dày, tỳ vị và thói quen ăn uống theo cảm xúc là những chỗ cần để ý.",
    bienThe: "Khi Kỷ Thổ nhược, hình mẫu này thành Tá Điền Đất Bạc: vẫn chăm chỉ, nhưng phải cày trên mảnh đất cằn và cần được bồi màu.",
    net: [["Phản xạ đầu", "Chăm lo, sắp xếp chu đáo"], ["Sức bền", "Bền theo mùa vụ, kiên nhẫn chờ quả"], ["Điểm mù", "Lo quá nhiều chuyện nhỏ, tính toán quá kỹ"], ["Nơi hợp", "Giáo dục, chăm sóc, nông nghiệp, kế toán, quản lý vận hành"]],
    neo: "Đất tốt không cần nói mình tốt; mùa màng sẽ nói thay.",
    kyTu: "己", mau: "#86662F"
  });
  DS.push({
    key: "bt_ky_nhuoc", he: "Bát Tự", can: "Kỷ", bac: "nhuoc",
    ten: "Tá Điền Đất Bạc",
    phu: "Cần mẫn, biết điều, cày trên mảnh đất cằn mà vẫn mong một mùa đủ ăn.",
    cau: "Bạn giống như người tá điền cày trên mảnh ruộng đất bạc màu: biết đất không giàu nên phải chăm hơn, bón khéo hơn, và không bỏ phí hạt giống nào. Nhật chủ Kỷ Thổ nhược khiến bạn sớm hiểu giá trị của sự cần cù và tiết kiệm. Bạn khiêm tốn, dễ hòa nhập, biết lắng nghe. Khi được bồi thêm nguồn lực, bạn biến mảnh đất nhỏ thành một vụ mùa khiến ai cũng bất ngờ.",
    luu: "Mặt trái là bạn dễ thấy mình chưa đủ, và gắng làm vừa lòng mọi người. Trong đời sống hiện đại, đó là nhận những việc trả thấp vì ngại đòi, cho người thân vay khi chính mình còn thiếu, hay lo lắng không yên về tương lai. Bạn dễ bị chi phối bởi người mạnh hơn. Tiêu hóa yếu, ăn uống thất thường và cảm giác mệt kéo dài là những điều cần được chăm.",
    bienThe: "Khi Kỷ Thổ vượng, hình mẫu này thành Lão Nông Bãi Bồi: đất đã đủ màu, công sức thành mùa màng.",
    net: [["Phản xạ đầu", "Nhún nhường, chiều theo người khác"], ["Sức bền", "Cần cù, chịu được thiếu thốn"], ["Điểm mù", "Không dám đòi phần xứng đáng"], ["Nơi hợp", "Môi trường ổn định, có người nâng đỡ, nghề tỉ mỉ, dịch vụ"]],
    neo: "Đất bạc màu vẫn trổ bông, nếu người cày không bỏ cuộc.",
    kyTu: "田", mau: "#7D6845"
  });

  /* --- Canh Kim --- */
  DS.push({
    key: "bt_canh_vuong", he: "Bát Tự", can: "Canh", bac: "vuong",
    ten: "Hiệp Khách Gươm Trần",
    phu: "Cương trực, quyết liệt, trọng nghĩa khí và không ngại rút gươm vì lẽ phải.",
    cau: "Bạn giống như một hiệp khách cầm gươm trần đi qua những vùng loạn lạc: thấy chuyện bất bình là ra tay, nói ít mà làm thật. Nhật chủ Canh Kim vượng cho bạn sự cương quyết, dứt khoát và lòng trọng nghĩa. Bạn chịu được thử thách, càng bị ép càng sắc. Bạn đáng tin vì không nói hai lời. Bên cạnh bạn, người ta thấy an toàn như có một lưỡi gươm che phía trước.",
    luu: "Mặt trái của gươm trần là dễ làm người khác đứt tay. Trong đời sống hiện đại, bạn nói thẳng tới mức phũ, ra quyết định nhanh mà ít hỏi ý, và khó chịu với sự vòng vo. Bạn có thể đối đầu cấp trên vì lẽ phải nhưng quên giữ đường lui. Khi kim quá vượng, bạn cứng lại; phổi, ruột và da dễ lên tiếng mỗi khi căng thẳng kéo dài.",
    bienThe: "Khi Canh Kim nhược, hình mẫu này thành Môn Sinh Mài Gươm: chí khí vẫn có, nhưng lưỡi gươm cần được mài thêm.",
    net: [["Phản xạ đầu", "Quyết nhanh, ra tay ngay"], ["Sức bền", "Rất bền, càng rèn càng sắc"], ["Điểm mù", "Thẳng quá mức làm tổn thương người thân"], ["Nơi hợp", "Kỹ thuật, luật, quản lý cải tổ, nghề cần quyết đoán"]],
    neo: "Gươm tốt nhất là gươm biết khi nào nằm yên trong vỏ.",
    kyTu: "庚", mau: "#525C64"
  });
  DS.push({
    key: "bt_canh_nhuoc", he: "Bát Tự", can: "Canh", bac: "nhuoc",
    ten: "Môn Sinh Mài Gươm",
    phu: "Có chí lớn, chịu rèn luyện, đang mài lưỡi gươm của mình cho ngày ra tay.",
    cau: "Bạn giống như một môn sinh ngồi mài gươm bên bờ suối mỗi sớm: lưỡi thép chưa sắc, nhưng chí thì đã thẳng. Nhật chủ Canh Kim nhược nghĩa là phẩm chất cứng cỏi trong bạn cần được nuôi bằng thầy, bằng kỷ luật và thời gian. Bạn có lòng tự trọng, ghét bất công, và chịu học từ những lần va chạm. Đến khi lưỡi gươm đủ sắc, bạn sẽ ngạc nhiên với chính mình.",
    luu: "Mặt trái là bạn dễ rút gươm khi lưỡi chưa sắc. Trong đời sống hiện đại, đó là cãi tay đôi khi chưa đủ dữ kiện, bỏ việc vì tự ái, hay ôm mặc cảm khi bị chê. Bạn dễ nản khi kết quả đến chậm, và nghĩ mình không đủ cứng. Phổi, hơi thở, da và sức đề kháng là chỗ cần chăm, nhất là khi trời chuyển mùa hay bạn làm việc trong không khí ngột ngạt.",
    bienThe: "Khi Canh Kim vượng, hình mẫu này thành Hiệp Khách Gươm Trần: lưỡi gươm đã sắc, đủ sức đi một mình giữa đời.",
    net: [["Phản xạ đầu", "Phản ứng mạnh khi bị xem nhẹ"], ["Sức bền", "Bền nếu có kỷ luật và người thầy"], ["Điểm mù", "Vội ra trận khi chưa sẵn sàng"], ["Nơi hợp", "Nghề có lộ trình rèn luyện rõ: kỹ thuật, thể thao, tay nghề chuyên sâu"]],
    neo: "Mài thêm một sớm, gươm bén thêm một phần.",
    kyTu: "礪", mau: "#5F676E"
  });

  /* --- Tân Kim --- */
  DS.push({
    key: "bt_tan_vuong", he: "Bát Tự", can: "Tân", bac: "vuong",
    ten: "Nghệ Nhân Kim Hoàn",
    phu: "Tinh xảo, cầu toàn, biến những thứ quý thành vật đẹp đáng giữ.",
    cau: "Bạn giống như người nghệ nhân kim hoàn ngồi bên ngọn đèn nhỏ, chạm từng đường hoa văn lên chiếc nhẫn bạc: chậm, kỹ, không chấp nhận một vết xước. Nhật chủ Tân Kim vượng cho bạn con mắt thẩm mỹ, sự tinh tế và tiêu chuẩn cao. Bạn có duyên với cái đẹp, trọng danh dự, và làm cho mọi thứ mình chạm vào trở nên sang hơn. Người ta tìm đến bạn khi cần một thứ thật chỉn chu.",
    luu: "Mặt trái của tiêu chuẩn cao là dễ chê và dễ tự dằn vặt. Trong đời sống hiện đại, bạn có thể sửa đi sửa lại một bản thiết kế, khó hài lòng với đồng nghiệp, hay chi khá nhiều cho những món đồ đẹp. Bạn nhạy cảm với lời phê bình, giữ tự ái lâu. Khi kim quá vượng, bạn dễ tự cô lập trong sự cầu toàn. Da, phổi và đường hô hấp là chỗ cần giữ.",
    bienThe: "Khi Tân Kim nhược, hình mẫu này thành Thợ Đãi Ngọc Suối: vẫn có mắt nhìn ngọc, nhưng phải đãi qua nhiều lớp cát mới thấy.",
    net: [["Phản xạ đầu", "Soi lỗi, chỉnh chi tiết"], ["Sức bền", "Kiên nhẫn trong việc tinh xảo"], ["Điểm mù", "Cầu toàn đến mức chậm trễ"], ["Nơi hợp", "Thiết kế, trang sức, thời trang, tài chính, việc đòi độ chính xác"]],
    neo: "Ngọc đẹp vì được mài; nhưng mài quá tay thì ngọc mỏng.",
    kyTu: "辛", mau: "#625C54"
  });
  DS.push({
    key: "bt_tan_nhuoc", he: "Bát Tự", can: "Tân", bac: "nhuoc",
    ten: "Thợ Đãi Ngọc Suối",
    phu: "Kiên nhẫn, tinh mắt, đãi từng lớp cát để tìm ra hạt ngọc trong chính mình.",
    cau: "Bạn giống như người thợ đãi ngọc bên dòng suối núi: ngày ngày lọc qua bao nhiêu cát sỏi để tìm một viên đá có ánh sáng. Nhật chủ Tân Kim nhược nghĩa là giá trị của bạn có thật nhưng cần thời gian và môi trường để lộ ra. Bạn tinh mắt, nhạy cảm, biết trân trọng cái đẹp nhỏ bé. Sự kiên nhẫn của bạn thường được đền đáp bằng những phát hiện mà người vội vàng bỏ lỡ.",
    luu: "Mặt trái là bạn dễ nghi ngờ giá trị của chính mình. Trong đời sống hiện đại, bạn có thể ngại ứng tuyển vị trí tốt, so mình với người đã thành danh, hay để một lời chê làm tổn thương nhiều ngày. Bạn dễ mệt khi môi trường ồn ào, thô ráp. Da nhạy, hô hấp yếu và giấc ngủ không sâu là những tín hiệu nhắc bạn tìm một chỗ yên để phục hồi.",
    bienThe: "Khi Tân Kim vượng, hình mẫu này thành Nghệ Nhân Kim Hoàn: ngọc đã tìm thấy, giờ là lúc chạm khắc cho đẹp.",
    net: [["Phản xạ đầu", "Lùi lại, quan sát, chọn lọc"], ["Sức bền", "Nhẫn nại, tỉ mỉ, bền với việc chậm"], ["Điểm mù", "Tự hạ giá mình trước người khác"], ["Nơi hợp", "Việc tỉ mỉ, nghiên cứu, thẩm định, nghệ thuật, môi trường lịch sự"]],
    neo: "Hạt ngọc không mất đi chỉ vì còn nằm trong cát.",
    kyTu: "玉", mau: "#6A645B"
  });

  /* --- Nhâm Thủy --- */
  DS.push({
    key: "bt_nham_vuong", he: "Bát Tự", can: "Nhâm", bac: "vuong",
    ten: "Lái Buôn Sông Cái",
    phu: "Rộng rãi, linh hoạt, thông minh, đi đâu cũng mở ra luồng hàng và mối quen.",
    cau: "Bạn giống như người lái buôn đưa thuyền xuôi ngược trên sông cái: biết con nước nào lên, bến nào đông, mặt hàng nào sắp được giá. Nhật chủ Nhâm Thủy vượng cho bạn trí thông minh, tầm nhìn rộng và khả năng thích nghi đáng nể. Bạn thích di chuyển, thích giao thương, và kết nối được những người từ nhiều nơi. Ở bạn có sức chảy của một dòng sông lớn, khó có gì chặn được lâu.",
    luu: "Mặt trái của dòng sông lớn là dễ tràn bờ. Trong đời sống hiện đại, bạn có thể ôm nhiều dự án cùng lúc, bỏ tiền theo cảm hứng, hay sống quá tự do khiến người thân bất an. Bạn ghét bị gò bó, dễ bỏ ngang khi chán. Khi thủy quá vượng, bạn có xu hướng ham vui, thức khuya; thận và hệ bài tiết là những chỗ cần được giữ gìn.",
    bienThe: "Khi Nhâm Thủy nhược, hình mẫu này thành Lái Đò Mùa Cạn: vẫn thạo nghề sông nước, nhưng phải đợi nước lên mới chở được hàng.",
    net: [["Phản xạ đầu", "Tìm luồng, tìm cơ hội, di chuyển"], ["Sức bền", "Linh hoạt, phục hồi nhanh"], ["Điểm mù", "Thiếu bờ, khó cam kết lâu dài"], ["Nơi hợp", "Thương mại, vận tải, du lịch, truyền thông, nghề cần đi lại nhiều"]],
    neo: "Sông lớn mạnh nhờ có bờ; bạn cũng cần những giới hạn của mình.",
    kyTu: "壬", mau: "#22516E"
  });
  DS.push({
    key: "bt_nham_nhuoc", he: "Bát Tự", can: "Nhâm", bac: "nhuoc",
    ten: "Lái Đò Mùa Cạn",
    phu: "Thông minh, kiên nhẫn chờ con nước, biết đưa người qua sông bằng những gì ít ỏi.",
    cau: "Bạn giống như người lái đò giữa mùa nước cạn: lòng sông hẹp lại, đò phải luồn qua bãi cát, nhưng bạn vẫn thuộc từng chỗ sâu chỗ nông để đưa khách sang bờ. Nhật chủ Nhâm Thủy nhược nghĩa là dòng chảy trong bạn cần được tiếp nguồn, bằng kiến thức, người đồng hành và thời gian nghỉ. Bạn khôn ngoan, biết tiết kiệm sức, và hiểu khi nào nên chờ con nước lên.",
    luu: "Mặt trái là bạn dễ lo âu khi nguồn lực thiếu. Trong đời sống hiện đại, đó là cảm giác bất an về tiền, ngần ngại đầu tư cho bản thân, hay để những ý tưởng hay trôi đi vì không dám làm. Bạn dễ bị cuốn theo dòng của người khác, khó giữ hướng riêng. Thận, xương khớp, sự chịu lạnh và trí nhớ là những chỗ cần được bồi bổ khi bạn làm việc quá sức.",
    bienThe: "Khi Nhâm Thủy vượng, hình mẫu này thành Lái Buôn Sông Cái: nước đã lên, thuyền đã đầy, đi được đường xa.",
    net: [["Phản xạ đầu", "Chờ, quan sát, tính đường an toàn"], ["Sức bền", "Kiên nhẫn, khôn ngoan trong thiếu thốn"], ["Điểm mù", "Lo xa đến mức không dám bắt đầu"], ["Nơi hợp", "Tư vấn, nghiên cứu, nghề có nhịp đều, có người cố vấn đi cùng"]],
    neo: "Mùa cạn không kéo dài mãi; người thuộc sông sẽ đi được khi nước lên.",
    kyTu: "舟", mau: "#3D6279"
  });

  /* --- Quý Thủy --- */
  DS.push({
    key: "bt_quy_vuong", he: "Bát Tự", can: "Quý", bac: "vuong",
    ten: "Thầy Cầu Mưa",
    phu: "Sâu lắng, trực giác mạnh, mang sự tươi mát đến cho những nơi khô cằn.",
    cau: "Bạn giống như vị thầy cầu mưa của những làng vùng hạn: ít nói, đọc được gió đổi, nhìn mây là biết sắp có gì. Nhật chủ Quý Thủy vượng cho bạn trực giác sắc bén, trí tưởng tượng phong phú và khả năng thấm sâu vào lòng người. Bạn không ồn ào mà len lỏi, như mưa phùn ngấm xuống đất. Ở đâu khô cằn về tinh thần, sự hiện diện của bạn làm mọi thứ mềm lại.",
    luu: "Mặt trái của mưa nhiều là ẩm và lạnh. Trong đời sống hiện đại, bạn dễ suy nghĩ quá nhiều, sống trong tưởng tượng, hay giữ những điều riêng khiến người thân không hiểu. Bạn có thể đổi ý thất thường, khó đoán. Khi thủy quá vượng, bạn dễ trầm, buồn không rõ lý do; thận và hệ nội tiết cần được giữ ấm, và giấc ngủ cần đúng giờ.",
    bienThe: "Khi Quý Thủy nhược, hình mẫu này thành Đệ Tử Cầu Mưa: trực giác vẫn có, nhưng còn phải học cách gọi đúng cơn mưa.",
    net: [["Phản xạ đầu", "Cảm nhận, linh cảm trước khi lý luận"], ["Sức bền", "Thấm lâu, bền bỉ âm thầm"], ["Điểm mù", "Chìm trong suy nghĩ, khó nói thẳng"], ["Nơi hợp", "Tâm lý, nghệ thuật, nghiên cứu, y học, nghề cần trực giác"]],
    neo: "Mưa phùn không ồn ào, nhưng cánh đồng nào cũng nhớ nó.",
    kyTu: "癸", mau: "#2F4E66"
  });
  DS.push({
    key: "bt_quy_nhuoc", he: "Bát Tự", can: "Quý", bac: "nhuoc",
    ten: "Đệ Tử Cầu Mưa",
    phu: "Nhạy cảm, tinh ý, đang học cách gọi tên và tin vào trực giác của mình.",
    cau: "Bạn giống như người đệ tử theo thầy cầu mưa: đã cảm được gió đổi, ngửi được mùi đất trước cơn mưa, nhưng còn đang học cách tin vào linh cảm của mình. Nhật chủ Quý Thủy nhược nghĩa là giọt nước của bạn trong nhưng ít, cần được tiếp nguồn. Bạn tinh ý, biết quan sát, dễ đồng cảm. Khi có người dẫn dắt, bạn hiểu lòng người sâu sắc, như sương sớm thấm vào từng ngọn cỏ.",
    luu: "Mặt trái là bạn dễ bị cảm xúc của người khác cuốn đi. Trong đời sống hiện đại, bạn có thể hấp thụ căng thẳng của đồng nghiệp, lo thay cho người thân, hay thiếu tự tin khi phải trình bày ý kiến. Bạn dễ khô kiệt nếu không có khoảng riêng. Thận, tai, giấc ngủ và sức đề kháng mùa lạnh là chỗ cần chăm, nhất là sau những giai đoạn làm việc căng.",
    bienThe: "Khi Quý Thủy vượng, hình mẫu này thành Thầy Cầu Mưa: trực giác đã thành nghề, gọi mưa là mưa đến.",
    net: [["Phản xạ đầu", "Đồng cảm, nhập vào cảm xúc người khác"], ["Sức bền", "Bền khi có nguồn tiếp sức và khoảng riêng"], ["Điểm mù", "Không tin vào linh cảm của chính mình"], ["Nơi hợp", "Chăm sóc, tư vấn, nghệ thuật, nghề cần sự tinh ý và yên tĩnh"]],
    neo: "Giọt sương nhỏ nhưng là thứ đầu tiên chạm vào buổi sáng.",
    kyTu: "露", mau: "#3F5A70"
  });

  ND.chanDung = DS;

  /* ======================================================================
   * CHỌN HÌNH MẪU
   * ==================================================================== */
  // Thứ tự ưu tiên chính tinh (SPEC §3): sao đứng trước được chọn khi cung Mệnh có hai sao.
  var THU_TU_CHINH = ["tu_vi", "thien_co", "thai_duong", "vu_khuc", "thien_dong", "liem_trinh", "thien_phu",
    "thai_am", "tham_lang", "cu_mon", "thien_tuong", "thien_luong", "that_sat", "pha_quan"];
  var CAN_KEY = ["giap", "at", "binh", "dinh", "mau", "ky", "canh", "tan", "nham", "quy"];
  var CAN_TEN = { "Giáp": "giap", "Ất": "at", "Bính": "binh", "Đinh": "dinh", "Mậu": "mau",
    "Kỷ": "ky", "Canh": "canh", "Tân": "tan", "Nhâm": "nham", "Quý": "quy" };

  function boDau(s) {
    var t = String(s == null ? "" : s);
    try { t = t.normalize("NFD").replace(/[̀-ͯ]/g, ""); } catch (e) { /* trình duyệt cũ: giữ nguyên */ }
    return t.replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase().replace(/^\s+|\s+$/g, "");
  }
  function coTrong(mang, x) {
    if (!mang || typeof mang.length !== "number") { return false; }
    for (var i = 0; i < mang.length; i++) { if (mang[i] === x) { return true; } }
    return false;
  }

  function cungMenh(laSo) {
    var c = null;
    if (laSo.cung && laSo.menhChi != null) { c = laSo.cung[laSo.menhChi] || null; }
    if (!c && typeof laSo.cungTheoKey === "function") {
      try { c = laSo.cungTheoKey("menh") || null; } catch (e) { c = null; }
    }
    if (!c && laSo.cung && laSo.cung.length) {
      for (var i = 0; i < laSo.cung.length; i++) {
        if (laSo.cung[i] && laSo.cung[i].key === "menh") { c = laSo.cung[i]; break; }
      }
    }
    return c;
  }

  function chonTuVi(laSo) {
    if (!laSo) { return "vcd_thuong"; }
    var cung = cungMenh(laSo);
    var ct = (cung && cung.chinhTinh) || [];
    var tot = null, totKey = null, viTri = 99;
    for (var i = 0; i < ct.length; i++) {
      var s = ct[i];
      var k = s && typeof s === "object" ? s.key : s;
      var vt = THU_TU_CHINH.indexOf(k);
      if (vt >= 0 && vt < viTri) { viTri = vt; tot = s; totKey = k; }
    }
    if (totKey) {
      var sang = tot && typeof tot === "object" ? tot.sang : null;
      return totKey + (sang === "H" ? "_ham" : "_sang");   // M, V, Đ, B (và thiếu) → sang; H → ham
    }
    // Vô chính diệu: xét Tuần/Triệt tại cung Mệnh.
    var chan = !!(cung && (cung.tuan || cung.triet));
    if (!chan) {
      var chi = cung && cung.chi != null ? cung.chi : laSo.menhChi;
      chan = coTrong(laSo.tuan, chi) || coTrong(laSo.triet, chi);
    }
    return chan ? "vcd_tt" : "vcd_thuong";
  }

  function chonBatTu(batTu) {
    if (!batTu || !batTu.nhatChu) { return null; }
    var nc = batTu.nhatChu, ck = null;
    if (typeof nc.can === "number" && CAN_KEY[nc.can]) { ck = CAN_KEY[nc.can]; }
    if (!ck && nc.canTen) {
      ck = CAN_TEN[nc.canTen] || null;
      if (!ck) { var bd = boDau(nc.canTen); if (CAN_KEY.indexOf(bd) >= 0) { ck = bd; } }
    }
    if (!ck) { return null; }
    var kl = batTu.thanVuong ? boDau(batTu.thanVuong.ketLuan) : "";
    return "bt_" + ck + (kl === "nhuoc" ? "_nhuoc" : "_vuong");   // "trung hòa" → _vuong
  }

  ND.chanDungChon = function (laSo, batTu) {
    var tv = "vcd_thuong", bt = null;
    try { tv = chonTuVi(laSo); } catch (e) { tv = "vcd_thuong"; }
    try { bt = chonBatTu(batTu); } catch (e2) { bt = null; }
    return { tuVi: tv, batTu: bt };
  };

  ND.chanDungTim = function (key) {
    for (var i = 0; i < DS.length; i++) { if (DS[i].key === key) { return DS[i]; } }
    return null;
  };
})(typeof window !== "undefined" ? window : globalThis);
