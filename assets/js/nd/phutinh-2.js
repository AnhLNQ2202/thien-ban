/* Thiên Bàn — nội dung phụ tinh, phần 2 (ND-PT2)
 * ND.phuTinh: 43 sao tốt/xấu còn lại ở SPEC §3 (viết gọn: nghia, menh 2–3 câu, chung có {cung},
 *             các trường quan / tai / phu_the / tat_ach mỗi trường một câu).
 * ND.saoLuu:  21 sao lưu theo năm xem ({ten, nghia, nam}).
 * ND.trangSinh: 12 sao vòng Tràng sinh ({ten, nghia, menh, chung}).
 * Toàn bộ câu chữ tự viết theo docs/STYLE.md; hành, loại sao lấy khớp registry TV.SAO của tuvi.js.
 * Ghi chú: Thiên Thương luôn đóng ở cung Nô Bộc, Thiên Sứ luôn đóng ở cung Tật Ách, nên các trường
 * menh / quan / tai / phu_the của hai sao này được viết cho lúc đại vận, tiểu hạn đi qua cung có sao.
 */
(function (g) {
  "use strict";
  var ND = g.ND = g.ND || {};
  ND.phuTinh = ND.phuTinh || {};
  ND.saoLuu = ND.saoLuu || {};
  ND.trangSinh = ND.trangSinh || {};
  var P = ND.phuTinh;

  /* ======================================================================
   * TỨ ĐỨC — Thiên Đức, Nguyệt Đức, Long Đức, Phúc Đức
   * ==================================================================== */
  P.thien_duc = {
    ten: "Thiên Đức", loai: "tot", hanh: "Thổ", nhan: "phúc che từ trên",
    nghia: "Trong Tử Vi, **Thiên Đức** là một trong Tứ Đức (cùng Nguyệt Đức, Long Đức, Phúc Đức), chủ về lòng nhân hậu và sự che chở vô hình. Sao làm dịu tính dữ của sát tinh đứng gần, giống mái hiên che bớt mưa chứ không chặn được cả cơn bão.",
    menh: "**Thiên Đức** thủ Mệnh thường cho bạn một nét hiền hậu dễ nhận ra: nói năng có chừng mực, ít muốn làm khó ai, và hay được người lớn tuổi tin cậy. Điểm sáng là những lúc chênh vênh, bạn thường gặp đúng người tử tế hoặc một hoàn cảnh vừa đủ để đứng dậy. Dẫu vậy, phúc che là để bạn đi tiếp, không phải để ngồi chờ.",
    quan: "Ở cung Quan Lộc, **Thiên Đức** giúp bạn giữ được tiếng làm việc tử tế, hợp các môi trường giáo dục, y tế, công tác xã hội hoặc nơi coi trọng đạo đức nghề.",
    tai: "Ở cung Tài Bạch, tiền của bạn nghiêng về đồng tiền sạch, đến chậm mà bền, và lúc túng thường có người chìa tay.",
    phu_the: "Ở cung Phu Thê, sao báo hiệu người bạn đời có lòng tốt, biết nhường, và hai người dễ giữ được sự tôn trọng nhau qua năm tháng.",
    tat_ach: "Ở cung Tật Ách, sao giúp cơ thể dễ hồi phục và bệnh vặt thường qua nhanh, nhưng vẫn nên khám định kỳ thay vì cậy vào may.",
    chung: "Ở cung {cung}, **Thiên Đức** như mái hiên che bớt mưa: chuyện không hay của cung này thường nhẹ đi một phần nhờ lòng tốt của bạn và của người quanh bạn."
  };

  P.nguyet_duc = {
    ten: "Nguyệt Đức", loai: "tot", hanh: "Hỏa", nhan: "ánh trăng hiền",
    nghia: "Trong Tử Vi, **Nguyệt Đức** cùng Thiên Đức hợp thành bộ Nhị Đức, chủ về đức độ, sự dịu dàng và khả năng hóa giải những va chạm nhỏ. Sao mang tính âm, như ánh trăng: không chói, nhưng soi đủ để người ta khỏi vấp.",
    menh: "Có **Nguyệt Đức** ở cung Mệnh, bạn thường mềm mỏng trong ứng xử, biết nhẫn đúng lúc và ít khi để một câu nói nặng làm hỏng việc chung. Người quanh bạn hay tìm đến khi cần được lắng nghe, vì ở bạn có một sự yên. Mặt trái là đôi khi bạn hiền đến mức chịu thiệt mà không nói ra.",
    quan: "Ở cung Quan Lộc, sao hợp các việc cần kiên nhẫn, chăm sóc, tư vấn, và giúp bạn được đồng nghiệp quý mến hơn là e dè.",
    tai: "Ở cung Tài Bạch, **Nguyệt Đức** cho tiền vào đều, ít biến động, và thường có lộc nhờ một người phụ nữ hoặc người lớn tuổi giúp đỡ.",
    phu_the: "Ở cung Phu Thê, sao báo hiệu người bạn đời hiền, biết vun vén, và hôn nhân có nền ôn hòa, nhất là khi hội cùng Hồng Loan, Đào Hoa.",
    tat_ach: "Ở cung Tật Ách, sao giúp bệnh nhỏ mau lành, nhưng nhắc bạn để ý giấc ngủ và những căng thẳng cứ giữ kín trong lòng.",
    chung: "Ở cung {cung}, **Nguyệt Đức** làm dịu mọi va chạm, như một lời nhắc rằng mềm mỏng nhiều khi đi xa hơn cứng rắn."
  };

  P.long_duc = {
    ten: "Long Đức", loai: "tot", hanh: "Thủy", nhan: "rồng giữ điều lành",
    nghia: "Trong Tử Vi, **Long Đức** là sao thuộc vòng Thái Tuế và nằm trong Tứ Đức, chủ về lòng hào hiệp và sự che chở. Sao giúp giảm nhẹ những tai ương nhỏ, đem lại cảm giác vững dạ cho cung nó đứng.",
    menh: "**Long Đức** ở cung Mệnh cho bạn tấm lòng rộng rãi: thấy người khó là muốn giúp, và cách cư xử có phần đàng hoàng, đĩnh đạc. Nhờ vậy, bạn hay tích được ân tình, và ân tình ấy thường quay lại đúng lúc bạn cần. Chỗ cần giữ là đừng giúp đến mức quên phần của chính mình.",
    quan: "Ở cung Quan Lộc, sao giúp bạn có tiếng nói đáng tin trong tập thể, hay được giao những việc cần người ngay thẳng, đứng đắn.",
    tai: "Ở cung Tài Bạch, **Long Đức** cho tiền bạc có đường hồi lại sau những lần hao, thường nhờ chính các mối quan hệ tốt bạn đã gieo.",
    phu_the: "Ở cung Phu Thê, sao báo hiệu người bạn đời rộng lượng, hai bên gia đình dễ hòa, ít điều tiếng.",
    tat_ach: "Ở cung Tật Ách, sao như một lớp đệm cho những rủi ro nhỏ, nhưng bạn vẫn nên giữ nhịp nghỉ, đừng cậy sức.",
    chung: "Ở cung {cung}, **Long Đức** như người giữ cửa hiền lành: những điều không hay ở cung này thường dừng lại ở mức vừa phải."
  };

  P.sao_phuc_duc = {
    ten: "Phúc Đức", loai: "tot", hanh: "Thổ", nhan: "phúc người trước để lại",
    nghia: "Trong Tử Vi, sao **Phúc Đức** thuộc vòng Thái Tuế (đừng nhầm với cung Phúc Đức), chủ về phúc thiện, lòng nhân và cái nền nếp nhà truyền lại. Sao giúp người ta hưởng điều lành nhờ đã sống tử tế, của mình hoặc của người đi trước.",
    menh: "Có sao **Phúc Đức** thủ Mệnh, bạn thường mang nét phúc hậu, nói lời giữ ý, và có thiên hướng tìm đến điều thiện, kể cả tâm linh hay việc thiện nguyện. Điều ít ai thấy là phúc này hay hiện ra qua người thân: một người bà, người cô, người chú đã âm thầm đỡ bạn. Giữ nếp sống tử tế chính là giữ cho cái nền ấy khỏi mỏng đi.",
    quan: "Ở cung Quan Lộc, sao hợp các nghề phục vụ cộng đồng, chăm sóc, giáo dục, và giúp bạn giữ được một cái tên sạch.",
    tai: "Ở cung Tài Bạch, sao **Phúc Đức** cho tiền đủ dùng, ít khi túng hẳn, có khi còn nhận được phần gia đình để lại.",
    phu_the: "Ở cung Phu Thê, sao báo hiệu người bạn đời có gốc gác nề nếp, và hai bên gia đình thường đỡ nhau hơn là làm khó.",
    tat_ach: "Ở cung Tật Ách, sao như một lớp phúc che giúp bạn qua những đợt ốm nhẹ, miễn đừng bỏ bê việc chăm thân.",
    chung: "Ở cung {cung}, sao **Phúc Đức** là cái nền lành: chuyện của cung này thường được đỡ bởi lòng tốt đã gieo từ trước."
  };

  /* ======================================================================
   * TAM GIẢI — Giải Thần, Thiên Giải, Địa Giải
   * ==================================================================== */
  P.giai_than = {
    ten: "Giải Thần", loai: "tot", hanh: "Mộc", nhan: "người tháo nút",
    nghia: "Trong Tử Vi, **Giải Thần** thuộc bộ Tam Giải (cùng Thiên Giải, Địa Giải), là sao chuyên tháo gỡ: nơi nào có nó, nút thắt của cung ấy thường được nới ra đúng lúc. Sao không tạo thêm may mắn mới, mà làm cho cái khó bớt nặng đi một bậc.",
    menh: "Nhìn vào lá số, **Giải Thần** đóng ở cung Mệnh cho bạn một thứ ít người có: những lần tưởng kẹt hẳn rồi lại có lối ra, khi thì từ một cuộc gọi, khi thì từ một người quen cũ. Bạn cũng hay được nhờ đứng giữa hòa giải, vì nói chuyện mềm và biết chừa đường lui cho cả hai bên. Tuy vậy, đừng vì quen được gỡ mà để nút thắt dày lên rồi mới ra tay.",
    quan: "Ở cung Quan Lộc, việc vướng thường có người gỡ giúp; sao hợp các vai xử lý sự cố, hòa giải, chăm sóc những khách hàng khó tính.",
    tai: "Ở cung Tài Bạch, **Giải Thần** giúp những khoản kẹt, nợ khó đòi hay giấy tờ tiền bạc dây dưa dần được tháo ra, dù chậm hơn bạn mong.",
    phu_the: "Ở cung Phu Thê, sao giúp hai người dễ làm lành sau giận hờn, nhưng cũng nhắc bạn đừng vội “cởi nút” khi bất đồng mới chỉ ở bề mặt.",
    tat_ach: "Ở cung Tật Ách, sao như một lớp đệm: va đập hay mệt mỏi thường được phát hiện sớm và hồi lại nhanh, miễn bạn chịu đi khám khi cơ thể lên tiếng.",
    chung: "Ở cung {cung}, **Giải Thần** như một cái van xả: chuyện khó của cung này thường có lối gỡ, nhất là khi bạn chịu mở lời nhờ người."
  };

  P.thien_giai = {
    ten: "Thiên Giải", loai: "tot", hanh: "Hỏa", nhan: "trời mở lối",
    nghia: "Trong Tử Vi, **Thiên Giải** là sao có sức giải mạnh nhất trong bộ Tam Giải, chủ về hóa giải tai ương, làm nhẹ bệnh tật và những hạn khó. Người xưa ví nó như tờ lệnh ân xá từ trên ban xuống.",
    menh: "**Thiên Giải** thủ Mệnh cho bạn một sức “thoát hiểm” đáng kể: qua những năm khó, bạn thường giữ được phần cốt lõi, mất ít hơn người cùng cảnh. Bạn cũng hay có linh cảm nhận ra lối thoát trước khi người khác kịp thấy. Dẫu vậy, đừng biến sự may ấy thành cái cớ để liều.",
    quan: "Ở cung Quan Lộc, sự cố nghề nghiệp của bạn thường được tháo gỡ; sao hợp các vai xử lý khủng hoảng, pháp chế, y tế.",
    tai: "Ở cung Tài Bạch, **Thiên Giải** giúp tiền bạc qua được những đợt kẹt, nợ nần dễ được giãn hoặc gỡ.",
    phu_the: "Ở cung Phu Thê, sao giúp mâu thuẫn vợ chồng có lối hòa, miễn cả hai còn muốn ngồi lại nói chuyện.",
    tat_ach: "Ở cung Tật Ách, đây là sao đẹp: bệnh thường được phát hiện và chữa kịp, nhưng điều đó chỉ đúng khi bạn chịu khám sớm.",
    chung: "Ở cung {cung}, **Thiên Giải** như cánh cửa mở ra đúng lúc: cái khó của cung này thường được gỡ bớt một nửa."
  };

  P.dia_giai = {
    ten: "Địa Giải", loai: "tot", hanh: "Thổ", nhan: "đất đỡ lưng",
    nghia: "Trong Tử Vi, **Địa Giải** thuộc bộ Tam Giải, chủ về hóa giải những vướng mắc gắn với đất đai, nhà cửa, giấy tờ. Sao giải chậm mà chắc, như mặt đất đỡ lưng người vừa ngã.",
    menh: "Có **Địa Giải** ở cung Mệnh, bạn thường điềm tĩnh trước rắc rối, biết gỡ từng bước, ít khi hoảng. Những chuyện tranh chấp hay giấy tờ rối rắm trong đời bạn hay kết thúc êm hơn bạn sợ. Chỗ cần giữ là sự kiên nhẫn, vì sao này gỡ chậm.",
    quan: "Ở cung Quan Lộc, sao hợp các việc liên quan đất đai, xây dựng, pháp lý, và giúp những vướng mắc hồ sơ dần được giải quyết.",
    tai: "Ở cung Tài Bạch, **Địa Giải** giúp các khoản dính tới nhà đất, tài sản đang tranh chấp từ từ được tháo gỡ.",
    phu_the: "Ở cung Phu Thê, sao giúp chuyện nhà cửa, chuyện giữa hai bên gia đình dễ đi tới thỏa thuận.",
    tat_ach: "Ở cung Tật Ách, sao giúp những bệnh dai dẳng được giữ ổn, nhất là khi bạn duy trì lối sống điều độ.",
    chung: "Ở cung {cung}, **Địa Giải** giúp những vướng mắc của cung này được gỡ dần từng lớp, chậm mà chắc."
  };

  /* ======================================================================
   * LỘC ĂN, ẤN TÍN, DANH VỊ — Thiên Trù, Quốc Ấn, Đường Phù, Thai Phụ, Phong Cáo
   * ==================================================================== */
  P.thien_tru = {
    ten: "Thiên Trù", loai: "tot", hanh: "Thổ", nhan: "bếp trời, lộc ăn",
    nghia: "Trong Tử Vi, **Thiên Trù** là ngôi sao của căn bếp trời, chủ về lộc ăn uống, sự đủ đầy trong sinh hoạt và tài nấu nướng, đãi khách. Sao không làm giàu lớn, nhưng hiếm khi để người ta thiếu bữa.",
    menh: "**Thiên Trù** ở cung Mệnh thường cho bạn khẩu vị tinh, thích ăn ngon và biết nấu, hoặc ít ra biết chọn chỗ ăn vừa lòng người. Bạn hay được mời mọc, và những bữa cơm chung chính là nơi các mối quan hệ của bạn bén rễ. Chỉ cần giữ chừng mực, kẻo lộc ăn thành gánh nặng cho cân nặng lẫn túi tiền.",
    quan: "Ở cung Quan Lộc, sao hợp các nghề ẩm thực, nhà hàng, thực phẩm, tổ chức tiệc, hậu cần.",
    tai: "Ở cung Tài Bạch, **Thiên Trù** cho tiền vào nhờ ăn uống và dịch vụ chăm sóc người khác, hiếm khi cạn hẳn.",
    phu_the: "Ở cung Phu Thê, sao báo hiệu một tổ ấm ấm cúng nhờ bữa cơm chung, người bạn đời có thể khéo bếp núc.",
    tat_ach: "Ở cung Tật Ách, sao nhắc bạn giữ hệ tiêu hóa, tránh ăn khuya và ăn quá no trong những dịp vui.",
    chung: "Ở cung {cung}, **Thiên Trù** mang lộc ăn uống tới: chuyện của cung này hay được giải quyết quanh một mâm cơm."
  };

  P.quoc_an = {
    ten: "Quốc Ấn", loai: "tot", hanh: "Thổ", nhan: "con dấu chức vị",
    nghia: "Trong Tử Vi, **Quốc Ấn** là con dấu của triều đình, chủ về chức vị chính thức, quyền ký tên đóng dấu và danh phận được công nhận. Sao mạnh hơn khi gặp các sao quyền như Hóa Quyền, Thiên Tướng, Tướng Quân.",
    menh: "Có **Quốc Ấn** ở cung Mệnh, bạn thường mang dáng người có trách nhiệm, làm việc theo khuôn phép và được tin giao những việc cần chữ ký. Điểm sáng là bạn dễ đi lên bằng đường chính danh: bằng cấp, chức vụ, quyết định bổ nhiệm. Mặt trái là đôi khi quá nặng thủ tục; con dấu chỉ có giá khi việc bên dưới nó thật sự tốt.",
    quan: "Ở cung Quan Lộc, **Quốc Ấn** là dấu hiệu đẹp cho đường thăng tiến, hợp khu vực công, pháp chế, quản lý và những vị trí có quyền phê duyệt.",
    tai: "Ở cung Tài Bạch, sao cho tiền đến từ lương bổng, chức vụ, những hợp đồng có giấy tờ rõ ràng.",
    phu_the: "Ở cung Phu Thê, sao báo hiệu người bạn đời có địa vị hoặc làm việc nghiêm túc, đáng tin.",
    tat_ach: "Ở cung Tật Ách, sao ít bàn về bệnh, chỉ nhắc bạn đừng để áp lực trách nhiệm dồn lên vai gáy và giấc ngủ.",
    chung: "Ở cung {cung}, **Quốc Ấn** như con dấu đóng lên việc của cung này: dễ có giấy tờ, danh phận và sự công nhận chính thức."
  };

  P.duong_phu = {
    ten: "Đường Phù", loai: "tot", hanh: "Mộc", nhan: "nhà cao, danh rõ",
    nghia: "Trong Tử Vi, **Đường Phù** chủ về danh vị, sự bề thế và nhà cửa khang trang; người xưa coi đây là sao của chức tước đi kèm dinh thự. Sao thường được đọc cùng Quốc Ấn để nói về công danh có nền.",
    menh: "**Đường Phù** thủ Mệnh cho bạn nét đĩnh đạc, thích sự chỉn chu và có ý thức giữ thể diện. Bạn thường muốn dựng một chỗ đứng có hình có khối: một chức vụ, một căn nhà, một cái tên được nhắc tới. Chỉ cần để ý đừng vì vỏ ngoài mà bỏ quên phần ruột.",
    quan: "Ở cung Quan Lộc, sao giúp công danh có vị trí rõ ràng, hợp các ngành xây dựng, bất động sản, hành chính.",
    tai: "Ở cung Tài Bạch, **Đường Phù** nghiêng về của cải hữu hình như nhà đất, tài sản cố định hơn là tiền mặt.",
    phu_the: "Ở cung Phu Thê, sao báo hiệu người bạn đời coi trọng nếp nhà, và hai người hay cùng nhau lo chuyện an cư.",
    tat_ach: "Ở cung Tật Ách, sao ít ảnh hưởng, chỉ nhắc bạn giữ nhịp sống ổn định để thân thể không bị bào mòn vì lo toan.",
    chung: "Ở cung {cung}, **Đường Phù** đem lại vẻ bề thế: việc của cung này dễ có chỗ đứng đàng hoàng, đôi khi gắn với nhà cửa."
  };

  P.thai_phu = {
    ten: "Thai Phụ", loai: "tot", hanh: "Kim", nhan: "lời hay được khen",
    nghia: "Trong Tử Vi, **Thai Phụ** đi cặp với Phong Cáo, chủ về văn chương, khoa bảng, lời khen và tiếng tăm được ghi nhận. Sao giúp tiếng nói của người ta có trọng lượng hơn.",
    menh: "Có **Thai Phụ** ở cung Mệnh, bạn thường nói năng mạch lạc, thích được ghi nhận và có duyên với giấy khen, chứng chỉ, giải thưởng. Điểm sáng là bạn biết trình bày việc mình làm sao cho người khác thấy giá trị của nó. Mặt trái là dễ tự ái khi công sức bị lờ đi, nên tập để kết quả tự lên tiếng.",
    quan: "Ở cung Quan Lộc, sao hợp nghề cần trình bày, giảng dạy, truyền thông, và giúp bạn dễ được đề bạt nhờ thành tích có ghi nhận.",
    tai: "Ở cung Tài Bạch, **Thai Phụ** cho tiền đến nhờ danh tiếng: tiền thưởng, nhuận bút, phí chuyên môn.",
    phu_the: "Ở cung Phu Thê, sao báo hiệu người bạn đời có học, ăn nói khéo, và hai người nể nhau về hiểu biết.",
    tat_ach: "Ở cung Tật Ách, sao ít chủ bệnh, chỉ nhắc bạn giữ giọng và cổ họng nếu làm nghề phải nói nhiều.",
    chung: "Ở cung {cung}, **Thai Phụ** giúp việc của cung này dễ được ghi nhận bằng lời khen, giấy tờ hoặc tiếng tăm."
  };

  P.phong_cao = {
    ten: "Phong Cáo", loai: "tot", hanh: "Thổ", nhan: "tờ sắc ban khen",
    nghia: "Trong Tử Vi, **Phong Cáo** là tờ sắc phong, chủ về văn bằng, khen thưởng và sự công nhận từ cấp trên hay tổ chức. Sao đi cùng Thai Phụ thành bộ Thai Cáo, đẹp cho đường học hành và danh dự.",
    menh: "**Phong Cáo** ở cung Mệnh cho bạn duyên với bằng cấp, chứng nhận và những lần được nêu tên trước tập thể. Bạn thường cố gắng để làm việc gì cũng “có tên có tuổi”, và chính điều đó đẩy bạn đi xa. Chỗ cần giữ là đừng đo giá trị bản thân chỉ bằng tờ giấy khen.",
    quan: "Ở cung Quan Lộc, sao báo hiệu đường công danh có những mốc được công nhận chính thức: văn bằng, chức danh, quyết định khen thưởng.",
    tai: "Ở cung Tài Bạch, **Phong Cáo** cho tiền thưởng, phụ cấp và những khoản đến nhờ thành tích được ghi nhận.",
    phu_the: "Ở cung Phu Thê, sao báo hiệu người bạn đời có học vị hoặc coi trọng danh dự, gia đình quý tiếng thơm.",
    tat_ach: "Ở cung Tật Ách, sao ít ảnh hưởng, chỉ nhắc bạn đừng để áp lực thành tích lấy mất giấc ngủ.",
    chung: "Ở cung {cung}, **Phong Cáo** giúp việc của cung này dễ có văn bằng, giấy khen, sự công nhận được viết thành chữ."
  };

  /* ======================================================================
   * VÒNG BÁC SỸ — phần sao tốt: Bác Sỹ, Lực Sỹ, Thanh Long, Tấu Thư, Hỷ Thần
   * ==================================================================== */
  P.bac_si = {
    ten: "Bác Sỹ", loai: "tot", hanh: "Thủy", nhan: "người học rộng",
    nghia: "Trong Tử Vi, **Bác Sỹ** là sao mở đầu vòng Bác Sỹ, luôn đồng cung với Lộc Tồn, chủ về học vấn, hiểu biết rộng và uy tín nhờ chữ nghĩa. Sao làm cho cái lộc của Lộc Tồn thêm phần thanh nhã.",
    menh: "**Bác Sỹ** ở cung Mệnh cho bạn tính ham hiểu biết, thích đọc, thích hỏi cho ra lẽ, và thường được người khác tìm đến xin ý kiến. Vì luôn đi cùng Lộc Tồn, sao còn cho bạn thói quen dè dặt, cẩn trọng với đồng tiền. Mặt trái là đôi lúc bạn nói như người đứng lớp, khiến người nghe thấy mình đang bị giảng.",
    quan: "Ở cung Quan Lộc, sao hợp nghề nghiên cứu, giảng dạy, tư vấn chuyên môn, những việc sống bằng kiến thức.",
    tai: "Ở cung Tài Bạch, **Bác Sỹ** cho tiền đến từ chuyên môn, và cách giữ tiền khá kỹ lưỡng.",
    phu_the: "Ở cung Phu Thê, sao báo hiệu người bạn đời có học, chín chắn, hai người nói chuyện được với nhau về những điều sâu.",
    tat_ach: "Ở cung Tật Ách, sao nhắc bạn đừng để đầu óc làm việc quá giờ, giữ đôi mắt và giấc ngủ.",
    chung: "Ở cung {cung}, **Bác Sỹ** giúp việc của cung này được xử lý bằng hiểu biết, thường có người học rộng chỉ đường."
  };

  P.luc_si = {
    ten: "Lực Sỹ", loai: "tot", hanh: "Thủy", nhan: "sức vóc và quyền",
    nghia: "Trong Tử Vi, **Lực Sỹ** thuộc vòng Bác Sỹ, chủ về sức mạnh, thể lực bền và quyền hành có được nhờ dám gánh việc nặng. Gặp cát tinh thì thành uy, gặp sát tinh dễ thành nóng nảy, dùng sức thay lời.",
    menh: "Có **Lực Sỹ** thủ Mệnh, bạn thường khỏe, chịu được việc nặng và có xu hướng tự lao vào làm thay vì đứng chờ người khác. Bạn là người đáng tin những lúc cần ai đó đứng mũi chịu sào. Mặt trái là dễ cứng, dễ lên giọng khi mệt, nên tập dùng lời trước rồi mới dùng sức.",
    quan: "Ở cung Quan Lộc, sao hợp các nghề cần thể lực, kỹ thuật, lực lượng vũ trang, thể thao, quản lý hiện trường.",
    tai: "Ở cung Tài Bạch, **Lực Sỹ** cho tiền kiếm bằng sức làm thật: chịu khó thì có, ngơi tay thì vơi.",
    phu_the: "Ở cung Phu Thê, sao báo hiệu người bạn đời mạnh mẽ, có chủ kiến, đôi khi cần nhường nhau để khỏi va.",
    tat_ach: "Ở cung Tật Ách, sao cho thể lực tốt nhưng dễ chấn thương cơ, xương khớp do cậy sức.",
    chung: "Ở cung {cung}, **Lực Sỹ** thêm sức đẩy: việc của cung này thường phải gánh nặng, nhưng bạn gánh được."
  };

  P.thanh_long = {
    ten: "Thanh Long", loai: "tot", hanh: "Thủy", nhan: "rồng xanh báo hỷ",
    nghia: "Trong Tử Vi, **Thanh Long** thuộc vòng Bác Sỹ, chủ về tin vui, sự thăng tiến và vẻ thanh nhã. Sao đẹp nhất khi gặp Lưu Hà, thành thế “rồng gặp nước”, dễ có bước nhảy vọt.",
    menh: "**Thanh Long** ở cung Mệnh cho bạn nét thanh thoát, cởi mở, và hay có tin vui đến vào lúc không ngờ. Bạn thường được nhớ đến như người mang theo không khí tích cực. Chỗ cần giữ là đừng đợi may tới rồi mới bắt đầu làm.",
    quan: "Ở cung Quan Lộc, sao báo hiệu những bước thăng tiến bất ngờ, hợp các ngành sáng tạo, đối ngoại, kinh doanh dịch vụ.",
    tai: "Ở cung Tài Bạch, **Thanh Long** cho tiền đến theo những đợt vui: tiền thưởng, hợp đồng mới, cơ hội bất chợt.",
    phu_the: "Ở cung Phu Thê, sao báo hiệu chuyện hỷ sự, duyên đến thuận, người bạn đời có nét tươi sáng.",
    tat_ach: "Ở cung Tật Ách, sao giúp bệnh mau qua, nhưng nhắc bạn để ý thận, đường tiết niệu và uống đủ nước.",
    chung: "Ở cung {cung}, **Thanh Long** báo hỷ: chuyện của cung này dễ có tin vui, nhất là khi hội cùng Lưu Hà."
  };

  P.tau_thu = {
    ten: "Tấu Thư", loai: "tot", hanh: "Kim", nhan: "khéo lời, giỏi chữ",
    nghia: "Trong Tử Vi, **Tấu Thư** thuộc vòng Bác Sỹ, là tờ tấu dâng lên vua, chủ về văn thư, lời nói khéo và tài thuyết phục. Sao giúp người ta trình bày được ý mình đúng lúc, đúng người.",
    menh: "Có **Tấu Thư** thủ Mệnh, bạn thường nói chuyện có duyên, viết lách trơn tru, và biết chọn lời cho vừa tai người nghe. Điểm sáng là sức thuyết phục mà không cần lên giọng. Mặt trái là đôi khi lời đi trước việc, nên giữ cho mỗi điều đã hứa luôn có việc làm đi kèm.",
    quan: "Ở cung Quan Lộc, sao hợp nghề viết, biên tập, truyền thông, pháp lý, bán hàng, những việc dùng lời và giấy tờ.",
    tai: "Ở cung Tài Bạch, **Tấu Thư** cho tiền đến từ hợp đồng, đàm phán, những gì ký được nhờ tài ăn nói.",
    phu_the: "Ở cung Phu Thê, sao báo hiệu người bạn đời khéo ăn nói, hai người dễ hiểu nhau qua những cuộc trò chuyện.",
    tat_ach: "Ở cung Tật Ách, sao nhắc bạn giữ cổ họng và hơi thở nếu công việc buộc phải nói nhiều.",
    chung: "Ở cung {cung}, **Tấu Thư** giúp việc của cung này được nói ra, viết ra đúng cách, dễ thuyết phục người khác."
  };

  P.hy_than = {
    ten: "Hỷ Thần", loai: "tot", hanh: "Hỏa", nhan: "vị thần niềm vui",
    nghia: "Trong Tử Vi, **Hỷ Thần** thuộc vòng Bác Sỹ, chủ về niềm vui, tin mừng, cưới hỏi, sinh nở và những cuộc gặp vui vẻ. Sao làm không khí của cung nó đứng sáng lên.",
    menh: "**Hỷ Thần** ở cung Mệnh cho bạn tính vui, dễ cười, thích tụ họp, và thường là người khiến buổi gặp trở nên nhẹ nhõm. Bạn hay gặp chuyện vui đúng lúc tinh thần đang chùng xuống. Chỉ cần nhớ rằng niềm vui cũng cần được giữ bằng sự chăm chút, không chỉ chờ nó tới.",
    quan: "Ở cung Quan Lộc, sao hợp nghề tổ chức sự kiện, giải trí, dịch vụ cưới hỏi, những việc đem niềm vui cho người khác.",
    tai: "Ở cung Tài Bạch, **Hỷ Thần** cho tiền đến kèm tin vui, nhưng cũng dễ tiêu vào những cuộc vui.",
    phu_the: "Ở cung Phu Thê, đây là sao đẹp: dễ có hỷ sự, người bạn đời vui tính, trong nhà nhiều tiếng cười.",
    tat_ach: "Ở cung Tật Ách, sao giúp tinh thần lạc quan, hồi phục nhanh, nhưng nhắc bạn đừng quá chén trong tiệc tùng.",
    chung: "Ở cung {cung}, **Hỷ Thần** đem tin vui: việc của cung này dễ có lúc nở hoa, đáng để bạn chuẩn bị đón."
  };

  /* ======================================================================
   * VÒNG THÁI TUẾ — phần sao tốt: Thiếu Dương, Thiếu Âm
   * ==================================================================== */
  P.thieu_duong = {
    ten: "Thiếu Dương", loai: "tot", hanh: "Hỏa", nhan: "nắng sớm",
    nghia: "Trong Tử Vi, **Thiếu Dương** thuộc vòng Thái Tuế, chủ về sự sáng sủa, thông minh nhanh nhạy và lòng vui vẻ. Sao như nắng buổi sớm: ấm, rõ, nhưng chưa gắt.",
    menh: "Có **Thiếu Dương** thủ Mệnh, bạn thường lanh lợi, học nhanh, hiểu vấn đề từ những dấu hiệu nhỏ và giữ được thái độ sống tích cực. Người khác thấy bạn dễ gần, dễ cộng tác. Mặt trái là dễ chủ quan vì hiểu nhanh, nên đừng bỏ qua bước kiểm tra cuối cùng.",
    quan: "Ở cung Quan Lộc, sao giúp bạn nổi bật nhờ ý tưởng sáng và cách làm nhanh gọn.",
    tai: "Ở cung Tài Bạch, **Thiếu Dương** cho tiền đến nhờ nhạy với cơ hội, nhưng nên giữ lại một phần cho ngày mưa.",
    phu_the: "Ở cung Phu Thê, sao báo hiệu người bạn đời cởi mở, vui tươi, mối quan hệ có nhiều nắng.",
    tat_ach: "Ở cung Tật Ách, sao nhắc bạn giữ tim mạch, mắt và tránh làm việc dưới nắng gắt quá lâu.",
    chung: "Ở cung {cung}, **Thiếu Dương** làm việc của cung này sáng sủa hơn, dễ nhìn ra hướng đi."
  };

  P.thieu_am = {
    ten: "Thiếu Âm", loai: "tot", hanh: "Thủy", nhan: "trăng non dịu",
    nghia: "Trong Tử Vi, **Thiếu Âm** thuộc vòng Thái Tuế, chủ về sự hiền hòa, kín đáo và trí thông minh âm thầm. Sao như vầng trăng non: không rực rỡ, nhưng đủ dịu để người ta tin cậy.",
    menh: "**Thiếu Âm** ở cung Mệnh cho bạn tính nhẹ nhàng, ít phô trương, quan sát nhiều hơn nói. Bạn hiểu người khác bằng trực giác và thường giữ được bí mật của người ta. Chỗ cần giữ là đừng cất mãi cảm xúc của chính mình mà không nói ra.",
    quan: "Ở cung Quan Lộc, sao hợp các việc hậu trường, nghiên cứu, chăm sóc, những nơi cần sự tinh tế hơn là tiếng nói to.",
    tai: "Ở cung Tài Bạch, **Thiếu Âm** cho cách giữ tiền kín đáo, tích lũy âm thầm mà đều đặn.",
    phu_the: "Ở cung Phu Thê, sao báo hiệu người bạn đời hiền, hướng nội, tình cảm sâu mà ít lời.",
    tat_ach: "Ở cung Tật Ách, sao nhắc bạn để ý hệ nội tiết, giấc ngủ và những nỗi buồn giữ kín lâu ngày.",
    chung: "Ở cung {cung}, **Thiếu Âm** khiến việc của cung này diễn ra lặng lẽ, ít ồn ào nhưng có chiều sâu."
  };

  /* ======================================================================
   * HUNG TINH LẺ — Kiếp Sát, Phá Toái, Thiên Không, Thiên La, Địa Võng,
   * Thiên Thương, Thiên Sứ, Lưu Hà, Đẩu Quân
   * ==================================================================== */
  P.kiep_sat = {
    ten: "Kiếp Sát", loai: "xau", hanh: "Hỏa", nhan: "cơn gió giật",
    nghia: "Trong Tử Vi, **Kiếp Sát** là sát tinh chủ về những mất mát đến nhanh, bị chiếm đoạt hoặc va chạm bất ngờ. Sao dữ hơn khi hội cùng Kình Dương, Đà La, Địa Kiếp, và dịu đi khi có cát tinh hay bộ Tam Giải đứng gần.",
    menh: "Có **Kiếp Sát** thủ Mệnh, bạn thường quyết đoán, ra tay nhanh, không thích lòng vòng, và có khi nóng tính hơn người ngoài tưởng. Chỗ cần giữ là những quyết định chớp nhoáng về tiền, đi lại, ký kết: dừng lại một nhịp là bớt được nửa rủi ro. Dùng đúng chỗ, sự quyết liệt ấy lại là lợi thế trong những việc cần xử lý gấp.",
    quan: "Ở cung Quan Lộc, sao hợp những việc đòi phản xạ nhanh, nhưng nhắc bạn đề phòng bị giành công hoặc đối tác đổi ý phút chót.",
    tai: "Ở cung Tài Bạch, **Kiếp Sát** nhắc bạn giữ tiền cẩn thận, tránh cho vay dễ dãi và những khoản đầu tư hứa lời nhanh.",
    phu_the: "Ở cung Phu Thê, sao dễ làm những cuộc cãi vã bùng lên nhanh, nên tập dừng lại trước khi buột ra câu làm đau nhau.",
    tat_ach: "Ở cung Tật Ách, sao nhắc bạn cẩn trọng khi đi đường, khi dùng dao kéo, máy móc, và đừng làm việc lúc đã quá mệt.",
    chung: "Ở cung {cung}, **Kiếp Sát** như một cơn gió giật: chuyện của cung này dễ đổi chiều nhanh, nên giữ thêm một lớp phòng bị."
  };

  P.pha_toai = {
    ten: "Phá Toái", loai: "xau", hanh: "Hỏa", nhan: "vết nứt lặt vặt",
    nghia: "Trong Tử Vi, **Phá Toái** chủ về đổ vỡ nhỏ, việc làm dở dang và những hao hụt lặt vặt cộng dồn thành lớn. Sao ít gây cú sốc mạnh, nhưng hay làm sứt mẻ những thứ đang lành.",
    menh: "**Phá Toái** ở cung Mệnh thường cho bạn tính thẳng, dễ chán, hay muốn đập đi làm lại khi thấy chưa vừa ý. Điều đó giúp bạn không chịu cái dở, nhưng cũng khiến nhiều việc bị bỏ ngang. Như một lời nhắc: làm trọn một việc nhỏ thường đáng giá hơn khởi đầu ba việc lớn.",
    quan: "Ở cung Quan Lộc, sao nhắc bạn giữ kế hoạch tới cùng, tránh đổi việc khi chưa có lý do rõ ràng.",
    tai: "Ở cung Tài Bạch, **Phá Toái** làm tiền dễ rò qua những khoản sửa chữa, đền bù, mua sắm vụn vặt.",
    phu_the: "Ở cung Phu Thê, sao dễ gây những va chạm nhỏ lặp đi lặp lại, cần cùng nhau sửa từ những thói quen nhỏ.",
    tat_ach: "Ở cung Tật Ách, sao nhắc bạn để ý răng, xương và những chấn thương nhẹ do bất cẩn.",
    chung: "Ở cung {cung}, **Phá Toái** để lại những vết nứt nhỏ: việc của cung này cần được chăm đều tay, đừng để hỏng dồn."
  };

  P.thien_khong = {
    ten: "Thiên Không", loai: "xau", hanh: "Hỏa", nhan: "khoảng trống trên cao",
    nghia: "Trong Tử Vi, **Thiên Không** chủ về sự trống rỗng, hư ảo: thấy có đó mà nắm không chặt. Sao cũng gắn với đầu óc triết lý, xu hướng buông bỏ và đôi khi là mưu mẹo.",
    menh: "Có **Thiên Không** thủ Mệnh, bạn thường suy nghĩ sâu, có lúc nhìn đời khá thấu, và không quá bám vào vật chất. Mặt trái là kế hoạch dễ đẹp trên giấy mà hụt ở khâu làm, hoặc tiền đến rồi đi mà không giữ được. Đặt mốc cụ thể và có người cùng soát lại là cách giữ chân sao này trên mặt đất.",
    quan: "Ở cung Quan Lộc, sao hợp nghề tư duy trừu tượng, sáng tạo, tâm linh, nhưng nhắc bạn đừng dựa vào những lời hứa miệng.",
    tai: "Ở cung Tài Bạch, **Thiên Không** làm tiền dễ “có mà như không”, nên tách sẵn một khoản tiết kiệm không đụng tới.",
    phu_the: "Ở cung Phu Thê, sao dễ khiến bạn thấy trống trải ngay cả khi có người bên cạnh, nên nói thật nhu cầu của mình.",
    tat_ach: "Ở cung Tật Ách, sao nhắc bạn để ý tinh thần, những đợt hụt hẫng, và nên có người để chia sẻ.",
    chung: "Ở cung {cung}, **Thiên Không** làm chuyện của cung này dễ hư ảo, có mà khó giữ, nên chậm lại để soát thực chất."
  };

  P.thien_la = {
    ten: "Thiên La", loai: "xau", hanh: "Kim", nhan: "lưới trời giăng",
    nghia: "Trong Tử Vi, **Thiên La** là tấm lưới trời, luôn đóng ở cung Thìn, chủ về sự vướng víu, chậm trễ, cảm giác bị trói chân. Sao đáng để ý nhất khi rơi vào cung Mệnh hoặc khi đại vận, tiểu hạn đi qua.",
    menh: "**Thiên La** ở cung Mệnh thường khiến bạn thấy nhiều việc phải đi đường vòng, khởi đầu chậm hơn người khác. Đổi lại, bạn học được sự kiên nhẫn và biết gỡ từng mắt lưới một cách bình tĩnh. Khi đã ra khỏi lưới, sức của bạn thường bền hơn những người quen đi đường thẳng.",
    quan: "Ở cung Quan Lộc, sao nhắc bạn chuẩn bị kỹ hồ sơ, quy trình, vì việc dễ vướng thủ tục.",
    tai: "Ở cung Tài Bạch, **Thiên La** làm tiền dễ kẹt ở những khoản chờ thanh toán, nên giữ một dòng tiền dự phòng.",
    phu_the: "Ở cung Phu Thê, sao khiến chuyện tình cảm dễ có ràng buộc, gia đình can thiệp, cần thời gian mới đi tới quyết định.",
    tat_ach: "Ở cung Tật Ách, sao nhắc bạn đừng để bệnh nhỏ kéo dài, khám sớm để khỏi vướng lâu.",
    chung: "Ở cung {cung}, **Thiên La** giăng một tấm lưới mỏng: việc của cung này dễ chậm, dễ vướng, cần gỡ từ từ."
  };

  P.dia_vong = {
    ten: "Địa Võng", loai: "xau", hanh: "Kim", nhan: "lưới đất cản bước",
    nghia: "Trong Tử Vi, **Địa Võng** là tấm lưới đất, luôn đóng ở cung Tuất, đối xứng với Thiên La ở Thìn; sao chủ về ràng buộc, vướng mắc giấy tờ và cảm giác đi mãi chưa thoát. Hai sao La Võng thường được đọc chung như những chặng phải nhẫn.",
    menh: "Có **Địa Võng** thủ Mệnh, bạn dễ gặp những giai đoạn bị giữ chân bởi trách nhiệm, gia đình hay thủ tục. Vì vậy bạn thường cẩn trọng, biết lường trước, ít khi hấp tấp. Chỗ cần giữ là đừng để cảm giác bị kẹt biến thành tâm thế buông xuôi.",
    quan: "Ở cung Quan Lộc, sao nhắc bạn đọc kỹ hợp đồng, điều khoản, vì việc dễ dính vào ràng buộc pháp lý.",
    tai: "Ở cung Tài Bạch, **Địa Võng** làm tiền dễ kẹt trong tài sản khó bán hoặc những khoản nợ dây dưa.",
    phu_the: "Ở cung Phu Thê, sao khiến hai người dễ thấy bị trói bởi trách nhiệm, cần chừa cho nhau chỗ để thở.",
    tat_ach: "Ở cung Tật Ách, sao nhắc bạn giữ hệ tiêu hóa và đừng ngồi một chỗ quá lâu.",
    chung: "Ở cung {cung}, **Địa Võng** làm việc của cung này dễ vướng thủ tục, ràng buộc; đi chậm và giữ giấy tờ kỹ là cách qua."
  };

  P.thien_thuong = {
    ten: "Thiên Thương", loai: "xau", hanh: "Thổ", nhan: "nỗi hao ngầm",
    nghia: "Trong Tử Vi, **Thiên Thương** luôn đóng ở cung Nô Bộc, chủ về hao tổn, buồn phiền và những tổn thương đến từ người ngoài. Sao ít nói về bản tính, mà thường ứng khi đại vận hay tiểu hạn đi qua cung có nó.",
    menh: "**Thiên Thương** không đóng ở cung Mệnh theo cách an phổ biến; điều đáng để ý là năm nào hạn đi vào cung có sao này. Những năm ấy bạn dễ gặp chuyện phiền lòng từ người quanh mình, hoặc hao hụt không rõ cớ. Cách giữ là sống chậm lại, giữ quan hệ rõ ràng, và đừng gánh việc của người khác khi chưa đủ sức.",
    quan: "Khi hạn đi qua cung có **Thiên Thương**, nên đề phòng mất lòng người dưới hoặc mất người giỏi trong nhóm.",
    tai: "Khi hạn đi qua cung có sao này, nên tránh đứng ra bảo lãnh hay cho vay theo cảm tình.",
    phu_the: "Khi hạn đi qua cung có **Thiên Thương**, nỗi phiền từ người ngoài dễ len vào nhà, cần giữ ranh giới cho gia đình.",
    tat_ach: "Khi hạn đi qua cung có sao này, nên để ý sức khỏe tinh thần, những va đập nhỏ, và đi khám khi thấy mệt kéo dài.",
    chung: "Khi hạn đi qua cung {cung} có **Thiên Thương**, nên phòng hao tổn và những phiền muộn đến từ người ngoài."
  };

  P.thien_su = {
    ten: "Thiên Sứ", loai: "xau", hanh: "Thủy", nhan: "sứ giả báo hạn",
    nghia: "Trong Tử Vi, **Thiên Sứ** luôn đóng ở cung Tật Ách, là sứ giả mang tin hạn; sao chủ về trục trặc, ốm mệt hay rắc rối khi vận hạn đi qua đúng cung nó đứng. Nằm yên trong lá số gốc, sao ít nói về tính cách.",
    menh: "**Thiên Sứ** không đóng ở cung Mệnh theo cách an phổ biến; điều đáng để ý là năm nào tiểu hạn hoặc đại vận đi vào cung có sao này. Những năm ấy bạn nên giảm tải, khám sức khỏe định kỳ và đừng ôm thêm việc lớn. Đọc như một lời nhắc giữ sức, không phải điều đáng sợ.",
    quan: "Khi hạn đi qua cung có **Thiên Sứ**, công việc dễ có thay đổi đột ngột, nên giữ hồ sơ và các mối quan hệ cho gọn.",
    tai: "Khi hạn đi qua cung có sao này, nên để riêng một khoản dự phòng cho chi phí sức khỏe và việc phát sinh.",
    phu_the: "Khi hạn đi qua cung có **Thiên Sứ**, người bên cạnh có thể cần được chăm nhiều hơn, nên chia việc nhà cho đều.",
    tat_ach: "Ở cung Tật Ách, sao là lời nhắc thường trực: nghỉ đúng nhịp và khám định kỳ là cách “tiếp sứ” tốt nhất.",
    chung: "Khi tiểu hạn đi qua cung {cung} có **Thiên Sứ**, năm ấy nên giữ sức, làm chậm lại và khám sức khỏe định kỳ."
  };

  P.luu_ha = {
    ten: "Lưu Hà", loai: "xau", hanh: "Thủy", nhan: "dòng nước xiết",
    nghia: "Trong Tử Vi, **Lưu Hà** là dòng nước chảy, chủ về hao tán, rủi ro liên quan sông nước, đường xa và máu huyết. Sao đổi màu khi gặp Thanh Long: “rồng gặp nước” lại thành thế thăng tiến.",
    menh: "Có **Lưu Hà** thủ Mệnh, bạn thường linh hoạt, thích di chuyển, nhưng cũng dễ để tiền và sức trôi đi như nước. Nếu có thêm Thanh Long, đó lại là dấu hiệu bạn gặp thời khi dám bước ra ngoài. Cách giữ là cẩn thận khi bơi lội, đi đường xa, và giữ kỷ luật với tiền.",
    quan: "Ở cung Quan Lộc, sao hợp nghề vận tải, thủy sản, du lịch, nhưng nhắc bạn đừng để việc trôi theo cảm hứng.",
    tai: "Ở cung Tài Bạch, **Lưu Hà** làm tiền dễ chảy ra theo nhiều mạch nhỏ, cần một cái van để giữ lại.",
    phu_the: "Ở cung Phu Thê, sao báo hiệu hai người dễ xa nhau vì công việc, cần giữ liên lạc đều đặn.",
    tat_ach: "Ở cung Tật Ách, sao nhắc bạn cẩn thận khi ở gần nước, để ý máu huyết, và khám định kỳ.",
    chung: "Ở cung {cung}, **Lưu Hà** làm việc của cung này dễ trôi như nước, cần bờ đê là kỷ luật và kế hoạch."
  };

  P.dau_quan = {
    ten: "Đẩu Quân", loai: "xau", hanh: "Hỏa", nhan: "người cầm cân lạnh",
    nghia: "Trong Tử Vi, **Đẩu Quân** chủ về sự nghiêm khắc, lạnh lùng và tính cô độc, như viên quan xét việc chỉ nhìn luật mà ít nhìn tình. Sao giúp giữ kỷ luật nhưng dễ làm người khác ngại lại gần.",
    menh: "**Đẩu Quân** ở cung Mệnh cho bạn tính nguyên tắc, nói là làm, và ít chấp nhận sự dễ dãi, kể cả với chính mình. Người khác nể bạn, nhưng đôi khi ngại đến gần. Mềm lại một chút ở lời nói sẽ khiến sự nghiêm khắc của bạn được đón nhận thay vì bị né.",
    quan: "Ở cung Quan Lộc, sao hợp vai kiểm soát, thanh tra, quản lý chất lượng, những nơi cần người không nể nang.",
    tai: "Ở cung Tài Bạch, **Đẩu Quân** cho thói quen giữ tiền chặt, chi tiêu có kỷ luật, nhưng ít khi rộng tay.",
    phu_the: "Ở cung Phu Thê, sao dễ làm không khí gia đình lạnh đi, nên tập nói lời ấm đúng lúc người kia cần.",
    tat_ach: "Ở cung Tật Ách, sao nhắc bạn để ý những căng thẳng dồn nén, đau đầu, mỏi vai gáy.",
    chung: "Ở cung {cung}, **Đẩu Quân** làm việc của cung này nghiêm và chặt, ít chỗ cho tình cảm, nên thêm chút mềm mỏng."
  };

  /* ======================================================================
   * VÒNG BÁC SỸ — phần sao xấu: Tiểu Hao, Đại Hao, Tướng Quân, Phi Liêm,
   * Bệnh Phù, Phục Binh, Quan Phủ
   * ==================================================================== */
  P.tieu_hao = {
    ten: "Tiểu Hao", loai: "xau", hanh: "Hỏa", nhan: "rò rỉ từng chút",
    nghia: "Trong Tử Vi, **Tiểu Hao** thuộc vòng Bác Sỹ, chủ về hao tán nhỏ: tiền, sức, thời gian rỉ ra từng chút một. Sao cùng Đại Hao hợp thành bộ Song Hao.",
    menh: "Có **Tiểu Hao** thủ Mệnh, bạn thường rộng rãi với chi tiêu vặt, thích sự tiện, và dễ để thời gian trôi vào những việc nhỏ không tên. Điều ít ai thấy là chính những khoản nhỏ ấy cộng lại mới thành cái lỗ lớn. Một cuốn sổ chi tiêu đơn giản đã đủ để khóa bớt van rò.",
    quan: "Ở cung Quan Lộc, sao nhắc bạn tránh dàn trải, dồn sức vào vài đầu việc chính.",
    tai: "Ở cung Tài Bạch, **Tiểu Hao** làm tiền chảy ra qua những khoản vặt, nên đặt hạn mức chi tiêu hằng tháng.",
    phu_the: "Ở cung Phu Thê, sao dễ khiến hai người va nhau vì chuyện tiêu pha nhỏ, nên thống nhất vài quy tắc chung.",
    tat_ach: "Ở cung Tật Ách, sao nhắc bạn để ý hệ tiêu hóa và sức bị bào mòn vì thức khuya.",
    chung: "Ở cung {cung}, **Tiểu Hao** làm việc của cung này hao từng chút, cần để mắt tới những khoản nhỏ."
  };

  P.dai_hao = {
    ten: "Đại Hao", loai: "xau", hanh: "Hỏa", nhan: "cửa xả lớn",
    nghia: "Trong Tử Vi, **Đại Hao** thuộc vòng Bác Sỹ, chủ về hao tán lớn, tiêu pha mạnh tay và tính phá cách. Riêng Song Hao đóng ở Mão, Dậu lại thường được xem là cách tốt, vì “hao” khi ấy thành sự lưu thông.",
    menh: "**Đại Hao** ở cung Mệnh cho bạn tính phóng khoáng, dám chi, dám bỏ cái cũ để làm cái mới. Mặt trái là dễ có những lần chi một khoản lớn rồi mới tiếc. Biến sự mạnh tay ấy thành đầu tư có tính toán là cách dùng sao này đúng chỗ.",
    quan: "Ở cung Quan Lộc, sao hợp những việc cần dám thay đổi, nhưng nhắc bạn đừng đổi việc chỉ vì chán.",
    tai: "Ở cung Tài Bạch, **Đại Hao** làm tiền dễ ra theo khoản lớn; một quy tắc chờ bảy ngày trước mọi khoản chi lớn sẽ giữ được nhiều.",
    phu_the: "Ở cung Phu Thê, sao dễ khiến chuyện chi tiêu chung thành đề tài tranh cãi, nên minh bạch từ đầu.",
    tat_ach: "Ở cung Tật Ách, sao nhắc bạn giữ đường ruột, hệ tiêu hóa và đừng tiêu hao sức quá đà.",
    chung: "Ở cung {cung}, **Đại Hao** mở một cửa xả lớn: việc của cung này dễ tốn kém, cần tính trước đường đi của tiền và sức."
  };

  P.tuong_quan = {
    ten: "Tướng Quân", loai: "xau", hanh: "Mộc", nhan: "khí tướng nóng",
    nghia: "Trong Tử Vi, **Tướng Quân** thuộc vòng Bác Sỹ, chủ về uy dũng, tính chỉ huy và lòng tự ái cao. Sao đẹp khi gặp Thiên Tướng, Quốc Ấn; gặp sát tinh thì dễ nóng nảy, va chạm.",
    menh: "Có **Tướng Quân** thủ Mệnh, bạn thường có khí chất người dẫn đầu, quen ra quyết định và không thích bị sai bảo. Điểm sáng là sự dứt khoát khi cả nhóm còn lưỡng lự. Mặt trái là dễ tự ái, nên tập tách bạch góp ý về việc với góp ý về người.",
    quan: "Ở cung Quan Lộc, sao hợp vai chỉ huy, quản lý, khởi nghiệp, những nơi cần người dám nhận trách nhiệm.",
    tai: "Ở cung Tài Bạch, **Tướng Quân** cho tiền đến nhờ dám làm, nhưng cũng dễ chi vì sĩ diện.",
    phu_the: "Ở cung Phu Thê, sao báo hiệu người bạn đời có cá tính mạnh, hai người nên chia rõ ai quyết việc gì.",
    tat_ach: "Ở cung Tật Ách, sao nhắc bạn giữ gan, huyết áp và đừng để cơn giận dồn lên.",
    chung: "Ở cung {cung}, **Tướng Quân** khiến việc của cung này cần người cầm trịch, dễ có chuyện tranh vai."
  };

  P.phi_liem = {
    ten: "Phi Liêm", loai: "xau", hanh: "Hỏa", nhan: "cánh chim nhanh",
    nghia: "Trong Tử Vi, **Phi Liêm** thuộc vòng Bác Sỹ, chủ về sự nhanh nhạy, di chuyển và những điều tiếng bay đi rất nhanh. Sao gặp Thiên Mã thì đi xa nhanh, gặp sát tinh thì dễ vướng thị phi.",
    menh: "**Phi Liêm** ở cung Mệnh cho bạn phản xạ nhanh, thích di chuyển, làm việc gọn và ghét phải chờ. Mặt trái là lời ra tiếng vào quanh bạn cũng bay nhanh như vậy, và đôi khi bạn hành động trước khi kịp nghĩ. Giữ miệng kín và kiểm chứng trước khi tin là cách giữ đôi cánh này.",
    quan: "Ở cung Quan Lộc, sao hợp nghề giao vận, phóng viên, kinh doanh nhanh, nhưng nhắc bạn đề phòng thị phi nơi làm việc.",
    tai: "Ở cung Tài Bạch, **Phi Liêm** cho tiền đến nhanh và đi cũng nhanh, cần giữ lại phần đã kiếm được.",
    phu_the: "Ở cung Phu Thê, sao dễ khiến chuyện riêng bị người ngoài bàn tán, nên giữ kín việc nhà.",
    tat_ach: "Ở cung Tật Ách, sao nhắc bạn đề phòng va chạm khi di chuyển vội và những chấn thương nhẹ.",
    chung: "Ở cung {cung}, **Phi Liêm** khiến việc của cung này diễn biến nhanh, dễ có điều tiếng, nên giữ lời cẩn thận."
  };

  P.benh_phu = {
    ten: "Bệnh Phù", loai: "xau", hanh: "Thổ", nhan: "cơn mệt dai dẳng",
    nghia: "Trong Tử Vi, **Bệnh Phù** thuộc vòng Bác Sỹ, chủ về bệnh vặt, sự uể oải và cảm giác sức không theo kịp ý. Sao không nói về bệnh nặng, mà về những lúc cơ thể đòi được chăm.",
    menh: "Có **Bệnh Phù** thủ Mệnh, bạn dễ có những đợt mệt kéo dài, hoặc cơ địa nhạy với thời tiết, thức ăn. Nhờ vậy bạn thường hiểu cơ thể mình hơn người khác và biết đâu là giới hạn. Hãy đọc đây như lời nhắc giữ nếp ăn ngủ, không phải lời báo bệnh.",
    quan: "Ở cung Quan Lộc, sao nhắc bạn tránh môi trường độc hại, giờ giấc thất thường; sao cũng hợp nghề y dược, chăm sóc.",
    tai: "Ở cung Tài Bạch, **Bệnh Phù** nhắc bạn để riêng một khoản cho sức khỏe, đừng để tiền đội nón ra đi vì những đợt chữa trị bất ngờ.",
    phu_the: "Ở cung Phu Thê, sao báo hiệu người bạn đời cần được chăm sức khỏe, hai người nên cùng giữ nếp sống lành.",
    tat_ach: "Ở cung Tật Ách, sao nhắc bạn khám định kỳ, giữ hệ tiêu hóa và sức đề kháng.",
    chung: "Ở cung {cung}, **Bệnh Phù** làm việc của cung này dễ trì trệ, uể oải, cần được chăm sóc đều tay."
  };

  P.phuc_binh = {
    ten: "Phục Binh", loai: "xau", hanh: "Hỏa", nhan: "quân nấp sau lũy",
    nghia: "Trong Tử Vi, **Phục Binh** thuộc vòng Bác Sỹ, là đạo quân mai phục, chủ về sự ám hại ngầm, tiểu nhân sau lưng và những bất ngờ không lường trước. Sao cũng cho người ta đầu óc tính toán nhiều nước.",
    menh: "**Phục Binh** ở cung Mệnh cho bạn sự kín đáo, biết tính trước nhiều bước, ít để lộ ý định. Mặt trái là bạn dễ nghi người khác, và người khác cũng dễ giữ khoảng cách với bạn. Giữ những thỏa thuận quan trọng bằng giấy trắng mực đen là cách tránh những cú đánh từ sau lưng.",
    quan: "Ở cung Quan Lộc, sao nhắc bạn đề phòng bị giành công, bị nói xấu sau lưng; sao hợp những việc cần chiến lược, an ninh.",
    tai: "Ở cung Tài Bạch, **Phục Binh** nhắc bạn cẩn thận với lừa đảo và những hợp đồng có điều khoản ẩn.",
    phu_the: "Ở cung Phu Thê, sao dễ đem đến những hiểu lầm do người thứ ba gây ra, cần thẳng thắn hỏi nhau.",
    tat_ach: "Ở cung Tật Ách, sao nhắc bạn để ý những bệnh âm thầm, khám định kỳ để phát hiện sớm.",
    chung: "Ở cung {cung}, **Phục Binh** báo hiệu những điều chưa lộ mặt: việc của cung này cần soát kỹ trước khi tin."
  };

  P.quan_phu_bs = {
    ten: "Quan Phủ", loai: "xau", hanh: "Hỏa", nhan: "cửa công đường",
    nghia: "Trong Tử Vi, **Quan Phủ** thuộc vòng Bác Sỹ, chủ về giấy tờ pháp lý, kiện tụng, tranh chấp và những cuộc đôi co. Sao không nhất thiết đem rắc rối, nhưng hay đặt người ta đứng trước cửa công đường.",
    menh: "Có **Quan Phủ** thủ Mệnh, bạn thường thích lý lẽ, hay tranh luận tới cùng và rất nhạy với sự bất công. Điểm sáng là bạn bảo vệ được quyền lợi của mình và của người khác. Chỗ cần giữ là chọn trận mà đánh, vì không phải cuộc cãi nào cũng đáng thắng.",
    quan: "Ở cung Quan Lộc, sao hợp nghề luật, thanh tra, hành chính, nhưng nhắc bạn giữ hồ sơ rõ ràng.",
    tai: "Ở cung Tài Bạch, **Quan Phủ** nhắc bạn làm hợp đồng rõ ràng, tránh tranh chấp tiền bạc.",
    phu_the: "Ở cung Phu Thê, sao dễ đưa đến những cuộc cãi lý, cần biết dừng khi tranh luận đã thành hơn thua.",
    tat_ach: "Ở cung Tật Ách, sao nhắc bạn giữ gan mật và đừng để căng thẳng giấy tờ lấy mất giấc ngủ.",
    chung: "Ở cung {cung}, **Quan Phủ** khiến việc của cung này dễ dính giấy tờ, tranh chấp, nên làm gì cũng cần rõ ràng."
  };

  /* ======================================================================
   * VÒNG THÁI TUẾ — phần sao xấu: Thái Tuế, Tang Môn, Quan Phù, Tử Phù,
   * Tuế Phá, Bạch Hổ, Điếu Khách, Trực Phù
   * ==================================================================== */
  P.thai_tue = {
    ten: "Thái Tuế", loai: "xau", hanh: "Hỏa", nhan: "người giữ lý lẽ",
    nghia: "Trong Tử Vi, **Thái Tuế** đứng đầu vòng Thái Tuế, an tại chi năm sinh, chủ về lời nói, lý lẽ, sự nghiêm trang và cả thị phi khẩu thiệt. Sao cho người ta tiếng nói có trọng lượng, nhưng cũng dễ làm mất lòng.",
    menh: "**Thái Tuế** ở cung Mệnh cho bạn cách nói thẳng, có lý, ít khi chịu thua trong tranh luận, và thường được người khác nể vì sự đứng đắn. Điểm sáng là bạn dám bênh điều đúng. Mặt trái là lời bạn đôi khi sắc hơn ý, nên nghĩ thêm một nhịp trước khi phản bác.",
    quan: "Ở cung Quan Lộc, sao hợp nghề luật, giảng dạy, diễn thuyết, những vị trí cần một tiếng nói nặng ký.",
    tai: "Ở cung Tài Bạch, **Thái Tuế** nhắc bạn tránh tranh chấp tiền bạc bằng lời nói suông, mọi thỏa thuận nên có văn bản.",
    phu_the: "Ở cung Phu Thê, sao dễ khiến hai người tranh luận hơn thua; nhà là chỗ để nghỉ, không phải công đường.",
    tat_ach: "Ở cung Tật Ách, sao nhắc bạn giữ răng miệng, cổ họng và tránh để nóng giận đẩy huyết áp lên.",
    chung: "Ở cung {cung}, **Thái Tuế** khiến việc của cung này dễ có lời qua tiếng lại, nên nói ít mà nói đúng."
  };

  P.tang_mon = {
    ten: "Tang Môn", loai: "xau", hanh: "Mộc", nhan: "cánh cửa buồn",
    nghia: "Trong Tử Vi, **Tang Môn** thuộc vòng Thái Tuế, chủ về nỗi buồn, sự u sầu và những tin không vui trong gia đình. Sao cũng làm người ta có tâm lý hay lo xa.",
    menh: "Có **Tang Môn** thủ Mệnh, bạn thường sâu sắc, dễ xúc động và hay lo trước những điều chưa xảy ra. Bạn biết chia buồn, biết ở bên người đang gặp chuyện. Chỗ cần giữ là đừng để nỗi lo đè lên hiện tại; gọi đúng tên nỗi lo rồi mới tính cách giải là thói quen đáng tập.",
    quan: "Ở cung Quan Lộc, sao nhắc bạn đừng để tâm trạng kéo hiệu suất xuống; sao hợp các nghề nâng đỡ tinh thần người khác.",
    tai: "Ở cung Tài Bạch, **Tang Môn** nhắc bạn dự phòng cho những khoản chi bất ngờ trong gia đình.",
    phu_the: "Ở cung Phu Thê, sao khiến không khí gia đình dễ trầm, nên chủ động tạo thêm những khoảnh khắc vui chung.",
    tat_ach: "Ở cung Tật Ách, sao nhắc bạn giữ phổi, đường hô hấp và tâm trạng, đừng để buồn kéo dài.",
    chung: "Ở cung {cung}, **Tang Môn** phủ lên việc của cung này một lớp buồn, cần chủ động mở cửa đón nắng."
  };

  P.quan_phu_tt = {
    ten: "Quan Phù", loai: "xau", hanh: "Hỏa", nhan: "tờ trát thị phi",
    nghia: "Trong Tử Vi, **Quan Phù** thuộc vòng Thái Tuế, chủ về thị phi, giấy tờ rắc rối và những va chạm vì lời nói. Sao đứng trong thế tam hợp với Thái Tuế, làm lời ăn tiếng nói thêm nặng.",
    menh: "**Quan Phù** ở cung Mệnh cho bạn tính thẳng, thích phân rõ đúng sai và không dễ bỏ qua chuyện bất bình. Điều đó giúp bạn giữ lẽ phải, nhưng cũng kéo bạn vào những cuộc tranh chấp không đáng. Học cách “để đó” vài chuyện nhỏ là cách giữ bình yên cho mình.",
    quan: "Ở cung Quan Lộc, sao nhắc bạn giữ quy trình rõ ràng, đừng để việc nghề thành chuyện pháp lý.",
    tai: "Ở cung Tài Bạch, **Quan Phù** nhắc bạn cẩn trọng với giấy tờ thuế, hợp đồng và nợ nần.",
    phu_the: "Ở cung Phu Thê, sao dễ mang lời qua tiếng lại vào nhà, nên thống nhất cách nói chuyện khi bất đồng.",
    tat_ach: "Ở cung Tật Ách, sao nhắc bạn để ý căng thẳng, nhịp tim và giấc ngủ.",
    chung: "Ở cung {cung}, **Quan Phù** dễ kéo thị phi, giấy tờ đến việc của cung này, nên giữ mọi thứ minh bạch."
  };

  P.tu_phu = {
    ten: "Tử Phù", loai: "xau", hanh: "Kim", nhan: "bóng mây xám",
    nghia: "Trong Tử Vi, **Tử Phù** thuộc vòng Thái Tuế, chủ về buồn bực, hao tổn nhỏ và những tin không vui. Sao không mạnh, nhưng hay phủ lên cung nó đứng một lớp u ám nhẹ.",
    menh: "Có **Tử Phù** thủ Mệnh, bạn dễ có những lúc buồn không rõ cớ, hoặc hay để ý mặt tối của sự việc. Đổi lại, bạn thường thận trọng, ít khi bị bất ngờ. Giữ thói quen vận động và gặp gỡ là cách xua bớt lớp mây xám ấy.",
    quan: "Ở cung Quan Lộc, sao nhắc bạn đừng để tâm trạng kéo năng suất xuống, hãy chia việc ra từng phần nhỏ.",
    tai: "Ở cung Tài Bạch, **Tử Phù** làm tiền dễ hao vào những khoản không vui như sửa chữa, đền bù.",
    phu_the: "Ở cung Phu Thê, sao dễ đem lại không khí trầm lặng, cần chủ động hỏi han nhau nhiều hơn.",
    tat_ach: "Ở cung Tật Ách, sao nhắc bạn để ý phổi, da và tâm trạng mỗi mùa chuyển lạnh.",
    chung: "Ở cung {cung}, **Tử Phù** phủ một lớp mây xám lên việc của cung này, cần chủ động làm nó sáng lại."
  };

  P.tue_pha = {
    ten: "Tuế Phá", loai: "xau", hanh: "Hỏa", nhan: "người phá lệ",
    nghia: "Trong Tử Vi, **Tuế Phá** thuộc vòng Thái Tuế, luôn đứng ở thế xung chiếu Thái Tuế, chủ về tính chống đối, phá lệ và những hao tổn do bất đồng. Sao cũng gắn với răng miệng và lời nói ngang.",
    menh: "**Tuế Phá** ở cung Mệnh cho bạn tính không chịu khuôn phép, hay đặt câu hỏi với cái cũ và dám nói khác số đông. Điểm sáng là bạn có thể là người mở ra lối mới. Mặt trái là dễ va với cấp trên, người lớn, nên chọn cách nói để ý kiến khác được nghe chứ không bị gạt đi.",
    quan: "Ở cung Quan Lộc, sao hợp vai cải tổ, sáng tạo, nhưng nhắc bạn tránh đối đầu trực diện với cấp trên.",
    tai: "Ở cung Tài Bạch, **Tuế Phá** làm tiền dễ hao vì quyết định ngang hoặc vì tranh chấp.",
    phu_the: "Ở cung Phu Thê, sao dễ mang bất đồng quan điểm vào nhà, cần tôn trọng sự khác biệt của nhau.",
    tat_ach: "Ở cung Tật Ách, sao nhắc bạn giữ răng miệng và hệ tiêu hóa.",
    chung: "Ở cung {cung}, **Tuế Phá** khiến việc của cung này dễ gặp chống đối, phá lệ, nên mềm trong cách xử lý."
  };

  P.bach_ho = {
    ten: "Bạch Hổ", loai: "xau", hanh: "Kim", nhan: "hổ trắng dũng mãnh",
    nghia: "Trong Tử Vi, **Bạch Hổ** thuộc vòng Thái Tuế, chủ về sự dũng mãnh, quyết đoán, nhưng cũng là va chạm, máu huyết và tin buồn. Sao gặp Tấu Thư hay Phi Liêm thì thành thế đẹp cho đường nghề; gặp sát tinh thì nên giữ mình.",
    menh: "Có **Bạch Hổ** thủ Mệnh, bạn thường gan dạ, dám nhận việc khó, có khí thế của người đi trước. Bạn hợp vai đứng mũi chịu sào khi tập thể gặp chuyện. Mặt trái là dễ nóng, dễ va chạm, nên cẩn thận khi đi đường và khi làm việc với máy móc.",
    quan: "Ở cung Quan Lộc, sao hợp nghề cần can đảm như lực lượng vũ trang, y tế, cứu hộ, pháp lý; gặp sao văn thì dễ nổi danh.",
    tai: "Ở cung Tài Bạch, **Bạch Hổ** cho tiền đến nhờ dám làm, nhưng nhắc bạn tránh tranh chấp tiền bạc.",
    phu_the: "Ở cung Phu Thê, sao báo hiệu người bạn đời mạnh mẽ, đôi khi gay gắt, hai người cần học cách nhường nhau.",
    tat_ach: "Ở cung Tật Ách, sao nhắc bạn cẩn thận va đập, chấn thương, và xét nghiệm máu định kỳ.",
    chung: "Ở cung {cung}, **Bạch Hổ** mang khí mạnh: việc của cung này cần dũng khí, nhưng cũng cần cẩn thận va chạm."
  };

  P.dieu_khach = {
    ten: "Điếu Khách", loai: "xau", hanh: "Hỏa", nhan: "khách đến viếng",
    nghia: "Trong Tử Vi, **Điếu Khách** thuộc vòng Thái Tuế, chủ về lời nói hoa mỹ, tính hay phô trương và những dịp phải đi thăm viếng, chia buồn. Sao làm người ta hoạt ngôn nhưng dễ nói quá lời.",
    menh: "**Điếu Khách** ở cung Mệnh cho bạn tài ăn nói, thích giao du, có mặt ở nhiều cuộc gặp và dễ được nhớ tới. Mặt trái là đôi khi nói vượt điều mình chắc, hoặc khoe trước khi việc thành. Giữ lời vừa đủ là cách để tài ăn nói trở thành uy tín.",
    quan: "Ở cung Quan Lộc, sao hợp nghề giao tiếp, bán hàng, sự kiện, nhưng nhắc bạn đừng hứa quá sức mình.",
    tai: "Ở cung Tài Bạch, **Điếu Khách** làm tiền dễ ra vì giao tế, thể diện, việc hiếu hỷ.",
    phu_the: "Ở cung Phu Thê, sao nhắc hai người bớt kể chuyện nhà ra ngoài, giữ riêng tư cho nhau.",
    tat_ach: "Ở cung Tật Ách, sao nhắc bạn giữ đường hô hấp và đừng để mệt vì những cuộc vui kéo dài.",
    chung: "Ở cung {cung}, **Điếu Khách** khiến việc của cung này dễ có lời ra tiếng vào, nên giữ lời chừng mực."
  };

  P.truc_phu = {
    ten: "Trực Phù", loai: "xau", hanh: "Kim", nhan: "người nói thẳng",
    nghia: "Trong Tử Vi, **Trực Phù** thuộc vòng Thái Tuế, chủ về sự thẳng thắn đến cứng nhắc, những cản trở nhỏ và cảm giác bực bội. Sao không dữ, nhưng hay đặt thêm một lớp chặn trước việc.",
    menh: "Có **Trực Phù** thủ Mệnh, bạn thường nói thẳng, ghét vòng vo, và dễ bực khi thấy người khác làm qua loa. Người quanh bạn luôn biết rõ bạn nghĩ gì, đó là điều đáng quý. Chỉ cần thêm chút mềm mỏng, sự thẳng thắn ấy sẽ được đón nhận thay vì bị né.",
    quan: "Ở cung Quan Lộc, sao nhắc bạn đề phòng va chạm với đồng nghiệp vì nói thẳng quá mức.",
    tai: "Ở cung Tài Bạch, **Trực Phù** làm tiền dễ bị chặn ở những khâu thủ tục, cần kiên nhẫn.",
    phu_the: "Ở cung Phu Thê, sao dễ khiến lời nói giữa hai người cứng lại, cần thêm sự dịu dàng.",
    tat_ach: "Ở cung Tật Ách, sao nhắc bạn để ý căng thẳng, mỏi cơ và nhịp thở.",
    chung: "Ở cung {cung}, **Trực Phù** khiến việc của cung này dễ vướng một lớp chặn nhỏ, cần sự mềm mỏng để qua."
  };

  /* ======================================================================
   * SAO LƯU — ND.saoLuu[key] = {ten, nghia, nam}
   * "nam": khi sao lưu rơi vào cung tiểu hạn (LN.Mệnh) của năm xem.
   * ==================================================================== */
  var L = ND.saoLuu;

  L.luu_thai_tue = {
    ten: "L.Thái Tuế",
    nghia: "**Thái Tuế** lưu là vị sao chủ quản của năm xem, đánh dấu cung đang bị năm ấy “soi xét”, dễ có lời qua tiếng lại.",
    nam: "Năm **L.Thái Tuế** đóng ở cung tiểu hạn, việc của bạn dễ được người khác để ý, khen chê đều nhiều. Nói ít, giữ lời, việc gì cũng có văn bản là cách đi qua năm này êm."
  };
  L.luu_tang_mon = {
    ten: "L.Tang Môn",
    nghia: "**Tang Môn** lưu mang không khí trầm của năm, nhắc tới sức khỏe người thân và những nỗi lo trong nhà.",
    nam: "Năm có **L.Tang Môn** ở cung tiểu hạn, nên dành thời gian thăm hỏi người lớn tuổi trong nhà và giữ tinh thần, đừng để buồn bực kéo dài."
  };
  L.luu_bach_ho = {
    ten: "L.Bạch Hổ",
    nghia: "**Bạch Hổ** lưu chủ về va chạm, tranh chấp và những việc cần dũng khí trong năm.",
    nam: "Năm **L.Bạch Hổ** đóng ở cung tiểu hạn, nên cẩn trọng khi đi lại, khi làm việc với máy móc và tránh đôi co. Đổi lại, đây cũng là năm hợp để chốt những việc lớn đã chần chừ lâu."
  };
  L.luu_thien_khoc = {
    ten: "L.Thiên Khốc",
    nghia: "**Thiên Khốc** lưu chủ về nỗi buồn, nước mắt và những lo âu thoáng qua trong năm.",
    nam: "Năm có **L.Thiên Khốc** ở cung tiểu hạn, bạn dễ nhạy cảm hơn thường lệ; có người để trò chuyện và giữ nhịp ngủ đều sẽ giúp năm nhẹ đi nhiều."
  };
  L.luu_thien_hu = {
    ten: "L.Thiên Hư",
    nghia: "**Thiên Hư** lưu chủ về hư hao, kế hoạch hụt hơi và cảm giác trống trải trong năm.",
    nam: "Năm **L.Thiên Hư** đóng ở cung tiểu hạn, nên soát kỹ những lời hứa, những dự án nghe thì hay, và giữ sẵn tiền dự phòng."
  };
  L.luu_loc_ton = {
    ten: "L.Lộc Tồn",
    nghia: "**Lộc Tồn** lưu là cái lộc giữ được của năm, cho tiền vào đều và có chỗ để tích.",
    nam: "Năm có **L.Lộc Tồn** ở cung tiểu hạn, thu nhập dễ ổn hơn và bạn có dịp để dành. Hợp để lập quỹ, trả bớt nợ, mua một tài sản nhỏ."
  };
  L.luu_kinh_duong = {
    ten: "L.Kình Dương",
    nghia: "**Kình Dương** lưu là sát tinh của năm, chủ về cạnh tranh, va chạm và những quyết định gấp.",
    nam: "Năm **L.Kình Dương** đóng ở cung tiểu hạn, nên tránh đối đầu và cẩn thận dao kéo, xe cộ. Dồn sức đẩy ấy vào việc cần cạnh tranh thì lại có lợi."
  };
  L.luu_da_la = {
    ten: "L.Đà La",
    nghia: "**Đà La** lưu chủ về chậm trễ, vướng víu và những việc kéo dây dưa trong năm.",
    nam: "Năm có **L.Đà La** ở cung tiểu hạn, nhiều việc dễ trễ hẹn; nên tính dư thời gian và kiên nhẫn với thủ tục."
  };
  L.luu_thien_ma = {
    ten: "L.Thiên Mã",
    nghia: "**Thiên Mã** lưu chủ về dịch chuyển: đi xa, đổi chỗ làm, đổi chỗ ở trong năm.",
    nam: "Năm **L.Thiên Mã** đóng ở cung tiểu hạn, bạn dễ có chuyến đi, cơ hội đổi môi trường hoặc công việc phải chạy nhiều. Chuẩn bị kỹ thì chuyển động sẽ thành bước tiến."
  };
  L.luu_hoa_loc = {
    ten: "L.Hóa Lộc",
    nghia: "**Hóa Lộc** lưu là dòng lộc mới của năm, mở thêm cơ hội tiền bạc và quan hệ.",
    nam: "Năm có **L.Hóa Lộc** ở cung tiểu hạn, dễ có nguồn thu mới hoặc một mối quan hệ đem lợi. Nên nắm lấy, nhưng đừng tiêu trước phần chưa về tay."
  };
  L.luu_hoa_quyen = {
    ten: "L.Hóa Quyền",
    nghia: "**Hóa Quyền** lưu thêm cho năm quyền chủ động và tiếng nói.",
    nam: "Năm **L.Hóa Quyền** đóng ở cung tiểu hạn, bạn dễ được giao trọng trách hoặc nắm vai quyết định. Hợp để nhận vị trí mới, miễn giữ thái độ biết lắng nghe."
  };
  L.luu_hoa_khoa = {
    ten: "L.Hóa Khoa",
    nghia: "**Hóa Khoa** lưu đem danh tiếng, sự ghi nhận và quý nhân về học hành, giấy tờ trong năm.",
    nam: "Năm có **L.Hóa Khoa** ở cung tiểu hạn, hợp thi cử, học thêm, công bố thành quả. Việc khó cũng thường có người giúp gỡ."
  };
  L.luu_hoa_ky = {
    ten: "L.Hóa Kỵ",
    nghia: "**Hóa Kỵ** lưu là mối bận lòng của năm, nơi dễ vướng hiểu lầm và trục trặc.",
    nam: "Năm **L.Hóa Kỵ** đóng ở cung tiểu hạn, nên giữ lời, tránh hứa vội, soát kỹ giấy tờ. Điều gì còn nghi thì hỏi cho rõ, đừng giữ trong lòng."
  };
  L.luu_thien_khoi = {
    ten: "L.Thiên Khôi",
    nghia: "**Thiên Khôi** lưu là quý nhân dương của năm, thường là người lớn tuổi hoặc cấp trên nâng đỡ.",
    nam: "Năm có **L.Thiên Khôi** ở cung tiểu hạn, dễ gặp người đỡ đầu, được giới thiệu cơ hội. Chủ động mở lời nhờ là cách đón quý nhân."
  };
  L.luu_thien_viet = {
    ten: "L.Thiên Việt",
    nghia: "**Thiên Việt** lưu là quý nhân âm của năm, giúp đỡ kín đáo, thường qua một người phụ nữ hoặc người ngang hàng.",
    nam: "Năm **L.Thiên Việt** đóng ở cung tiểu hạn, việc khó dễ có người âm thầm gỡ giúp. Nhớ lời cảm ơn và giữ mối quan hệ ấy."
  };
  L.luu_van_xuong = {
    ten: "L.Văn Xương",
    nghia: "**Văn Xương** lưu đem thuận lợi cho học hành, giấy tờ, viết lách trong năm.",
    nam: "Năm có **L.Văn Xương** ở cung tiểu hạn, hợp thi cử, ký kết, lấy thêm chứng chỉ. Viết kế hoạch ra giấy sẽ giúp cả năm đi đúng hướng."
  };
  L.luu_van_khuc = {
    ten: "L.Văn Khúc",
    nghia: "**Văn Khúc** lưu đem nét mềm mại, tài ăn nói và duyên nghệ thuật cho năm.",
    nam: "Năm **L.Văn Khúc** đóng ở cung tiểu hạn, giao tiếp thuận, dễ có dịp trình bày, biểu diễn. Hợp để học thêm một kỹ năng mềm."
  };
  L.luu_hong_loan = {
    ten: "L.Hồng Loan",
    nghia: "**Hồng Loan** lưu là sao duyên của năm, mở ra chuyện tình cảm, hôn nhân.",
    nam: "Năm có **L.Hồng Loan** ở cung tiểu hạn, người còn lẻ bóng dễ gặp duyên, người đã có đôi dễ tính chuyện cưới hỏi hoặc đón tin vui trong nhà."
  };
  L.luu_dao_hoa = {
    ten: "L.Đào Hoa",
    nghia: "**Đào Hoa** lưu đem sức hút, sự chú ý và những mối quan hệ mới trong năm.",
    nam: "Năm **L.Đào Hoa** đóng ở cung tiểu hạn, bạn dễ được để ý, giao thiệp rộng. Người đã có đôi nên giữ ranh giới cho rõ."
  };
  L.luu_thien_hy = {
    ten: "L.Thiên Hỷ",
    nghia: "**Thiên Hỷ** lưu là tin vui của năm: cưới hỏi, sinh nở, thăng tiến.",
    nam: "Năm có **L.Thiên Hỷ** ở cung tiểu hạn, dễ có hỷ sự hoặc một niềm vui đáng nhớ. Hợp để làm những việc trọng đại đã ấp ủ."
  };
  L.luu_kiep_sat = {
    ten: "L.Kiếp Sát",
    nghia: "**Kiếp Sát** lưu chủ về mất mát nhanh, bị lấy mất hoặc va chạm bất ngờ trong năm.",
    nam: "Năm **L.Kiếp Sát** đóng ở cung tiểu hạn, nên giữ đồ đạc, tiền bạc cẩn thận và tránh quyết định vội. Đi chậm một nhịp là bớt được nửa rủi ro."
  };

  /* ======================================================================
   * VÒNG TRÀNG SINH — ND.trangSinh[key] = {ten, nghia, menh, chung}
   * Mười hai nhịp sống của một vật, từ lúc nảy mầm tới lúc được nuôi để sinh lại.
   * ==================================================================== */
  var T = ND.trangSinh;

  T.trang_sinh = {
    ten: "Tràng Sinh",
    nghia: "Trong Tử Vi, vòng Tràng sinh mô tả mười hai nhịp của một đời sống, và **Tràng Sinh** là nhịp đầu: lúc mầm vừa nhú, sinh khí dồi dào. Sao chủ về sức sống bền, sự khởi đầu thuận và lòng bao dung.",
    menh: "**Tràng Sinh** đóng ở cung Mệnh như mầm cây vừa đội đất: bạn thường có sức sống bền, hồi lại nhanh sau vấp ngã và giữ được sự tươi mới qua nhiều năm. Bạn hợp với những khởi đầu, dễ được người khác tin giao việc mới. Tuy vậy, mầm cần thời gian mới thành cây; đừng vì thấy mình nảy nhanh mà nóng lòng muốn có quả ngay.",
    chung: "Ở cung {cung}, **Tràng Sinh** cho việc của cung này có sinh khí, dễ khởi đầu và lớn dần lên theo năm tháng."
  };

  T.moc_duc = {
    ten: "Mộc Dục",
    nghia: "**Mộc Dục** là nhịp thứ hai của vòng Tràng sinh, lúc đứa trẻ được tắm gội: tươi, đẹp nhưng còn non. Sao chủ về sự ưa làm đẹp, nét đào hoa và tâm tính hay đổi thay.",
    menh: "Có **Mộc Dục** ở cung Mệnh, bạn thường chăm chút vẻ ngoài, có duyên với cái đẹp và dễ được người khác chú ý. Bạn tò mò, thích thử, nên tuổi trẻ thường đi qua nhiều ngã rẽ. Mặt trái là lòng dễ đổi, việc dễ bỏ ngang khi hết hứng. Tập ở lại với một việc đủ lâu là cách biến sự tươi mới ấy thành sức hút bền.",
    chung: "Ở cung {cung}, **Mộc Dục** khiến việc của cung này tươi mới nhưng chưa vững, dễ đổi thay theo cảm hứng."
  };

  T.quan_doi = {
    ten: "Quan Đới",
    nghia: "**Quan Đới** là nhịp thứ ba, lúc người trẻ đội mũ thắt đai, bước ra đời. Sao chủ về sự trưởng thành, ý thức danh phận và lòng tự tin.",
    menh: "**Quan Đới** ở cung Mệnh cho bạn dáng người chỉn chu, coi trọng thể diện và sớm biết mình muốn gì. Bạn thường được giao trách nhiệm khi còn khá trẻ, và phần lớn làm tròn. Chỗ cần giữ là đừng để sự tự tin hóa thành bảo thủ; đã đội mũ rồi vẫn cần học thêm từ người đi trước, nhất là ở những chặng đổi nghề.",
    chung: "Ở cung {cung}, **Quan Đới** cho việc của cung này bắt đầu có hình hài, có danh phận rõ ràng."
  };

  T.lam_quan = {
    ten: "Lâm Quan",
    nghia: "**Lâm Quan** là nhịp thứ tư, lúc người ta ra gánh việc lớn, sức đang lên. Sao chủ về sự tự lập, năng lực làm việc và đường công danh rộng mở.",
    menh: "Có **Lâm Quan** ở cung Mệnh, bạn thường tự lập sớm, làm việc có năng suất và muốn đứng vững trên chính đôi chân mình. Bạn hợp vai người gánh việc, dựng nền, điều hành. Mặt trái là dễ ôm quá nhiều vì tin vào sức mình; biết giao bớt việc cho người khác chính là bước tiếp theo để đi xa hơn.",
    chung: "Ở cung {cung}, **Lâm Quan** đem sức làm cho việc của cung này, dễ tiến triển nhờ nỗ lực của chính bạn."
  };

  T.de_vuong = {
    ten: "Đế Vượng",
    nghia: "**Đế Vượng** là nhịp thứ năm, đỉnh cao của vòng Tràng sinh, lúc mọi sức lực ở mức đầy nhất. Sao chủ về sự mạnh mẽ, tự chủ và khả năng làm chủ hoàn cảnh.",
    menh: "**Đế Vượng** ở cung Mệnh cho bạn nguồn năng lượng dồi dào, tính quyết đoán và tham vọng rõ ràng. Bạn hợp đứng đầu, ít chịu ở dưới quyền ai quá lâu. Dẫu vậy, đỉnh núi nào cũng có sườn dốc phía bên kia; người có Đế Vượng nên học cách giữ sức, giữ người, vì thịnh quá thì dễ sinh kiêu.",
    chung: "Ở cung {cung}, **Đế Vượng** làm việc của cung này đầy sức và mạnh mẽ, nhưng cần giữ để khỏi quá đà."
  };

  T.suy = {
    ten: "Suy",
    nghia: "**Suy** là nhịp thứ sáu, khi sức bắt đầu đi xuống sau đỉnh cao. Sao không chỉ là yếu, mà còn là sự chín chắn, biết đủ của người đã qua thời sung sức.",
    menh: "Có **Suy** ở cung Mệnh, bạn thường trầm tĩnh, ít bon chen và có cái nhìn già dặn hơn tuổi. Bạn không thích tranh giành, nhiều khi nhường cơ hội cho người khác. Chỗ cần giữ là đừng để sự nhường nhịn thành thiếu chủ động; chọn ít việc nhưng làm tới nơi tới chốn là cách sống hợp với nhịp này.",
    chung: "Ở cung {cung}, **Suy** khiến việc của cung này chậm lại, cần chọn lọc và giữ sức thay vì dàn trải."
  };

  T.benh = {
    ten: "Bệnh",
    nghia: "**Bệnh** là nhịp thứ bảy, lúc thân thể yếu đi và cần được chăm. Sao chủ về sự nhạy cảm, sức bền vừa phải và tâm lý hay lo.",
    menh: "**Bệnh** ở cung Mệnh thường cho bạn cơ địa nhạy, dễ mệt khi trời trở hoặc khi làm quá sức, và tâm hồn cũng tinh tế y như vậy. Bạn hiểu nỗi khổ của người khác, biết thương người yếu thế. Hãy đọc đây như một lời nhắc giữ nếp ăn ngủ, vận động vừa sức và khám định kỳ, không phải lời báo bệnh.",
    chung: "Ở cung {cung}, **Bệnh** khiến việc của cung này dễ trì trệ, cần được chăm sóc và đừng ép quá sức."
  };

  T.tu = {
    ten: "Tử",
    nghia: "**Tử** là nhịp thứ tám, khi sinh khí lặng xuống, mọi thứ dừng lại để chuẩn bị chuyển hóa. Sao chủ về sự tĩnh lặng, sâu lắng, không mang nghĩa đen đáng sợ như tên gọi.",
    menh: "Có **Tử** ở cung Mệnh, bạn thường trầm lặng, ít bộc lộ, sống ở bên trong nhiều hơn bên ngoài. Bạn có khả năng tập trung sâu và chịu được những quãng một mình. Mặt trái là đôi khi thiếu lửa, khó khởi động việc mới. Một thói quen nhỏ lặp lại mỗi ngày là đủ để đánh thức nguồn sức đang ngủ ấy.",
    chung: "Ở cung {cung}, **Tử** khiến việc của cung này lặng xuống, cần thời gian và một cú khởi động mới."
  };

  T.mo = {
    ten: "Mộ",
    nghia: "**Mộ** là nhịp thứ chín, lúc mọi thứ được cất vào kho, khép lại để giữ. Sao chủ về sự tích trữ, tính kín đáo và khả năng giữ của.",
    menh: "**Mộ** ở cung Mệnh cho bạn tính dè dặt, giữ kín chuyện riêng, biết tích cóp và lo xa. Bạn thường thành công muộn nhưng bền, vì những gì đã gom được thì hiếm khi để mất. Chỗ cần giữ là đừng khóa kho luôn cả cảm xúc; mở lòng đôi chút sẽ giúp các mối quan hệ của bạn ấm lên.",
    chung: "Ở cung {cung}, **Mộ** biến cung này thành một cái kho: tích lũy chậm, giữ chắc, ít phô ra ngoài."
  };

  T.tuyet = {
    ten: "Tuyệt",
    nghia: "**Tuyệt** là nhịp thứ mười, khi cái cũ đã dứt hẳn mà cái mới chưa hình thành. Sao chủ về sự đứt đoạn, tính độc lập và khả năng làm lại từ đầu.",
    menh: "Có **Tuyệt** ở cung Mệnh, bạn thường trải qua vài lần phải bắt đầu lại từ con số không, và mỗi lần như vậy lại cứng cáp thêm. Bạn quen tự xoay xở, ít dựa vào ai. Mặt trái là dễ thấy cô độc, dễ cắt đứt khi chán; giữ lại vài mối quan hệ cũ là giữ cho mình một chỗ tựa.",
    chung: "Ở cung {cung}, **Tuyệt** khiến việc của cung này dễ đứt quãng, nhưng cũng mở chỗ cho một khởi đầu mới."
  };

  T.thai = {
    ten: "Thai",
    nghia: "**Thai** là nhịp thứ mười một, khi mầm sống mới vừa thành hình trong bụng mẹ. Sao chủ về sự ấp ủ, ý tưởng mới và tiềm năng còn chưa lộ.",
    menh: "**Thai** ở cung Mệnh cho bạn đầu óc nhiều ý tưởng, hay mơ về những dự định chưa ai làm. Bạn có nét hồn nhiên, dễ tin người, và thường nở muộn hơn bạn bè cùng lứa. Chỗ cần giữ là biến ý tưởng thành từng bước nhỏ cụ thể; mầm phải được nuôi đủ ngày mới ra đời khỏe mạnh.",
    chung: "Ở cung {cung}, **Thai** cho thấy việc của cung này đang trong giai đoạn ấp ủ, cần kiên nhẫn chờ thành hình."
  };

  T.duong = {
    ten: "Dưỡng",
    nghia: "**Dưỡng** là nhịp cuối của vòng Tràng sinh, lúc mầm được nuôi dưỡng chờ ngày ra đời. Sao chủ về sự chăm sóc, tích lũy sức và lòng hiền hậu.",
    menh: "Có **Dưỡng** ở cung Mệnh, bạn thường được người khác đùm bọc, và chính bạn cũng biết chăm lo cho người. Bạn lớn lên chậm mà chắc, càng về sau càng có lực. Chỗ cần giữ là đừng dựa mãi vào sự che chở; tự nuôi mình bằng học hỏi và làm việc đều tay là cách đi trọn chặng dưỡng sức này.",
    chung: "Ở cung {cung}, **Dưỡng** cho việc của cung này được nuôi dần, chậm nhưng có nền."
  };
})(typeof window !== "undefined" ? window : globalThis);
