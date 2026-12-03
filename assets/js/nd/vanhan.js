/* Thiên Bàn — nội dung vận hạn, cân lượng, cải mệnh (ND-VAN)
 * Cấu trúc theo docs/SPEC.md §6.4; giọng văn theo docs/STYLE.md.
 * Toàn bộ câu chữ tự viết. Không chép thơ cân xương cổ: phần cân lượng viết lại bằng lời hiện đại.
 * Ghi chú thêm (khóa phụ, không bắt buộc dùng):
 *   - ND.daiVan.changKhoang: khoảng tuổi gợi ý cho 6 chặng, để bộ dựng bài chọn đoạn ND.daiVan.chang.
 *   - ND.viecNam.<việc>.ten: nhãn hiển thị của từng việc (khớp nhãn ma trận ở SPEC §7).
 *   - ND.canLuong[i].moTa theo đúng định dạng của engine: chẵn lượng thì bỏ phần "chỉ" (vd "3 lượng").
 * Token dùng: {ten}, {cung}, {nam}, {hanhMenh} (xem STYLE §4); câu vẫn đọc trôi khi token được thay.
 */
(function (g) {
  "use strict";
  var ND = g.ND = g.ND || {};

  /* ======================================================================
   * ĐẠI VẬN — chặng mười năm
   * ==================================================================== */
  ND.daiVan = {
    gioiThieu: "Có người ngoảnh lại thấy đời mình chia thành từng quãng rõ: một quãng đi học, một quãng chạy việc, một quãng ngồi xuống nhìn lại. Tử Vi gọi mỗi quãng ấy là một **đại vận** (còn gọi đại hạn): chặng mười năm, khởi từ cung Mệnh vào tuổi bằng số cục, rồi đi qua các cung, thuận hay nghịch tùy âm dương nam nữ. Đại vận rơi vào cung nào thì mười năm đó mang khí của cung ấy cùng các sao tam phương của nó. Trong mỗi đại vận lại có **lưu niên** (vận từng năm) và nguyệt hạn (vận từng tháng). Hãy đọc chúng như thời tiết của một mùa: biết trời hanh hay mưa để chọn việc, không phải để ngồi chờ.",

    /* Khoảng tuổi gợi ý (tuổi mụ) cho từng chặng; đại vận chứa phần lớn khoảng này thì dùng đoạn tương ứng. */
    changKhoang: {
      tho_au: [0, 14],
      lap_nghiep: [15, 29],
      tang_toc: [30, 39],
      chin_muoi: [40, 54],
      on_dinh: [55, 64],
      hau_van: [65, 120]
    },

    chang: {
      tho_au: "Những năm đầu đời, đứa trẻ chưa chọn được gì: nhà ở đâu, cha mẹ làm gì, bữa cơm đầm ấm hay vội vã. Chặng **thơ ấu** được đọc qua cung Phụ Mẫu, cung Phúc Đức và đại vận đầu tiên, nên phản chiếu nền gia đình hơn công sức của bạn. Chặng này sáng thì được che chở; mỏng thì sớm biết tự lo. Dẫu vậy, cả hai đều để lại vốn: một bên là sự an tâm, một bên là sức chịu đựng. Việc của bây giờ là nhận ra mình đang mang vốn nào.",
      lap_nghiep: "Tuổi đôi mươi giống ngã ba nhiều biển chỉ đường, lối nào cũng có lý. Chặng **lập nghiệp** là đại vận bạn bắt đầu tự kiếm sống, chọn nghề, chọn người, và trả học phí cho những lần chọn sai. Cung mà đại vận này đi qua cho biết bạn dễ khởi đầu bằng sức mình hay nhờ người dắt. Điểm cao không có nghĩa là không vấp; điểm thấp cũng không có nghĩa là đi sai. Việc chính của chặng này là thử đủ nhiều để biết mình hợp chỗ nào, rồi đóng cọc ở đó.",
      tang_toc: "Có một giai đoạn công sức bỏ ra bắt đầu sinh lãi: người ta tìm đến vì việc bạn làm, không còn vì lời giới thiệu. Chặng **tăng tốc** thường rơi vào khoảng ba mươi đến bốn mươi tuổi, khi nghề đã vào tay và các mối quan hệ đã đủ dày. Đại vận đi qua cung sáng thì đây là lúc nên dồn lực, nhận vai lớn hơn. Tuy vậy, tăng tốc cũng là lúc sức khỏe và gia đình dễ bị đẩy xuống hàng sau. Hãy chạy nhanh, nhưng giữ một tay trên phanh.",
      chin_muoi: "Qua bốn mươi, nhiều người không còn muốn chứng minh điều gì, chỉ muốn làm cho tới nơi tới chốn. Chặng **chín muồi** là đại vận gặt những gì đã gieo: vị thế, tay nghề, uy tín, và cả món nợ cũ về sức khỏe, tình cảm. Cung đại vận đi qua cho biết bạn gặt chủ yếu ở mặt nào. Mặt trái của chín muồi là ngại thay đổi, giữ khư khư cách cũ. Đây là lúc hợp để truyền nghề, chọn lọc việc và chăm lại các mối quan hệ bị bỏ quên.",
      on_dinh: "Có những buổi chiều người ta ngồi hiên nhà, chẳng đi đâu vẫn thấy đủ. Chặng **ổn định** thường ứng với khoảng năm mươi lăm đến sáu mươi lăm tuổi, khi câu hỏi chuyển từ “kiếm được bao nhiêu” sang “giữ được những gì”. Đại vận này nên đọc cùng cung Điền Trạch, Tật Ách và Phúc Đức. Chặng sáng thì nhà cửa yên, con cháu gần; chặng có lực cản thì cần để ý sức khỏe, chuyện chia tài sản. Hãy sắp xếp mọi thứ cho gọn, như dọn lại căn phòng trước mùa đông.",
      hau_van: "Hậu vận không phải trang cuối buồn tẻ của cuốn sách, mà là chương người ta đọc lại cả cuốn bằng con mắt khác. Chặng **hậu vận** gồm các đại vận sau tuổi sáu mươi lăm, nghiêng về cung Phúc Đức, Tử Tức: phúc dày hay mỏng, con cháu gần hay xa. Đây là chặng ít đua tranh nhất, nên chất lượng sống nằm ở sức khỏe, bạn bè và một việc khiến mỗi sáng còn muốn thức dậy. Tuy vậy, những thứ ấy không tự đến. Đừng chờ tới chặng này mới học sống chậm."
    },

    theoCung: {
      menh: "Mười năm đại vận đi qua chính cung Mệnh giống như một lần soi gương kéo dài: những gì thuộc về bản tính bạn được phóng to lên, cả mặt mạnh lẫn mặt yếu. Đây thường là chặng bạn tự định hình, ít bị hoàn cảnh xô đẩy hơn. Cung Mệnh sáng, nhiều cát tinh thì đây là quãng dễ khẳng định mình; nhiều sát tinh thì là quãng học cách sống chung với chính mình. Hãy dùng chặng này để chọn lại hướng đi cho rõ, vì quyết định lúc này thường đi theo bạn rất lâu.",
      phu_mau: "Có những chặng đường mà chuyện của bạn gắn chặt với chuyện của người đi trước: cha mẹ, thầy, cấp trên, người có quyền ký tên. Đại vận đi qua cung Phụ Mẫu (cung về cha mẹ, bề trên và giấy tờ) đặt bạn vào đúng mạch ấy. Cung sáng thì bạn được nâng đỡ, học hành, thi cử, xin cấp phép đều thuận. Cung có lực cản thì dễ bất đồng với bề trên, hoặc phải lo sức khỏe cha mẹ. Chặng này hợp để học thêm, lấy bằng cấp và giữ hồ sơ gọn gàng.",
      phuc_duc: "Có những năm bạn không làm gì đặc biệt mà mọi thứ vẫn trôi êm, và có những năm cố mấy vẫn thấy lòng bất an. Đại vận đi qua cung Phúc Đức (cung về nền phúc, đời sống tinh thần và dòng họ) là chặng mà cái nền vô hình ấy lên tiếng. Cung sáng thì tâm an, dễ gặp may, hợp tìm hiểu triết lý sống. Cung mỏng thì dễ lo nghĩ, suy tư quá mức. Hãy dùng chặng này để bồi phúc: giúp người, giữ hiếu, và cho mình những khoảng lặng thật sự.",
      dien_trach: "Có giai đoạn trong đời mà câu hỏi lớn nhất không còn là làm gì, mà là sống ở đâu và giữ được gì. Đại vận đi qua cung Điền Trạch (cung về nhà cửa, đất đai, cái kho giữ của) thường là chặng tạo dựng hoặc sắp xếp lại tài sản. Cung sáng thì dễ an cư, mua được nhà, tích lũy đều. Cung có lực cản thì hay dọn nhà, sửa nhà, hoặc tiền vào nhà rồi lại ra. Đây là chặng hợp để chốt một chỗ ở lâu dài và lập một quỹ dự phòng.",
      quan_loc: "Có những chặng mà công việc chiếm gần hết ngày của bạn, mà bạn không thấy phiền. Đại vận đi qua cung Quan Lộc (cung về công việc và cách bạn chịu áp lực nghề) là lúc sự nghiệp đứng giữa sân khấu. Cung sáng, có **Hóa Khoa**, **Hóa Quyền**, **Hóa Lộc** hội về thì dễ thăng tiến, được giao vai lớn. Cung nhiều sát tinh thì việc nặng, va chạm nơi làm nhiều. Tuy vậy, áp lực của chặng này thường rèn ra tay nghề thật. Hãy chọn một hướng để đào sâu, đừng tản sức.",
      no_boc: "Có những năm mà thành bại không nằm ở chỗ bạn giỏi đến đâu, mà ở chỗ bạn đứng cạnh ai. Đại vận đi qua cung Nô Bộc (cung về bạn bè, đồng nghiệp và người dưới quyền) đưa các mối quan hệ lên hàng đầu. Cung sáng thì có người giúp, đội nhóm vững, dễ mở rộng mạng lưới. Cung có lực cản thì dễ bị kéo vào chuyện của người khác, hoặc chịu thiệt vì cả nể. Hãy chọn bạn đồng hành thật kỹ, và ghi rõ trên giấy mọi thỏa thuận liên quan đến tiền.",
      thien_di: "Có những chặng mà cánh cửa mở ra ở nơi xa hơn chỗ bạn đang đứng. Đại vận đi qua cung Thiên Di (cung về đi lại, môi trường bên ngoài và cách người ngoài nhìn bạn) thường gắn với dịch chuyển: đổi thành phố, ra nước ngoài, đổi môi trường làm việc. Cung sáng thì ra ngoài gặp quý nhân, tiếng tăm dễ nở. Cung có lực cản thì đi nhiều mà mệt, dễ va chạm trên đường. Đây là chặng hợp để bước ra khỏi vùng quen, miễn là bạn chuẩn bị kỹ trước mỗi chuyến đi.",
      tat_ach: "Cơ thể ít khi báo trước bằng lời; nó báo bằng một cơn mệt kéo dài, một giấc ngủ chập chờn. Đại vận đi qua cung Tật Ách (cung về sức khỏe, chỗ chịu tải của thân thể) là chặng nhắc bạn lắng nghe những tín hiệu ấy. Cung sáng thì sức bền tốt, hồi phục nhanh. Cung nhiều sát tinh thì dễ quá tải, cần tránh lao lực và để ý va chạm. Đọc như xu hướng, không phải chuyện chắc chắn. Hãy khám định kỳ, giữ nhịp ngủ và coi nghỉ ngơi là một phần công việc.",
      tai_bach: "Có những giai đoạn tiền đi qua tay bạn nhiều hơn hẳn: thu nhiều, chi cũng nhiều. Đại vận đi qua cung Tài Bạch (cung về cách bạn kiếm, tiêu và giữ tiền) là chặng tiền bạc lên tiếng rõ nhất. Cung sáng, gặp **Lộc Tồn** hay **Hóa Lộc** thì nguồn thu mở, dễ tích lũy. Cung có lực cản thì tiền vào rồi lại ra, dễ hao vì đầu tư vội. Mấu chốt của chặng này không phải kiếm thêm bao nhiêu, mà giữ lại được bao nhiêu. Hãy đặt ngưỡng chi tiêu trước khi tiền về.",
      tu_tuc: "Có những chặng mà điều bạn chăm chút nhất là những gì mình tạo ra: con cái, học trò, một dự án tâm huyết. Đại vận đi qua cung Tử Tức (cung về con cái và thế hệ sau) thường gắn với chuyện sinh nở, nuôi dạy, hoặc dồn sức cho một công trình riêng. Cung sáng thì con cái hợp tính, việc gieo dễ đâm chồi. Cung có lực cản thì lo toan về con nhiều hơn, cần kiên nhẫn. Hãy dành thời gian thật, không chỉ tiền, cho những gì bạn muốn lớn lên.",
      phu_the: "Có những năm mà mọi quyết định lớn đều phải hỏi thêm một người nữa. Đại vận đi qua cung Phu Thê (cung về bạn đời và hôn nhân) đưa chuyện lứa đôi vào trung tâm. Cung sáng, có **Hồng Loan**, **Thiên Hỷ** thì dễ gặp duyên, cưới hỏi, hoặc hôn nhân thêm khăng khít. Cung có lực cản thì dễ va chạm vì khác nhịp sống, cần học cách nói ra thay vì im lặng. Đây là chặng hợp để chọn người kỹ và chăm mối quan hệ như chăm một khu vườn.",
      huynh_de: "Có giai đoạn mà anh chị em, bạn thân và những người ngang hàng trở thành hậu phương, hoặc thành gánh nặng của bạn. Đại vận đi qua cung Huynh Đệ (cung về anh chị em và những người cùng vai) là chặng các mối quan hệ ngang hàng lên tiếng. Cung sáng thì được người nhà đỡ đần, hợp tác làm ăn cùng anh em suôn sẻ. Cung có lực cản thì dễ vướng chuyện chia phần, cho vay mượn. Hãy giữ tình thân bằng sự rõ ràng: thương nhau vẫn cần nói chuyện tiền bạc cho thẳng thắn."
    },

    theoDiem: {
      cao: "Chặng này đi qua cung có nhiều cát tinh, như một đoạn đường bằng phẳng: nên dồn sức cho việc lớn, vì công bỏ ra dễ thấy kết quả.",
      vua: "Chặng này cát hung đan xen, chỗ dày chỗ mỏng: vẫn đi được tốt, miễn là bạn chọn đúng việc để dồn sức và không ôm quá nhiều cùng lúc.",
      thap: "Chặng này có lực cản rõ, giống một đoạn đường lắm đá: hợp để rèn tay nghề, củng cố nền móng hơn là mở rộng nhanh; điểm thấp chỉ là chỗ cần cẩn trọng hơn, không phải điều xấu."
    },

    dinhCao: "Nhiều người nghĩ đỉnh cao là một năm rực rỡ, một lần thăng chức hay một khoản tiền lớn. Trong Tử Vi, đỉnh cao thường là cả một chặng đại vận: cung mà vận đi qua sáng sủa, tam phương có **Hóa Khoa**, **Hóa Quyền**, **Hóa Lộc** hội về, và cung Mệnh gốc đủ sức đón nhận. Nhìn vào bản đồ đại vận của bạn, chặng có điểm cao nhất là nơi công sức dễ thành quả nhất. Tuy vậy, đỉnh cao chỉ thật sự mở ra với người đã chuẩn bị từ chặng trước: nghề đủ vững, sức khỏe đủ bền, quanh mình có người đủ tin. Đừng ngồi chờ đỉnh cao, hãy chuẩn bị cho nó ngay từ chặng bạn đang đi."
  };

  /* ======================================================================
   * LƯU NIÊN — vận từng năm
   * ==================================================================== */
  ND.luuNien = {
    gioiThieu: "Nếu đại vận là mùa, thì **lưu niên** là thời tiết của từng năm trong mùa ấy. Mỗi năm, Tử Vi an thêm một lớp sao lưu theo can chi của năm đó (Lưu Thái Tuế, Lưu Lộc Tồn, Lưu Hóa Kỵ…) chồng lên lá số gốc, đồng thời xác định **tiểu hạn**, tức cung mà năm đó bạn “đứng”. Đọc một năm là đọc ba lớp cùng lúc: cung tiểu hạn với tam phương của nó, đại vận đang đi, và các sao lưu ghé qua. Vì vậy, năm thuận trong chặng khó vẫn có chỗ mở; năm khó trong chặng thuận vẫn cần giữ.",

    theoCung: {
      menh: "Năm tiểu hạn rơi vào cung Mệnh là năm bạn được soi rõ nhất: thay đổi đến từ bên trong nhiều hơn từ bên ngoài. Có thể bạn đổi cách nhìn về công việc, về một mối quan hệ, hoặc tự đặt cho mình một mục tiêu mới. Cung Mệnh sáng thì đây là năm dễ khẳng định bản thân. Gặp sát tinh lưu thì dễ nóng vội, va chạm vì cái tôi. Hãy dùng năm này để quyết những việc thuộc về chính bạn.",
      phu_mau: "Năm tiểu hạn đến cung Phụ Mẫu thường kéo theo chuyện của bề trên: cha mẹ cần bạn hơn, cấp trên thay đổi, hoặc giấy tờ, hợp đồng, thi cử cần lo. Cung sáng thì được nâng đỡ, hồ sơ thuận, học hành có kết quả. Cung có lực cản thì dễ bất đồng với người lớn, hoặc phải để ý sức khỏe cha mẹ. Năm này hợp để học thêm, hoàn thiện giấy tờ, và về thăm nhà nhiều hơn một chút.",
      phuc_duc: "Năm tiểu hạn rơi vào cung Phúc Đức là năm đời sống bên trong lên tiếng. Bạn có thể bỗng muốn đọc nhiều hơn, tìm về họ hàng, hoặc nghĩ về ý nghĩa của những gì mình đang làm. Cung sáng thì tâm an, dễ gặp may bất ngờ. Cung mỏng thì dễ lo nghĩ, ngủ không sâu, buồn không rõ lý do. Hãy cho mình những khoảng lặng, giữ nếp giỗ chạp trong nhà và giúp người khi có thể.",
      dien_trach: "Năm tiểu hạn đến cung Điền Trạch thường xoay quanh chuyện nhà cửa: dọn nhà, sửa nhà, mua bán đất, hoặc thay đổi người sống cùng. Cung sáng, có **Lộc Tồn** hay **Hóa Lộc** lưu thì thuận để mua tài sản hay chốt chỗ ở. Cung có lực cản thì hay phát sinh chi phí sửa chữa, tranh chấp nhỏ về ranh giới, giấy tờ. Hãy kiểm tra pháp lý kỹ trước khi xuống tiền, và để dành một khoản cho việc không lường trước.",
      quan_loc: "Năm tiểu hạn rơi vào cung Quan Lộc là năm công việc chiếm sân khấu chính. Có thể bạn được giao vai mới, đổi bộ phận, hoặc đứng trước một lựa chọn nghề. Cung sáng, gặp **Hóa Quyền** hay **Hóa Khoa** lưu thì dễ được ghi nhận, thăng tiến. Cung nhiều sát tinh thì việc dồn dập, áp lực cao, dễ va chạm với cấp trên. Hãy làm chắc từng việc và ghi lại thành quả, để có chỗ nói chuyện khi cần.",
      no_boc: "Năm tiểu hạn đến cung Nô Bộc là năm của các mối quan hệ: bạn cũ quay lại, đồng nghiệp mới xuất hiện, đội nhóm thay đổi. Cung sáng thì có người giúp đúng lúc, dễ mở rộng mạng lưới. Cung có lực cản thì dễ bị lợi dụng lòng tốt, mất tiền vì cho vay, hoặc vướng chuyện thị phi. Hãy chọn người để tin, biết nói “không” đúng lúc, và giữ mọi thỏa thuận tiền bạc trên giấy.",
      thien_di: "Năm tiểu hạn rơi vào cung Thiên Di thường là năm di chuyển: đi công tác nhiều, chuyển chỗ ở, hoặc ra ngoài gặp gỡ nhiều người lạ. Cung sáng, gặp **Thiên Mã** lưu thì đi xa có lợi, dễ gặp quý nhân ngoài đường. Cung có lực cản thì đi lại mệt, cần cẩn thận khi lái xe và khi ký kết ở nơi xa. Hãy chuẩn bị kỹ trước mỗi chuyến đi và tận dụng những cuộc gặp mới.",
      tat_ach: "Năm tiểu hạn đến cung Tật Ách là năm cơ thể đòi được lắng nghe. Không nhất thiết là có bệnh, nhưng sức bền dễ giảm, chỗ yếu cũ dễ trở lại nếu bạn làm quá sức. Cung sáng thì hồi phục nhanh, hợp để bắt đầu thói quen tốt. Cung nhiều sát tinh thì nên giảm nhịp, tránh lao lực và để ý va chạm nhỏ. Hãy khám sức khỏe định kỳ trong năm này, đừng đợi có triệu chứng.",
      tai_bach: "Năm tiểu hạn rơi vào cung Tài Bạch là năm tiền bạc lên tiếng: thu chi biến động, có cơ hội kiếm thêm hoặc có khoản chi lớn khó tránh. Cung sáng, có **Lộc Tồn** hay **Hóa Lộc** lưu thì nguồn thu mở rộng, dễ có khoản thưởng. Cung có lực cản hoặc gặp **Hóa Kỵ** lưu thì dễ hao vì quyết định vội. Hãy lập ngân sách ngay từ đầu năm và tránh dồn hết vốn vào một chỗ.",
      tu_tuc: "Năm tiểu hạn đến cung Tử Tức thường gắn với con cái hoặc những thứ bạn đang vun trồng: tin vui sinh nở, con vào lớp mới, một dự án riêng đến lúc ra mắt. Cung sáng thì việc gieo dễ đâm chồi, con cái ngoan, học trò tiến bộ. Cung có lực cản thì lo toan về con nhiều hơn, cần kiên nhẫn. Hãy chăm những gì bạn muốn lớn lên bằng sự có mặt thật sự.",
      phu_the: "Năm tiểu hạn rơi vào cung Phu Thê là năm chuyện lứa đôi đứng giữa. Người độc thân dễ gặp duyên, người có đôi dễ bàn chuyện cưới hỏi hoặc một thay đổi lớn cùng nhau. Cung sáng, gặp **Hồng Loan**, **Thiên Hỷ** lưu thì thuận việc vui. Cung có lực cản thì dễ hiểu lầm, lệch nhịp sống, giận nhau vì chuyện nhỏ. Hãy nói ra điều mình cần, thay vì chờ người kia tự hiểu.",
      huynh_de: "Năm tiểu hạn đến cung Huynh Đệ thường kéo anh chị em, bạn thân và người ngang hàng vào câu chuyện của bạn. Có thể là một dịp đoàn tụ, một lời rủ làm ăn, hoặc người nhà cần bạn giúp. Cung sáng thì hợp tác thuận, được đỡ đần. Cung có lực cản thì dễ vướng chuyện tiền bạc, chia phần, hoặc giận nhau vì cả nể. Hãy giúp trong khả năng và nói rõ ràng ngay từ đầu."
    },

    tamTai: "**Tam tai** là ba năm liền nhau mà dân gian xem là dễ gặp trục trặc, tính theo nhóm tuổi: tuổi Thân, Tý, Thìn gặp các năm Dần, Mão, Thìn; tuổi Tỵ, Dậu, Sửu gặp Hợi, Tý, Sửu; tuổi Dần, Ngọ, Tuất gặp Thân, Dậu, Tuất; tuổi Hợi, Mão, Mùi gặp Tỵ, Ngọ, Mùi. Trong cách đọc của Tử Vi, tam tai chỉ là một lớp nhắc nhở cộng thêm, không quyết định cả năm; cung tiểu hạn và sao lưu mới là phần chính. Năm tam tai, hãy làm chậm những việc lớn, kiểm tra kỹ hợp đồng, xe cộ, sức khỏe, và giữ một khoản dự phòng. Cẩn trọng, chứ không phải sợ hãi.",

    phamThaiTue: "Năm có địa chi trùng với chi năm sinh của bạn, quen gọi là **năm tuổi**, được xem là năm **phạm Thái Tuế**: sao Thái Tuế của năm đóng đúng vào chi tuổi của bạn, như có người đứng sát vai nhìn bạn làm việc. Năm này mọi việc dễ bị soi kỹ hơn, lời nói dễ thành chuyện, và bạn cũng dễ bị đẩy vào vai phải quyết. Điều đó không có nghĩa là năm xấu. Hãy làm việc minh bạch, giữ lời nói chừng mực, tránh kiện tụng hay tranh chấp không cần thiết, và tận dụng sự chú ý để làm những việc chính đáng.",

    xungThaiTue: "Năm có địa chi đối xung với chi tuổi của bạn (như tuổi Tý gặp năm Ngọ, tuổi Mão gặp năm Dậu) gọi là năm **xung Thái Tuế**. Hình ảnh dễ hiểu là hai dòng nước chảy ngược chiều gặp nhau ở một khúc sông: chuyển động mạnh, dễ xáo trộn. Năm này hay có thay đổi chỗ ở, chỗ làm, hoặc những bất đồng bất ngờ với người khác nhịp. Tuy vậy, thay đổi không xấu nếu bạn là người chủ động. Hãy cân nhắc kỹ các quyết định lớn, tránh đối đầu trực diện, và trên những chặng đi xa thì chậm lại một nhịp.",

    theoDiem: {
      cao: "Năm nay nghiêng về thuận: sao lưu tốt hội về cung tiểu hạn, hợp để khởi việc, nhận vai mới hoặc chốt những kế hoạch đã chuẩn bị lâu.",
      vua: "Năm nay cát hung cân nhau: không có cơn gió lớn đẩy sau lưng, nên hợp làm chắc từng việc, giữ nhịp đều hơn là cố bứt phá.",
      thap: "Năm nay có lực cản: nên giữ hơn là mở, làm chậm những việc lớn, chăm sức khỏe và giữ dự phòng tài chính; năm chậm vẫn là năm tích lũy."
    },

    namToi: "Năm {nam}, tiểu hạn của bạn đi vào cung {cung}. Hãy coi đây là một lời nhắc sớm để chuẩn bị, không phải một lời phán. Những gì bạn làm trong mấy tháng cuối năm nay, như trả bớt nợ, chốt kế hoạch học hay sắp xếp lại lịch làm việc, sẽ quyết định năm tới bắt đầu nhẹ hay nặng. Nếu năm tới thuận, sự chuẩn bị giúp bạn đón cơ hội kịp lúc. Nếu năm tới có lực cản, nó cho bạn sẵn một chỗ lùi. Người đi xa thường xếp hành lý từ tối hôm trước."
  };

  /* ======================================================================
   * NGUYỆT HẠN — mười hai tháng
   * ==================================================================== */
  ND.thang = {
    gioiThieu: "Trong mỗi năm, Tử Vi còn chia nhỏ thành **nguyệt hạn**: mỗi tháng âm lịch ứng với một cung, khởi từ tháng Giêng rồi đi thuận qua mười hai cung. Điểm của từng tháng được phối từ sao lưu tại cung đó, nền của cung gốc và nhịp chung của cả năm. Bảng nhiệt dưới đây giống dự báo thời tiết theo tháng: tháng nắng hợp ra khơi, tháng gió hợp ngồi vá lưới. Đừng dùng nó để ngồi chờ ngày đẹp, hãy dùng nó để xếp lịch cho khéo.",
    theoDiem: {
      cao: [
        "Tháng thuận: hợp khởi sự, gặp người quan trọng và chốt những việc đã chuẩn bị.",
        "Tháng có gió xuôi: đề xuất, phỏng vấn, ra mắt sản phẩm đều dễ được đón nhận.",
        "Tháng sáng: sức đang lên, nên tranh thủ làm phần việc khó nhất của năm."
      ],
      vua: [
        "Tháng bình thường: giữ nhịp đều, xử lý việc tồn đọng, không cần ép mình bứt phá.",
        "Tháng cân bằng: hợp rà soát kế hoạch, học thêm và chăm các mối quan hệ.",
        "Tháng êm: làm chắc việc đang có, để dành sức cho tháng thuận phía sau."
      ],
      thap: [
        "Tháng có lực cản: nên giữ hơn mở, tránh ký kết vội và những khoản chi lớn.",
        "Tháng cần chậm lại: để ý sức khỏe, giấc ngủ, đi lại cẩn thận hơn thường lệ.",
        "Tháng dễ va đập: bớt tranh cãi, nghĩ kỹ trước khi nói, coi đây là tháng sửa sang."
      ]
    }
  };

  /* ======================================================================
   * VIỆC LỚN THEO NĂM — dùng cho ma trận "năm nên cưới, nên mua, nên đổi việc"
   * ==================================================================== */
  ND.viecNam = {
    cuoi: {
      ten: "Cưới hỏi",
      tieuChi: "Năm thuận cưới hỏi là năm tiểu hạn đi qua cung Phu Thê đang sáng, hoặc tam phương tiểu hạn gặp **Hồng Loan**, **Thiên Hỷ**, **Đào Hoa** lưu, và điểm năm không thấp.",
      hop: "Năm này hợp để tính chuyện cưới hỏi, ra mắt gia đình hoặc cùng nhau đưa ra một cam kết lâu dài.",
      chua: "Năm này chưa phải lúc vội cưới; hợp để tìm hiểu nhau kỹ hơn, chuẩn bị tài chính và cho tình cảm thêm thời gian chín."
    },
    mua_nha: {
      ten: "Mua nhà đất",
      tieuChi: "Năm thuận mua nhà đất là năm tiểu hạn chạm cung Điền Trạch hoặc Tài Bạch đang sáng, có **Lộc Tồn**, **Hóa Lộc** lưu hội về, và cung tiểu hạn không vướng **Hóa Kỵ** lưu.",
      hop: "Năm này hợp để mua nhà, mua đất hoặc chốt một chỗ ở lâu dài, miễn là pháp lý rõ ràng và khoản vay vừa sức.",
      chua: "Năm này nên giữ tiền hơn là xuống tiền lớn cho nhà đất; hợp để tích lũy, tìm hiểu thị trường và chuẩn bị hồ sơ."
    },
    doi_viec: {
      ten: "Đổi việc",
      tieuChi: "Năm thuận đổi việc là năm tiểu hạn đi qua cung Quan Lộc, Thiên Di hoặc Mệnh có **Thiên Mã**, **Hóa Quyền**, **Hóa Khoa** lưu, và điểm năm từ nghiêng thuận trở lên.",
      hop: "Năm này hợp để đổi việc, nhận vai mới hoặc chuyển ngành, vì cơ hội thường đến cùng người sẵn lòng mở cửa cho bạn.",
      chua: "Năm này nên ở lại làm chắc vị trí hiện tại; nếu buộc phải đổi, hãy có việc mới trong tay rồi mới rời việc cũ."
    },
    mo_rong: {
      ten: "Mở rộng làm ăn",
      tieuChi: "Năm thuận mở rộng làm ăn là năm cung Quan Lộc và Tài Bạch cùng sáng trong tam phương tiểu hạn, có Lộc, Quyền lưu và ít sát tinh lưu như **Kình Dương**, **Đà La**, **Hóa Kỵ**.",
      hop: "Năm này hợp để mở thêm điểm bán, tuyển thêm người hoặc tung sản phẩm mới, với điều kiện dòng tiền đã chuẩn bị đủ.",
      chua: "Năm này nên củng cố hơn là mở rộng: cắt chi phí thừa, giữ khách cũ và chuẩn bị nguồn lực cho năm thuận phía sau."
    }
  };

  /* ======================================================================
   * CÂN LƯỢNG — 51 bậc, từ 2 lượng 1 chỉ (21) đến 7 lượng 1 chỉ (71)
   * Lời tự viết theo cách hiểu hiện đại: cân nhẹ = nền ban đầu mỏng, đi bằng sức mình;
   * cân nặng = nền dày, đi kèm trách nhiệm. Đọc như một sắc thái, không phải lời phán.
   * moTa theo đúng định dạng engine (tuvi.js): chẵn lượng thì không ghi "0 chỉ".
   * ==================================================================== */
  function bac(tong, nhan, y) {
    var luong = Math.floor(tong / 10), chi = tong % 10;
    return { tong: tong, moTa: luong + " lượng" + (chi ? " " + chi + " chỉ" : ""), nhan: nhan, y: y };
  }

  ND.canLuong = [
    bac(21, "Hạt giống tự nảy mầm", "Đây là mức nhẹ nhất trên thước cân lượng. Hình ảnh gần nhất là hạt giống rơi vào đất cứng: không ai tưới sẵn, nhưng hễ nảy mầm thì rễ bám rất sâu. Bạn có xu hướng phải tự lo từ sớm, ít được đỡ đần. Đổi lại, những gì bạn có đều do chính tay mình làm ra, nên khó ai lấy đi được."),
    bac(22, "Hành trang mỏng, bước chắc", "Mức cân nhẹ, gợi một người lên đường khi hành trang còn mỏng. Những năm đầu dễ thiếu điều kiện, phải học bằng cách va chạm. Tuy vậy, chính vì không có gì để dựa, bạn sớm biết nhìn người, biết giữ sức. Nửa sau cuộc đời thường dễ thở hơn nửa đầu, nếu bạn giữ được thói quen tích góp."),
    bac(23, "Tự rèn từ sớm", "Cân nhẹ cho thấy cái nền ban đầu không dày, nhưng không có nghĩa là đường đời ngắn. Bạn hợp với những việc cần kiên nhẫn và tay nghề, nơi công sức được cộng dồn qua năm tháng. Điều cần giữ là đừng so mình với người xuất phát sớm hơn; nhịp của bạn là nhịp chậm mà chắc."),
    bac(24, "Cây mọc khe đá", "Như cây mọc ở khe đá, bạn lớn lên trong điều kiện không mấy rộng rãi, nên thân không to nhưng dai. Bạn dễ có những năm phải xoay xở nhiều việc cùng lúc. Điểm sáng là khả năng thích nghi: đổi nơi ở, đổi nghề, bạn đều đứng vững. Hãy chọn một mảnh đất đủ lâu để rễ kịp lan rộng."),
    bac(25, "Hai bàn tay làm vốn", "Mức cân này nói về người mà vốn liếng chính là hai bàn tay và cái đầu. Ít được thừa hưởng, bạn có xu hướng tự học, tự làm, tự sửa sai. Tuy vậy, tự lập quá lâu dễ thành ngại nhờ ai. Bạn sẽ đi nhanh hơn nhiều khi chịu mở lời xin giúp đúng người, đúng lúc."),
    bac(26, "Nền mỏng, chí dày", "Nền xuất phát còn mỏng, nhưng ý chí thường dày hơn người. Bạn có xu hướng gặp vài khúc quanh sớm, như đổi trường, đổi nơi ở hay phải đi làm sớm. Những khúc quanh ấy để lại cho bạn sự lì đòn đáng quý. Điều cần là biến sự lì ấy thành kỷ luật, đừng để nó hóa cứng nhắc."),
    bac(27, "Ngọn đèn nhỏ giữ lửa", "Hình ảnh của mức cân này là một ngọn đèn nhỏ: không sáng chói, nhưng cháy bền nếu được che gió. Bạn hợp với đời sống có nhịp, có thói quen tốt, có vài người tin cậy. Khi cố gồng quá sức, bạn dễ hụt hơi. Hãy giữ lửa đều tay hơn là đốt thật mạnh một lần."),
    bac(28, "Đường dài, sức bền", "Mức cân này cho thấy đường đời không có lối tắt, nhưng có sức bền để đi xa. Bạn thường thành công muộn hơn bạn bè cùng lứa, đổi lại thành quả lâu tan. Mặt trái là dễ nản giữa chặng khi chưa thấy kết quả. Hãy chia mục tiêu lớn thành từng cột mốc nhỏ để luôn có lý do đi tiếp."),
    bac(29, "Tích tiểu thành đại", "Bạn thuộc kiểu người gom từng chút một: từng đồng tiết kiệm, từng kỹ năng nhỏ, từng mối quen biết. Mỗi thứ riêng lẻ không lớn, nhưng gộp lại thành cái kho đáng kể sau vài chục năm. Điều cần giữ là đừng vì nóng ruột mà dốc hết vào một lần đánh cược. Kiên nhẫn chính là lộc của bạn."),
    bac(30, "Bước qua vùng nhẹ", "Ba lượng là mốc mà thước cân bắt đầu nghiêng khỏi vùng nhẹ. Những năm đầu vẫn cần tự lực nhiều, nhưng bạn đã có thêm vài chỗ dựa: một người thầy, một người bạn, một nghề vững. Từ khoảng giữa đời, mọi việc có xu hướng dễ chịu hơn. Hãy giữ những mối quan hệ đã cùng bạn đi qua quãng khó."),
    bac(31, "Khéo xoay trong khuôn hẹp", "Ở mức cân này, bạn có tài xoay xở trong khuôn khổ hẹp: ngân sách ít vẫn làm được việc, thời gian gấp vẫn kịp hạn. Đây là năng lực được rèn từ hoàn cảnh hơn là trời cho sẵn. Tuy vậy, quen xoay xở dễ khiến bạn ngại lên kế hoạch dài. Hãy dành một phần sức cho những việc năm năm sau mới thấy quả."),
    bac(32, "Ruộng nhỏ, mùa đều", "Như một thửa ruộng nhỏ được chăm đều, đời bạn ít khi được mùa lớn nhưng cũng hiếm khi mất trắng. Bạn hợp với nguồn thu ổn định, công việc có quy trình rõ. Mặt trái là đôi khi quá an phận, bỏ lỡ cơ hội vì ngại thử. Thỉnh thoảng hãy cho mình gieo thêm một luống mới."),
    bac(33, "Tự gây dựng cơ đồ", "Mức cân này nói về người tự gây dựng: cái gì có trong tay cũng mang dấu vân tay của chính mình. Bạn thường đi lên từng nấc, chậm nhưng ít trượt. Điều đáng quý là bạn hiểu giá trị của đồng tiền và công sức. Điều cần giữ là đừng khắt khe với bản thân đến mức quên nghỉ ngơi, quên hưởng thành quả."),
    bac(34, "Gió ngược thành buồm", "Có những người càng gặp gió ngược càng biết cách căng buồm. Ở mức cân này, khó khăn thường đến sớm và thành bài học sớm. Bạn có xu hướng mạnh lên sau mỗi lần vấp. Tuy vậy, đừng mặc định đời phải khó mới có ý nghĩa. Khi gió xuôi, hãy cho phép mình đi nhanh mà không áy náy."),
    bac(35, "Nửa sau rộng mở", "Ba lượng rưỡi là mức cân thường gắn với hình ảnh nửa đời đầu nhiều việc phải gồng hơn nửa đời sau. Những năm trẻ dồn sức học nghề, gây dựng; từ trung niên trở đi, công sức ấy bắt đầu trả lãi đều đặn. Hãy nhìn quãng khó như thời gian ủ men, không phải thời gian mất."),
    bac(36, "Đủ ăn, đủ để", "Mức cân này nằm gần giữa thước: không dư dả nổi bật, nhưng hiếm khi thiếu thốn kéo dài. Bạn có xu hướng sống vừa phải, biết điểm dừng trong chi tiêu. Điểm sáng là sự bình ổn; mặt trái là đôi khi thiếu động lực bứt lên. Hãy đặt cho mình một mục tiêu đủ xa để mỗi năm còn có cớ cố gắng."),
    bac(37, "Thuyền vững giữa dòng", "Hình ảnh của mức cân này là con thuyền đã ra giữa dòng, không còn sợ sóng ven bờ. Bạn có đủ nền để tự đứng, đủ quan hệ để khi cần có người chìa tay. Đời có thăng trầm, nhưng ít khi chòng chành quá mức. Điều cần là chọn hướng cho rõ, vì thuyền vững mà không có hướng thì chỉ trôi."),
    bac(38, "Cân bằng, biết giữ", "Ba lượng tám chỉ là mức cân cân bằng: có làm có hưởng, có vấp có đứng dậy. Bạn thường giỏi giữ những gì đã có hơn là liều tìm cái mới, và đó là điểm mạnh trong những năm biến động. Tuy vậy, đừng giữ chặt cả những thứ đã không còn hợp, từ một công việc đến một thói quen."),
    bac(39, "Mạch nước ngầm", "Như một mạch nước ngầm chảy đều, phúc của bạn không ồn ào nhưng ít khi cạn. Bạn hay gặp người giúp vào lúc không ngờ, thường vì trước đó bạn đã đối tốt với ai đó. Hãy giữ thói quen tử tế ấy. Mặt trái là bạn dễ ngại nói ra mong muốn của mình, khiến người khác không biết để giúp."),
    bac(40, "Nền đất đã nén", "Bốn lượng là mốc mà nền đất đời bạn đã được nén chặt: đủ để xây một ngôi nhà vững, chưa phải tòa cao ốc. Bạn có xu hướng ổn định sớm hơn mức trung bình, có nghề, có chỗ dựa. Điều cần giữ là đừng để sự ổn định thành ngại thay đổi. Một nền tốt chỉ có giá khi có người xây lên."),
    bac(41, "Có người đỡ lưng", "Ở mức cân này, bạn thường gặp người nâng đỡ ở những khúc quan trọng: người giới thiệu việc, người cho mượn vốn, người chỉ đường. Đó là lộc, nhưng cũng là món nợ ân tình cần nhớ. Hãy trả lại bằng cách đỡ lưng người đi sau. Mặt trái là dễ trông chờ người khác khi lẽ ra nên tự quyết."),
    bac(42, "Vững vàng, ít chao", "Bốn lượng hai chỉ là mức cân của người ít chao đảo: khi mọi người hoảng, bạn thường vẫn giữ được nhịp. Bạn hợp với vai giữ ổn định cho một tập thể, một gia đình. Tuy vậy, sự điềm tĩnh dễ bị hiểu thành lạnh lùng. Thỉnh thoảng hãy cho người thân thấy bạn cũng lo, cũng mệt."),
    bac(43, "Cửa mở vừa tầm", "Mức cân này cho thấy cơ hội đến với bạn vừa tầm: không lớn đến choáng ngợp, không nhỏ đến mức bỏ qua. Bạn có xu hướng chọn việc vừa sức, nên ít đổ vỡ lớn. Điều cần giữ là thỉnh thoảng nhận một việc hơi quá tầm, vì đó là cách cái tầm của bạn lớn thêm."),
    bac(44, "Nhà có kho, có vườn", "Hình ảnh của mức cân này là ngôi nhà có kho chứa và mảnh vườn: có cái để dành, có cái đang lớn. Bạn thường cân được giữa tiêu và tích. Đời sống vật chất có xu hướng đủ đầy từ trung niên. Điều cần giữ là đừng để chuyện tiền bạc chiếm hết những cuộc trò chuyện trong nhà."),
    bac(45, "Bước vào vùng dày", "Bốn lượng rưỡi là lúc thước cân nghiêng hẳn về vùng dày. Bạn có xu hướng được hưởng một phần cái nền của gia đình hoặc của thời cuộc, đi lên đỡ vất vả hơn nhiều người. Tuy vậy, nền tốt không thay được công sức. Hãy coi những gì có sẵn là bệ phóng, không phải chỗ ngồi nghỉ."),
    bac(46, "Có lộc ăn nói", "Ở mức cân này, bạn có lộc ăn nói: dễ thuyết phục, dễ được tin, dễ kết nối. Nhiều cơ hội đến từ chính lời giới thiệu của bạn hoặc về bạn. Mặt trái của lộc ăn nói là dễ hứa nhiều hơn làm. Hãy giữ chữ tín như giữ vốn, vì với bạn, uy tín là tài sản lớn nhất."),
    bac(47, "Tay giữ, tay trao", "Bốn lượng bảy chỉ gợi hình ảnh một người vừa giữ được của, vừa biết trao đi đúng lúc. Bạn có xu hướng làm ăn có lãi, chi tiêu có tính toán, và hay giúp người thân. Điều cần để ý là ranh giới: giúp nhiều quá sẽ thành gánh. Hãy giúp khi mình còn dư, không phải khi mình đang cần."),
    bac(48, "Bếp lửa ấm nhà", "Mức cân này mang hình ảnh bếp lửa giữa nhà: nơi mọi người tụ về, nơi giữ hơi ấm cho cả gia đình. Bạn thường là người lo toan, nối các thành viên lại với nhau. Phúc của bạn nằm nhiều ở gia đạo. Tuy vậy, đừng quên chừa cho mình một góc riêng; bếp lửa cũng cần được thêm củi."),
    bac(49, "Đường rộng, xe vững", "Bốn lượng chín chỉ cho thấy con đường trước mặt khá rộng và chiếc xe của bạn đủ vững. Bạn có thể đi nhanh mà ít xóc nảy, nếu biết chọn tuyến. Điều cần giữ là đừng vì đường rộng mà chủ quan. Những cú trượt lớn nhất thường xảy ra trên đoạn đường tưởng là dễ nhất."),
    bac(50, "Cán cân nghiêng phúc", "Năm lượng là mốc tròn, thường được xem là cân dày: nền phúc tốt, đời ít thiếu thốn lâu dài. Bạn có xu hướng được tin giao việc lớn từ khá sớm. Tuy vậy, cân dày cũng đồng nghĩa với kỳ vọng dày, từ gia đình lẫn từ chính mình. Hãy học cách từ chối để giữ sức cho những việc thật đáng."),
    bac(51, "Gánh được việc lớn", "Ở mức cân này, bạn có xu hướng gánh được những việc người khác ngại: điều hành, chịu trách nhiệm, đứng mũi chịu sào. Sức gánh ấy đến từ cái nền vững cả về tinh thần lẫn điều kiện. Mặt trái là dễ ôm đồm. Hãy chia việc cho người khác, vì người gánh giỏi nhất cũng cần đổi vai."),
    bac(52, "Cây lớn, bóng rộng", "Năm lượng hai chỉ gợi hình ảnh một cây lớn có bóng mát rộng: nhiều người tìm đến nghỉ chân. Bạn có khả năng che chở, nâng đỡ người khác, và thường được nhớ ơn. Điều cần để ý là cây lớn cũng hút nhiều nước; hãy chăm nguồn sức của mình trước khi tỏa bóng cho người."),
    bac(53, "Có nền, có hướng", "Mức cân này cho thấy bạn vừa có nền vừa có hướng: biết mình muốn gì và có điều kiện để theo đuổi. Đây là thế thuận không phải ai cũng có. Tuy vậy, thế thuận dễ khiến người ta thiếu kiên nhẫn với người chậm hơn. Hãy dùng lợi thế của mình để mở đường, không phải để đứng trên người khác."),
    bac(54, "Kho đầy, cửa mở", "Năm lượng bốn chỉ mang hình ảnh một cái kho đầy với cánh cửa mở: có của và biết dùng của. Bạn có xu hướng tích lũy tốt, đầu tư có tầm nhìn. Mặt trái là đôi khi phóng tay quá mức vì nghĩ còn nhiều. Hãy giữ một phần trong kho không đụng tới, như mỏ neo cho những năm biến động."),
    bac(55, "Vững như bàn đá", "Năm lượng rưỡi là mức cân rất vững. Bạn có xu hướng giữ được vị trí lâu dài, ít bị cuốn theo biến động bên ngoài, và người quanh bạn coi bạn là chỗ dựa. Tuy vậy, quá vững dễ thành bảo thủ. Hãy giữ một tai mở cho người trẻ, vì cái mới thường đến từ chỗ bạn ít nhìn tới nhất."),
    bac(56, "Rộng đường giao thiệp", "Ở mức cân này, đường giao thiệp của bạn thường rộng: quen nhiều, được mời nhiều, có tiếng nói trong nhiều nhóm. Đây là lộc về người. Mặt trái là thời gian bị chia nhỏ, dễ hời hợt với chính những người thân nhất. Hãy giữ vài buổi tối mỗi tuần chỉ dành cho gia đình."),
    bac(57, "Phúc dày, việc dày", "Năm lượng bảy chỉ là mức cân mà phúc và trách nhiệm đi cùng nhau. Bạn có điều kiện tốt, nhưng cũng thường phải lo cho nhiều người: cha mẹ, anh em, người làm cùng. Điều cần giữ là đừng coi mọi kỳ vọng của người khác là nghĩa vụ của mình. Phúc dày nhất là khi bạn còn đủ sức để vui."),
    bac(58, "Ngọn đèn ở ngã rẽ", "Mức cân này mang hình ảnh ngọn đèn đặt ở ngã rẽ: người đi sau nhìn vào để chọn đường. Bạn có xu hướng trở thành người dẫn dắt, người cố vấn trong lĩnh vực của mình. Tuy vậy, ngọn đèn cũng cần dầu. Hãy dành thời gian học tiếp, vì người dẫn đường không được phép đứng yên."),
    bac(59, "Thuận buồm, cần lái", "Năm lượng chín chỉ cho thấy gió đời bạn thường thuận, nhiều việc đến dễ hơn với người khác. Đó là lợi thế, nhưng cũng là cái bẫy: thuận lâu dễ quên cầm lái. Hãy tự đặt cho mình những thử thách có chủ đích, để khi gió đổi chiều, tay bạn vẫn quen giữ bánh lái."),
    bac(60, "Nền rộng, móng sâu", "Sáu lượng là mốc mà thước cân đã vào vùng rất dày. Nền phúc của bạn có xu hướng rộng và sâu, giúp bạn đứng vững qua nhiều biến cố. Tuy vậy, cân càng nặng thì người cầm cân càng cần tỉnh táo. Hãy dùng sự đủ đầy để làm những việc có ích lâu dài, không chỉ cho riêng mình."),
    bac(61, "Chỗ dựa của nhiều người", "Ở mức cân này, bạn thường là chỗ dựa cho nhiều người: trong nhà, ở nơi làm, cả trong cộng đồng. Bạn có sức và điều kiện để gánh. Mặt trái là ít ai hỏi bạn có mệt không. Hãy tự hỏi mình câu ấy, và tìm cho mình một chỗ dựa ngược lại, dù chỉ là một người bạn."),
    bac(62, "Lộc đến từ uy tín", "Sáu lượng hai chỉ gợi hình ảnh một người mà lộc đến chủ yếu từ uy tín đã gây dựng. Tên bạn có xu hướng được nhắc tới khi người ta cần ai đó đáng tin. Đó là tài sản lớn, nhưng cũng dễ sứt mẻ vì một lần sơ suất. Hãy cẩn trọng với những lời hứa và những cái bắt tay vội."),
    bac(63, "Một gốc, nhiều nhánh", "Mức cân này mang hình ảnh một gốc cây có nhiều nhánh: bạn thường gây dựng được nhiều thứ cùng lúc, từ sự nghiệp, gia đình đến các mối quan hệ. Tuy vậy, nhiều nhánh thì cần gốc khỏe. Hãy coi sức khỏe và sự bình an trong lòng là việc quan trọng nhất, vì mọi nhánh đều hút nhựa từ đó."),
    bac(64, "Đủ đầy, biết chia", "Sáu lượng bốn chỉ là mức cân của sự đủ đầy, và bài học lớn nhất của nó là biết chia. Bạn có xu hướng có nhiều hơn mức mình cần, về tiền, về thời gian hoặc về kinh nghiệm. Khi biết chia đúng chỗ, phúc của bạn dễ nhân lên. Khi giữ khư khư, nó dễ thành gánh nặng."),
    bac(65, "Vào vùng hiếm gặp", "Sáu lượng rưỡi là mức cân ít gặp trên thước. Nền phúc rất dày, cơ hội thường tự tìm đến bạn. Tuy vậy, nhiều cơ hội cũng có nghĩa là nhiều cám dỗ và nhiều lựa chọn khó. Điều quyết định không phải bạn có gì, mà bạn chọn giữ điều gì. Hãy chọn ít mà sâu."),
    bac(66, "Cán cân trĩu lộc", "Ở mức cân này, cán cân trĩu xuống phía lộc: điều kiện tốt, quý nhân nhiều, việc lớn dễ thành hơn. Mặt trái của cân nặng là sự chú ý: bạn dễ bị soi xét, dễ bị kỳ vọng. Hãy sống minh bạch và giữ khiêm tốn, vì người có nhiều thì một chút kiêu cũng dễ bị nhìn thấy."),
    bac(67, "Gánh lớn, vai vững", "Sáu lượng bảy chỉ cho thấy đời có xu hướng trao cho bạn những gánh lớn, và bạn cũng có đôi vai đủ vững. Bạn hợp với vai trò quyết định, điều phối nguồn lực lớn. Điều cần giữ là sự cân bằng giữa việc và người; đừng để thành tích lấn át những bữa cơm gia đình."),
    bac(68, "Mạch phúc chảy xa", "Mức cân này gợi hình ảnh một mạch nước chảy xa, tưới cả những cánh đồng không phải của mình. Phúc của bạn có xu hướng lan sang con cháu, người thân, người làm cùng. Hãy giữ cho mạch nước ấy trong: làm ăn sạch, đối xử tử tế, vì phúc dày nhất là phúc để lại được."),
    bac(69, "Cao mà không chênh vênh", "Sáu lượng chín chỉ là mức cân rất cao. Bạn có xu hướng đứng ở vị trí mà nhiều người mong muốn. Thử thách của bạn không phải là leo lên, mà là đứng cho vững ở trên mà không chênh vênh. Hãy giữ những người bạn từ thuở chưa có gì; họ là thước đo thật nhất của bạn."),
    bac(70, "Gần đỉnh thước cân", "Bảy lượng là mức cân rất hiếm, nằm gần đỉnh thước. Nền phúc dày đến mức nhiều việc đến với bạn như lẽ tự nhiên. Tuy vậy, cân càng nặng thì người cầm cân càng cần khiêm nhường. Hãy coi những gì mình có là thứ được gửi giữ, và dùng nó để mở đường cho người khác."),
    bac(71, "Nặng cân, nhẹ lòng", "Bảy lượng một chỉ là mức cao nhất trên thước, rất hiếm gặp. Theo lệ dân gian, đây là cân của người có nền phúc rất dày. Đọc theo cách hiện đại, đó là lời nhắc rằng bạn có nhiều điều kiện để làm việc lớn. Điều khó nhất với bạn là giữ lòng nhẹ: không kiêu, không ngủ quên trên những gì sẵn có.")
  ];

  /* ======================================================================
   * CẢI MỆNH — màu, hướng, giờ, người hợp, việc giải hạn, tu dưỡng
   * Màu theo hành bản mệnh và hành sinh ra nó (tương sinh); giờ theo địa chi cùng hành.
   * ==================================================================== */
  ND.caiMenh = {
    theoHanh: {
      "Kim": {
        mau: ["trắng", "bạc", "xám nhạt", "vàng đất, nâu nhạt (Thổ sinh Kim)"],
        huong: ["Tây", "Tây Bắc"],
        gio: ["Thân (15h–17h)", "Dậu (17h–19h)"],
        vat: "Đồ kim loại gọn gàng như đồng hồ, khuy cài, chuông gió bằng đồng; một món gốm men vàng đất đặt ở góc phía Tây.",
        doan: "Với người bản mệnh hành Kim, màu trắng, bạc, xám và các tông vàng đất (Thổ sinh Kim) giúp không gian trong trẻo, gọn gàng, hợp với tính thích trật tự của hành này. Hướng Tây, Tây Bắc hợp đặt bàn làm việc hoặc góc đọc sách. Những việc cần quyết đoán, như ký kết hay nói chuyện khó, có thể xếp vào buổi chiều. Tuy vậy, màu và hướng chỉ là lời nhắc nhẹ, như chiếc khuy cài cho áo chỉnh tề; điều làm Kim sáng lên vẫn là lời nói rõ ràng và việc làm có kỷ luật."
      },
      "Mộc": {
        mau: ["xanh lá", "xanh rêu", "đen, xanh thẫm (Thủy sinh Mộc)"],
        huong: ["Đông", "Đông Nam"],
        gio: ["Dần (3h–5h)", "Mão (5h–7h)"],
        vat: "Cây xanh trong nhà, đồ gỗ mộc, sách giấy, tranh rừng núi; một chậu cây nhỏ đặt trên bàn làm việc.",
        doan: "Người bản mệnh hành Mộc hợp màu xanh lá, xanh rêu và các tông đen, xanh thẫm (Thủy sinh Mộc), gợi hình ảnh cây cối đang được tưới. Hướng Đông, Đông Nam là nơi đón nắng sớm, hợp đặt bàn học hay góc làm việc. Sáng sớm thường là quãng đầu óc người Mộc tỉnh nhất, nên dành cho việc cần sáng tạo. Mộc lớn nhờ có chỗ để vươn, vì vậy hãy để không gian sống có cây xanh và khoảng trống. Dẫu vậy, cây cũng cần cắt tỉa: bớt việc thừa cũng là một cách cải mệnh."
      },
      "Thủy": {
        mau: ["đen", "xanh dương đậm", "trắng, bạc (Kim sinh Thủy)"],
        huong: ["Bắc"],
        gio: ["Hợi (21h–23h)", "Tý (23h–1h)"],
        vat: "Bể cá nhỏ, bình nước, đồ thủy tinh trong, tranh sông biển; một vật dụng màu xanh thẫm đặt ở phía Bắc.",
        doan: "Người bản mệnh hành Thủy hợp màu đen, xanh dương đậm và các tông trắng, bạc (Kim sinh Thủy), như mặt hồ sâu phản chiếu bầu trời. Hướng Bắc hợp làm chỗ nghỉ ngơi, góc đọc sách hoặc nơi ngồi suy nghĩ. Thủy linh hoạt, nhạy, nên giờ tối thường là lúc bạn nghĩ sâu nhất; tuy vậy, đừng để thói quen thức khuya bào mòn sức. Nước phải chảy mới trong, nên hãy giữ cho đời sống có chuyển động: đi bộ, đi xa, gặp người mới. Màu sắc chỉ là phần nhỏ của câu chuyện."
      },
      "Hỏa": {
        mau: ["đỏ", "cam", "hồng", "tím", "xanh lá (Mộc sinh Hỏa)"],
        huong: ["Nam"],
        gio: ["Tỵ (9h–11h)", "Ngọ (11h–13h)"],
        vat: "Đèn bàn ánh vàng ấm, nến thơm, tranh tông đỏ cam, đồ gỗ (Mộc sinh Hỏa); giữ góc phía Nam của nhà luôn sáng sủa.",
        doan: "Người bản mệnh hành Hỏa hợp màu đỏ, cam, hồng, tím và các tông xanh lá (Mộc sinh Hỏa), như ngọn lửa được nhóm từ củi khô. Hướng Nam, nơi nhiều ánh sáng, hợp đặt bàn làm việc hoặc phòng khách. Quãng giữa ngày thường là lúc sức của bạn lên cao, hợp cho các cuộc gặp, buổi thuyết trình. Tuy vậy, lửa mạnh cũng dễ cháy lan: Hỏa vượng thì dễ nóng vội, khó ngủ. Hãy thêm vào đời sống những khoảng mát như nước, cây xanh, nhịp thở chậm, để ngọn lửa cháy bền."
      },
      "Thổ": {
        mau: ["vàng", "nâu đất", "be", "đỏ, hồng (Hỏa sinh Thổ)"],
        huong: ["Đông Bắc", "Tây Nam", "khu giữa nhà"],
        gio: ["Thìn (7h–9h)", "Mùi (13h–15h)", "Tuất (19h–21h)", "Sửu (1h–3h)"],
        vat: "Đồ gốm sứ, bình đất nung, đá tự nhiên, tấm thảm màu nâu đất ở phòng khách.",
        doan: "Người bản mệnh hành Thổ hợp màu vàng, nâu đất, be và các tông đỏ, hồng (Hỏa sinh Thổ), gợi một nền đất ấm được nắng sưởi. Hướng Đông Bắc, Tây Nam và khu giữa nhà hợp làm nơi sinh hoạt chung. Thổ là hành của sự vững chãi, nên bạn hợp với nhịp sống đều, giờ giấc ổn định. Tuy vậy, đất để yên lâu dễ khô cứng; thỉnh thoảng hãy xới lại bằng một thói quen mới, một chuyến đi, một kỹ năng mới. Đồ gốm, đá tự nhiên trong nhà là lời nhắc về cái gốc vững ấy."
      }
    },

    nguoiHop: "Không ai đi đường dài một mình mà vẫn vững. Theo ngũ hành, người hợp với bạn thường là người có bản mệnh **sinh** cho hành của bạn (Thổ sinh Kim, Kim sinh Thủy, Thủy sinh Mộc, Mộc sinh Hỏa, Hỏa sinh Thổ), hoặc cùng hành để bình hòa; bản mệnh của bạn thuộc hành {hanhMenh}, nên hãy để ý những người mang hành sinh ra nó. Theo địa chi, các tuổi **tam hợp** (Thân Tý Thìn, Dần Ngọ Tuất, Tỵ Dậu Sửu, Hợi Mão Mùi) thường dễ cùng nhịp. Trong lá số, cung Nô Bộc và cung Huynh Đệ sáng ở đâu thì nhóm người ấy dễ giúp bạn. Tuy vậy, hợp tuổi chỉ là một lớp; hợp giá trị sống mới giữ người ở lại lâu. Hãy tìm người bù vào chỗ mỏng của bạn, không phải người giống hệt mình.",

    giaiHan: [
      "Khám sức khỏe tổng quát mỗi năm, nhất là năm tiểu hạn rơi vào cung Tật Ách hoặc năm có điểm thấp.",
      "Lập quỹ dự phòng đủ ba đến sáu tháng chi tiêu trước những năm có lực cản.",
      "Đọc kỹ, và nhờ người có chuyên môn xem lại hợp đồng, giấy tờ nhà đất trước khi ký.",
      "Dồn việc quan trọng vào tháng thuận; hoãn khoản đầu tư lớn hay khoản vay mới trong tháng có điểm thấp.",
      "Lái xe chậm, đội mũ bảo hiểm, kiểm tra xe trước chuyến đi xa, nhất là năm tam tai hay xung Thái Tuế.",
      "Làm một việc tốt đều đặn và cụ thể: hiến máu, dạy miễn phí, góp sức cho một quỹ cộng đồng.",
      "Hàn gắn một mối quan hệ đang căng bằng một cuộc gọi, một lời xin lỗi hoặc một bữa cơm.",
      "Dọn nhà, bỏ bớt đồ không dùng, sửa những thứ hỏng; không gian gọn giúp đầu óc nhẹ.",
      "Học thêm một kỹ năng trong năm có lực cản, để khi vận mở bạn có sẵn đồ nghề.",
      "Giữ nhịp ngủ và vận động đều đặn; năm khó luôn dễ chịu hơn với người có sức khỏe nền tốt."
    ],

    tuDuong: {
      "Kim": "Kim mạnh ở sự quyết đoán và nguyên tắc, nhưng kim loại cứng quá thì dễ gãy. Tu dưỡng với người hành Kim là học cách mềm mà không yếu: nghe hết rồi mới kết luận, nói thẳng nhưng chọn lời, giữ nguyên tắc nhưng chừa chỗ cho ngoại lệ có lý. Hãy tập thói quen hít thở sâu trước khi trả lời trong lúc nóng. Kim được mài thành gương nhờ thời gian và sự kiên nhẫn; người hành Kim cũng vậy, càng va chạm có ý thức càng sáng.",
      "Mộc": "Mộc là hành của sự lớn lên, lòng nhân hậu và lý tưởng. Mặt trái của Mộc là dễ vươn ra quá nhiều hướng, ôm nhiều kế hoạch mà ít cái tới nơi. Tu dưỡng với người hành Mộc là học cách cắt tỉa: chọn ít việc, theo tới cùng, và chấp nhận rằng không phải ai cũng cần mình giúp. Hãy nuôi thói quen đọc sâu, viết nhật ký, đi bộ giữa cây xanh. Một cái cây vững không nhờ nhiều cành, mà nhờ rễ bám sâu.",
      "Thủy": "Thủy linh hoạt, thông minh, giỏi thích nghi, nhưng nước không có bờ thì dễ tràn, dễ đục. Tu dưỡng với người hành Thủy là tự đắp cho mình những bờ đê: thời gian biểu, lời hứa giữ đúng, giới hạn rõ ràng trong các mối quan hệ. Hãy để ý những lúc bạn chiều theo mọi người đến mức lạc mất hướng của mình. Ngồi yên mười phút mỗi ngày, bơi lội hay đi bộ chậm đều giúp nước lắng trong trở lại.",
      "Hỏa": "Hỏa nhiệt thành, nhanh nhạy, dễ truyền cảm hứng, nhưng lửa bùng nhanh thì cũng dễ tàn nhanh. Tu dưỡng với người hành Hỏa là học cách giữ lửa đều: không hứa trong lúc hào hứng, không quyết trong lúc giận, và biết nghỉ trước khi kiệt sức. Hãy dành thời gian cho những việc làm dịu như chăm cây, nghe nhạc nhẹ, đi bộ buổi tối. Ngọn lửa đẹp nhất là ngọn lửa sưởi ấm được người khác mà không làm bỏng ai.",
      "Thổ": "Thổ vững vàng, đáng tin, bao dung, nhưng đất dày quá dễ thành ì, ngại thay đổi và hay ôm lo lắng trong lòng. Tu dưỡng với người hành Thổ là học cách xới đất: thử một điều mới mỗi năm, nói ra nỗi lo thay vì giữ kín, và bớt gánh hộ người khác những việc họ tự làm được. Hãy giữ bữa ăn đúng giờ, nhai chậm, ăn vừa đủ. Đất màu mỡ nhất là đất được cày xới đều đặn, không phải đất để yên lâu năm."
    }
  };

  /* ======================================================================
   * LỜI KẾT
   * ==================================================================== */
  ND.loiKet = {
    khongQuyet: "Một lá số có thể cho bạn thấy địa hình, nhưng không thể bước thay bạn. Nó cho biết chặng nào đường êm, chặng nào lắm đá, cung nào dày, cung nào mỏng; nó không quyết bạn chọn ai để thương, theo nghề nào, hay khi ngã thì có đứng dậy hay không. Hai người sinh cùng giờ vẫn có thể sống hai cuộc đời rất khác, vì họ lớn lên ở hai nơi, gặp hai nhóm người, và đưa ra hàng nghìn lựa chọn nhỏ không giống nhau. Người xưa vẫn nói đức năng thắng số, và câu ấy đến nay vẫn đúng. Hãy đọc mọi điều trong bài như xu hướng, không phải chuyện chắc chắn. Chỗ sáng là để bạn dùng, chỗ mỏng là để bạn giữ. Còn người cầm lái, từ đầu đến cuối, vẫn là bạn.",
    camTay: "Nếu chỉ được mang theo một trang, đây là những điều đáng giữ nhất từ lá số của {ten}."
  };
})(typeof window !== "undefined" ? window : globalThis);
