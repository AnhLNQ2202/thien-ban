/* Thiên Bàn — nội dung phụ tinh, phần 1 (ND-PT1)
 * 40 phụ tinh quan trọng, viết đủ trường theo docs/SPEC.md §6.2:
 *   { ten, loai:"tot"|"xau", hanh, nhan, nghia, menh, quan, tai, phu_the, tat_ach, chung }
 * - loai theo phân loại tốt/xấu ở SPEC §3; hanh khớp registry TV.SAO trong tuvi.js.
 * - menh: một đoạn (khoảng 70–110 chữ) khi sao đóng ở cung Mệnh.
 * - quan / tai / phu_the / tat_ach: đoạn ngắn (khoảng 30–60 chữ) khi sao ở cung tương ứng.
 * - chung: 1–2 câu dùng cho cung bất kỳ, có token {cung} (tên cung, không kèm chữ "cung").
 * Toàn bộ câu chữ tự viết theo docs/STYLE.md.
 */
(function (g) {
  "use strict";
  var ND = g.ND = g.ND || {};
  ND.phuTinh = ND.phuTinh || {};
  var P = ND.phuTinh;

  /* ======================================================================
   * LỤC CÁT — Tả Hữu, Xương Khúc, Khôi Việt
   * ==================================================================== */

  P.ta_phu = {
    ten: "Tả Phù",
    loai: "tot",
    hanh: "Thổ",
    nhan: "đôi tay trợ lực",
    nghia: "Trong Tử Vi, **Tả Phù** là sao phụ tá đứng bên tả, chủ về sự trợ giúp, lòng rộng rãi và tài gom người về một mối. Sao đi cặp với Hữu Bật; hai sao gặp nhau thì sức nâng đỡ tăng lên gấp bội.",
    menh: "Có những người đi đâu cũng có ai đó chìa tay ra đúng lúc, không hẳn vì may, mà vì họ dễ khiến người khác muốn giúp. **Tả Phù** đóng ở cung Mệnh cho bạn chất ấy: rộng lượng, biết nghe, biết nhường, và có tài nối những người vốn không quen nhau. Bạn làm việc tập thể tốt hơn làm một mình. Tuy vậy, quen có trợ lực thì dễ chậm tự quyết, và đôi khi cả nể đến mức gánh hộ việc không phải của mình. Hãy dùng sức hút này để dựng một nhóm vững, nhưng giữ cho mình tiếng nói sau cùng.",
    quan: "Ở cung Quan Lộc, **Tả Phù** cho thấy đường nghề đi lên nhờ người: có cấp trên nâng đỡ, có cộng sự chịu gánh cùng. Hợp vai phó, điều phối, quản lý nhóm, nhân sự. Điều cần giữ là đừng để công của mình chìm lẫn trong công chung của tập thể.",
    tai: "**Tả Phù** ở cung Tài Bạch nghiêng về tiền đến qua hợp tác, qua người giới thiệu, qua góp vốn chung. Bạn kiếm dễ hơn khi có đối tác tin cậy. Tuy vậy, chuyện tiền với người quen nên rõ giấy tờ ngay từ đầu để giữ được cả tiền lẫn tình.",
    phu_the: "Ở cung Phu Thê, **Tả Phù** cho thấy người bạn đời biết đỡ đần, sẵn lòng chia việc nhà, việc nghề. Mặt trái là sao trợ lực này cũng dễ kéo thêm người khác vào câu chuyện của hai người, nên ranh giới với những mối thân tình bên ngoài cần rõ ràng.",
    tat_ach: "**Tả Phù** ở cung Tật Ách là một dấu hiệu dễ chịu: khi có chuyện sức khỏe, bạn thường gặp đúng người chỉ đường, đúng thầy thuốc. Sao thuộc Thổ, nên để ý nhịp tiêu hóa và dạ dày những lúc ăn uống thất thường, bận rộn kéo dài.",
    chung: "**Tả Phù** đóng ở cung {cung} như thêm một đôi tay: việc thuộc cung này dễ có người góp sức, nhất là khi bạn chịu mở lời nhờ."
  };

  P.huu_bat = {
    ten: "Hữu Bật",
    loai: "tot",
    hanh: "Thủy",
    nhan: "trợ lực mềm mỏng",
    nghia: "**Hữu Bật** là sao phụ tá đứng bên hữu, cặp đôi với Tả Phù, chủ về sự giúp đỡ, lòng nhân hậu và tài khéo xoay xở. Nếu Tả Phù giống người cầm cờ đi trước thì Hữu Bật giống người lặng lẽ thu xếp phía sau.",
    menh: "**Hữu Bật** thủ Mệnh thường cho một người mềm mỏng, biết lựa lời, giỏi gỡ những nút thắt mà người khác ngại chạm vào. Bạn có trực giác về chuyện ai đang cần gì, và hay âm thầm làm trước khi được nhờ. Nhờ vậy, quanh bạn ít khi thiếu người sẵn lòng đáp lại. Dẫu vậy, mềm quá thì dễ bị lấn: bạn có thể nhận lời chỉ vì ngại từ chối, rồi ôm phần mệt về mình. Điều nên tập là nói rõ mong muốn của bản thân. Sự khéo của bạn chỉ thành sức mạnh khi đi kèm một ranh giới.",
    quan: "Ở cung Quan Lộc, **Hữu Bật** hợp với những vai đứng sau mà không thể thiếu: trợ lý, thư ký điều hành, vận hành, chăm sóc khách hàng, hậu cần. Bạn được việc nhờ chu đáo; chỉ cần nhớ ghi lại và nói ra phần đóng góp của mình.",
    tai: "**Hữu Bật** ở cung Tài Bạch cho thấy tiền hay đến từ những nguồn phụ: việc làm thêm, người quen giới thiệu, khoản giúp đỡ đúng lúc. Dòng tiền không ồn ào nhưng đều. Nên tách bạch tiền giúp người và tiền của mình, kẻo lòng tốt thành lỗ hổng.",
    phu_the: "Ở cung Phu Thê, **Hữu Bật** cho thấy người bạn đời dịu dàng, khéo vun vén, hay lo những việc nhỏ mà ấm. Dẫu vậy, như Tả Phù, sao này cũng nhắc giữ khoảng cách rõ với những người quá thân thiết bên ngoài để tổ ấm khỏi chao đảo.",
    tat_ach: "**Hữu Bật** ở cung Tật Ách thường đóng vai sao giải: bệnh tật dễ gặp người giúp, chữa đúng hướng. Sao thuộc Thủy, nên để ý thận, bàng quang và thói quen uống đủ nước, nhất là những thời kỳ làm việc căng.",
    chung: "Có **Hữu Bật** ở cung {cung}, những việc thuộc cung này hay được ai đó lặng lẽ thu xếp giúp, miễn là bạn đừng ngại nhận."
  };

  P.van_xuong = {
    ten: "Văn Xương",
    loai: "tot",
    hanh: "Kim",
    nhan: "chữ nghĩa, khoa danh",
    nghia: "**Văn Xương** là văn tinh chủ về học vấn chính quy, thi cử, giấy tờ và lời văn mạch lạc. Sao cặp với Văn Khúc; Xương nghiêng về chữ viết và lý lẽ, còn Khúc nghiêng về lời nói và tài nghệ.",
    menh: "**Văn Xương** thủ Mệnh cho bạn một đầu óc ưa trật tự của chữ nghĩa: đọc nhanh, nhớ lâu, viết mạch lạc, và có cảm tình tự nhiên với sách vở, bằng cấp, quy chuẩn. Người ngoài thường thấy ở bạn nét thanh nhã, lịch sự, ăn nói có chừng mực. Tuy vậy, Văn Xương gặp sát tinh hoặc đứng nơi hãm thì cái học dễ thành cái lý thuyết, nghĩ nhiều hơn làm. Bạn có thể cầu toàn với câu chữ mà chậm ra quyết định. Cách dùng tốt nhất là biến kiến thức thành thứ cầm được: một bài viết, một chứng chỉ, một quy trình.",
    quan: "Ở cung Quan Lộc, **Văn Xương** hợp với nghề cần chữ và giấy tờ: giáo dục, pháp chế, biên tập, hành chính, kế toán, nghiên cứu. Thi cử, bằng cấp thường là bậc thang thật sự giúp bạn lên chức, đừng xem nhẹ chúng.",
    tai: "**Văn Xương** ở cung Tài Bạch cho thấy tiền đến nhờ chữ: lương từ chuyên môn, tiền viết, tiền dạy, tiền tư vấn. Bạn hợp với nguồn thu ổn định, có hợp đồng rõ ràng, hơn là những vụ được ăn cả ngã về không.",
    phu_the: "Ở cung Phu Thê, **Văn Xương** báo hiệu người bạn đời có học, ăn nói nhã nhặn, coi trọng lễ nghĩa. Hai người dễ hợp nhau qua chuyện trò, sách vở. Chỗ cần giữ là đừng biến mỗi bất đồng thành một cuộc tranh luận xem ai đúng ai sai.",
    tat_ach: "**Văn Xương** ở cung Tật Ách nhắc về những mệt mỏi do làm việc trí óc: mỏi mắt, căng thần kinh, giấc ngủ chập chờn khi nghĩ nhiều. Sao thuộc Kim nên cũng cần giữ phổi, hô hấp; những quãng nghỉ ngắn đều đặn có ích hơn vài đợt nghỉ dài hiếm hoi.",
    chung: "**Văn Xương** ở cung {cung} khiến việc của cung này gắn với chữ nghĩa, giấy tờ, học hành: làm cho bài bản thì thuận."
  };

  P.van_khuc = {
    ten: "Văn Khúc",
    loai: "tot",
    hanh: "Thủy",
    nhan: "khẩu tài, tài nghệ",
    nghia: "**Văn Khúc** là văn tinh cặp với Văn Xương, chủ về khẩu tài, âm nhạc, nghệ thuật và những cái học ngoài sách vở. Văn Xương nặng về chữ viết, còn Văn Khúc nặng về lời nói, giọng điệu và sự linh hoạt.",
    menh: "Có người kể một chuyện rất thường mà cả bàn ngồi nghe không chớp mắt. **Văn Khúc** thủ Mệnh cho bạn chút tài ấy: lời nói có duyên, nhạy với âm thanh, màu sắc, và học nhanh những kỹ năng thực hành. Bạn thông minh theo kiểu linh hoạt, ứng biến giỏi. Mặt trái là sự khéo miệng đôi khi đi trước sự chín chắn: dễ hứa, dễ hào hứng rồi nguội, hoặc nói đùa mà người nghe để bụng. Hãy đặt lời nói của mình vào việc dạy, thuyết phục, kể chuyện, và giữ lời hứa như giữ một tài sản.",
    quan: "Ở cung Quan Lộc, **Văn Khúc** hợp với nghề dùng giọng nói và tài nghệ: giảng dạy, truyền thông, bán hàng tư vấn, âm nhạc, sân khấu, thiết kế. Bạn thăng tiến nhờ khả năng trình bày và thuyết phục người khác.",
    tai: "**Văn Khúc** ở cung Tài Bạch cho thấy tiền đến từ tài nghệ, lời nói, những việc cần sự khéo tay khéo miệng. Thu nhập có thể lên xuống theo mùa việc. Nên giữ một khoản dự phòng để tài năng không phải chạy theo cơm áo.",
    phu_the: "Ở cung Phu Thê, **Văn Khúc** cho thấy người bạn đời có duyên ăn nói, có năng khiếu nghệ thuật, hiểu tình cảm. Lời ngọt dễ làm ấm, nhưng lời lỡ miệng cũng dễ làm tổn thương; hai người cần học cách bất đồng mà không buông lời nặng.",
    tat_ach: "**Văn Khúc** ở cung Tật Ách thuộc Thủy, nhắc chú ý thận, đường tiết niệu, và tai, họng nếu bạn dùng giọng nhiều. Khi cảm xúc dồn nén, cơ thể bạn thường lên tiếng trước; một thú vui nghệ thuật là cái van xả tốt.",
    chung: "**Văn Khúc** ở cung {cung} đem đến chút khéo léo, duyên ăn nói cho những việc thuộc cung này; lời nói đúng lúc sẽ mở được nhiều cửa."
  };

  P.thien_khoi = {
    ten: "Thiên Khôi",
    loai: "tot",
    hanh: "Hỏa",
    nhan: "quý nhân ban ngày",
    nghia: "**Thiên Khôi** là quý nhân tinh, cặp với Thiên Việt, chủ về sự nâng đỡ từ người có vị thế, cơ hội được tiến cử và đứng đầu. Khôi là quý nhân dương, thường giúp một cách công khai, rõ ràng.",
    menh: "**Thiên Khôi** thủ Mệnh cho bạn một thứ may mắn khó gọi tên: những lúc bế tắc thường có người có tiếng nói đứng ra chỉ đường, giới thiệu, bảo lãnh. Bạn có khí chất đáng tin, dễ được bề trên để ý và giao việc quan trọng. Sao này còn mang ý đứng đầu, nên bạn thích ở vị trí dẫn dắt. Tuy vậy, quý nhân mở cửa chứ không đi hộ đường; quen được nâng đỡ thì dễ chủ quan. Hãy đáp lại người giúp mình bằng kết quả thật, và nhớ rằng sẽ có lúc bạn là quý nhân của người khác.",
    quan: "Ở cung Quan Lộc, **Thiên Khôi** là dấu hiệu công danh có người tiến cử: thi tuyển, phỏng vấn, đề bạt thường thuận hơn mặt bằng chung. Hợp môi trường có thứ bậc rõ, nơi năng lực của bạn được người có quyền nhìn thấy.",
    tai: "**Thiên Khôi** ở cung Tài Bạch cho thấy những khoản tiền lớn hay đến qua người có vị thế: một khách hàng tốt, một lời giới thiệu, một phần việc được giao. Giữ uy tín, với bạn, cũng chính là giữ nguồn tiền.",
    phu_the: "Ở cung Phu Thê, **Thiên Khôi** cho thấy người bạn đời có học thức hoặc có vị thế, thường nâng đỡ đường nghề của bạn. Có khi hai người gặp nhau qua người lớn giới thiệu. Hãy giữ sự tôn trọng ngang hàng để quý nhân trong nhà không thành người cầm trịch.",
    tat_ach: "**Thiên Khôi** ở cung Tật Ách là sao giải: khi ốm đau thường gặp thầy giỏi, thuốc hợp. Sao thuộc Hỏa, nên để ý huyết áp, tim mạch và những cơn nóng trong người khi làm việc quá sức, thức khuya liên tục.",
    chung: "**Thiên Khôi** ở cung {cung} như một người bề trên đứng sẵn: chuyện của cung này dễ được nâng đỡ, tiến cử khi bạn chủ động tìm đến."
  };

  P.thien_viet = {
    ten: "Thiên Việt",
    loai: "tot",
    hanh: "Hỏa",
    nhan: "quý nhân thầm lặng",
    nghia: "**Thiên Việt** là quý nhân tinh, cặp với Thiên Khôi, chủ về sự giúp đỡ kín đáo, cơ hội đến từ phía sau và trực giác tốt. Việt là quý nhân âm, thường giúp bằng một lời mách nước hơn là một cái bắt tay trước đám đông.",
    menh: "**Thiên Việt** thủ Mệnh cho bạn kiểu may mắn đến lặng lẽ: một người quen cũ nhắn tin đúng lúc, một cánh cửa hé ra khi bạn sắp bỏ cuộc. Bạn có trực giác khá nhạy với cơ hội, và thường được người lớn tuổi hoặc người khác giới quý mến. Phong thái của bạn nhã nhặn, ít phô trương. Dẫu vậy, quý nhân thầm lặng thì cũng dễ bị bỏ qua; nhiều cơ hội đến bé như một hạt giống, không ai báo trước. Hãy giữ các mối quan hệ cũ cho ấm, vì quý nhân của bạn thường bước ra từ đó.",
    quan: "Ở cung Quan Lộc, **Thiên Việt** cho thấy đường nghề hay rẽ sang hướng tốt nhờ một lời giới thiệu riêng, một cuộc gặp tình cờ. Hợp nghề cố vấn, tham mưu, nghiên cứu, y dược, những việc cần sự tin cậy kín đáo.",
    tai: "**Thiên Việt** ở cung Tài Bạch cho thấy tiền có khi đến từ nguồn không ngờ: món nợ cũ được trả, khoản thưởng, một dự án phụ. Nên ghi chép đều tay, vì khoản nhỏ đến lặng lẽ thì cũng dễ rời đi lặng lẽ.",
    phu_the: "Ở cung Phu Thê, **Thiên Việt** báo hiệu người bạn đời tinh tế, có duyên ngầm, biết giúp bạn những lúc khó mà không kể công. Tình cảm hay bắt đầu từ một mối quen biết cũ hoặc một lần gặp tình cờ mà về sau mới thấy là duyên.",
    tat_ach: "**Thiên Việt** ở cung Tật Ách là dấu hiệu dễ gặp người chữa đúng bệnh. Sao thuộc Hỏa, nên chú ý tim, mắt và những vết thương nhỏ do bất cẩn; khi làm việc với dao kéo, lửa, máy móc, hãy giữ nhịp chậm lại một chút.",
    chung: "**Thiên Việt** ở cung {cung} hứa hẹn những trợ giúp kín đáo: việc của cung này hay được gỡ nhờ một lời mách đúng lúc."
  };

  /* ======================================================================
   * LỘC – MÃ — Lộc Tồn, Thiên Mã
   * ==================================================================== */

  P.loc_ton = {
    ten: "Lộc Tồn",
    loai: "tot",
    hanh: "Thổ",
    nhan: "lộc giữ bền",
    nghia: "Trong Tử Vi, **Lộc Tồn** là tài tinh chủ về lộc tích lũy, sự giữ của và đời sống ổn định. Khác với Hóa Lộc hay xoay vòng, Lộc Tồn giống một cái kho: vào chậm nhưng ít hao.",
    menh: "Có người kiếm không nhiều, nhưng mười năm sau nhìn lại đã có nhà, có của để dành. **Lộc Tồn** thủ Mệnh nghiêng về kiểu người ấy: cẩn thận, chắc chân, giỏi giữ những gì mình có, ghét lãng phí. Bạn sống có kế hoạch và thường đáng tin trong chuyện tiền bạc. Tuy vậy, Lộc Tồn luôn có Kình Dương, Đà La kèm hai bên, nên bạn dễ thủ thế quá mức, ngại thay đổi, đôi khi lẻ loi bên cái kho của mình. Hãy để dành một phần nhỏ cho sự mạo hiểm có tính toán và cho những người bạn thương.",
    quan: "Ở cung Quan Lộc, **Lộc Tồn** hợp với việc ổn định, lâu dài, có tích lũy: tài chính, ngân hàng, quản lý tài sản, kinh doanh bền bỉ. Sự nghiệp đi lên đều tay, ít nhảy vọt, nhưng nền móng vững và khó bị lung lay.",
    tai: "**Lộc Tồn** ở cung Tài Bạch là thế giữ của tốt: tiền vào đều, ít hao hụt, biết tích cóp. Mặt trái là bạn có thể tiết kiệm đến mức bỏ lỡ cơ hội. Một phần tiền nên được giao cho tương lai làm việc, thay vì chỉ nằm yên trong kho.",
    phu_the: "Ở cung Phu Thê, **Lộc Tồn** cho thấy người bạn đời vững vàng, biết lo kinh tế, đôi khi khép kín và tiết kiệm cả lời nói. Hôn nhân bền nhờ sự đáng tin hơn là sự lãng mạn; nên chừa chỗ cho những cử chỉ ấm áp nho nhỏ.",
    tat_ach: "**Lộc Tồn** ở cung Tật Ách thường giữ cho thân thể bền, ít bệnh vặt. Sao thuộc Thổ, nên chú ý dạ dày, lá lách và cân nặng khi ít vận động. Thói quen lo xa, giữ mọi thứ trong lòng cũng cần một chỗ để xả ra.",
    chung: "**Lộc Tồn** ở cung {cung} giống một cái kho nhỏ: những gì thuộc cung này được giữ bền, tích dần, chỉ cần bạn đừng khóa cửa quá chặt."
  };

  P.thien_ma = {
    ten: "Thiên Mã",
    loai: "tot",
    hanh: "Hỏa",
    nhan: "chuyển động, đi xa",
    nghia: "**Thiên Mã** là sao chủ về di chuyển, thay đổi, tốc độ và cơ hội ở nơi xa. Mã gặp Lộc thành thế “Lộc Mã giao trì”, tiền theo bước chân mà đến; gặp sát tinh thì dễ thành bôn ba vất vả.",
    menh: "**Thiên Mã** thủ Mệnh cho bạn một nhịp sống ít khi đứng yên: thích đi, thích đổi, đầu óc chạy nhanh, và thấy mình sống nhất khi đang trên đường tới một nơi mới. Bạn thích nghi giỏi, xoay xở nhanh, hợp với cuộc sống có nhiều chuyến đi. Tuy vậy, con ngựa không ai cầm cương thì chạy nhiều mà chưa chắc tới đích; bạn dễ bỏ dở, dễ chán khi mọi thứ đã vào nề nếp. Điều nên làm là chọn một hướng đủ rộng để chạy, và giữ một nơi đủ ấm để quay về.",
    quan: "Ở cung Quan Lộc, **Thiên Mã** hợp với nghề có di chuyển: vận tải, du lịch, xuất nhập khẩu, phát triển thị trường, phóng viên, công việc xa nhà. Đổi việc là chuyện thường với bạn, miễn mỗi lần đổi là một bậc đi lên.",
    tai: "**Thiên Mã** ở cung Tài Bạch cho thấy tiền theo bước chân: càng đi, càng giao thiệp, tiền càng đến. Có Lộc Tồn hay Hóa Lộc đi cùng thì đường tiền rộng mở. Mặt trái là tiền cũng chạy nhanh; đừng để chi phí đi lại âm thầm ăn mòn thu nhập.",
    phu_the: "Ở cung Phu Thê, **Thiên Mã** cho thấy người bạn đời năng động, có thể ở xa quê hoặc hay vắng nhà vì công việc. Hai người hợp nhau khi cùng có kế hoạch, cùng đi. Xa nhau lâu thì cần những nghi thức nhỏ để giữ hơi ấm.",
    tat_ach: "**Thiên Mã** ở cung Tật Ách nhắc về sự mệt do đi lại nhiều: chân tay mỏi, ăn ngủ lệch giờ, cơ thể không kịp thích nghi. Sao thuộc Hỏa, nên giữ nhịp nghỉ và cẩn thận khi lái xe đường dài, nhất là những lúc vội.",
    chung: "**Thiên Mã** ở cung {cung} làm cho chuyện của cung này hay chuyển động, thay đổi; đi xa, đổi chỗ thường là cách để mở vận."
  };

  /* ======================================================================
   * TỨ HÓA — Lộc, Quyền, Khoa, Kỵ
   * ==================================================================== */

  P.hoa_loc = {
    ten: "Hóa Lộc",
    loai: "tot",
    hanh: "Mộc",
    nhan: "dòng lộc lưu chuyển",
    nghia: "**Hóa Lộc** là sao đầu tiên trong tứ hóa, chủ về tiền tài, cơ hội và sự hanh thông. Theo can năm sinh, một ngôi sao được “bật sáng” thành Hóa Lộc, và nơi nó đóng là nơi dòng lộc dễ chảy tới.",
    menh: "**Hóa Lộc** ở cung Mệnh giống một mạch nước chảy ngang qua sân nhà: bạn có duyên với cơ hội, với tiền bạc, với những cuộc gặp làm mọi việc trôi chảy hơn. Người ngoài thấy ở bạn sự dễ chịu, hào phóng, dễ gần, nên bạn thường được chia phần trong những việc tốt. Tuy vậy, lộc đến dễ thì cũng dễ bị coi là đương nhiên; nước chảy qua mà không có bể chứa thì rồi cũng trôi đi. Hãy tập thói quen giữ lại một phần của mọi khoản đến tay, và dùng sự dễ mến của mình để xây những mối quan hệ dài lâu.",
    quan: "Ở cung Quan Lộc, **Hóa Lộc** cho thấy công việc dễ sinh lời và có nhiều cửa mở rộng. Hợp kinh doanh, buôn bán, dịch vụ, những vị trí gắn với doanh số và khách hàng. Khi bạn làm đúng nghề, chính công việc sẽ kéo tiền về.",
    tai: "**Hóa Lộc** ở cung Tài Bạch là dấu hiệu tiền bạc hanh thông: nhiều nguồn, xoay vòng nhanh, dễ kiếm. Điều bạn cần là một cái bể chứa: tách tiền tiêu khỏi tiền giữ ngay từ khi nhận, vì lộc xoay càng nhanh thì càng dễ trôi.",
    phu_the: "Ở cung Phu Thê, **Hóa Lộc** cho thấy tình cảm có duyên, người bạn đời dễ mến, có khi còn mang lộc đến cho bạn. Đường tình thường ngọt. Chỉ cần lưu ý rằng duyên đến dễ thì người để ý cũng nhiều, nên giữ lòng cho vững.",
    tat_ach: "**Hóa Lộc** ở cung Tật Ách thường là dấu hiệu giải bệnh, cơ thể hồi phục khá nhanh. Mặt trái là dễ ăn ngon, ngủ muộn, hưởng thụ quá đà; nên để ý gan, mỡ máu và cân nặng khi tuổi tăng dần.",
    chung: "**Hóa Lộc** ở cung {cung} như một mạch nước chảy tới: những việc thuộc cung này dễ hanh thông, có lời, có người thuận theo."
  };

  P.hoa_quyen = {
    ten: "Hóa Quyền",
    loai: "tot",
    hanh: "Thủy",
    nhan: "sức nắm quyền",
    nghia: "**Hóa Quyền** là sao thứ hai trong tứ hóa, chủ về quyền hành, năng lực kiểm soát và sự tự tin. Nơi Hóa Quyền đóng là nơi bạn muốn tự mình cầm lái, và thường cầm được.",
    menh: "**Hóa Quyền** ở cung Mệnh cho bạn một thứ lực từ bên trong: nói có trọng lượng, làm có quyết đoán, và không thích để người khác định đoạt việc của mình. Bạn dễ được giao vai đứng mũi chịu sào vì người quanh tin bạn dám nhận trách nhiệm. Tuy vậy, quyền thường đi kèm cái tôi; khi mệt hoặc bị phản đối, bạn dễ cứng quá mức, muốn mọi việc theo ý mình. Hãy coi quyền như cái bánh lái, không phải cái búa. Người cầm quyền giỏi là người biết lúc nào nên để người khác lái.",
    quan: "Ở cung Quan Lộc, **Hóa Quyền** là dấu hiệu thăng tiến nhờ năng lực: bạn được giao quyền quản lý, quyết định, và có xu hướng leo lên vị trí cao. Hợp quản trị, điều hành, chỉ huy, các nghề đòi chuyên môn sâu.",
    tai: "**Hóa Quyền** ở cung Tài Bạch cho thấy bạn kiểm soát tiền tốt, muốn tự quyết các khoản lớn, kiếm tiền nhờ vị trí và chuyên môn. Cần tránh chi tiêu để chứng tỏ mình, và nên có người cùng xem lại những quyết định lớn.",
    phu_the: "Ở cung Phu Thê, **Hóa Quyền** cho thấy người bạn đời có cá tính mạnh, giỏi giang, có khi nắm quyền trong nhà. Hai người dễ tranh phần quyết; chia rõ việc nào ai chủ, việc nào bàn chung sẽ giúp hôn nhân êm hơn nhiều.",
    tat_ach: "**Hóa Quyền** ở cung Tật Ách cho thấy bạn hay gồng: ít khi chịu nhận mình mệt, cố làm đến khi cơ thể lên tiếng. Nên để ý căng cơ, đau đầu, huyết áp, và khám định kỳ thay vì đợi có triệu chứng mới đi.",
    chung: "**Hóa Quyền** ở cung {cung} khiến bạn muốn tự cầm lái mọi chuyện thuộc cung này; dùng quyền khéo thì việc chạy nhanh, dùng quá tay thì sinh va chạm."
  };

  P.hoa_khoa = {
    ten: "Hóa Khoa",
    loai: "tot",
    hanh: "Thủy",
    nhan: "danh tiếng, uy tín",
    nghia: "**Hóa Khoa** là sao thứ ba trong tứ hóa, chủ về danh tiếng, học vấn, sự công nhận và khả năng hóa giải. Khoa còn được xem là sao giải, làm dịu bớt những va đập mà sát tinh gây ra.",
    menh: "**Hóa Khoa** ở cung Mệnh cho bạn một cái tên dễ được tin: người ta nhớ bạn vì sự tử tế, hiểu biết, cách làm việc đàng hoàng. Bạn hợp với con đường học hành, chuyên môn, và thường được công nhận dù không phô trương. Khi gặp chuyện khó, hay có người hoặc cơ hội đến gỡ giúp. Dẫu vậy, danh là thứ mỏng: bạn có thể giữ hình ảnh quá kỹ, ngại thử điều mới vì sợ hỏng tiếng. Hãy để uy tín làm nền nhà, đừng để nó thành cái lồng. Tiếng tốt bền nhất là tiếng đến từ việc thật.",
    quan: "Ở cung Quan Lộc, **Hóa Khoa** cho thấy sự nghiệp đi lên nhờ uy tín và chuyên môn: bằng cấp, chứng chỉ, giải thưởng, tên tuổi trong nghề. Hợp giáo dục, nghiên cứu, tư vấn, y khoa, luật, truyền thông, những nơi tiếng tốt được quy ra giá trị.",
    tai: "**Hóa Khoa** ở cung Tài Bạch cho thấy tiền đến nhờ tiếng tốt: khách quay lại, người giới thiệu người. Thu nhập ổn định, ít bất ngờ. Khi cần vay mượn hay hợp tác, uy tín của bạn là thứ tài sản đáng giá nhất trong tay.",
    phu_the: "Ở cung Phu Thê, **Hóa Khoa** cho thấy người bạn đời có học, tử tế, được người ngoài kính nể. Hôn nhân êm nhờ sự tôn trọng. Lúc có bất hòa, hai người thường tìm được cách nói chuyện văn minh, giữ thể diện cho nhau.",
    tat_ach: "**Hóa Khoa** ở cung Tật Ách là sao giải tốt: bệnh dễ được phát hiện sớm, gặp thầy thuốc giỏi, chữa đúng hướng. Dù vậy vẫn nên khám định kỳ, vì sao giải chỉ phát huy khi chính bạn chịu đi khám.",
    chung: "**Hóa Khoa** ở cung {cung} đem đến tiếng tốt và khả năng hóa giải: chuyện của cung này nếu có vướng thường được gỡ một cách êm đẹp."
  };

  P.hoa_ky = {
    ten: "Hóa Kỵ",
    loai: "xau",
    hanh: "Thủy",
    nhan: "nút thắt bận lòng",
    nghia: "**Hóa Kỵ** là sao cuối trong tứ hóa, chủ về sự vướng mắc, ám ảnh, thị phi và những chỗ bạn dễ bận lòng. Kỵ không chỉ là xấu: nơi nào có Kỵ là nơi bạn để tâm nhiều nhất, nên cũng là nơi dễ thành chuyên sâu.",
    menh: "**Hóa Kỵ** ở cung Mệnh thường cho một người hay nghĩ, hay lo, khó buông những điều chưa trọn. Bạn nhạy với lời nói của người khác, dễ để bụng, và đôi khi tự làm khó mình bằng những câu hỏi không có đáp án. Điều ít ai thấy là chính sự day dứt ấy giúp bạn đào sâu, làm kỹ, không chịu hời hợt; nhiều người có Kỵ ở Mệnh thành người giỏi nghề vì không chịu dừng ở bề mặt. Hãy đặt nỗi bận lòng vào một việc đáng làm, và tập nói ra trước khi nó kịp hóa thành nút thắt.",
    quan: "Ở cung Quan Lộc, **Hóa Kỵ** cho thấy đường nghề có lúc trắc trở: thay đổi, va chạm, thị phi nơi làm việc. Tuy vậy, Kỵ cũng cho thấy bạn đặt rất nhiều tâm sức vào nghề. Hợp việc cần nghiên cứu sâu, kỹ thuật, phân tích; nên tránh nơi nặng chuyện phe nhóm.",
    tai: "**Hóa Kỵ** ở cung Tài Bạch nhắc rằng tiền bạc dễ vướng: khoản chờ thu, nợ khó đòi, chi tiêu vì lo lắng. Nên giữ sổ sách rõ ràng, tránh cho vay theo cảm tình, và đừng bỏ tiền vào điều mình chưa hiểu thấu.",
    phu_the: "Ở cung Phu Thê, **Hóa Kỵ** cho thấy tình cảm sâu nhưng dễ vướng hiểu lầm, ghen tuông, những trận giận dỗi lặp lại. Hai người cần nói thẳng sớm hơn là để bụng lâu. Đây là chỗ cần giữ gìn, không phải lời kết cho cuộc hôn nhân.",
    tat_ach: "**Hóa Kỵ** ở cung Tật Ách nhắc về những chỗ dễ tắc nghẽn trong thân thể và tâm trí: lo âu kéo dài, tiêu hóa thất thường, bệnh cũ dai dẳng. Nên khám định kỳ và chữa cho dứt điểm thay vì để lâu rồi quen.",
    chung: "**Hóa Kỵ** ở cung {cung} là nơi bạn dễ bận lòng nhất; chuyện của cung này nên làm chậm, rõ ràng, và đừng để nỗi lo dắt mình đi."
  };

  /* ======================================================================
   * LỤC SÁT — Kình Đà, Hỏa Linh, Không Kiếp
   * ==================================================================== */

  P.kinh_duong = {
    ten: "Kình Dương",
    loai: "xau",
    hanh: "Kim",
    nhan: "lưỡi dao sắc",
    nghia: "**Kình Dương** là sát tinh đứng đầu lục sát, hành Kim, chủ về sự quyết liệt, cạnh tranh, va chạm và tổn thương do vật sắc. Đắc địa thì thành dũng khí, hãm địa thì dễ thành nóng nảy, liều lĩnh.",
    menh: "**Kình Dương** thủ Mệnh đặt vào tính cách bạn một lưỡi dao: thẳng, nhanh, dám đối đầu, không chịu lùi trước điều bất công. Ở vị trí đắc địa, đó là sức của người mở đường, người nhận việc khó mà kẻ khác ngại. Tuy vậy, dao không có vỏ thì dễ cứa cả người mình thương; bạn có thể buông lời làm đau, quyết định vội khi đang giận. Nghề cần sự sắc bén như kỹ thuật, quân ngũ, phẫu thuật, thể thao, kinh doanh cạnh tranh sẽ nuôi được bạn. Và hãy tập đếm đến mười trước khi phản ứng.",
    quan: "Ở cung Quan Lộc, **Kình Dương** cho thấy đường nghề nhiều cạnh tranh, phải tự giành lấy chứ ít khi được nhường. Hợp cơ khí, quân đội, công an, ngoại khoa, thể thao, kinh doanh mạo hiểm. Nên tránh môi trường đòi bạn nhún nhường kéo dài.",
    tai: "**Kình Dương** ở cung Tài Bạch cho thấy tiền phải tranh mới có, kiếm bằng sức và sự quyết liệt. Tiền đến nhanh nhưng dễ hao vì quyết định nóng. Nên đặt quy tắc cắt lỗ rõ ràng và tránh tranh chấp tiền bạc với người thân.",
    phu_the: "Ở cung Phu Thê, **Kình Dương** cho thấy người bạn đời cá tính mạnh, thẳng thắn, có khi nóng tính. Hai người dễ va chạm lời qua tiếng lại. Lập gia đình muộn một chút, hoặc cùng theo một mục tiêu lớn, thường giúp sức mạnh ấy hướng ra ngoài thay vì vào nhau.",
    tat_ach: "**Kình Dương** ở cung Tật Ách nhắc về va chạm, vết thương do dao kéo, máy móc, và những lần phải can thiệp ngoại khoa. Nên cẩn thận với vật sắc, đừng cầm lái khi đang nóng giận, và khám răng, xương khớp định kỳ.",
    chung: "**Kình Dương** ở cung {cung} mang sự sắc bén và va chạm vào chuyện của cung này: làm nhanh, làm mạnh thì được việc, nhưng cần một nhịp dừng để khỏi tổn thương."
  };

  P.da_la = {
    ten: "Đà La",
    loai: "xau",
    hanh: "Kim",
    nhan: "sợi dây níu chậm",
    nghia: "**Đà La** là sát tinh hành Kim, đi cặp với Kình Dương ở hai bên Lộc Tồn. Nếu Kình Dương là đâm thẳng thì Đà La là níu kéo: chủ về sự chậm trễ, dai dẳng và những rắc rối âm ỉ.",
    menh: "**Đà La** thủ Mệnh cho bạn sức bền của người đi đường dài: không nhanh, nhưng một khi đã bám thì khó buông. Bạn kiên nhẫn, chịu được việc nặng, và có kiểu thông minh ngầm, ít nói mà nghĩ nhiều. Tuy vậy, sự dai ấy cũng dễ thành cố chấp; bạn có thể ôm một nỗi bực rất lâu, hoặc chần chừ trước những thay đổi cần thiết. Mọi việc với bạn thường đến muộn hơn người khác một nhịp. Hãy coi sự chậm là lợi thế ở những việc cần kiên trì, và tập buông những gì đã hết hạn.",
    quan: "Ở cung Quan Lộc, **Đà La** cho thấy đường nghề đi chậm, hay vướng thủ tục, giấy tờ. Bù lại, bạn hợp với việc đòi sự bền bỉ: kỹ thuật, xây dựng, sửa chữa, nghiên cứu dài hơi. Thành quả thường đến rõ hơn sau tuổi trung niên.",
    tai: "**Đà La** ở cung Tài Bạch cho thấy tiền đến chậm, phải kiên nhẫn, đôi khi kẹt lại ở những khoản chờ thanh toán. Đây không phải lá số của làm giàu nhanh; bạn hợp tích lũy đều, đầu tư dài hạn vào thứ mình hiểu rõ.",
    phu_the: "Ở cung Phu Thê, **Đà La** cho thấy duyên đến muộn hoặc tình cảm có giai đoạn kéo dài, giằng co. Người bạn đời có thể ít nói, chậm bày tỏ. Hai người cần học cách giải quyết bất đồng ngay, đừng để chuyện cũ ngấm dần.",
    tat_ach: "**Đà La** ở cung Tật Ách nhắc về những bệnh âm ỉ, kéo dài, các vấn đề răng, xương, da hoặc vết thương lâu lành. Nên chữa cho dứt điểm, theo dõi định kỳ, đừng chủ quan với những cơn đau nhỏ cứ lặp lại.",
    chung: "**Đà La** ở cung {cung} làm việc của cung này đi chậm, hay vướng; kiên nhẫn và làm cho dứt điểm là cách gỡ."
  };

  P.hoa_tinh = {
    ten: "Hỏa Tinh",
    loai: "xau",
    hanh: "Hỏa",
    nhan: "ngọn lửa bùng",
    nghia: "**Hỏa Tinh** là sát tinh hành Hỏa trong lục sát, chủ về sự bùng nổ, nóng vội và biến động nhanh. Đắc địa thì thành nhiệt huyết và sức bứt phá, hãm địa thì dễ thành nóng giận, hấp tấp.",
    menh: "**Hỏa Tinh** thủ Mệnh cho bạn một ngọn lửa: nhiệt tình, nói là làm, ghét sự chần chừ. Bạn có sức bứt phá trong lúc người khác còn đang tính, và thường là người nhóm lửa cho cả nhóm. Tuy vậy, lửa bùng nhanh thì cũng tàn nhanh: bạn dễ nổi nóng, dễ quyết vội, rồi tiếc khi đã muộn. Gặp Tham Lang, ngọn lửa này có thể đem lại những cú phát bất ngờ. Ngọn lửa nào cũng cần một cái lò: một mục tiêu rõ, một nhịp nghỉ, và một người bạn đủ bình tĩnh để giữ chân bạn.",
    quan: "Ở cung Quan Lộc, **Hỏa Tinh** hợp với việc cần tốc độ và sức nóng: kỹ thuật điện, bếp núc, năng lượng, sự kiện, bán hàng, khởi nghiệp. Sự nghiệp có những cú bật nhanh nhưng cũng hay biến động; khi rời đi, nên giữ lại quan hệ tốt.",
    tai: "**Hỏa Tinh** ở cung Tài Bạch cho thấy tiền đến và đi như lửa: có lúc phát nhanh, có lúc hao nhanh. Hãy tránh quyết định chuyện tiền khi đang hứng, và luôn chừa một khoản an toàn không bao giờ đụng tới.",
    phu_the: "Ở cung Phu Thê, **Hỏa Tinh** cho thấy tình cảm đến nhanh, nồng nhiệt, nhưng dễ cãi vã. Người bạn đời có thể nóng tính, thẳng thắn. Hai người hợp nhau khi biết hạ nhiệt trước khi nói, và không để cơn giận ở lại qua đêm.",
    tat_ach: "**Hỏa Tinh** ở cung Tật Ách nhắc về những chứng nóng: sốt, viêm, da dễ kích ứng, huyết áp lên xuống. Cẩn thận với lửa, điện, nước sôi. Nên ngủ đủ, uống đủ nước, và bớt đồ cay nóng khi cơ thể có dấu hiệu quá tải.",
    chung: "**Hỏa Tinh** ở cung {cung} khiến chuyện của cung này nóng và nhanh: dễ bùng lên tốt, cũng dễ bùng lên xấu, nên cần giữ lửa trong lò."
  };

  P.linh_tinh = {
    ten: "Linh Tinh",
    loai: "xau",
    hanh: "Hỏa",
    nhan: "lửa âm ỉ",
    nghia: "**Linh Tinh** là sát tinh hành Hỏa, cặp với Hỏa Tinh. Nếu Hỏa Tinh là lửa bùng thì Linh Tinh là lửa âm ỉ: chủ về sự nóng ngầm, mưu tính và những bức bối giữ trong lòng.",
    menh: "**Linh Tinh** thủ Mệnh cho bạn một ngọn lửa cháy bên trong: bề ngoài có thể điềm tĩnh, nhưng trong lòng luôn có điều đang tính, đang bứt rứt. Bạn sắc sảo, nhạy, giỏi nhìn ra chỗ hở của vấn đề, và có sức chịu đựng âm thầm. Ở vị trí đắc địa, Linh Tinh thành mưu trí và gan dạ. Tuy vậy, lửa ngầm khó thấy nên cũng khó dập; bạn dễ giữ ấm ức lâu, rồi bộc phát vào lúc không ngờ. Điều nên tập là nói ra những gì làm bạn bực, trước khi nó tự tìm đường thoát.",
    quan: "Ở cung Quan Lộc, **Linh Tinh** hợp với việc cần sắc sảo và chịu được áp lực: kỹ thuật, điều tra, an ninh, chiến lược, nghiên cứu. Đường nghề có những biến cố âm thầm; nên giữ hồ sơ rõ ràng và tỉnh táo trước cạnh tranh ngầm.",
    tai: "**Linh Tinh** ở cung Tài Bạch cho thấy tiền có thể hao từ những khoản âm thầm: phí ẩn, nợ nhỏ, chi tiêu vì bực bội. Đi cùng Hỏa Tinh thì tiền có lúc đến đột ngột. Nên rà soát chi tiêu định kỳ, ít nhất mỗi tháng một lần.",
    phu_the: "Ở cung Phu Thê, **Linh Tinh** cho thấy tình cảm có những ấm ức không nói ra. Người bạn đời có thể kín đáo, hay nghi, giận lâu. Hai người cần một thói quen trò chuyện thẳng thắn định kỳ để lửa ngầm không có chỗ tích tụ.",
    tat_ach: "**Linh Tinh** ở cung Tật Ách nhắc về căng thẳng thần kinh, mất ngủ, những cơn nóng trong và các chứng viêm âm ỉ. Nên có thói quen thư giãn đều đặn, khám định kỳ, và cẩn thận khi làm việc với điện, lửa.",
    chung: "**Linh Tinh** ở cung {cung} là một ngọn lửa ngầm: chuyện của cung này dễ có bức bối giữ trong lòng, nói ra sớm thì nhẹ."
  };

  P.dia_khong = {
    ten: "Địa Không",
    loai: "xau",
    hanh: "Hỏa",
    nhan: "khoảng trống sáng tạo",
    nghia: "**Địa Không** là sát tinh hành Hỏa, cặp với Địa Kiếp, chủ về sự trống rỗng, hao hụt, kế hoạch dở dang, nhưng cũng là trí tưởng tượng vượt khỏi khuôn khổ. Không Kiếp đắc địa sinh người có ý tưởng lạ và gan làm điều khác người.",
    menh: "**Địa Không** thủ Mệnh cho bạn một đầu óc không ưa lối mòn: nghĩ khác, thấy khả năng ở nơi người khác chỉ thấy khoảng trống. Bạn có thể khá thờ ơ với vật chất, mà quan tâm nhiều đến ý nghĩa, triết lý, tâm linh. Tuy vậy, Địa Không cũng là sao hao: kế hoạch dễ đổ giữa chừng, tiền dễ trôi vào những ý tưởng chưa chín. Nhóm việc nuôi được bạn là nghề sáng tạo, công nghệ, nghệ thuật, tư vấn chiến lược, những việc rủi ro cao mà lời lớn. Cách giữ là thử nhỏ trước khi đặt cược lớn.",
    quan: "Ở cung Quan Lộc, **Địa Không** hợp với nghề sáng tạo, công nghệ, nghiên cứu, khởi nghiệp, những việc mà khuôn mẫu cũ không giúp được. Đường nghề có lúc trống, lúc bùng; nên có kế hoạch dự phòng cho những giai đoạn chững lại.",
    tai: "**Địa Không** ở cung Tài Bạch nhắc rằng tiền dễ hao vào chỗ không ngờ: ý tưởng chưa chín, người hứa hẹn, khoản đầu tư mơ hồ. Bạn có thể kiếm tiền từ ý tưởng, nhưng nên có một người giữ sổ thực tế đứng bên cạnh.",
    phu_the: "Ở cung Phu Thê, **Địa Không** cho thấy tình cảm có những khoảng trống: dễ xa cách, dễ thất vọng khi kỳ vọng quá cao. Người bạn đời có thể khác thường, có chiều sâu. Hôn nhân bền khi hai người chấp nhận nhau như hiện có, không đòi người kia thành hình mẫu.",
    tat_ach: "**Địa Không** ở cung Tật Ách nhắc về những chứng khó nắm bắt, triệu chứng mơ hồ, căng thẳng tinh thần. Nên khám định kỳ thay vì tự đoán bệnh, giữ giấc ngủ đều, và tránh dùng chất kích thích để ép năng suất.",
    chung: "**Địa Không** ở cung {cung} tạo ra một khoảng trống: chuyện của cung này dễ hao nếu cứ làm theo lối cũ, nhưng có thể mở ra lối mới nếu bạn dám nghĩ khác."
  };

  P.dia_kiep = {
    ten: "Địa Kiếp",
    loai: "xau",
    hanh: "Hỏa",
    nhan: "được mất đột ngột",
    nghia: "**Địa Kiếp** là sát tinh hành Hỏa, cặp với Địa Không, chủ về sự cướp đoạt, mất mát đột ngột và những thăng trầm lớn. Nếu Địa Không là khoảng trống thì Địa Kiếp là cơn gió cuốn, đến nhanh và mạnh.",
    menh: "**Địa Kiếp** thủ Mệnh cho bạn một đời có nhiều khúc quanh: có lúc lên rất nhanh, có lúc mất cũng rất nhanh. Bạn gan dạ, dám làm điều người khác sợ, và đứng dậy sau đổ vỡ tốt hơn nhiều người. Ở vị trí đắc địa, Không Kiếp còn cho người có chí lập nghiệp từ hai bàn tay trắng. Tuy vậy, sự liều cũng là chỗ hở: bạn dễ dồn hết vào một ván. Những nghề rủi ro cao như khởi nghiệp, đầu tư mạo hiểm, cứu hộ hợp với bạn, miễn là luôn giữ lại một phần không đặt cược.",
    quan: "Ở cung Quan Lộc, **Địa Kiếp** cho thấy đường nghề nhiều thăng trầm, có thể đổi hướng đột ngột. Hợp những nghề cần gan và chấp nhận rủi ro: khởi nghiệp, kỹ thuật đặc thù, cứu hộ, thị trường biến động. Nên có thêm một kỹ năng thứ hai làm lưới đỡ.",
    tai: "**Địa Kiếp** ở cung Tài Bạch nhắc rằng tiền đến nhanh, đi cũng nhanh: được mất đột ngột, dễ bị lừa hoặc mất của nếu chủ quan. Đừng dồn tất cả vào một ván. Bảo hiểm, quỹ dự phòng và giấy tờ rõ ràng là ba lớp giữ của bạn.",
    phu_the: "Ở cung Phu Thê, **Địa Kiếp** cho thấy tình cảm có những biến động bất ngờ, có khi đến nhanh, tan nhanh. Đây là lời nhắc giữ gìn, không phải lời phán. Hôn nhân vững hơn khi hai người cùng tính chuyện tiền và cùng gánh chung rủi ro.",
    tat_ach: "**Địa Kiếp** ở cung Tật Ách nhắc về những sự cố bất ngờ: va quệt, té ngã, bệnh phát nhanh. Nên có bảo hiểm sức khỏe, cẩn thận khi đi đường, và đừng bỏ qua những dấu hiệu bất thường mà cơ thể gửi tới.",
    chung: "**Địa Kiếp** ở cung {cung} khiến chuyện của cung này dễ có biến động bất ngờ; giữ một lớp dự phòng là cách biến cơn gió thành sức đẩy."
  };

  /* ======================================================================
   * BỘ ĐÀO HOA — Đào Hoa, Hồng Loan, Thiên Hỷ, Thiên Diêu
   * ==================================================================== */

  P.dao_hoa = {
    ten: "Đào Hoa",
    loai: "tot",
    hanh: "Mộc",
    nhan: "duyên hút người",
    nghia: "**Đào Hoa** là sao chủ về sức hấp dẫn, duyên tình và sự yêu mến của người khác. Sao đem lại vẻ tươi tắn, khéo giao thiệp; gặp sao tốt thì thành duyên lành, gặp sao xấu thì dễ sinh rắc rối tình cảm.",
    menh: "**Đào Hoa** thủ Mệnh cho bạn một vẻ tươi tắn khó giải thích: không hẳn nổi bật nhất phòng, nhưng ai cũng muốn nói chuyện với bạn. Bạn có duyên giao tiếp, biết làm người khác thấy thoải mái, và dễ được yêu mến trong tập thể. Đường tình thường có nhiều người để ý. Tuy vậy, sức hút cũng là một trách nhiệm: dễ gây hiểu lầm, dễ vướng những mối quan hệ mập mờ, dễ bị đánh giá qua vẻ ngoài. Hãy đặt duyên của mình vào những công việc cần con người, và rõ ràng trong chuyện tình cảm.",
    quan: "Ở cung Quan Lộc, **Đào Hoa** hợp với nghề cần sức hút và giao tiếp: làm đẹp, thời trang, biểu diễn, bán hàng, dịch vụ khách hàng, truyền thông. Bạn được việc nhờ người quý mến, nên giữ hình ảnh nghề nghiệp cho chỉn chu.",
    tai: "**Đào Hoa** ở cung Tài Bạch cho thấy tiền đến qua sức hút cá nhân, qua quan hệ, qua những ngành gắn với cái đẹp. Mặt trái là chi tiêu cho hình ảnh, quà cáp, giao tế dễ vượt mức; nên đặt hạn mức rõ ràng.",
    phu_the: "Ở cung Phu Thê, **Đào Hoa** cho thấy người bạn đời có duyên, ưa nhìn, dễ được người khác để ý. Tình cảm lãng mạn, nhiều cảm xúc. Hai người cần tin nhau và cùng giữ những ranh giới rõ ràng với người ngoài.",
    tat_ach: "**Đào Hoa** ở cung Tật Ách nhắc chú ý nội tiết, sinh lý, da và những chứng liên quan đến chuyện chăn gối. Sao thuộc Mộc, nên giữ gan khỏe bằng nhịp ngủ đều và bớt rượu bia, nhất là trong những mùa tiệc tùng.",
    chung: "**Đào Hoa** ở cung {cung} làm chuyện của cung này thêm phần duyên dáng, dễ được người khác quý mến, nhưng cũng cần giữ sự rõ ràng."
  };

  P.hong_loan = {
    ten: "Hồng Loan",
    loai: "tot",
    hanh: "Thủy",
    nhan: "duyên lành, hỷ sự",
    nghia: "**Hồng Loan** là sao chủ về nhân duyên, hôn nhân và vẻ đẹp dịu dàng. Sao luôn đứng đối với Thiên Hỷ; Hồng Loan nghiêng về duyên đôi lứa, còn Thiên Hỷ nghiêng về niềm vui, tin mừng.",
    menh: "**Hồng Loan** thủ Mệnh cho bạn vẻ dịu dàng, thanh lịch, dễ khiến người khác muốn che chở hoặc muốn gần. Bạn có duyên với người khác giới, có khiếu thẩm mỹ, và thường có những mối tình đẹp đáng nhớ. Hồng Loan cũng mang tính hiền hòa, biết điều. Tuy vậy, sống nhiều bằng cảm xúc thì dễ chạnh lòng; bạn có thể đặt kỳ vọng rất cao vào tình yêu rồi buồn khi thực tế không như mơ. Hãy nuôi những niềm vui không phụ thuộc vào ai, để tình cảm đến như một phần thưởng, chứ không phải chỗ dựa duy nhất.",
    quan: "Ở cung Quan Lộc, **Hồng Loan** hợp với việc gắn với cái đẹp và sự mềm mại: thiết kế, nghệ thuật, làm đẹp, tổ chức sự kiện, cưới hỏi, chăm sóc khách hàng. Một môi trường làm việc thân thiện giúp bạn phát huy hết sức.",
    tai: "**Hồng Loan** ở cung Tài Bạch cho thấy tiền đến nhẹ nhàng, có khi qua người khác giới hoặc qua hôn nhân. Bạn hay chi cho cái đẹp, cho người thương; nên có một quỹ riêng để những món quà không lấn sang khoản tiết kiệm.",
    phu_the: "Ở cung Phu Thê, **Hồng Loan** là dấu hiệu duyên lành: người bạn đời dễ thương, đẹp người đẹp nết, chuyện cưới hỏi thường thuận. Hôn nhân êm khi hai người giữ được sự lãng mạn qua những việc nhỏ hằng ngày.",
    tat_ach: "**Hồng Loan** ở cung Tật Ách thuộc Thủy, nhắc chú ý khí huyết, nội tiết và hệ sinh sản. Cảm xúc ảnh hưởng khá mạnh đến sức khỏe của bạn; giữ lòng vui cũng là một phần của việc giữ thân khỏe.",
    chung: "**Hồng Loan** ở cung {cung} đem lại sự dịu dàng và duyên lành cho chuyện của cung này, dễ có tin vui gắn với tình cảm."
  };

  P.thien_hy = {
    ten: "Thiên Hỷ",
    loai: "tot",
    hanh: "Thủy",
    nhan: "tin vui, hỷ sự",
    nghia: "**Thiên Hỷ** là sao của niềm vui, tin mừng và hỷ sự như cưới hỏi, sinh con, thăng chức. Sao luôn đứng đối với Hồng Loan; hai sao cùng nhau làm thành bộ duyên lành, hỷ khí.",
    menh: "**Thiên Hỷ** thủ Mệnh cho bạn một tính cách vui vẻ, lạc quan, dễ khiến không khí quanh mình nhẹ đi. Bạn hay cười, biết tìm điều đáng vui trong những chuyện nhỏ, và thường là người mang tin tốt đến cho người khác. Người ta thích ở gần bạn vì cảm giác dễ chịu ấy. Tuy vậy, vui quá cũng dễ thành hời hợt; bạn có thể né những chuyện nặng nề, gạt đi điều cần nói. Hãy giữ niềm vui như một nguồn năng lượng, nhưng đừng để nó thay cho việc nhìn thẳng vào vấn đề.",
    quan: "Ở cung Quan Lộc, **Thiên Hỷ** cho thấy công việc hay có tin vui: được khen, được thưởng, được đề bạt. Hợp nghề giải trí, sự kiện, giáo dục trẻ nhỏ, dịch vụ, những nơi cần một không khí tích cực để vận hành.",
    tai: "**Thiên Hỷ** ở cung Tài Bạch cho thấy tiền hay đến cùng niềm vui: tiền thưởng, quà tặng, tiền mừng. Bạn cũng dễ chi cho những dịp vui; nên dành trước một khoản cho hiếu hỷ để ngân sách khỏi lệch.",
    phu_the: "Ở cung Phu Thê, **Thiên Hỷ** là dấu hiệu tình cảm vui vẻ, dễ có hỷ sự cưới hỏi. Người bạn đời lạc quan, dễ chịu. Hôn nhân bền khi hai người cùng giữ thói quen ăn mừng những điều nhỏ, kể cả những ngày bình thường.",
    tat_ach: "**Thiên Hỷ** ở cung Tật Ách là sao giải nhẹ, giúp tinh thần lạc quan khi ốm đau nên hồi phục nhanh hơn. Sao thuộc Thủy, nên để ý thận, đường tiết niệu và thói quen uống đủ nước mỗi ngày.",
    chung: "**Thiên Hỷ** ở cung {cung} đem đến tin vui cho chuyện của cung này; những việc đang chờ có thể mở ra theo hướng đáng mừng."
  };

  P.thien_dieu = {
    ten: "Thiên Diêu",
    loai: "xau",
    hanh: "Thủy",
    nhan: "ham muốn, phong lưu",
    nghia: "**Thiên Diêu** là sao chủ về dục vọng, sự lãng mạn, tính phong lưu và những cám dỗ của cảm xúc. Đắc địa thì thành duyên dáng, chất nghệ sĩ; hãm địa thì dễ sa vào đam mê, ảo tưởng.",
    menh: "**Thiên Diêu** thủ Mệnh cho bạn một tâm hồn giàu cảm xúc, mê cái đẹp, thích những trải nghiệm làm tim đập nhanh. Bạn có nét lãng mạn, có duyên nghệ thuật, và dễ cuốn người khác vào thế giới của mình. Tuy vậy, Thiên Diêu cũng là sao của ham muốn: bạn dễ bị cám dỗ, dễ chìm trong cảm xúc mà quên lý trí, dễ mê một người, một thú vui. Gặp Thiên Hình, đam mê có kỷ luật kìm lại. Hãy biến ham muốn thành sáng tác, thành nghề, và cho mình những giới hạn rõ ràng.",
    quan: "Ở cung Quan Lộc, **Thiên Diêu** hợp với nghệ thuật, giải trí, thời trang, làm đẹp, ẩm thực, những việc gắn với cảm xúc và sự hưởng thụ. Nên tránh những môi trường có nhiều cám dỗ không lành mạnh vây quanh.",
    tai: "**Thiên Diêu** ở cung Tài Bạch nhắc rằng tiền dễ hao vì thú vui, cảm xúc, những món mua theo hứng. Bạn có thể kiếm từ ngành gắn với cái đẹp. Đặt hạn mức chi cho niềm vui là cách giữ được cả tiền lẫn niềm vui.",
    phu_the: "Ở cung Phu Thê, **Thiên Diêu** cho thấy tình cảm nồng nàn, nhiều đam mê, nhưng dễ có cám dỗ từ bên ngoài. Người bạn đời có duyên, lãng mạn. Hôn nhân giữ được khi cả hai thẳng thắn về nhu cầu của mình.",
    tat_ach: "**Thiên Diêu** ở cung Tật Ách nhắc chú ý hệ sinh dục, tiết niệu, và những thói quen hưởng thụ quá đà như rượu bia, thức khuya. Với bạn, giữ điều độ là phương thuốc rẻ nhất mà hiệu quả nhất.",
    chung: "**Thiên Diêu** ở cung {cung} đem cảm xúc và ham muốn vào chuyện của cung này; có giới hạn rõ thì thành duyên dáng, buông thả thì thành rắc rối."
  };

  /* ======================================================================
   * HÌNH – Y — Thiên Hình, Thiên Y
   * ==================================================================== */

  P.thien_hinh = {
    ten: "Thiên Hình",
    loai: "xau",
    hanh: "Hỏa",
    nhan: "kỷ luật, hình pháp",
    nghia: "**Thiên Hình** là sao chủ về kỷ luật, luật pháp, sự nghiêm khắc và dao kéo. Đắc địa thì thành người giữ phép công minh, hợp ngành luật, quân đội, y khoa; hãm địa thì dễ vướng kiện tụng, thương tích.",
    menh: "**Thiên Hình** thủ Mệnh cho bạn một khung xương cứng bên trong: nguyên tắc, tự giác, ghét sự dễ dãi, và nghiêm khắc với chính mình trước tiên. Bạn làm được những việc đòi kỷ luật cao mà người khác chịu không nổi. Tuy vậy, nghiêm quá thì thành cô lập: bạn dễ phán xét, khó tha thứ, có khi tự trách mình vì những sai sót rất nhỏ. Gặp Thiên Diêu, sao này giữ cho đam mê có khuôn; gặp sát tinh thì nên cẩn trọng chuyện kiện tụng. Hãy dùng kỷ luật để xây, đừng để nó thành cái roi.",
    quan: "Ở cung Quan Lộc, **Thiên Hình** hợp với nghề cần kỷ luật và quy tắc: luật, tư pháp, quân đội, công an, phẫu thuật, nha khoa, kiểm toán, thanh tra. Bạn được trọng vì công minh; nên tránh những nơi làm ăn mập mờ.",
    tai: "**Thiên Hình** ở cung Tài Bạch nhắc rằng tiền bạc nên rõ giấy tờ, đúng luật, vì dễ vướng tranh chấp. Bạn kiếm được nhờ chuyên môn và tính kỷ luật. Hãy tránh những khoản lời nhanh mà thiếu minh bạch, dù người rủ là ai.",
    phu_the: "Ở cung Phu Thê, **Thiên Hình** cho thấy người bạn đời nghiêm túc, có nguyên tắc, đôi khi khắt khe. Hai người dễ căng thẳng nếu ai cũng muốn mình đúng. Lập gia đình muộn hoặc biết tôn trọng khoảng riêng của nhau thường giúp êm hơn.",
    tat_ach: "**Thiên Hình** ở cung Tật Ách nhắc về những lần phải can thiệp bằng dao kéo, các vết thương, hoặc những chứng cần phẫu thuật. Nên cẩn thận với vật sắc, khám định kỳ để phát hiện sớm và chữa nhẹ nhàng hơn.",
    chung: "**Thiên Hình** ở cung {cung} đòi hỏi kỷ luật cho chuyện của cung này: làm đúng quy tắc thì thuận, đi đường tắt thì dễ vướng rắc rối."
  };

  P.thien_y = {
    ten: "Thiên Y",
    loai: "tot",
    hanh: "Thủy",
    nhan: "duyên y dược",
    nghia: "**Thiên Y** là sao chủ về y dược, sự chữa lành và khả năng chăm sóc. Sao mang tính giải bệnh, cho người có duyên với nghề thuốc hoặc dễ gặp thầy giỏi khi ốm đau.",
    menh: "**Thiên Y** thủ Mệnh cho bạn một bản năng chăm sóc: thấy người khác mệt là muốn giúp, quan tâm đến sức khỏe, ăn uống, lối sống lành mạnh. Bạn thường có duyên với nghề y, dược, tâm lý, hoặc những việc mang tính chữa lành. Người quanh bạn hay tìm đến để kể chuyện, xin lời khuyên. Tuy vậy, chăm người nhiều thì dễ quên chăm mình; bạn có thể kiệt sức mà không nhận ra. Người chữa lành cũng cần được chữa lành, nên hãy dành cho mình những khoảng nghỉ thật sự.",
    quan: "Ở cung Quan Lộc, **Thiên Y** hợp với y khoa, dược, điều dưỡng, tâm lý trị liệu, dinh dưỡng, phục hồi chức năng, chăm sóc sức khỏe cộng đồng. Bạn có uy tín nhờ sự tận tâm và kiên nhẫn với người cần giúp.",
    tai: "**Thiên Y** ở cung Tài Bạch cho thấy tiền có thể đến từ ngành y dược, chăm sóc, chữa lành. Bạn cũng nên dành một khoản cố định cho sức khỏe của chính mình; về lâu dài, đó là khoản đầu tư sinh lời nhất.",
    phu_the: "Ở cung Phu Thê, **Thiên Y** cho thấy người bạn đời biết chăm sóc, chu đáo, có khi làm nghề y. Hai người hay chăm nhau lúc ốm đau. Hôn nhân êm khi sự chăm sóc đi theo cả hai chiều, không ai chỉ cho mà không nhận.",
    tat_ach: "**Thiên Y** ở cung Tật Ách là sao giải tốt: bệnh tật dễ gặp thầy, gặp thuốc, chữa đúng hướng. Bạn có ý thức giữ gìn sức khỏe; chỉ cần duy trì khám định kỳ và đừng tự chữa khi chưa rõ bệnh.",
    chung: "**Thiên Y** ở cung {cung} mang tính chữa lành cho chuyện của cung này; những vướng mắc ở đây dễ được tháo gỡ nhờ sự chăm sóc kiên nhẫn."
  };

  /* ======================================================================
   * TÀI HOA – VỊ THẾ — Long Phượng, Thai Tọa
   * ==================================================================== */

  P.long_tri = {
    ten: "Long Trì",
    loai: "tot",
    hanh: "Thủy",
    nhan: "tài hoa, khoa danh",
    nghia: "**Long Trì** là sao chủ về tài hoa, khoa danh, sự thanh lịch và những thành tựu được công nhận. Sao đi đối với Phượng Các; hai sao hội nhau thành bộ Long Phượng, rất đẹp cho học hành, thi cử, hỷ sự.",
    menh: "**Long Trì** thủ Mệnh cho bạn vẻ thanh lịch, có học, và một khiếu thẩm mỹ tinh tế. Bạn ưa những thứ được làm chỉn chu, có chiều sâu, và thường có tài ở một lĩnh vực cụ thể như viết, vẽ, thiết kế, kiến trúc. Gặp Phượng Các, đường công danh, thi cử dễ hanh thông. Tuy vậy, người tài hoa thường kén chọn: kén việc, kén người, kén môi trường, nên có khi để lỡ cơ hội vì đợi điều hoàn hảo. Hãy để tài của mình được nhìn thấy sớm, kể cả khi nó chưa thật trọn vẹn.",
    quan: "Ở cung Quan Lộc, **Long Trì** hợp với nghề cần tài hoa và sự tinh tế: kiến trúc, thiết kế, mỹ thuật, văn chương, nghiên cứu. Gặp Phượng Các thì dễ được công nhận, có tiếng trong nghề sau một thời gian bền bỉ.",
    tai: "**Long Trì** ở cung Tài Bạch cho thấy tiền đến nhờ tài năng chuyên môn, những sản phẩm có giá trị thẩm mỹ. Bạn hợp với nguồn thu từ tác phẩm, bản quyền, dự án chọn lọc, đề cao chất lượng hơn số lượng.",
    phu_the: "Ở cung Phu Thê, **Long Trì** cho thấy người bạn đời thanh lịch, có học, có tài, và chuyện cưới hỏi thường đẹp đẽ, được hai bên gia đình ủng hộ. Hai người hợp nhau ở những thú vui tinh tế.",
    tat_ach: "**Long Trì** ở cung Tật Ách thuộc Thủy, nhắc chú ý tai, thận và đường tiết niệu. Sao có tính giải nhẹ, giúp bệnh dễ chữa. Giữ cho không gian sống thoáng, sạch cũng là một cách giữ sức khỏe.",
    chung: "**Long Trì** ở cung {cung} đem đến nét tài hoa và sự công nhận cho chuyện của cung này; làm cho chỉn chu thì dễ có tiếng."
  };

  P.phuong_cac = {
    ten: "Phượng Các",
    loai: "tot",
    hanh: "Thổ",
    nhan: "thanh nhã, khoa danh",
    nghia: "**Phượng Các** là sao chủ về vẻ thanh nhã, khoa danh, sự sang trọng và hỷ sự. Sao đi cùng Long Trì thành bộ Long Phượng, tượng trưng cho tài hoa được nâng lên chỗ cao.",
    menh: "**Phượng Các** thủ Mệnh cho bạn một phong thái chỉn chu, ưa nhìn, có gu ăn mặc và cách cư xử nhã nhặn. Bạn coi trọng hình ảnh, thích những thứ đẹp và có đẳng cấp, và thường được đánh giá cao ngay từ ấn tượng đầu. Gặp Long Trì, bạn dễ có tiếng trong lĩnh vực mình chọn. Tuy vậy, chăm chút vẻ ngoài thì cũng dễ bị soi xét ngược lại; bạn có thể mệt vì phải giữ hình ảnh hoàn hảo mọi lúc. Vẻ thanh nhã chỉ bền khi đi cùng sự chân thật, nên hãy cho phép mình thỉnh thoảng được xuề xòa.",
    quan: "Ở cung Quan Lộc, **Phượng Các** hợp với nghề gắn với thẩm mỹ, hình ảnh, ngoại giao, lễ tân, thời trang, kiến trúc nội thất. Bạn được trọng dụng nhờ sự chỉn chu và một phong cách dễ nhận ra.",
    tai: "**Phượng Các** ở cung Tài Bạch cho thấy tiền đến nhờ hình ảnh và uy tín. Bạn hay chi cho cái đẹp, cái sang; nên ưu tiên những thứ dùng được lâu thay vì những thứ chỉ để người khác nhìn thấy.",
    phu_the: "Ở cung Phu Thê, **Phượng Các** cho thấy người bạn đời ưa nhìn, chỉn chu, có phong cách, và chuyện cưới hỏi thường được lo chu đáo. Hôn nhân êm khi hai người chia sẻ với nhau cả những lúc không hoàn hảo.",
    tat_ach: "**Phượng Các** ở cung Tật Ách có tính giải nhẹ. Nên để ý da, tóc và hệ tiêu hóa khi công việc căng thẳng kéo dài. Giữ nhịp sống điều độ giúp vẻ ngoài và sức khỏe đi cùng một hướng.",
    chung: "**Phượng Các** ở cung {cung} làm chuyện của cung này thêm phần thanh nhã, dễ có hỷ sự và sự công nhận."
  };

  P.tam_thai = {
    ten: "Tam Thai",
    loai: "tot",
    hanh: "Thủy",
    nhan: "bậc thang vị thế",
    nghia: "**Tam Thai** là sao chủ về vị thế, sự thăng tiến và cách người khác đặt bạn vào chỗ cao. Sao đi đối với Bát Tọa; hai sao hội nhau như bậc thềm và chiếc ghế, làm dày thêm uy tín, địa vị.",
    menh: "**Tam Thai** thủ Mệnh cho bạn một khát khao đi lên: bạn muốn có vị trí, muốn được công nhận, và có đủ kỷ luật để leo từng bậc. Người khác thường thấy ở bạn sự đĩnh đạc, đáng tin, hợp với vai trò dẫn dắt. Gặp Bát Tọa, vị thế của bạn dễ được củng cố. Tuy vậy, quá chú trọng chỗ đứng thì dễ so sánh, dễ chạnh lòng khi người khác tiến nhanh hơn. Hãy coi vị thế là kết quả của việc làm tốt, chứ đừng biến nó thành đích đến duy nhất.",
    quan: "Ở cung Quan Lộc, **Tam Thai** cho thấy sự nghiệp có bậc thang rõ, dễ được đề bạt, thăng chức theo thời gian. Hợp môi trường có cấu trúc thứ bậc như cơ quan nhà nước, tập đoàn, quân đội, trường học.",
    tai: "**Tam Thai** ở cung Tài Bạch cho thấy tiền đi lên theo vị thế: càng có chỗ đứng, thu nhập càng ổn. Nên đầu tư vào kỹ năng và uy tín, vì đó là nền móng của thu nhập dài hạn.",
    phu_the: "Ở cung Phu Thê, **Tam Thai** cho thấy người bạn đời có vị trí xã hội hoặc giúp bạn nâng tầm. Hôn nhân êm khi hai người cùng tiến, không ai thấy mình phải đứng sau cái bóng của người kia.",
    tat_ach: "**Tam Thai** ở cung Tật Ách có tính giải nhẹ. Sao thuộc Thủy, nên để ý thận, bàng quang. Áp lực leo bậc dễ khiến bạn quên nghỉ; hãy coi giấc ngủ như một phần của sự nghiệp.",
    chung: "**Tam Thai** ở cung {cung} nâng vị thế cho chuyện của cung này: làm đúng bậc, đúng lề lối thì dễ được đặt vào chỗ cao."
  };

  P.bat_toa = {
    ten: "Bát Tọa",
    loai: "tot",
    hanh: "Mộc",
    nhan: "chỗ ngồi vững",
    nghia: "**Bát Tọa** là sao chủ về chỗ ngồi, vị thế ổn định và sự được tôn trọng. Sao đi đối với Tam Thai; nếu Tam Thai là bậc thang đi lên thì Bát Tọa là chiếc ghế vững khi đã lên tới nơi.",
    menh: "**Bát Tọa** thủ Mệnh cho bạn phong thái điềm tĩnh, vững chãi, ưa sự ổn định và trật tự. Bạn không vội, nhưng khi đã ngồi vào vị trí nào thì giữ được lâu. Người khác thấy ở bạn sự đáng tin và đĩnh đạc. Gặp Tam Thai, bạn dễ có chỗ đứng vững trong tập thể. Tuy vậy, chuộng ổn định thì dễ ngại đổi thay; bạn có thể ngồi rất lâu ở một chỗ đã không còn hợp. Thỉnh thoảng hãy tự hỏi: chiếc ghế này còn đúng với mình không, hay đã đến lúc đứng dậy.",
    quan: "Ở cung Quan Lộc, **Bát Tọa** cho thấy sự nghiệp ổn định, giữ vị trí lâu, được trọng vì sự đáng tin. Hợp vai quản lý, hành chính, những vị trí cần một người vững vàng giữ nhịp cho cả tổ chức.",
    tai: "**Bát Tọa** ở cung Tài Bạch cho thấy tài chính ổn định, ít biến động lớn, hợp tích lũy bằng tài sản hữu hình như nhà đất. Đừng vì ngại thay đổi mà bỏ qua những cách giữ tiền hiệu quả hơn.",
    phu_the: "Ở cung Phu Thê, **Bát Tọa** cho thấy người bạn đời điềm đạm, đáng tin, coi trọng gia đình, nên hôn nhân thường ổn định. Chỉ cần thỉnh thoảng làm mới để sự ổn định không biến thành nhàm chán.",
    tat_ach: "**Bát Tọa** ở cung Tật Ách có tính giải nhẹ. Bạn dễ ngồi lâu, ít vận động; nên để ý cột sống, khớp gối, tuần hoàn. Đứng dậy đi lại sau mỗi giờ làm việc là một thói quen nhỏ mà đáng giá.",
    chung: "**Bát Tọa** ở cung {cung} đem đến sự vững chãi cho chuyện của cung này; những gì đã gây dựng ở đây thường giữ được lâu."
  };

  /* ======================================================================
   * ÂN HUỆ — Ân Quang, Thiên Quý
   * ==================================================================== */

  P.an_quang = {
    ten: "Ân Quang",
    loai: "tot",
    hanh: "Mộc",
    nhan: "ân huệ, ơn nghĩa",
    nghia: "**Ân Quang** là sao chủ về ân huệ, sự giúp đỡ đến từ ơn nghĩa và lòng biết ơn. Sao đi đối với Thiên Quý; hai sao hội nhau thành bộ quý nhân của ân tình: giúp người thì được người giúp lại.",
    menh: "**Ân Quang** thủ Mệnh cho bạn một trái tim biết ơn và biết giúp: bạn nhớ ơn người từng đỡ mình, và sẵn lòng chìa tay cho người khác. Nhờ vậy, đời bạn có nhiều sợi dây ân tình đan vào nhau, lúc khó thường có người đáp lại. Bạn cũng hay được thầy cô, bề trên thương. Tuy vậy, sống nặng ơn nghĩa thì dễ khó xử: ngại từ chối người từng giúp mình, hoặc chạnh lòng khi người mình giúp quên. Hãy giúp vì muốn giúp, và nhận ơn mà không thấy mình mắc nợ cả đời.",
    quan: "Ở cung Quan Lộc, **Ân Quang** cho thấy đường nghề có người nâng đỡ vì quý mến, vì từng được bạn giúp. Hợp giáo dục, công tác xã hội, các tổ chức phi lợi nhuận, những việc mang tính phụng sự. Giữ quan hệ tốt cũng là giữ đường nghề.",
    tai: "**Ân Quang** ở cung Tài Bạch cho thấy tiền có khi đến từ sự giúp đỡ, giới thiệu, ân tình. Bạn cũng hay chi cho việc giúp người; nên đặt một khoản rõ ràng để lòng tốt không làm lệch kế hoạch chung.",
    phu_the: "Ở cung Phu Thê, **Ân Quang** cho thấy người bạn đời có ơn với bạn, hoặc hai người gắn với nhau sau một lần giúp đỡ. Hôn nhân bền nhờ lòng biết ơn lẫn nhau, và nhờ không ai coi sự hy sinh của người kia là đương nhiên.",
    tat_ach: "**Ân Quang** ở cung Tật Ách là sao giải: khi ốm đau thường được người giúp, gặp thầy tốt. Sao thuộc Mộc, nên để ý gan, mật, và giữ tâm trạng thư thái, nhất là những giai đoạn phải lo cho nhiều người.",
    chung: "**Ân Quang** ở cung {cung} đem ân huệ đến chuyện của cung này: lòng tốt bạn gieo ở đây thường được đáp lại."
  };

  P.thien_quy = {
    ten: "Thiên Quý",
    loai: "tot",
    hanh: "Thổ",
    nhan: "quý nhân ân tình",
    nghia: "**Thiên Quý** là sao chủ về sự quý trọng, ân huệ và những người giúp mình vì mến đức. Sao đi đối với Ân Quang; Thiên Quý thiên về sự được tôn trọng, Ân Quang thiên về ơn nghĩa.",
    menh: "**Thiên Quý** thủ Mệnh cho bạn một phẩm cách khiến người khác nể: đứng đắn, có trước có sau, biết điều. Bạn được người lớn tin, được người nhỏ quý, và thường gặp quý nhân ở những lúc không ngờ. Gặp Ân Quang, ân tình trong đời bạn càng dày. Tuy vậy, được quý trọng thì cũng có áp lực phải sống đúng hình ảnh ấy; bạn có thể khó cho phép mình yếu lòng. Người ta quý bạn vì sự tử tế, không vì sự hoàn hảo, nên thỉnh thoảng hãy cho mình được nhờ vả.",
    quan: "Ở cung Quan Lộc, **Thiên Quý** cho thấy bạn được trọng dụng nhờ phẩm cách, dễ có người bảo lãnh, đề bạt. Hợp môi trường đề cao đạo đức nghề nghiệp như giáo dục, y tế, pháp luật, những nơi chữ tín được đặt lên trước.",
    tai: "**Thiên Quý** ở cung Tài Bạch cho thấy tiền đến nhờ uy tín và sự quý trọng: khách tin, đối tác giữ chữ tín với bạn. Giữ đạo đức trong chuyện tiền bạc là cách giữ nguồn tiền được lâu dài.",
    phu_the: "Ở cung Phu Thê, **Thiên Quý** cho thấy người bạn đời đứng đắn, biết trọng bạn, và gia đình hai bên thường quý nhau. Hôn nhân êm nhờ sự tôn trọng lẫn nhau, kể cả trong những lúc bất đồng.",
    tat_ach: "**Thiên Quý** ở cung Tật Ách là sao giải: bệnh dễ gặp thầy, gặp thuốc, qua khỏi nhẹ nhàng. Sao thuộc Thổ, nên để ý dạ dày, tỳ vị, ăn uống điều độ và đúng bữa.",
    chung: "**Thiên Quý** ở cung {cung} mang quý nhân đến chuyện của cung này; sự đứng đắn của bạn ở đây sẽ được người khác ghi nhận."
  };

  /* ======================================================================
   * BUỒN LO – CÔ ĐỘC — Khốc Hư, Cô Quả
   * ==================================================================== */

  P.thien_khoc = {
    ten: "Thiên Khốc",
    loai: "xau",
    hanh: "Thủy",
    nhan: "nỗi buồn sâu",
    nghia: "**Thiên Khốc** là sao chủ về nỗi buồn, sự lo âu, nước mắt và những mất mát cần thời gian để nguôi. Sao đi đôi với Thiên Hư; đắc địa thì nỗi buồn hóa thành chiều sâu, có khi thành danh tiếng nhờ giọng nói, lời ca.",
    menh: "**Thiên Khốc** thủ Mệnh cho bạn một tâm hồn nhạy với nỗi buồn: dễ xúc động, hay lo, và nhớ lâu những điều làm mình tổn thương. Người ngoài có khi thấy bạn trầm, ít cười. Tuy vậy, chính sự nhạy ấy cho bạn khả năng thấu hiểu người khác rất sâu, và một giọng nói có sức lay động. Ở vị trí đắc địa, bộ Khốc Hư còn cho người nổi danh nhờ tiếng hát, lời diễn thuyết, tài biện luận. Hãy tìm cách đưa nỗi buồn ra ngoài: bằng chữ, bằng nhạc, hoặc bằng một người bạn chịu ngồi nghe.",
    quan: "Ở cung Quan Lộc, **Thiên Khốc** cho thấy đường nghề có lúc trắc trở, nhiều lo âu. Bù lại, bạn hợp với những nghề dùng giọng nói và sự thấu cảm: ca hát, diễn thuyết, tư vấn tâm lý, luật sư, công tác xã hội.",
    tai: "**Thiên Khốc** ở cung Tài Bạch nhắc rằng tiền bạc dễ khiến bạn lo, dù thực tế có thể không tệ như bạn nghĩ. Một kế hoạch rõ ràng sẽ giúp tâm trí yên hơn. Nên tránh chi tiêu chỉ để xoa dịu những cơn buồn.",
    phu_the: "Ở cung Phu Thê, **Thiên Khốc** cho thấy tình cảm có những lúc buồn lo, hiểu lầm, nước mắt. Người bạn đời có thể nhạy cảm, dễ tổn thương. Hai người cần học cách an ủi nhau, thay vì cùng chìm vào một nỗi buồn.",
    tat_ach: "**Thiên Khốc** ở cung Tật Ách nhắc về sức khỏe tinh thần: buồn lâu, lo âu, mất ngủ đều có thể kéo thân thể đi xuống. Nên để ý phổi, đường hô hấp, và tìm người trò chuyện hoặc chuyên gia khi nỗi buồn kéo dài.",
    chung: "**Thiên Khốc** ở cung {cung} mang chút buồn lo vào chuyện của cung này; nói ra và chia sẻ sớm sẽ giúp nỗi lo nhẹ đi nhiều."
  };

  P.thien_hu = {
    ten: "Thiên Hư",
    loai: "xau",
    hanh: "Thủy",
    nhan: "hụt hẫng, hư hao",
    nghia: "**Thiên Hư** là sao chủ về sự hư hao, trống trải, những kỳ vọng không thành và cảm giác hụt hẫng. Sao đi đôi với Thiên Khốc; Khốc là nước mắt, còn Hư là khoảng trống còn lại sau đó.",
    menh: "**Thiên Hư** thủ Mệnh cho bạn cảm giác thỉnh thoảng thiếu một điều gì, dù mọi thứ bên ngoài vẫn ổn. Bạn hay đặt kỳ vọng cao, rồi hụt hẫng khi kết quả không như ý. Người ngoài có thể thấy bạn trầm tư, ít nói. Tuy vậy, chính khoảng trống ấy đẩy bạn đi tìm ý nghĩa, đọc nhiều, nghĩ sâu, và hiểu được những điều người vô tư dễ bỏ qua. Hãy tập nhìn vào những gì mình đã có, ghi lại vài điều đáng biết ơn mỗi ngày, và đừng để cảm giác thiếu nói thay cho sự thật.",
    quan: "Ở cung Quan Lộc, **Thiên Hư** cho thấy công việc dễ có những kế hoạch không thành, kỳ vọng bị hụt. Nên chia mục tiêu thành từng bước nhỏ. Hợp nghề nghiên cứu, viết lách, tư vấn, những nơi chiều sâu được trân trọng.",
    tai: "**Thiên Hư** ở cung Tài Bạch nhắc rằng tiền dễ hao vào những khoản không thấy rõ, hoặc vào những món mua xong lại thấy trống. Nên theo dõi chi tiêu và gắn mỗi khoản chi với một mục đích cụ thể.",
    phu_the: "Ở cung Phu Thê, **Thiên Hư** cho thấy tình cảm có những lúc hụt hẫng, khi kỳ vọng của hai người không gặp nhau. Hai người nên nói rõ mong muốn của mình, thay vì chờ người kia tự hiểu rồi thất vọng.",
    tat_ach: "**Thiên Hư** ở cung Tật Ách nhắc về sự suy nhược, mệt mỏi kéo dài, đường hô hấp dễ yếu khi trái gió. Nên ăn uống đủ chất, ngủ đủ giấc, và chăm sóc tinh thần cũng kỹ như chăm sóc thân thể.",
    chung: "**Thiên Hư** ở cung {cung} khiến chuyện của cung này dễ có cảm giác hụt hẫng; đặt kỳ vọng vừa phải và ghi nhận những điều đã có là cách giữ."
  };

  P.co_than = {
    ten: "Cô Thần",
    loai: "xau",
    hanh: "Thổ",
    nhan: "độc lập, cô đơn",
    nghia: "**Cô Thần** là sao chủ về sự cô độc, tính độc lập và khoảng cách với người khác. Sao đi đôi với Quả Tú; người xưa xem Cô Thần nặng hơn với nam, Quả Tú nặng hơn với nữ, nhưng cả hai đều nói về nhu cầu được ở riêng.",
    menh: "**Cô Thần** thủ Mệnh cho bạn một nhu cầu không gian riêng: bạn tự lo được cho mình, thích làm việc một mình, và thấy mệt khi phải hòa vào đám đông quá lâu. Bạn độc lập, ít dựa dẫm, và có thể đi rất xa trên con đường mình chọn. Tuy vậy, quen một mình thì dễ khép lòng; bạn có thể thấy lẻ loi ngay giữa người thân, hoặc ngại mở lời khi cần giúp. Hãy giữ sự độc lập như một sức mạnh, nhưng chừa lại vài cánh cửa cho những người mình tin.",
    quan: "Ở cung Quan Lộc, **Cô Thần** hợp với nghề làm độc lập, chuyên sâu: nghiên cứu, kỹ thuật, lập trình, viết lách, nghệ thuật, tu học. Bạn làm tốt nhất khi được giao trọn một mảng và tự quản lý nhịp làm việc của mình.",
    tai: "**Cô Thần** ở cung Tài Bạch cho thấy bạn tự lo tài chính, ít nhờ cậy, và thích giữ tiền riêng. Nên tránh góp vốn chung khi điều khoản chưa rõ ràng, và chủ động tính sẵn cho tuổi già từ sớm.",
    phu_the: "Ở cung Phu Thê, **Cô Thần** cho thấy duyên có thể đến muộn, hoặc hai người cần nhiều khoảng riêng. Đây không phải dấu hiệu lẻ bóng, mà là lời nhắc hãy chọn người biết tôn trọng sự độc lập của nhau.",
    tat_ach: "**Cô Thần** ở cung Tật Ách nhắc rằng bạn dễ chịu đựng một mình khi ốm. Sao thuộc Thổ, nên để ý tỳ vị, tiêu hóa. Hãy cho người thân biết khi mình không khỏe, đừng đợi đến lúc phải nằm hẳn.",
    chung: "**Cô Thần** ở cung {cung} khiến chuyện của cung này nghiêng về tự lực; độc lập thì tốt, nhưng đừng ngại nhờ khi cần."
  };

  P.qua_tu = {
    ten: "Quả Tú",
    loai: "xau",
    hanh: "Thổ",
    nhan: "lặng lẽ, tự lập",
    nghia: "**Quả Tú** là sao chủ về sự lặng lẽ, ít người sẻ chia và tính tự lập. Sao đi đôi với Cô Thần; Quả Tú nghiêng về cảm giác thiếu người đồng hành, nhất là trong chuyện tình cảm và gia đạo.",
    menh: "**Quả Tú** thủ Mệnh cho bạn một nét trầm lặng, tự chủ: ít kể chuyện riêng, ít than vãn, quen tự xoay xở. Người khác thấy bạn đáng tin, đứng đắn, có khi hơi xa cách. Bạn có sức chịu đựng tốt và làm việc chuyên tâm. Tuy vậy, sự kín đáo dễ khiến người thương bạn không biết bạn đang cần gì; bạn có thể lẻ bóng ngay trong một mối quan hệ. Hãy tập chia sẻ một chút mỗi ngày, vì sự gần gũi cũng là một kỹ năng có thể học, như mọi kỹ năng khác.",
    quan: "Ở cung Quan Lộc, **Quả Tú** hợp với việc cần sự tập trung và tự chủ: nghiên cứu, kiểm định, chuyên gia kỹ thuật, nghề thủ công tinh xảo. Bạn làm tốt ở nơi yên tĩnh, ít chuyện phe nhóm trong văn phòng.",
    tai: "**Quả Tú** ở cung Tài Bạch cho thấy bạn tiết kiệm, giữ của kỹ, ít chia sẻ chuyện tiền. Nên có ít nhất một người tin cậy cùng biết kế hoạch tài chính của mình, phòng khi có việc cần.",
    phu_the: "Ở cung Phu Thê, **Quả Tú** cho thấy hai người có thể ít nói với nhau, hoặc phải xa nhau vì hoàn cảnh, và duyên có khi đến muộn. Hôn nhân ấm hơn khi hai người tạo được thói quen trò chuyện đều đặn.",
    tat_ach: "**Quả Tú** ở cung Tật Ách nhắc rằng nỗi buồn giữ trong lòng có thể ảnh hưởng đến tiêu hóa, giấc ngủ. Nên giữ vài mối quan hệ có thể sẻ chia thật lòng, và khám sức khỏe định kỳ.",
    chung: "**Quả Tú** ở cung {cung} khiến chuyện của cung này có phần lặng lẽ, ít người sẻ chia; chủ động kết nối là cách làm ấm lại."
  };

  /* ======================================================================
   * QUAN – PHÚC, HOA CÁI, TÀI – THỌ, VĂN TINH
   * ==================================================================== */

  P.thien_quan = {
    ten: "Thiên Quan",
    loai: "tot",
    hanh: "Hỏa",
    nhan: "quý nhân chức vị",
    nghia: "**Thiên Quan** là quý nhân tinh chủ về chức vị, sự thăng tiến và may mắn trên đường công danh. Sao đi đôi với Thiên Phúc thành bộ Quan Phúc, đem đến sự nâng đỡ và giải bớt tai ách.",
    menh: "**Thiên Quan** thủ Mệnh cho bạn một vận công danh dễ có người nâng đỡ: được bề trên để ý, được giao việc quan trọng, được mở đường vào những vị trí có tiếng nói. Bạn có phong thái đứng đắn, biết cách cư xử nơi trang trọng. Sao này cũng có tính giải ách, giúp bạn đi qua những lúc khó. Tuy vậy, quen được nâng đỡ thì dễ trông chờ; bạn có thể chậm tự mình bứt lên. Hãy chuẩn bị năng lực thật, để khi cơ hội được trao, bạn đủ sức giữ nó.",
    quan: "Ở cung Quan Lộc, **Thiên Quan** là dấu hiệu công danh thuận: dễ được đề bạt, có chức vị, gặp cấp trên tốt. Hợp cơ quan nhà nước, tập đoàn lớn, những môi trường có lộ trình thăng tiến rõ ràng.",
    tai: "**Thiên Quan** ở cung Tài Bạch cho thấy tiền đến từ chức vị và lương bổng ổn định. Bạn hợp với thu nhập gắn với vị trí hơn là những khoản đầu cơ. Giữ uy tín ở chỗ làm cũng là giữ nguồn thu.",
    phu_the: "Ở cung Phu Thê, **Thiên Quan** cho thấy người bạn đời có chức vị hoặc xuất thân từ gia đình nề nếp, giúp bạn nâng vị thế. Hôn nhân thuận khi hai người cùng tôn trọng sự nghiệp của nhau.",
    tat_ach: "**Thiên Quan** ở cung Tật Ách là sao giải: bệnh tật dễ gặp thầy giỏi, qua khỏi. Sao thuộc Hỏa, nên để ý tim mạch, huyết áp và giữ nhịp làm việc vừa phải, đừng để trách nhiệm nuốt mất giờ nghỉ.",
    chung: "**Thiên Quan** ở cung {cung} mang quý nhân chức vị đến chuyện của cung này; có người đứng ra nâng đỡ khi bạn làm đúng việc."
  };

  P.thien_phuc = {
    ten: "Thiên Phúc",
    loai: "tot",
    hanh: "Thổ",
    nhan: "phúc che chở",
    nghia: "**Thiên Phúc** là quý nhân tinh chủ về phúc đức, sự che chở và may mắn trong đời sống. Sao đi đôi với Thiên Quan; Thiên Quan thiên về công danh, còn Thiên Phúc thiên về phúc phận và sự an lành.",
    menh: "**Thiên Phúc** thủ Mệnh cho bạn một nền phúc khá dày: những lúc tưởng nguy thường vẫn qua được, có người giúp đúng lúc, có điều may nhỏ làm mọi thứ nhẹ đi. Bạn có lòng hiền hậu, tin vào điều thiện, và thường có duyên với tâm linh, tôn giáo. Tuy vậy, phúc là thứ cần vun, không phải kho vô tận; dựa vào may mắn quá thì dễ lơ là. Hãy giữ phúc bằng những việc tốt nhỏ mỗi ngày, vì phúc của bạn được nuôi bằng chính lòng tử tế của bạn.",
    quan: "Ở cung Quan Lộc, **Thiên Phúc** cho thấy công việc thuận lợi, ít trắc trở lớn, dễ gặp môi trường tốt và đồng nghiệp tử tế. Hợp những nghề mang tính phụng sự: giáo dục, y tế, công tác xã hội, hoạt động thiện nguyện.",
    tai: "**Thiên Phúc** ở cung Tài Bạch cho thấy tiền bạc đủ dùng, ít hao hụt lớn, thỉnh thoảng có lộc nhỏ bất ngờ. Bạn hợp với việc cho đi có chừng mực; người xưa vẫn tin rằng phúc đi đến đâu thì lộc theo đến đó.",
    phu_the: "Ở cung Phu Thê, **Thiên Phúc** cho thấy người bạn đời hiền lành, có phúc, gia đình êm ấm. Hai người hay cùng nhau làm điều thiện. Hôn nhân bền nhờ sự bao dung, biết bỏ qua cho nhau những lỗi nhỏ.",
    tat_ach: "**Thiên Phúc** ở cung Tật Ách là sao giải tốt: bệnh tật nhẹ đi, dễ qua khỏi. Sao thuộc Thổ, nên giữ tỳ vị, ăn uống thanh đạm, đúng bữa. Với bạn, lòng an chính là nền của một thân thể khỏe.",
    chung: "**Thiên Phúc** ở cung {cung} đem đến phúc che chở cho chuyện của cung này; khó khăn ở đây thường được giải bớt khi bạn giữ lòng tử tế."
  };

  P.hoa_cai = {
    ten: "Hoa Cái",
    loai: "tot",
    hanh: "Kim",
    nhan: "tán lọng, tâm linh",
    nghia: "**Hoa Cái** là sao mang hình chiếc lọng che, chủ về nghệ thuật, tâm linh, sự thanh cao và lòng kiêu hãnh. Sao cho người có khí chất riêng, có duyên với tôn giáo, triết học và cái đẹp.",
    menh: "**Hoa Cái** thủ Mệnh cho bạn một khí chất riêng biệt: có gu, có chiều sâu, không thích lẫn vào đám đông. Bạn có duyên với nghệ thuật, triết lý, tâm linh, và cảm nhận cái đẹp khá tinh. Người khác thấy ở bạn một vẻ thanh cao, đôi khi xa cách. Tuy vậy, chiếc lọng che cũng là chiếc lọng ngăn: lòng kiêu hãnh dễ khiến bạn xem nhẹ người khác, hoặc cô đơn trong thế giới riêng. Hãy để tài năng và chiều sâu của mình mở ra với đời, thay vì chỉ đứng trên cao nhìn xuống.",
    quan: "Ở cung Quan Lộc, **Hoa Cái** hợp với nghệ thuật, thiết kế, kiến trúc, triết học, tôn giáo, tâm lý, những việc cần cá tính và chiều sâu. Bạn được trọng nhờ phong cách riêng, khó lẫn với người khác.",
    tai: "**Hoa Cái** ở cung Tài Bạch cho thấy tiền đến từ tài năng riêng, từ những sản phẩm mang dấu ấn cá nhân. Bạn cũng hay chi cho cái đẹp, cái tinh tế; nên cân bằng giữa đam mê và những nhu cầu thực tế.",
    phu_the: "Ở cung Phu Thê, **Hoa Cái** cho thấy người bạn đời có cá tính, có học, có khí chất. Hai người dễ hợp nhau ở những thú vui tinh thần. Lòng kiêu hãnh của cả hai cần được hạ xuống đúng lúc để nhường chỗ cho sự gần gũi.",
    tat_ach: "**Hoa Cái** ở cung Tật Ách thuộc Kim, nhắc để ý phổi, da và đường hô hấp. Sao cũng có tính giải nhẹ. Thiền, tập thở sâu và những hoạt động tĩnh rất hợp để bạn hồi phục sau những đợt căng thẳng.",
    chung: "**Hoa Cái** ở cung {cung} mang nét thanh cao, nghệ thuật vào chuyện của cung này; có cá tính riêng thì đẹp, chỉ cần đừng để kiêu hãnh thành khoảng cách."
  };

  P.thien_tai = {
    ten: "Thiên Tài",
    loai: "tot",
    hanh: "Thổ",
    nhan: "tài năng thiên bẩm",
    nghia: "**Thiên Tài** là sao chủ về tài năng thiên bẩm, sự thông minh nhạy bén và khả năng làm tốt điều mình giỏi. Sao đi cặp với Thiên Thọ; Thiên Tài nghiêng về cái tài, còn Thiên Thọ nghiêng về cái bền.",
    menh: "**Thiên Tài** thủ Mệnh cho bạn một năng khiếu nổi bật mà có khi chính bạn lại coi là bình thường: học nhanh một thứ, làm khéo một việc, nghĩ ra cách mà người khác chưa nghĩ tới. Bạn tin vào năng lực của mình và thích được thử thách. Tuy vậy, có tài thì dễ dựa vào tài; bạn có thể lơ là sự rèn luyện đều đặn, hoặc tản sức vào quá nhiều thứ một lúc. Tài năng thiên bẩm chỉ là hạt giống. Hãy chọn một lĩnh vực để đào sâu, và đo mình bằng thành quả thay vì bằng cảm giác giỏi.",
    quan: "Ở cung Quan Lộc, **Thiên Tài** cho thấy bạn tiến bộ nhanh nhờ năng khiếu, dễ nổi bật trong lĩnh vực mình chọn. Hợp những nghề cần sáng tạo và lối nghĩ riêng; nên tránh những việc lặp lại không có chỗ cải tiến.",
    tai: "**Thiên Tài** ở cung Tài Bạch cho thấy tiền đến từ tài năng riêng: bạn kiếm tốt nhất khi bán đúng thứ mình giỏi. Đầu tư vào kỹ năng, vào công cụ làm nghề thường là khoản đầu tư sinh lời nhất của bạn.",
    phu_the: "Ở cung Phu Thê, **Thiên Tài** cho thấy người bạn đời có tài, thông minh, có thể giỏi hơn bạn ở vài việc. Hôn nhân êm khi hai người ghi nhận tài của nhau, thay vì so đo xem ai hơn ai kém.",
    tat_ach: "**Thiên Tài** ở cung Tật Ách cho thấy cơ thể có sức tự điều chỉnh khá tốt. Tuy vậy, đầu óc làm việc nhiều dễ gây căng thẳng kéo dài; nên giữ nhịp nghỉ và vận động nhẹ mỗi ngày, dù chỉ mười lăm phút.",
    chung: "**Thiên Tài** ở cung {cung} đem năng khiếu vào chuyện của cung này; dùng đúng chỗ thì nổi bật, dùng sai chỗ thì phí sức."
  };

  P.thien_tho = {
    ten: "Thiên Thọ",
    loai: "tot",
    hanh: "Thổ",
    nhan: "bền bỉ, phúc thọ",
    nghia: "**Thiên Thọ** là sao chủ về tuổi thọ, sự bền bỉ và lòng nhân hậu. Sao đi cặp với Thiên Tài; nếu Thiên Tài là ngọn lửa của năng khiếu thì Thiên Thọ là củi giữ cho lửa cháy lâu.",
    menh: "**Thiên Thọ** thủ Mệnh cho bạn sức bền của người đi xa: điềm đạm, nhẫn nại, ít vội, và có lòng nhân hậu. Bạn thường có sức khỏe nền khá, phục hồi tốt, và gắn bó lâu với những mối quan hệ, công việc mình đã chọn. Người khác thấy ở bạn sự đáng tin, hiền hòa. Tuy vậy, tính chậm rãi đôi khi khiến bạn để lỡ những thời điểm cần nhanh, và lòng tốt dễ khiến bạn ôm việc của người khác. Hãy dành sức bền cho những việc dài hơi, và tập quyết nhanh hơn ở những việc nhỏ.",
    quan: "Ở cung Quan Lộc, **Thiên Thọ** cho thấy sự nghiệp bền, làm lâu ở một chỗ, được trọng vì kinh nghiệm. Hợp những nghề cần thâm niên: giáo dục, y học, nghiên cứu, nghề thủ công, những việc càng làm lâu càng giỏi.",
    tai: "**Thiên Thọ** ở cung Tài Bạch cho thấy tài chính bền, tích lũy chậm mà vững. Bạn hợp với kế hoạch dài hạn như quỹ hưu trí, tiết kiệm định kỳ, tài sản hữu hình, hơn là những cuộc chơi ngắn hạn.",
    phu_the: "Ở cung Phu Thê, **Thiên Thọ** cho thấy người bạn đời hiền hậu, có thể lớn tuổi hơn hoặc chín chắn hơn bạn. Hôn nhân thường bền lâu, ít sóng gió lớn, càng về sau càng hiểu nhau.",
    tat_ach: "**Thiên Thọ** ở cung Tật Ách là dấu hiệu tốt cho sức khỏe nền, dễ hồi phục sau ốm đau. Dù vậy, chính sự bền ấy dễ làm bạn chủ quan; hãy khám định kỳ để giữ cái bền được lâu dài.",
    chung: "**Thiên Thọ** ở cung {cung} đem sự bền bỉ vào chuyện của cung này; những gì xây ở đây thường đi được đường dài."
  };

  P.van_tinh = {
    ten: "Văn Tinh",
    loai: "tot",
    hanh: "Hỏa",
    nhan: "ngọn đèn văn",
    nghia: "**Văn Tinh** là sao chủ về văn chương, sự học, khả năng diễn đạt và những thành tựu nhờ chữ nghĩa. Sao làm dày thêm sức của bộ Xương Khúc, cho người ham đọc, ham viết.",
    menh: "**Văn Tinh** thủ Mệnh cho bạn một ngọn đèn học luôn sáng: thích đọc, thích tìm hiểu, và diễn đạt ý mình khá rõ ràng. Bạn hay ghi chép, thích viết, và thường được người khác hỏi ý kiến về chuyện chữ nghĩa. Gặp Văn Xương, Văn Khúc, đường học của bạn càng thuận. Tuy vậy, ham học thì dễ học mãi không dừng, sợ mình chưa đủ để bắt tay vào việc. Cách dùng tốt nhất là biến kiến thức thành thứ có thể trao đi: một bài viết, một lớp học, một dự án nhỏ.",
    quan: "Ở cung Quan Lộc, **Văn Tinh** hợp với nghề viết, biên tập, xuất bản, giáo dục, truyền thông, nghiên cứu. Bạn thăng tiến nhờ khả năng diễn đạt và chiều sâu kiến thức, nhất là khi chịu đưa chữ của mình ra trước người đọc.",
    tai: "**Văn Tinh** ở cung Tài Bạch cho thấy tiền đến từ chữ nghĩa: viết, dạy, tư vấn, bản quyền. Đầu tư vào sách vở, khóa học thường đem về lãi bền hơn bạn nghĩ, miễn là học xong thì đem ra dùng.",
    phu_the: "Ở cung Phu Thê, **Văn Tinh** cho thấy người bạn đời có học, ham đọc, ăn nói có duyên. Hai người hợp nhau qua những cuộc trò chuyện dài và những sở thích tinh thần chung.",
    tat_ach: "**Văn Tinh** ở cung Tật Ách nhắc về mỏi mắt, căng thẳng đầu óc do đọc, viết nhiều. Sao thuộc Hỏa, nên để ý tim, huyết áp và giữ giờ ngủ đều đặn, đừng để trang sách kéo dài đêm.",
    chung: "**Văn Tinh** ở cung {cung} thắp ngọn đèn học cho chuyện của cung này; học hỏi, ghi chép kỹ sẽ giúp mọi việc ở đây sáng ra."
  };

})(typeof window !== "undefined" ? window : globalThis);
