/* Thiên Bàn — câu mở bài và câu khép cho 81 mục (ND-MO)
 * ND.moBai[ma]        : 3–4 phương án mở đầu (35–70 chữ). Mở bằng một cảnh đời / quan sát gần gũi,
 *                       chưa nêu tên sao của lá số, rồi dẫn vào chủ đề mục (STYLE §2a).
 *                       Bộ dựng bài chọn một phương án theo hạt giống (băm lá số).
 * ND.ketMuc[ma]       : 2–3 câu khép (15–35 chữ): một hình ảnh hoặc một lời khuyên ngắn (STYLE §2f).
 * ND.tieuDeTomTat[ma] : mẫu câu tóm tắt có token ({cung} {chi} {sao} {cuc} {napAm} {hanhMenh} {hanhCuc} {nam} {tuoi}).
 * Token {ten} chỉ đặt giữa câu (không đứng đầu câu), để khi thay bằng "bạn" câu vẫn đúng chính tả.
 * Toàn bộ câu chữ tự viết theo docs/STYLE.md; mã mục theo docs/SPEC.md §7.
 */
(function (g) {
  "use strict";
  var ND = g.ND = g.ND || {};
  var M = ND.moBai = ND.moBai || {};
  var K = ND.ketMuc = ND.ketMuc || {};
  var T = ND.tieuDeTomTat = ND.tieuDeTomTat || {};

  /* ======================================================================
   * I. GỐC RỄ — Bản thể và cốt cách
   * ==================================================================== */

  M.tong_the = [
    "Trước khi đi một con đường lạ, người cẩn thận thường trải tấm bản đồ ra bàn, nhìn toàn cảnh rồi mới dò từng ngã rẽ. Đọc lá số cũng nên bắt đầu như thế: chưa vội hỏi chuyện tiền hay chuyện duyên, hãy xem mười hai cung xếp ra sao, chỗ nào dày, chỗ nào mỏng, rồi mới đi vào chi tiết.",
    "Có người gặp ai lần đầu là để ý đôi mắt, có người lại nhìn dáng đi hay cái bắt tay. Lá số nào cũng có một “gương mặt” như thế, một ấn tượng chung trước khi ta kịp soi từng đường nét. Mục mở đầu này phác lại gương mặt ấy: Mệnh đóng ở đâu, Thân nương vào đâu, và cục số đặt nền cho cả đời ra sao.",
    "Một ngôi nhà có mười hai căn phòng, căn thì rộng và đầy nắng, căn thì hẹp và hơi tối, nhưng tất cả cùng nằm dưới một mái. Lá số Tử Vi được dựng theo đúng hình dung ấy. Trước khi bước vào từng phòng, {ten} nên đứng ở ngõ nhìn cả ngôi nhà một lượt, để biết đâu là gian chính, đâu là chỗ cần thắp thêm đèn.",
    "Nhiều người vừa mở lá số ra là tìm ngay câu trả lời cho nỗi lo đang quẩn quanh trong đầu. Điều đó dễ hiểu, nhưng đọc một cung tách khỏi cả bàn chẳng khác gì nhìn một mảnh ghép rồi đoán cả bức tranh. Vì thế, mục đầu tiên lùi lại một bước, đặt toàn bộ lá số trước mắt bạn như một tấm địa hình."
  ];
  K.tong_the = [
    "Bức tranh tổng thể chỉ là cái khung; các mục sau sẽ tô màu từng góc. Giữ khung ấy trong đầu, bạn sẽ không lạc khi đọc tới những chỗ chi tiết.",
    "Không lá số nào toàn chỗ sáng hay toàn chỗ tối. Biết địa hình của mình trông ra sao là đã đi được nửa đoạn đường.",
    "Hãy coi trang này như tấm bản đồ gấp trong túi áo: khi đọc tới một mục riêng mà thấy rối, cứ mở nó ra nhìn lại toàn cảnh."
  ];
  T.tong_the = "Mệnh có {sao}, cục {cuc}, nạp âm {napAm}: dáng chung của cả lá số trước khi đi vào từng cung.";

  M.chinh_tinh_menh = [
    "Khi bị đẩy vào một tình huống bất ngờ, mỗi người phản ứng một kiểu: người im lặng quan sát, người lên tiếng ngay, người lùi một bước cho an toàn. Phản xạ đầu tiên ấy hiếm khi do ta chọn, nó có sẵn như thói quen của cơ thể. Trong lá số, thứ định hình phản xạ đó là ngôi sao chính đóng ở cung Mệnh.",
    "Bạn bè lâu năm thường tả {ten} bằng vài chữ rất gọn, và lạ là ai nói cũng na ná nhau. Những chữ ấy chạm đúng vào cái lõi ta mang theo từ nhỏ, có thay áo khác nhưng không đổi người. Tử Vi gọi cái lõi đó là chính tinh thủ Mệnh, ngôi sao đứng ở gian giữa của cả lá số.",
    "Có những việc bạn làm mà chẳng cần nghĩ: cách bước vào một nhóm người lạ, cách đối đáp khi bị phê bình, cách tiêu ngày nghỉ đầu tiên sau một đợt bận rộn. Những phản xạ không qua suy tính ấy nói về con người thật rõ hơn mọi lời tự giới thiệu, và chúng được đọc từ chính tinh tọa thủ cung Mệnh.",
    "Mỗi con thuyền có một kiểu thân riêng: thuyền nhẹ lướt nhanh mà dễ chao, thuyền nặng đi chậm mà vững trước sóng. Biết thân thuyền mình thế nào mới biết nên ra vùng nước nào. Chính tinh ở cung Mệnh là cái thân thuyền ấy, thứ định hình cách bạn đi qua mọi chặng đời."
  ];
  K.chinh_tinh_menh = [
    "Phản xạ đầu tiên không cần sửa, chỉ cần biết. Biết rồi, bạn có thêm nửa giây để chọn cách đáp lại thay vì để thói quen chọn hộ.",
    "Ngôi sao thủ Mệnh là thớ gỗ, còn hình hài cuối cùng do cách bạn sống đẽo nên. Cùng một thớ gỗ, người thợ khéo vẫn tạo được nhiều dáng.",
    "Hãy để ý mình trong một tuần tới: những lúc bất ngờ nhất thường là lúc ngôi sao ở cung Mệnh lên tiếng rõ nhất."
  ];
  T.chinh_tinh_menh = "Cung Mệnh an tại {chi} có {sao} tọa thủ: phản xạ đầu tiên và cái lõi tính cách.";

  M.ngoai_hinh = [
    "Có người chưa mở lời đã khiến người khác thấy yên tâm, có người vừa bước vào đã làm căn phòng rộn lên. Thứ tạo nên ấn tượng đó không hẳn là đẹp hay xấu, mà là thần thái: cách đứng, cách nhìn, nhịp nói. Người xưa tin rằng lá số in dấu lên cả những điều ấy, rõ nhất là ở cung Mệnh.",
    "Lật lại ảnh cũ thời đi học, nhiều người bất ngờ khi thấy dáng ngồi, cái nghiêng đầu của mình gần như không đổi sau bao nhiêu năm. Khuôn mặt có thể khác đi, nhưng thần thái thì bền. Tử Vi đọc phần bền bỉ đó qua các sao đóng tại cung Mệnh và những sao hội chiếu về.",
    "Ấn tượng đầu tiên người khác có về {ten} thường hình thành trong vài giây, trước cả khi câu chuyện kịp bắt đầu. Đó là lúc dáng người, ánh mắt và cách giữ khoảng cách lên tiếng thay lời. Mục này không đoán chiều cao hay màu da, mà phác lại cái khí chất mà lá số gợi ra.",
    "Trong một đám đông, có người lẫn vào dễ dàng như giọt nước vào sông, có người đứng ở góc khuất vẫn bị chú ý. Không phải ai cũng chọn được mình thuộc kiểu nào. Lá số không vẽ chân dung như một bức ảnh, nhưng nó gợi được dáng dấp và cái khí người ta cảm thấy khi đứng gần bạn."
  ];
  K.ngoai_hinh = [
    "Thần thái không phải thứ để sửa cho giống ai, mà là thứ để chăm như chăm một mảnh vườn: ngủ đủ, sống vui, tự nó sẽ sáng lên.",
    "Đọc phần này như soi một tấm gương hơi mờ: nó gợi ra dáng nét chung, còn chi tiết thì mỗi người tự vẽ thêm bằng cách mình sống.",
    "Cách bạn đứng và nhìn người khác là lời chào đầu tiên. Khi lời chào ấy thong thả, nhiều cánh cửa tự mở mà chẳng cần gõ."
  ];
  T.ngoai_hinh = "{sao} ở cung Mệnh gợi ra dáng dấp, ánh nhìn và khí chất người khác cảm thấy ở bạn.";

  M.the_manh = [
    "Có những việc người khác phải cố hết sức mới làm được, còn bạn làm xong mà chẳng thấy mệt, thậm chí còn thấy vui. Chính vì dễ quá nên ta hay coi nhẹ nó, nghĩ ai cũng làm được như mình. Thế mạnh cốt lõi thường nấp ở đúng chỗ ấy, và lá số giúp gọi tên nó cho rõ.",
    "Một cái cây đứng vững qua bão không nhờ cành lá sum suê mà nhờ bộ rễ ăn sâu. Con người cũng vậy: điều giúp ta trụ được qua những năm khó thường không phải thứ được khen, mà là một phẩm chất âm thầm bên dưới. Phần này tìm bộ rễ đó trong cung Mệnh và tam phương của bạn.",
    "Hỏi người thân rằng lúc rối ren họ hay tìm đến {ten} để nhờ việc gì, câu trả lời thường rất nhất quán. Người ta không tìm đến ta vì chức danh, mà vì một việc ta làm tốt một cách tự nhiên. Đó là thế mạnh cốt lõi, và Tử Vi đọc nó từ sao thủ Mệnh khi đứng ở thế thuận.",
    "Nhiều người dành cả chục năm vá chỗ yếu, cuối cùng chỉ thành người tạm ổn ở mọi thứ. Trong khi đó, chỉ cần mài thêm cái vốn đã sắc sẵn, họ có thể thành người khó thay thế ở một việc. Muốn mài đúng chỗ, trước hết phải biết lưỡi dao của mình nằm ở đâu trên lá số."
  ];
  K.the_manh = [
    "Thế mạnh không tự sinh lời nếu để yên trong ngăn kéo. Hãy tìm một chỗ trong công việc hay đời sống để nó được dùng mỗi ngày.",
    "Điều bạn làm tốt mà không thấy mệt chính là mạch nước ngầm của mình. Đào đúng chỗ ấy, nước sẽ lên đều.",
    "Đừng đổi thế mạnh lấy lời khen ở một sân chơi khác. Đứng đúng sân của mình, bạn đi xa hơn với ít sức hơn."
  ];
  T.the_manh = "Thế mạnh cốt lõi đọc từ {sao} ở cung Mệnh cùng các cát tinh hội chiếu trong tam phương.";

  M.goc_khuat = [
    "Ai cũng có vài lần phản ứng mà nghĩ lại chỉ muốn rút lời: một câu hơi gắt, một lần im lặng quá lâu, một quyết định vội vì tự ái. Những lúc ấy thường không phải do ta xấu tính, mà do một góc khuất bị chạm đúng chỗ. Lá số chỉ ra góc khuất đó nằm ở đâu để bạn khỏi bị nó bất ngờ.",
    "Mặt trăng bao giờ cũng quay một mặt về phía ta, mặt kia vẫn ở đó dù không ai nhìn thấy. Tính cách con người có phần giống thế. Đọc góc khuất không phải để tự trách, mà để hiểu vì sao có những lúc chính mình làm mình ngạc nhiên, và để biết nên đặt tay vịn ở đâu.",
    "Có những lời góp ý {ten} nghe đi nghe lại từ nhiều người khác nhau, ở nhiều giai đoạn khác nhau. Lúc đầu ta gạt đi, nhưng khi nó lặp lại đủ nhiều thì đáng ngồi xuống xem xét. Thường đó chính là mặt trái của một thế mạnh, và Tử Vi đọc nó cùng lúc với điểm sáng của cung Mệnh.",
    "Ngọn đèn càng sáng thì bóng đổ phía sau càng đậm. Người có cá tính rõ thường mang theo một vùng tối tương xứng, chỉ là họ ít khi để ý. Mục này soi vào vùng ấy một cách thẳng thắn, kèm cách giữ để nó không kéo lùi những gì bạn đang dày công xây."
  ];
  K.goc_khuat = [
    "Góc khuất không biến mất khi ta chối nó, nhưng nhỏ lại rất nhiều khi ta gọi được tên. Biết mình dễ trượt ở đâu là đã có tay vịn.",
    "Mỗi khi thấy mình phản ứng quá tay, hãy tự hỏi: góc nào vừa bị chạm? Câu hỏi đơn giản ấy thường đủ để kéo bạn về.",
    "Mặt trái của một tính cách không phải bản án, chỉ là chỗ cần đặt thêm một lời nhắc nhẹ trước khi mọi chuyện đi quá xa."
  ];
  T.goc_khuat = "Mặt trái của {sao} thủ Mệnh: chỗ dễ trượt khi mệt, khi bị dồn hoặc bị chạm tự ái.";

  M.nang_khieu = [
    "Hồi nhỏ, hầu như ai cũng có một việc làm say mê đến quên ăn: vẽ nguệch ngoạc, tháo lắp đồ chơi, kể chuyện cho cả xóm nghe. Lớn lên, việc ấy thường bị cất đi vì “không ra tiền”. Năng khiếu trời cho hay nằm lặng ở đó chờ được gọi lại, và lá số là một cách để nhớ ra nó.",
    "Có người học một thứ mới chỉ sau vài buổi đã nắm được cái hồn, trong khi bao người khác mất cả năm. Cái nhanh ấy không phải do chăm hơn, mà vì thứ đó hợp với cách bộ óc họ vận hành. Mục này tìm xem bộ óc của {ten} được phú sẵn sự nhạy bén ở vùng nào.",
    "Một hạt giống tốt gieo nhầm đất vẫn nảy mầm, chỉ là còi cọc và chậm lớn. Năng khiếu cũng thế: không được đặt đúng chỗ, nó không mất đi nhưng cũng chẳng thành hình. Đọc năng khiếu trong lá số là đi tìm mảnh đất mà hạt giống của bạn ưa nhất, để công vun trồng không phí.",
    "Đôi khi người khác khen ta về một điều mà chính ta thấy rất bình thường, như cách ta nói chuyện, cách ta sắp xếp đồ đạc hay sự nhạy với con số. Chính cái “bình thường” đó mới là manh mối. Phần này ghép những manh mối ấy với các sao ở cung Mệnh để gọi tên năng khiếu của bạn."
  ];
  K.nang_khieu = [
    "Năng khiếu là hạt giống, chưa phải cái cây. Mỗi tuần dành cho nó một ít thời gian, vài năm sau bạn sẽ ngạc nhiên vì bóng mát của nó.",
    "Đừng đợi lúc rảnh mới chạm lại vào thứ mình giỏi tự nhiên. Lúc rảnh hiếm khi đến, nhưng mười lăm phút mỗi ngày thì luôn có.",
    "Có khi năng khiếu không cần thành nghề, chỉ cần có chỗ thở. Một sở thích được nuôi đều đặn cũng đủ giữ cho lòng mình sáng."
  ];
  T.nang_khieu = "{sao} thủ Mệnh cùng văn tinh, cát tinh quanh đó cho thấy vùng năng khiếu bẩm sinh và cách nuôi nó.";

  M.chi_huong = [
    "Có những đêm nằm nghĩ lại một ngày, ta chợt thấy mình bận từ sáng tới tối mà chẳng làm được điều gì thật sự muốn. Không phải vì lười, mà vì những điều “nên làm” đã che khuất điều “muốn làm”. Lá số không quyết thay bạn, nhưng nó gợi ra hướng mà lòng mình vốn nghiêng về.",
    "Hỏi một người rằng họ muốn gì, câu trả lời đầu tiên thường là thứ xã hội mong họ muốn: nhà, xe, chức vụ. Hỏi thêm một lần nữa, chậm hơn, mới chạm tới điều thật. Chí hướng nằm ở lớp trả lời thứ hai ấy, và Tử Vi đọc nó qua tính chất của sao thủ Mệnh.",
    "Chiếc la bàn không chỉ đường đi, nó chỉ hướng bắc; còn đường thì tùy người cầm. Chí hướng trong lá số cũng giống chiếc kim ấy: nó không bảo {ten} phải làm nghề gì, nhưng cho biết khi đi về phía nào thì lòng thấy yên, đi về phía nào thì thấy trống.",
    "Nhiều người đạt được đúng thứ mình đặt làm mục tiêu, rồi ngạc nhiên vì không thấy vui như tưởng. Đó thường là dấu hiệu mục tiêu ấy không khớp với điều mình thật sự cần. Phần này giúp bạn phân biệt giữa thứ mình muốn có và con người mình muốn trở thành."
  ];
  K.chi_huong = [
    "Điều bạn thật sự muốn hiếm khi ồn ào. Nó thường là một tiếng nói nhỏ, cần chút yên lặng mỗi ngày mới nghe ra.",
    "Đi đúng hướng mà chậm vẫn hơn chạy thật nhanh về một nơi vốn không phải của mình.",
    "Thử viết ra ba điều bạn muốn còn giữ được khi về già. Danh sách ngắn ấy thường thật hơn mọi kế hoạch năm năm."
  ];
  T.chi_huong = "Chí hướng đọc từ {sao} tại cung Mệnh và vị trí cung Thân: điều lòng bạn vốn nghiêng về.";

  M.menh_cuc = [
    "Một hạt giống tốt cần đúng loại đất: gieo hạt ưa ẩm vào cát khô thì cây khó lớn, dù hạt chẳng có lỗi gì. Trong Tử Vi, bản mệnh giống hạt giống, còn cục là thứ đất nuôi nó. Hai hành ấy gặp nhau thế nào sẽ cho biết sức lực của bạn được nâng đỡ hay phải tự gồng.",
    "Có người làm gì cũng như có gió thuận sau lưng, có người phải chèo ngược dòng mới đi được cùng quãng đường. Không ai hoàn toàn chọn được dòng nước của mình. Quan hệ sinh, khắc hay bình hòa giữa hành của bản mệnh và hành của cục chính là cách Tử Vi đọc dòng nước ấy.",
    "Ngọn lửa cần củi, nhưng củi ướt hay củi khô thì cháy rất khác nhau. Mỗi lá số có một ngọn lửa gốc là bản mệnh, và một loại củi đi kèm là cục. Biết hai thứ này sinh nhau, khắc nhau hay đứng ngang nhau giúp {ten} hiểu vì sao có việc làm hoài không mệt, có việc lại hao sức lạ thường.",
    "Thợ xây giỏi bao giờ cũng xem nền đất trước khi tính chuyện nhà mấy tầng. Đọc lá số cũng vậy: trước khi bàn chuyện sao tốt sao xấu, nên nhìn cái nền mà mọi thứ đặt lên. Mệnh và cục là hai lớp của cái nền ấy, một lớp nói về chất người, một lớp nói về nhịp đời."
  ];
  K.menh_cuc = [
    "Mệnh và cục không quyết định thắng thua, chỉ cho biết bạn đạp xe xuôi dốc hay lên dốc. Lên dốc thì cần số nhẹ và hơi thở đều.",
    "Nền đất nào cũng xây được nhà, chỉ khác cách làm móng. Hiểu nền của mình là để làm móng cho đúng.",
    "Khi hai hành nâng nhau, hãy biết ơn và đừng phung phí; khi chúng ghìm nhau, hãy kiên nhẫn và đi từng bước chắc."
  ];
  T.menh_cuc = "Bản mệnh {napAm} hành {hanhMenh} gặp {cuc} hành {hanhCuc}: cái nền mà cả lá số đặt lên.";

  M.cung_than = [
    "Tuổi hai mươi, người ta thường sống theo bản năng; qua tuổi ba mươi lăm, bốn mươi, nhiều người bỗng thấy mình dồn sức vào một mảng đời rất rõ, như công việc, gia đình hay tiền bạc. Sự chuyển trọng tâm ấy không ngẫu nhiên. Tử Vi gọi nơi sức sống dồn về ở nửa sau là cung Thân.",
    "Cung Mệnh như cái tên cha mẹ đặt khi ta chào đời, còn cung Thân giống cái tên mà cuộc đời gọi ta sau khi đã đi qua nhiều chuyện. Hai tên có thể trùng nhau, có thể khác nhau rất xa. Phần này xem cái tên thứ hai của {ten} được viết ở cung nào.",
    "Có người trẻ thì mải chơi, lớn lên lại thành người lo toan nhất nhà; có người thuở nhỏ chăm chỉ, về sau lại chỉ muốn sống chậm. Những khúc rẽ như vậy thường đã được báo trước bằng vị trí của cung Thân, nơi lá số đặt gánh nặng và cũng là chỗ để dồn sức cho nửa đời sau.",
    "Một con sông ở thượng nguồn chảy theo địa thế núi, nhưng về hạ lưu lại bị kéo theo hướng của đồng bằng. Đời người cũng có khúc chuyển như thế. Cung Mệnh cho biết dòng nước khởi đầu ra sao, còn cung Thân cho biết về sau nó dồn về đâu và bồi đắp cho vùng đất nào."
  ];
  K.cung_than = [
    "Cung Thân là nơi bạn sẽ tự nguyện bỏ nhiều công sức nhất. Hãy đầu tư vào đó sớm, để đến lúc cần đã có sẵn gốc.",
    "Nửa đời sau không biến bạn thành người khác, chỉ là một bạn đã biết mình muốn giữ gì. Cung Thân gợi ra điều ấy từ trước.",
    "Biết trọng tâm của nửa đời sau nằm đâu, bạn sẽ bớt hoảng khi thấy mình thay đổi, vì đó là đoạn đường đã được vẽ sẵn."
  ];
  T.cung_than = "Thân cư {cung} tại {chi}, có {sao}: nơi sức sống dồn về ở nửa đời sau.";

  M.menh_chu = [
    "Trong mỗi gia đình thường có một người giữ lửa và một người giữ nếp: một người làm cho mọi thứ chuyển động, người kia giữ cho mọi thứ không lệch. Lá số cũng có hai vai như thế, gọi là Mệnh chủ và Thân chủ, được định theo năm sinh chứ không theo vị trí sao trên bàn.",
    "Có những bài học {ten} cứ gặp lại dưới nhiều hình dạng: đổi chỗ làm vẫn gặp kiểu sếp ấy, đổi người thương vẫn vấp kiểu cãi vã ấy. Người xưa cho rằng mỗi người mang theo một cung gốc vào đời, nơi duyên và nợ dồn về. Họ gọi đó là cung Lai nhân.",
    "Nếu cung Mệnh là ngôi nhà, thì Mệnh chủ giống người chủ nhà, Thân chủ là người quản gia, còn cung Lai nhân là cánh cổng ta bước qua lần đầu. Ba lớp này ít khi được nhắc tới, nhưng đọc kỹ sẽ thấy chúng giải thích nhiều điều mà các sao lớn còn bỏ ngỏ.",
    "Có khi ta tự hỏi vì sao một mảng đời nào đó, như cha mẹ, tiền bạc hay bạn bè, lại chiếm nhiều tâm sức của mình đến thế. Tử Vi có một cách trả lời khá thú vị: tìm xem cung nào mang thiên can trùng với can năm sinh. Phần này đọc cung ấy cùng hai ngôi sao chủ của đời bạn."
  ];
  K.menh_chu = [
    "Mệnh chủ nhắc bạn về ngọn lửa, Thân chủ nhắc về nếp giữ. Ngày nào thấy thiếu một trong hai, hãy chủ động bù vào.",
    "Cung Lai nhân không phải món nợ phải trả cho xong, mà là căn phòng bạn được giao để chăm. Chăm tốt, nó trở thành chỗ dựa.",
    "Ba dấu hiệu nhỏ này như ba chiếc đinh giữ tấm bản đồ trên bàn: không nổi bật, nhưng thiếu chúng thì bản đồ dễ xô lệch."
  ];
  T.menh_chu = "Mệnh chủ, Thân chủ theo chi năm sinh và cung Lai nhân theo can năm: ba lớp nền ít được nhắc tới.";

  M.phuc_duc = [
    "Có những người gặp chuyện khó lúc nào cũng tình cờ có người giúp, đi đâu cũng được đối xử tử tế dù chẳng quen ai. Người xưa không gọi đó là may, mà gọi là có phúc. Trong Tử Vi, cái nền âm thầm ấy được đọc ở cung Phúc Đức, nơi nói về dòng họ, đời sống tinh thần và sự an trong lòng.",
    "Hai người cùng gặp một biến cố, một người mất ngủ cả tháng, người kia vẫn ăn được ngủ được rồi từ từ gỡ. Khác biệt ấy không nằm ở hoàn cảnh mà ở cái nền bên trong. Cung Phúc Đức là chỗ lá số nói về cái nền ấy: sức chịu đựng của tâm, nguồn vui thầm lặng và phần phúc của dòng họ.",
    "Móng nhà nằm dưới đất, không ai đi ngang khen móng đẹp, nhưng chính nó quyết định căn nhà đứng được bao lâu. Nhiều người đọc Tử Vi lâu năm xem cung Phúc Đức trước cả cung Mệnh vì lẽ đó. Phần này mở lớp móng của lá số {ten} ra xem.",
    "Ông bà ta hay nói đời cha ăn mặn, đời con khát nước, ý rằng phúc phận có thể truyền qua các thế hệ. Tin tới đâu thì tùy mỗi người, nhưng khó phủ nhận rằng nếp nhà và tâm tính tổ tiên để lại dấu trên từng người con. Cung Phúc Đức là nơi Tử Vi ghi lại dấu ấy."
  ];
  K.phuc_duc = [
    "Phúc là thứ tiêu được và cũng gửi thêm vào được. Một việc tử tế không cần ai biết là cách gửi chắc nhất.",
    "Khi tâm có nền, sóng gió ngoài kia chỉ làm mặt nước gợn, không làm đục đáy. Hãy giữ cho mình một khoảng lặng mỗi ngày.",
    "Cung Phúc Đức dày thì biết ơn, mỏng thì vun đắp. Cả hai đều bắt đầu từ cách bạn đối xử với người nhà và người yếu thế."
  ];
  T.phuc_duc = "Cung Phúc Đức tại {chi} có {sao}: nền tinh thần, phúc phận dòng họ và sự an trong lòng.";

  M.trang_sinh = [
    "Mọi thứ trên đời đều đi qua những nhịp giống nhau: nảy mầm, lớn lên, chín, rồi lặng xuống để chuẩn bị cho một vòng mới. Người xưa quan sát nhịp ấy trong cây cỏ và đưa vào lá số thành vòng Tràng sinh. Trạng thái của vòng này ở cung Mệnh cho biết năng lượng gốc của bạn đang ở nhịp nào.",
    "Có người sinh ra đã như cây đang độ trổ hoa, sôi nổi và bung tỏa; có người lại như hạt giống còn nằm yên trong đất, chậm mà bền. Không nhịp nào hơn nhịp nào, chỉ là mỗi nhịp có cách sống riêng. Vòng Tràng sinh ở cung Mệnh gợi ra nhịp sống bẩm sinh của {ten}.",
    "Trong một năm có mùa xuân đâm chồi và mùa đông tích lại, người khôn không bắt cây trổ hoa giữa tháng Chạp. Mỗi lá số cũng mang một mùa riêng ở cung Mệnh. Mục này đọc sao thuộc vòng Tràng sinh đóng tại Mệnh để xem bạn mang trong mình khí của mùa nào.",
    "Hai đứa trẻ sinh cùng năm, một đứa lúc nào cũng hối hả muốn lớn, một đứa thong thả như thể còn cả đời phía trước. Người lớn hay so bì, nhưng thật ra mỗi đứa đang sống theo một nhịp riêng. Tử Vi gọi tên nhịp ấy bằng mười hai trạng thái của vòng Tràng sinh, và trạng thái đóng ở cung Mệnh là nhịp gốc của bạn."
  ];
  K.trang_sinh = [
    "Biết nhịp của mình rồi, đừng ép bản thân chạy theo nhịp của người khác. Cây nào cũng ra quả, chỉ là mỗi cây một mùa.",
    "Vòng Tràng sinh nhắc rằng không có gì đứng yên mãi. Lúc đang lên thì giữ sức, lúc đang lặng thì nuôi mầm.",
    "Hãy sống đúng mùa của mình và tin rằng vòng nào rồi cũng quay tới, như xuân vẫn về sau những tháng đông dài."
  ];
  T.trang_sinh = "Sao vòng Tràng sinh đóng tại cung Mệnh: nhịp năng lượng gốc mà bạn mang theo suốt đời.";

  M.tuan_triet = [
    "Có những đoạn đường bạn đi mãi không tới, không phải vì sai hướng mà vì có một thanh chắn vô hình nằm ngang. Rồi một ngày thanh chắn ấy tự nhấc lên, mọi thứ trôi đi nhanh đến lạ. Trong Tử Vi, những thanh chắn như vậy được đánh dấu bằng Tuần và Triệt, hai dấu án ngữ trên các cặp cung kề nhau.",
    "Nhiều người kể rằng tuổi trẻ của họ cứ lận đận ở một mảng nào đó, học hành, tình duyên hay tiền bạc, rồi qua một mốc tuổi thì như được tháo nút. Lá số giải thích hiện tượng này bằng hai dấu chặn đặt lên những cung nhất định. Phần này xem dấu chặn của {ten} rơi vào đâu.",
    "Một tấm màn che bớt nắng gắt thì dễ chịu, nhưng che luôn cả ánh sáng ban mai thì lại phí. Tuần và Triệt trong lá số làm việc y như tấm màn: chặn bớt cái xấu ở chỗ này, nhưng cũng làm chậm cái tốt ở chỗ kia. Biết màn treo ở cung nào, bạn mới biết nên chờ hay nên vén.",
    "Không phải sự trì hoãn nào cũng xấu. Có những việc chậm lại một nhịp lại giúp ta tránh được cú vấp lớn hơn. Tuần và Triệt là hai dấu hiệu lá số dùng để báo chỗ nào sẽ phải đi chậm, và ẩn sau sự chậm ấy là bài học gì dành riêng cho bạn."
  ];
  K.tuan_triet = [
    "Chỗ bị chặn không phải chỗ bị cấm, chỉ là chỗ phải đi đường vòng. Đường vòng thường dạy ta nhiều hơn đường thẳng.",
    "Khi thấy một mảng đời cứ lận đận, đừng vội tự trách. Có thể bạn chỉ đang đi qua đoạn có màn che, và màn rồi sẽ vén.",
    "Tuần, Triệt chặn cả cái tốt lẫn cái xấu, nên chỗ bị chặn cũng là chỗ được che chở theo một cách riêng."
  ];
  T.tuan_triet = "Tuần, Triệt án ngữ trên lá số: mảng đời nào phải đi chậm, mảng nào được che bớt sóng gió.";

  M.can_luong = [
    "Ngày trước, ông bà hay bấm đốt tay tính “số cân” cho đứa cháu mới sinh, rồi gật gù bảo đứa này nặng vía, đứa kia nhẹ vía. Cách tính ấy dựa trên năm, tháng, ngày, giờ sinh và được gọi là cân lượng. Đó là một nét văn hóa xưa, và mục này đọc nó như một lời gợi ý vui về cốt cách.",
    "Có người sinh ra đã gánh được việc nặng mà không than, có người lại hợp với nhiều việc nhỏ hơn là một gánh lớn. Người xưa thử đo sức gánh ấy bằng một chiếc cân tưởng tượng, đặt lên đó bốn mốc thời gian lúc ta chào đời. Kết quả là số lượng, số chỉ của {ten}.",
    "Cân xương tính số là phép xem dân gian, không thuộc phần lõi của Tử Vi, nhưng lại được ưa chuộng vì gọn và dễ nhớ. Nó giống một câu ca dao: không giải thích hết, nhưng chạm đúng một phần sự thật. Mục này đặt cân lượng của bạn lên chiếc thước chung để thấy mình đứng ở đâu.",
    "Trong các buổi trà chiều, người lớn tuổi hay hỏi nhau “số ông mấy lượng?”, rồi cười xòa với những lời bình quen thuộc. Phép cân xương là một mảnh ký ức văn hóa như thế, nhẹ nhàng mà gần gũi. Mục này giữ lại tinh thần ấy, đặt con số của {ten} lên thước cân và đọc nó như một lời gợi ý."
  ];
  K.can_luong = [
    "Cân nặng hay nhẹ chỉ là một nét chấm phá. Sức gánh thật sự được bồi thêm mỗi ngày bằng những việc mình chịu khó làm.",
    "Đọc cân lượng như đọc một câu ca dao cổ: để mỉm cười, để ngẫm, chứ không phải để tự đóng khung mình.",
    "Số lượng, số chỉ là chuyện của ngày sinh; còn sức vóc, nghị lực là chuyện của từng ngày sống."
  ];
  T.can_luong = "Cân lượng tính theo năm, tháng, ngày, giờ sinh: một nét dân gian về cốt cách và sức gánh.";

  M.do_hiem = [
    "Trong một lớp học bốn mươi người, kiểu gì cũng có vài bạn trùng ngày sinh, nhưng gần như không ai trùng cả giờ sinh lẫn từng vị trí sao. Mỗi lá số là một tổ hợp riêng, có nét phổ biến, có nét ít gặp. Phần này đặt lá số của bạn cạnh hàng triệu lá số khác để xem nó hiếm ở chỗ nào.",
    "Người ta thường nghĩ “hiếm” nghĩa là tốt, nhưng trong lá số, hiếm chỉ có nghĩa là ít người đi cùng con đường ấy. Ít người đi thì có cảnh đẹp riêng, nhưng cũng ít người chỉ đường. Mục này cho {ten} thấy nét nào của mình là phổ biến, nét nào thuộc về số ít.",
    "Nếu xếp tất cả những người sinh ra trong sáu mươi năm vào một sân vận động khổng lồ, mỗi người cầm lá số của mình, bạn sẽ đứng ở nhóm nào? Câu hỏi nghe có vẻ vui, nhưng nó giúp nhìn lá số khách quan hơn, bằng con số thay vì bằng cảm giác.",
    "Người sưu tầm tem biết rằng một con tem quý không vì nó đẹp nhất, mà vì ít người có. Lá số cũng có những tổ hợp mà cả một thế hệ chỉ vài phần trăm người mang. Đặt lá số của bạn vào bảng thống kê chung là cách nhìn nó bằng con mắt của người sưu tầm."
  ];
  K.do_hiem = [
    "Hiếm hay phổ biến đều không quyết định giá trị. Nó chỉ cho biết bạn sẽ có nhiều hay ít người cùng cảnh để học hỏi.",
    "Nét ít gặp trong lá số giống một món đồ thủ công: không có hướng dẫn sẵn, nên phải tự mày mò cách dùng cho hợp.",
    "Con số chỉ để tham khảo; điều làm bạn khác biệt thật sự là cách bạn sống với tổ hợp mà mình được trao."
  ];
  T.do_hiem = "Sao thủ Mệnh, cục, cân lượng và cung Thân đặt cạnh thống kê sáu mươi năm: nét nào phổ biến, nét nào hiếm.";

  M.hoa_ky = [
    "Ai cũng có một chuyện mà dù đã cố gác lại, cứ lúc yên tĩnh là nó lại trở về trong đầu: một nỗi lo tiền, một mối quan hệ dang dở, một lời chưa nói. Tử Vi có riêng một ngôi sao để chỉ chỗ vướng ấy, không phải để dọa, mà để biết mình nên dành sự chú tâm vào đâu.",
    "Một sợi chỉ rối trong cuộn len, càng kéo mạnh càng thắt chặt; phải tìm đúng đầu mối rồi gỡ từ từ. Trong lá số, chỗ rối ấy thường được đánh dấu bằng Hóa Kỵ. Biết đầu mối nằm ở cung nào, {ten} sẽ bớt kéo bừa và bắt đầu gỡ đúng chỗ.",
    "Có những chuyện ta để tâm quá nhiều, đến mức vô tình làm nó nặng thêm: lo tiền nên siết đến ngột, sợ mất người nên giữ quá chặt. Nỗi bận lòng ấy không xấu, nó cho thấy ta thật sự quan tâm. Phần này tìm xem trong lá số, nỗi quan tâm dễ hóa thành gánh nặng đang đóng ở cung nào.",
    "Ngay cả trong một khu vườn đẹp cũng có một góc đất hay đọng nước, trồng gì cũng dễ úng. Người làm vườn khôn không bỏ góc ấy, mà đào rãnh, chọn cây chịu ẩm. Hóa Kỵ là góc đất đọng nước của lá số, và mục này chỉ ra nên đào rãnh ở đâu."
  ];
  K.hoa_ky = [
    "Nỗi bận lòng dai dẳng là tín hiệu, không phải bản án. Lắng nghe nó vừa đủ, rồi làm một bước nhỏ, thay vì nghĩ mãi.",
    "Chỗ Hóa Kỵ đóng thường là nơi bạn học được nhiều nhất. Bài học khó thì nhớ lâu, và sau cùng hay thành vốn.",
    "Gỡ rối từ đầu mối, đừng giật cả cuộn. Mỗi tuần gỡ một nút nhỏ, rồi một ngày bạn sẽ thấy sợi chỉ đã thẳng."
  ];
  T.hoa_ky = "Hóa Kỵ đóng tại cung {cung}: mảng đời dễ bận lòng nhất và cách gỡ từ đầu mối.";

  M.ba_manh_ba_giu = [
    "Sau một buổi khám sức khỏe, điều ta muốn nhất không phải tờ giấy dày đặc chỉ số, mà là vài dòng gọn: chỗ nào tốt, chỗ nào cần để ý. Đọc lá số cũng vậy. Sau bao nhiêu sao và cung, mục này gom phần gốc rễ lại thành ba điều đáng dựa vào và ba điều nên giữ gìn.",
    "Người leo núi giỏi không phải người khỏe nhất, mà là người biết rõ trong ba lô mình có gì và thiếu gì. Đi đường dài, biết điểm mạnh để dựa và điểm yếu để phòng quan trọng hơn mọi lời khen. Phần này xếp lại hành trang của {ten} cho gọn trước khi bước sang những phần sau.",
    "Có những lời khuyên ta nghe xong gật gù rồi quên ngay, vì chúng quá chung chung. Lời khuyên dùng được phải gắn với chính mình, ngắn, và đủ cụ thể để nhớ ra khi cần. Mục này rút từ toàn bộ phần gốc rễ ra sáu điều như thế, ba để phát huy và ba để canh chừng."
  ];
  K.ba_manh_ba_giu = [
    "Ba điểm mạnh là đôi chân, ba điểm cần giữ là đôi giày. Muốn đi xa thì cần cả hai.",
    "Hãy chép sáu dòng này vào một chỗ dễ thấy. Mỗi khi đứng trước một quyết định lớn, đọc lại chúng một lần.",
    "Không cần sửa hết chỗ yếu, chỉ cần đừng để nó cầm lái lúc bạn mệt. Phần còn lại, thế mạnh sẽ lo."
  ];
  T.ba_manh_ba_giu = "Gom từ cung Mệnh, cung Thân và Phúc Đức: ba điều để dựa vào, ba điều cần canh chừng.";

  /* ======================================================================
   * II. THÂN THẾ — Sự nghiệp và vị thế
   * ==================================================================== */

  M.quan_loc = [
    "Hỏi một người “bạn làm nghề gì”, ta nhận về một chức danh; hỏi “bạn làm việc thế nào”, ta mới thấy con người thật. Có người cần áp lực mới bật lên, có người cần yên tĩnh mới nghĩ ra. Cung Quan Lộc trả lời câu hỏi thứ hai: không chỉ là nghề gì, mà là cách {ten} mang sức mình vào công việc.",
    "Mỗi sáng thứ Hai, có người thức dậy háo hức, có người kéo chăn thêm năm phút rồi thở dài. Khác biệt ấy hiếm khi nằm ở đồng lương, mà ở chỗ công việc có hợp với cách mình vận hành hay không. Lá số dành riêng một cung để nói về chuyện này, và đó là nơi ta ghé đầu tiên trong phần sự nghiệp.",
    "Một chiếc xe đua chạy trên đường làng thì phí, một chiếc xe tải vào đường đua thì khổ. Không có cỗ máy tốt hay xấu, chỉ có cỗ máy đặt đúng hoặc sai đường. Cung Quan Lộc cho biết cỗ máy làm việc của bạn được làm ra cho loại đường nào, và chịu tải được đến đâu.",
    "Có người đổi ba bốn chỗ làm mà vẫn gặp cùng một kiểu bế tắc, có người ở yên một nơi mà ngày càng lên tay. Điều lặp lại ấy thường không đến từ hoàn cảnh, mà từ cách mình chọn việc và chịu áp lực nghề. Phần này mở cung Quan Lộc của {ten} để xem cái khuôn ấy hình thành từ đâu."
  ];
  K.quan_loc = [
    "Công việc hợp không phải việc không có áp lực, mà là việc có loại áp lực bạn chịu được và còn lớn lên nhờ nó.",
    "Hãy coi cung Quan Lộc như bản mô tả cỗ máy của mình: đọc kỹ trước khi chọn đường, đừng chọn đường rồi mới ép máy.",
    "Nghề nuôi người bền nhất là nghề vừa với nhịp của mình. Tìm đúng nhịp ấy, chức danh thường tự đến sau."
  ];
  T.quan_loc = "Cung Quan Lộc tại {chi} có {sao}: cách bạn làm việc, chịu áp lực nghề và đi lên trên đường công danh.";

  M.tam_hop = [
    "Một cái kiềng đứng vững nhờ ba chân, chỉ cần một chân ngắn là cả kiềng chênh. Đời người đi làm cũng thế: con người mình, công việc mình làm và đồng tiền mình giữ phải đỡ được nhau. Trong Tử Vi, ba chân ấy là cung Mệnh, cung Quan Lộc và cung Tài Bạch, luôn đứng ở ba góc của một tam giác.",
    "Có người tài giỏi mà vẫn túng, có người làm ra tiền mà không thấy vui, có người yêu nghề mà chật vật giữ tiền. Mỗi kiểu lệch ấy cho thấy một góc trong tam giác Mệnh, Quan, Tài đang yếu hơn hai góc kia. Mục này đặt cả ba cung của {ten} cạnh nhau để xem chúng đỡ nhau hay kéo nhau.",
    "Người chơi nhạc thính tai không nghe từng nốt riêng mà nghe hợp âm: ba nốt vang cùng lúc mới cho ra màu. Lá số cũng có những hợp âm như vậy. Đọc cung Quan Lộc mà quên cung Mệnh và cung Tài Bạch thì giống nghe một nốt rồi đoán cả bản nhạc.",
    "Một cửa hàng nhỏ cần ba thứ: người đứng mũi chịu sào, việc để làm và dòng tiền để sống. Thiếu một trong ba, hai thứ còn lại sớm muộn cũng đuối. Trong lá số, bộ ba ấy luôn chiếu vào nhau, nên mục này không đọc riêng cung nào mà đọc cả thế đứng chung của chúng."
  ];
  K.tam_hop = [
    "Khi một góc của tam giác yếu, đừng vội đập đi xây lại; hãy để hai góc khỏe đỡ nó qua những chặng khó.",
    "Con người, công việc và đồng tiền chỉ bền khi cùng đi một hướng. Lệch hướng thì càng cố càng mệt.",
    "Không cung nào đọc riêng một mình. Nhìn cả tam giác, bạn sẽ biết nên tựa vào góc nào khi một chân chùn xuống."
  ];
  T.tam_hop = "Tam hợp Mệnh, Quan Lộc, Tài Bạch cùng cung xung chiếu: thế đứng chung của con người, công việc và đồng tiền.";

  M.nghe_hop = [
    "Có những ngày làm việc đến tối mịt mà về nhà vẫn thấy nhẹ người, có những ngày chỉ ngồi họp hai tiếng đã rã rời. Cái mệt ấy là tín hiệu rất thật: việc nuôi ta khác hẳn việc rút ta. Mục này gom những nhóm nghề mà lá số của {ten} cho thấy có thể làm lâu mà không cạn.",
    "Cây lúa hợp ruộng nước, cây cà phê hợp đất đỏ cao nguyên; đem đổi chỗ cho nhau, cả hai đều còi. Nghề nghiệp cũng có thổ nhưỡng riêng. Không phải nghề nào nhiều tiền nhất hay được khen nhất, mà là nghề nào khiến sức bạn bén rễ và lớn lên theo năm tháng.",
    "Nhiều người chọn nghề theo lời người lớn, theo trào lưu năm ấy, hoặc đơn giản vì trường gần nhà. Mười năm sau, có người thấy mình may mắn, có người thấy mình đang mặc một chiếc áo chật. Mục này không chọn nghề thay bạn, mà gợi ra những vùng việc hợp với chất riêng của bạn.",
    "Khi làm đúng việc, người ta hay quên giờ: ngẩng lên đã thấy trời tối, vậy mà lòng vẫn còn hứng. Trạng thái ấy không đến ngẫu nhiên, nó đến khi việc chạm đúng sở trường. Đây là những nhóm việc dễ đưa bạn vào trạng thái đó nhất, đọc từ cung Quan Lộc và cung Mệnh."
  ];
  K.nghe_hop = [
    "Danh sách nghề hợp là tấm bản đồ, không phải hàng rào. Hãy dùng nó để thử, rồi tin vào cảm giác sau một năm làm thật.",
    "Nghề nuôi được bạn là nghề khiến bạn muốn giỏi hơn mỗi năm, chứ không chỉ muốn được trả nhiều hơn.",
    "Nếu chưa thể đổi nghề, hãy kéo công việc hiện tại nghiêng dần về phía những nhóm việc này, mỗi năm một chút."
  ];
  T.nghe_hop = "Đọc từ {sao} ở cung Quan Lộc và cung Mệnh: những nhóm nghề có thể làm lâu mà không cạn sức.";

  M.nghe_tranh = [
    "Có những việc nhìn từ ngoài thì nhẹ nhàng, lương lại khá, vậy mà làm vài tháng là thấy người cứ héo dần. Không ai bắt nạt, chẳng có biến cố gì, chỉ là mỗi sáng phải gồng lên mới bước được ra khỏi nhà. Mục này gọi tên những nhóm việc dễ rút sức {ten} theo cách âm thầm như vậy.",
    "Bắt cá leo cây thì con cá sẽ tin cả đời rằng mình kém cỏi. Nhiều người tự trách mình lười, mình chưa đủ giỏi, trong khi điều thật sự xảy ra là họ đang làm một việc trái với cách mình được tạo ra. Biết trước nhóm việc trái chất là cách để khỏi tự trách oan.",
    "Một chiếc điện thoại mở quá nhiều ứng dụng chạy ngầm sẽ hết pin rất nhanh, dù ta chẳng dùng gì nhiều. Có những loại việc cũng như ứng dụng chạy ngầm: ăn mòn năng lượng mà không hiện ra thành cái mệt rõ ràng. Phần này chỉ ra những loại việc đó trong lá số của bạn.",
    "Người thợ mộc giỏi đem đi khâu vá vẫn làm được, chỉ là mỗi đường kim đều phải gắng. Làm lâu, cái gắng ấy tích lại thành mỏi mệt, rồi thành chán. Nhiều nhóm việc với {ten} cũng vậy: không quá khó, nhưng ngược thớ. Phần này chỉ ra những việc ngược thớ ấy, để bạn biết khi nào nên giao bớt, khi nào nên tránh."
  ];
  K.nghe_tranh = [
    "Biết việc nào rút sức không có nghĩa là trốn hết. Có lúc vẫn phải làm, nhưng hãy làm có hạn và tự bù sức sau đó.",
    "Khi thấy mình cạn mà không hiểu vì sao, hãy soi lại danh sách này trước khi nghi ngờ năng lực của chính mình.",
    "Đừng để một việc rút sức chiếm quá nửa tuần làm việc. Phần còn lại phải dành cho những thứ nuôi bạn."
  ];
  T.nghe_tranh = "Những nhóm việc trái với chất của {sao}: làm được, nhưng dễ cạn sức nếu kéo dài.";

  M.phong_cach = [
    "Giao cùng một việc cho hai người: một người lập ngay bảng kế hoạch chia từng ngày, người kia ngồi im một lúc rồi bắt tay làm luôn từ chỗ mình thấy rõ nhất. Cả hai đều có thể xong đúng hạn, nhưng đường đi khác hẳn. Mục này nói về đường đi quen thuộc của {ten} khi đứng trước một việc mới.",
    "Có người làm tốt nhất khi một mình với tai nghe và cánh cửa đóng, có người phải có tiếng trao đổi xung quanh mới thấy hứng. Không ai đúng ai sai, chỉ có người đã biết mình và người chưa biết. Phong cách làm việc, đọc từ cung Mệnh và cung Quan Lộc, là thứ đáng biết trước khi chọn chỗ ngồi.",
    "Người đầu bếp lâu năm nhìn cách một người cầm dao là đoán được họ nấu ăn ra sao. Trong công việc cũng vậy: cách ta bắt đầu, cách ta xoay xở khi bị hối, cách ta khép lại một dự án nói lên rất nhiều. Phần này phác lại thói quen làm việc mà lá số của bạn gợi ra.",
    "Khi hạn chót còn ba tuần, có người làm đều mỗi ngày một ít, có người để đến ba ngày cuối mới bùng lên. Ai từng làm nhóm đều biết hai kiểu ấy dễ va nhau thế nào. Biết mình thuộc kiểu nào, và cần gì để làm tốt, giúp bạn bớt giằng co với cả đồng đội lẫn chính mình."
  ];
  K.phong_cach = [
    "Đừng ép mình làm theo cách của người khác chỉ vì cách đó được khen. Hiệu quả thật nằm ở cách hợp với bạn.",
    "Hãy nói rõ cách làm việc của mình với người cùng nhóm. Một câu giải thích sớm đỡ cho mười lần hiểu lầm muộn.",
    "Phong cách là thế mạnh khi bạn chọn được chỗ hợp với nó, và thành điểm yếu khi bạn để nó chọn thay mình."
  ];
  T.phong_cach = "Cung Mệnh có {sao} cùng cung Quan Lộc gợi ra nhịp làm việc, cách xử lý áp lực và cách bạn phối hợp.";

  M.lam_chu = [
    "Trên mạng hay kể chuyện những người bỏ việc văn phòng để mở quán, mở xưởng rồi thành công. Ít ai kể về những người mở rồi đóng, hoặc những người làm thuê cả đời mà vẫn sống đủ đầy, thong dong. Câu hỏi đúng không phải “làm chủ có tốt không”, mà là “làm chủ có hợp với {ten} không”.",
    "Có người chỉ cần một khung rõ ràng là phát huy hết sức, có người nhìn thấy cái khung là muốn phá. Hai kiểu người ấy đều có thể khá giả, đều có thể hạnh phúc, nhưng bằng những con đường rất khác. Lá số không bắt bạn phải đi đường nào, nó chỉ cho biết đường nào ít đá hơn với bạn.",
    "Người làm chủ phải chịu được những đêm trằn trọc vì lương nhân viên, những tháng doanh thu đi xuống mà không ai gánh hộ. Người làm thuê phải chịu được việc có người khác quyết định thay mình. Cái giá của hai bên đều có thật. Mục này xem lá số của bạn trả cái giá nào nhẹ hơn.",
    "Giữa làm thuê và làm chủ còn nhiều chỗ đứng: làm tự do, góp vốn, làm người thứ hai bên cạnh người dẫn đầu. Nhiều người chỉ thấy hai cửa nên chọn nhầm. Phần này đọc lá số để tìm vị trí mà {ten} vừa phát huy được sức mình, vừa ngủ ngon được mỗi đêm."
  ];
  K.lam_chu = [
    "Làm chủ hay làm thuê không đo bằng lòng tự trọng, mà đo bằng việc bạn chịu được loại rủi ro nào trong thời gian dài.",
    "Nếu còn phân vân, hãy thử làm chủ ở quy mô nhỏ trước khi đặt cả gia sản vào. Thực tế sẽ trả lời rõ hơn mọi lá số.",
    "Vị trí tốt nhất là nơi bạn vừa có tiếng nói, vừa không phải gánh thứ rủi ro khiến bạn mất ngủ."
  ];
  T.lam_chu = "Đọc từ {sao} ở cung Mệnh và thế cung Quan Lộc, Tài Bạch: bạn hợp đứng đầu, đứng cạnh hay đi riêng.";

  M.moi_truong = [
    "Cùng một người, ở công ty này thì bị chê là chậm, sang công ty khác lại được khen là chắc tay, cẩn thận. Con người không đổi, chỉ có môi trường đổi. Nhiều khi điều cần xem lại không phải là mình, mà là căn phòng mình đang đứng trong đó, với nhịp độ và những con người ở đó.",
    "Cây xương rồng sống khỏe ở nơi khô cằn, nhưng tưới nước mỗi ngày thì thối rễ; cây dương xỉ thì ngược lại, thiếu ẩm là héo. Chăm đúng cho cây này có khi lại hại cây kia. Mục này tìm kiểu khí hậu làm việc giúp {ten} xanh tốt nhất: nhịp nhanh hay chậm, đông người hay ít người, nhiều luật hay nhiều tự do.",
    "Có những nơi bước vào là thấy thở dễ hơn, có những nơi dù sếp tử tế, lương ổn, vẫn cứ thấy ngột. Cảm giác ấy thường bị bỏ qua vì khó gọi tên. Lá số giúp gọi tên nó: kiểu không khí, kiểu nhịp độ, kiểu con người xung quanh hợp với bạn."
  ];
  K.moi_truong = [
    "Khi chọn chỗ làm, hãy hỏi về nhịp và không khí, chứ đừng chỉ hỏi về lương và chức danh.",
    "Một môi trường hợp không làm bạn giỏi lên ngay, nhưng nó ngừng làm bạn kém đi. Chừng ấy đã là nhiều.",
    "Nếu chưa đổi được chỗ, hãy tự tạo một góc hợp với mình ngay trong chỗ cũ: giờ giấc, bàn làm việc, người để trao đổi."
  ];
  T.moi_truong = "Cung Quan Lộc, Thiên Di và Nô Bộc gợi ra kiểu nơi làm việc, nhịp độ và những con người hợp với bạn.";

  M.no_boc = [
    "Người ta hay nói nghỉ việc thường không phải vì công ty, mà vì một con người cụ thể trong đó. Ngược lại, cũng có người ở lại một nơi bình thường chỉ vì có một người sếp hiểu mình. Quan hệ trong công việc nặng ký hơn ta tưởng, và lá số có hẳn một cung để nói về nó.",
    "Có người đi đâu cũng được đồng nghiệp quý, có người cứ vài năm lại vướng một mối căng thẳng với ai đó trong nhóm. Khi một kiểu chuyện lặp lại ở nhiều nơi, đó thường là dấu hiệu của một khuôn riêng. Cung Nô Bộc (cung về người cùng làm, người dưới quyền và bạn bè xã giao) cho thấy khuôn ấy của {ten}.",
    "Trong một đội bóng, cầu thủ giỏi nhất chưa chắc tỏa sáng nếu không ai chuyền bóng cho mình. Sức của một người đi được bao xa phụ thuộc nhiều vào những người đứng quanh họ. Mục này nhìn vào những người đó: ai nâng bạn, ai cần bạn nâng, và chỗ nào dễ xảy ra va chạm.",
    "Nhờ người khác làm giúp là một kỹ năng, nhận lời nhờ cũng vậy. Có người giao việc rất khéo mà không biết từ chối, có người ôm hết một mình vì ngại phiền ai. Đọc cung Nô Bộc, bạn sẽ thấy rõ hơn mình hay đứng ở phía nào trong những cuộc trao đổi như thế."
  ];
  K.no_boc = [
    "Người quanh ta là đất trồng của sự nghiệp. Chăm đất tốt, cây đi xa; để đất cằn, cây giỏi mấy cũng mệt.",
    "Đừng đợi có chuyện mới tìm hiểu người cùng làm. Một bữa trưa chung đôi khi gỡ được cả tháng hiểu lầm.",
    "Biết ai là người nâng mình, hãy cảm ơn sớm. Biết ai hay va, hãy giữ khoảng cách lịch sự thay vì đối đầu."
  ];
  T.no_boc = "Cung Nô Bộc tại {chi} có {sao}: quan hệ với cấp trên, đồng nghiệp, người dưới và vòng xã giao.";

  M.hoc_van = [
    "Có người học đâu nhớ đó, thi cử thuận lợi, nhưng ra đời lại chật vật; có người đi học lận đận, đi làm mới thấy mình tiến nhanh. Học giỏi trên giấy và học giỏi trong đời là hai việc khác nhau. Mục này xem {ten} nghiêng về kiểu học nào, và bằng cấp nặng ký đến đâu trên đường công danh.",
    "Ngày xưa, người đi thi đỗ đạt là cả làng mở cờ, bởi con đường công danh gần như chỉ có một lối qua cửa trường thi. Ngày nay có nhiều lối hơn, nhưng câu hỏi cũ vẫn còn: nên đầu tư vào học thêm, hay vào trải nghiệm thực tế? Lá số có vài dấu hiệu giúp trả lời câu hỏi ấy.",
    "Có những người ba mươi, bốn mươi tuổi vẫn quay lại giảng đường, học một ngành mới với đôi mắt sáng hơn cả thời hai mươi. Có người lại học tốt nhất qua tay, qua việc, qua người dẫn đường chứ không qua sách. Mục này tìm cách học hợp với bạn, và quãng đời việc học dễ đơm hoa nhất.",
    "Trong một lớp học, có em hiểu bài nhờ nghe giảng, có em phải tự làm lại từng bước mới vỡ ra, có em chỉ nhớ khi được tranh luận. Lớn lên, những kiểu học ấy vẫn theo ta vào công việc. Phần này đọc lá số của {ten} để tìm lối học mà đầu óc bạn mở ra nhanh nhất."
  ];
  K.hoc_van = [
    "Bằng cấp mở cửa, nhưng cách học mới giữ bạn ở lại trong phòng. Hãy đầu tư vào cách học hợp với mình.",
    "Không bao giờ là quá muộn để học một điều mới; chỉ có học sai cách mới khiến ta tưởng mình đã muộn.",
    "Hãy giữ một thói quen học nhỏ mỗi tuần. Đường công danh dài thường được lát bằng những viên gạch như thế."
  ];
  T.hoc_van = "Văn tinh, Khoa tinh quanh cung Mệnh và cung Quan Lộc: cách học hợp với bạn và sức nặng của bằng cấp.";

  M.quy_nhan = [
    "Nhìn lại những bước ngoặt nghề nghiệp, hầu như ai cũng nhớ ra một người: người giới thiệu công việc đầu tiên, người dám giao việc lớn khi chưa ai tin, người chỉ ra lỗi sai đúng lúc. Những người như thế không đến hoàn toàn ngẫu nhiên. Lá số có những ngôi sao đánh dấu nơi họ thường xuất hiện.",
    "Có người cầu cứu ai cũng được giúp, có người ngại mở lời đến mức tự xoay xở tới kiệt sức. Quý nhân không chỉ là người tốt bụng đi ngang, mà còn cần ta biết nhận ra và biết đón. Mục này xem quý nhân của {ten} hay đến từ phía nào, và bạn có đang vô tình khép cửa với họ không.",
    "Một hạt giống bay theo gió có thể rơi xuống đá, cũng có thể được một bàn tay nhặt lên gieo vào đất tốt. Trên đường nghề, bàn tay ấy là quý nhân. Họ có thể là người lớn tuổi, là bạn đồng niên, đôi khi là người kém tuổi mình. Lá số giúp đoán họ thường mang dáng dấp nào.",
    "Có một câu chuyện quen thuộc: một người trẻ làm việc chăm chỉ, ít nói, rồi một ngày được một người lạ trong buổi họp nhớ tên và đề cử. Họ không đi tìm quý nhân; quý nhân nhìn thấy họ. Mục này xem điều gì ở bạn dễ khiến người khác muốn chìa tay, và họ thường xuất hiện ở khúc nào của đường nghề."
  ];
  K.quy_nhan = [
    "Quý nhân hay đến với người biết hỏi và biết cảm ơn. Đừng ngại mở lời khi thật sự cần một bàn tay.",
    "Hôm nay bạn cũng có thể là quý nhân của ai đó. Điều tốt cho đi thường quay về theo những đường không ngờ.",
    "Hãy giữ liên lạc với những người từng giúp mình, không phải vì còn cần họ, mà vì mối tình nghĩa ấy là vốn quý."
  ];
  T.quy_nhan = "Khôi, Việt, Tả Phù, Hữu Bật và các cát tinh quanh cung Quan Lộc: quý nhân thường đến từ đâu.";

  M.thien_di = [
    "Có người ở nhà thì trầm, ra ngoài lại hoạt bát; có người ở chỗ quen thì tự tin, đi xa lại thấy chênh vênh. Cái “mình” khi bước ra khỏi cửa thường khác cái “mình” ngồi trong bếp. Cung Thiên Di (cung về đi xa, ra ngoài xã hội và cách thiên hạ nhìn mình) nói về cái “mình” thứ hai ấy.",
    "Danh tiếng giống như cái bóng: ta không trực tiếp nhìn thấy nó, nhưng ai đi phía sau cũng thấy. Có người bị đồn là khó tính dù rất mềm lòng, có người được tiếng hiền dù khá cứng rắn. Mục này đọc xem người ngoài dễ nhìn {ten} qua lăng kính nào, để bạn biết nên chỉnh ánh sáng ra sao.",
    "Có những người đi xa lập nghiệp mới thành công, ở quê cứ loay hoay mãi. Có người ngược lại, càng gần nhà càng vững, đi xa là gặp trắc trở. Ông bà ta đã để ý chuyện này từ lâu, và trong lá số, cung đối diện với cung Mệnh là nơi gợi lời đáp cho câu hỏi nên đi hay nên ở.",
    "Ai từng đọc lại những lời người khác viết về mình, trong thư giới thiệu hay trong lời chúc, đều có lúc ngạc nhiên: “Mình là như thế à?”. Hình ảnh trong mắt người khác vừa đúng vừa lệch. Phần này soi tấm gương ấy, để bạn hiểu mình được nhìn ra sao khi bước ra ngoài đời."
  ];
  K.thien_di = [
    "Danh tiếng không xây trong một ngày, nhưng có thể sửa từng ngày, bằng những việc nhỏ làm nhất quán.",
    "Đừng quá bận tâm người ngoài nghĩ gì, nhưng hãy biết họ nghĩ gì. Biết để chọn, chứ không phải để chiều.",
    "Nếu cung Thiên Di sáng, hãy mạnh dạn bước ra; nếu còn mỏng, hãy đi xa với một chỗ dựa vững ở nhà."
  ];
  T.thien_di = "Cung Thiên Di tại {chi} có {sao}: hình ảnh bạn khi ra ngoài, chuyện đi xa và tiếng tăm.";

  M.sai_cho = [
    "Tối Chủ nhật nào lòng cũng nặng xuống khi trời sẩm dần, vì biết sáng mai lại phải đi làm. Ban đầu nghĩ là mệt, rồi nghĩ là lười, cuối cùng mới dám thừa nhận: có lẽ mình đang ở sai chỗ. Mục này liệt kê những dấu hiệu sớm, đọc từ chính lá số của {ten}, để khỏi phải đợi tới lúc kiệt sức mới nhận ra.",
    "Một chiếc chìa khóa tốt cắm vào ổ sai thì xoay mãi không mở, và người ta dễ trách chiếc chìa. Nhiều người có tài trách mình kém chỉ vì đứng nhầm cửa. Mỗi lá số có những tín hiệu riêng khi đứng sai chỗ: có người cáu bẳn, có người lặng đi, có người làm nhiều mà vẫn thấy rỗng.",
    "Cơ thể thường biết trước cả đầu óc: những cơn đau đầu chiều thứ Hai, giấc ngủ chập chờn mỗi mùa báo cáo, tiếng thở dài khi mở hộp thư. Ta hay nuốt chúng đi vì nghĩ ai cũng thế. Phần này giúp phân biệt cái mệt bình thường với cái mệt vì lệch chỗ, dựa trên chất riêng của bạn."
  ];
  K.sai_cho = [
    "Một dấu hiệu chưa nói lên gì; ba dấu hiệu kéo dài nửa năm là lời nhắc đã đến lúc xem lại vị trí của mình.",
    "Ở sai chỗ không phải thất bại. Nhận ra sớm và dời đi khéo léo cũng là một kỹ năng nghề nghiệp.",
    "Trước khi rời đi, hãy thử đổi vai ngay trong chỗ cũ. Đôi khi chỉ cần xoay một góc là cánh cửa mở ra."
  ];
  T.sai_cho = "So chất của {sao} thủ Mệnh với cung Quan Lộc: những tín hiệu cho thấy công việc đang lệch khỏi sở trường.";

  M.phat_quan = [
    "Có người hai mươi lăm tuổi đã được giao trọng trách, có người phải ngoài bốn mươi mới thật sự bật lên. Không ai trễ, không ai sớm, mỗi người có một mùa riêng. Biết mùa của mình giúp {ten} không sốt ruột khi người khác chạy trước, cũng không chủ quan khi gió đang thuận.",
    "Người nông dân không gieo hạt giữa mùa khô rồi trách đất xấu. Họ đợi mưa, sửa soạn ruộng từ trước, rồi xuống giống đúng lúc. Công việc cũng có mùa mưa và mùa khô như thế. Mục này đặt các chặng đại vận lên một đường thẳng để thấy khi nào nghề dễ lên tay nhất.",
    "Nhìn lại mười năm qua, nhiều người thấy có một năm mọi thứ bỗng trơn tru: được đề bạt, được mời, được tin. Lúc ấy tưởng là may, nhưng nhìn trên lá số, những năm như thế thường rơi vào các chặng có cát tinh chiếu vào cung Quan Lộc. Phần này tìm các chặng ấy trong đời bạn.",
    "Ai từng chèo thuyền ra biển đều biết: chèo hết sức trên mặt nước phẳng chỉ mỏi tay, nhưng chèo vài nhịp đúng lúc con sóng tới là đi được rất xa. Sự nghiệp cũng có những con sóng như thế. Biết sóng đến khoảng nào, bạn có thể dành sức chuẩn bị thay vì chèo đều mà chẳng tới đâu."
  ];
  K.phat_quan = [
    "Chặng thuận là lúc gặt, chặng chậm là lúc gieo và học. Không chặng nào là chặng bỏ đi.",
    "Khi gió thuận, hãy làm việc lớn; khi gió lặng, hãy mài dao. Người biết nhịp hiếm khi phí sức.",
    "Đừng so mùa của mình với mùa của người khác. Cây nào cũng có lúc trổ hoa, chỉ là khác tháng mà thôi."
  ];
  T.phat_quan = "Các chặng đại vận có cát tinh chiếu vào cung Quan Lộc: khoảng tuổi nghề dễ lên tay nhất.";

  M.viec_nghe = [
    "Đọc xong một bài phân tích dài về sự nghiệp, ta thường gật gù rồi gấp lại, và sáng hôm sau mọi thứ vẫn như cũ. Hiểu thì dễ, đổi thì khó. Vì vậy phần này không nói thêm lý thuyết, mà rút ra ba việc cụ thể {ten} có thể bắt đầu ngay trong tuần này.",
    "Một con thuyền muốn đổi hướng không cần quay ngoắt, chỉ cần bẻ lái vài độ rồi giữ đều. Mười năm sau, vài độ ấy thành một bến bờ khác hẳn. Ba việc dưới đây là vài độ bẻ lái như thế cho công việc của bạn: đủ nhỏ để làm được, đủ đều để tạo khác biệt.",
    "Có người lập kế hoạch nghề nghiệp mười điều, làm được một điều đã bỏ dở. Có người chỉ cam kết một điều nhỏ, làm đều mỗi ngày, ba năm sau đã ở một vị trí khác. Ba việc dưới đây được chọn từ những điểm mạnh nhất và chỗ hở rõ nhất trong phần sự nghiệp của lá số."
  ];
  K.viec_nghe = [
    "Ba việc này không cần làm cùng lúc. Chọn một việc, làm đều ba tháng, rồi mới thêm việc thứ hai.",
    "Hãy viết ba việc vào nơi bạn nhìn thấy mỗi sáng. Điều được nhìn thấy mỗi ngày thì khó bị quên.",
    "Sự nghiệp ít khi đổi nhờ một quyết định lớn, mà nhờ trăm quyết định nhỏ cùng đi một hướng."
  ];
  T.viec_nghe = "Rút từ cung Quan Lộc, tam hợp Mệnh – Quan – Tài và đại vận hiện tại: ba bước cụ thể cho công việc.";

  /* ======================================================================
   * III. TÀI LỘC — Tiền vào, tiền ra
   * ==================================================================== */

  M.tai_bach = [
    "Hai người cùng mức lương, cùng hoàn cảnh, mười năm sau một người đã có nhà, một người vẫn không hiểu tiền đi đâu hết. Khác biệt hiếm khi nằm ở số tiền kiếm được, mà ở cách mỗi người cầm, giữ và tiêu. Cung Tài Bạch (cung về tiền bạc và cách bạn đối xử với nó) là nơi lá số kể lại cách ấy.",
    "Tiền với mỗi người mang một nghĩa: có người coi tiền là sự an toàn, có người coi là tự do, có người coi là thước đo giá trị bản thân. Ý nghĩa ấy chi phối cách ta kiếm và tiêu hơn bất cứ lời khuyên tài chính nào. Mục này đọc xem với {ten}, đồng tiền đang đóng vai gì.",
    "Có người tiền đến như nước chảy đều, có người tiền đến từng đợt lớn rồi khô cả mùa. Không kiểu nào hơn hẳn, nhưng mỗi kiểu cần một cách giữ khác nhau. Trước khi bàn chuyện tiền vào cửa nào, ra cửa nào, ta xem chung dòng tiền của bạn có dáng chảy ra sao.",
    "Chiếc ví của một người nói về họ nhiều hơn họ tưởng: hóa đơn nhét lộn xộn hay xếp ngay ngắn, tiền lẻ để riêng hay trộn lẫn. Cách ta đối xử với những tờ tiền nhỏ thường giống cách ta đối xử với những khoản lớn. Lá số cũng có một tấm gương soi thói quen ấy."
  ];
  K.tai_bach = [
    "Tiền không đổi tính người, nó chỉ phóng to những tính có sẵn. Hiểu mình trước, rồi mới bàn chuyện nhiều hay ít.",
    "Cung Tài Bạch cho thấy địa hình, còn đi đường nào là việc của bạn. Đường gập ghềnh vẫn tới nơi nếu đi chậm và đều.",
    "Mối quan hệ lành mạnh với tiền là khi bạn cầm lái, chứ không phải để con số quyết định tâm trạng của bạn mỗi ngày."
  ];
  T.tai_bach = "Cung Tài Bạch tại {chi} có {sao}: dáng chảy của dòng tiền và cách bạn cầm, giữ, tiêu.";

  M.tien_vao = [
    "Có người kiếm tiền giỏi nhất bằng cái đầu, có người bằng đôi tay, có người bằng các mối quan hệ, có người bằng sự kiên trì ngồi một chỗ thật lâu. Khi đi đúng cửa của mình, tiền đến nhẹ nhàng hơn nhiều. Mục này tìm cánh cửa mà tiền dễ đi vào nhất với {ten}.",
    "Một mảnh vườn có thể sống nhờ cây ăn trái, nhờ rau ngắn ngày, hoặc nhờ cho thuê đất. Chủ vườn khéo nhìn đất, nhìn nước rồi mới quyết trồng gì. Nguồn thu của một người cũng thế: lương cố định, hoa hồng, buôn bán, hay tiền sinh ra từ tài sản. Lá số gợi ý loại cây nào hợp với mảnh đất của bạn.",
    "Nhiều người cố kiếm thêm bằng đúng cách người khác đã thành công, rồi thấy mình vừa mệt vừa không ra tiền. Cửa vào của người này có khi là bức tường với người kia. Phần này đọc từ cung Tài Bạch và các sao lộc để thấy tiền đến với bạn theo đường nào là tự nhiên nhất.",
    "Ở chợ quê, có bà bán hàng chỉ ngồi một chỗ mà khách quen tự tìm đến, có người phải gánh hàng đi khắp các xóm mới bán hết. Cả hai đều nuôi được nhà, nhưng bằng hai cách rất khác. Mục này xem tiền đến với {ten} theo kiểu ngồi một chỗ chờ khách quen, hay theo kiểu phải đi tìm."
  ];
  K.tien_vao = [
    "Hãy đặt nhiều sức nhất vào cửa tiền tự nhiên của mình, rồi mới mở thêm những cửa phụ.",
    "Cửa tiền hợp là cửa bạn có thể đi qua mỗi ngày mà không thấy mình đang phải gồng lên.",
    "Nếu tiền chưa vào, hãy hỏi mình có đang gõ nhầm cửa không, trước khi tự hỏi mình có đủ giỏi không."
  ];
  T.tien_vao = "Cung Tài Bạch có {sao} cùng các sao lộc trong tam phương: những cánh cửa tiền dễ đi vào nhất.";

  M.tien_ra = [
    "Cuối tháng mở sao kê, nhiều người giật mình vì những khoản nhỏ: vài ly cà phê, vài món đồ đặt vội lúc khuya, vài lần mời bạn. Tiền ít khi đi bằng cửa chính, nó hay lách qua khe cửa sổ. Mục này tìm những khe cửa mà tiền của {ten} hay lọt ra.",
    "Có người tiêu tiền khi vui, có người tiêu khi buồn, có người tiêu vì ngại từ chối. Đằng sau mỗi khoản chi không cần thiết thường là một cảm xúc chưa được gọi tên. Lá số không đọc hóa đơn, nhưng cho thấy cảm xúc nào dễ biến thành khoản chi nhất với bạn.",
    "Một cái chum đầy nước mà có vết nứt nhỏ ở đáy thì đổ thêm bao nhiêu cũng cạn. Nhiều người dồn sức kiếm thêm mà không vá vết nứt, nên cứ chạy mãi. Phần này soi xem cái chum của bạn nứt ở đâu: chi cho gia đình, cho thể diện, cho sức khỏe, hay cho những lần làm liều.",
    "Có những khoản chi ta chẳng hề tiếc: bữa cơm mời cha mẹ, cuốn sách hay, khóa học bổ ích. Có những khoản chi xong lại thấy hụt hẫng. Tiền rời đi không đáng sợ; đáng tiếc là khi nó rời đi mà chẳng để lại gì. Phần này tách hai loại chi ấy trong thói quen của bạn."
  ];
  K.tien_ra = [
    "Biết tiền đi đâu là một nửa của việc giữ tiền. Nửa còn lại là đặt một cái van trước cửa ra quen thuộc nhất.",
    "Không cần cắt hết những khoản chi theo cảm xúc, chỉ cần đặt cho chúng một hạn mức rõ ràng mỗi tháng.",
    "Vá vết nứt trước khi đổ thêm nước. Một đồng giữ được đôi khi quý hơn hai đồng kiếm thêm."
  ];
  T.tien_ra = "Sát tinh, hao tinh quanh cung Tài Bạch và cung Mệnh có {sao}: những cửa tiền hay lọt ra.";

  M.loc = [
    "Có những người làm gì cũng có chút lộc kèm theo: đi làm được thưởng, đi chơi trúng quà, buôn bán gặp khách quen hào phóng. Người ngoài gọi là số hưởng, nhưng nhìn kỹ, lộc thường đến ở những mảng đời nhất định. Trong Tử Vi, hai ngôi sao chuyên đánh dấu những mảng ấy là Lộc Tồn và Hóa Lộc.",
    "Nước luôn chảy về chỗ trũng, và lộc trong đời cũng có chỗ trũng của nó. Có người lộc đọng ở công việc, có người ở nhà đất, có người ở các mối quan hệ. Biết lộc đọng ở đâu, {ten} sẽ biết nên đặt cái thùng hứng ở chỗ nào thay vì chạy khắp nơi tìm nước.",
    "Ông bà ta phân biệt hai thứ lộc: lộc giữ được như ruộng vườn, và lộc lướt qua như cơn mưa rào. Hai thứ lộc ấy cũng có mặt trong lá số, ứng với hai ngôi sao rất khác tính nhau. Mục này đặt chúng cạnh nhau để xem lộc của bạn thuộc loại nào, và đang đọng ở cung nào.",
    "Có những người không giàu nhưng hiếm khi thiếu: lúc cần luôn có một khoản đến kịp, một mối việc mở ra đúng lúc. Người xưa gọi đó là có lộc. Lộc không đồng nghĩa với nhiều tiền, mà là sự đủ đến đúng lúc. Mục này tìm xem trong lá số của {ten}, lộc ấy đang ẩn ở cung nào."
  ];
  K.loc = [
    "Lộc chỉ ở lại với người biết đón và biết giữ. Hãy chăm mảng đời có lộc như chăm một mạch nước.",
    "Đừng đuổi theo lộc ở chỗ trời không cho. Đứng đúng chỗ trũng, nước sẽ tự chảy về.",
    "Lộc được chia sẻ thường sinh thêm lộc. Giữ chặt quá, mạch nước có khi lại tắc."
  ];
  T.loc = "Lộc Tồn và Hóa Lộc đóng ở đâu, hội với sao nào: mảng đời lộc dễ đọng và cách giữ lộc.";

  M.toc_do = [
    "Có người kiếm tiền nhanh mà tiêu cũng nhanh, như cái phễu rộng miệng mà rộng cả đáy. Có người kiếm chậm nhưng giữ được gần hết, như cái hũ sành nhỏ miệng. Cả hai đều có thể đủ sống, nhưng cách lo cho tuổi già rất khác nhau. Mục này đo hai chỉ số ấy ở {ten}: tốc độ kiếm và khả năng giữ.",
    "Thỏ chạy nhanh mà ngủ quên, rùa chậm mà tới đích. Câu chuyện cũ ấy hóa ra rất đúng với tiền: người có nhiều đợt thu lớn chưa chắc tích được nhiều hơn người có thu nhập đều. Lá số giúp thấy bạn gần với con thỏ hay con rùa, và mỗi bên cần cẩn thận điều gì.",
    "Một vòi nước mở lớn chảy đầy xô trong vài phút, nhưng nếu xô thủng thì cuối cùng vẫn rỗng. Với tiền, tốc độ vào và độ kín của cái xô là hai chuyện riêng. Người ta thường chỉ để ý chuyện thứ nhất. Mục này nhìn cả hai, để biết bạn nên mở to vòi hay vá xô trước.",
    "Người đi câu biết có loài cá đớp mồi rất nhanh nhưng cũng nhả mồi rất nhanh, có loài chậm rãi mà đã cắn là chắc. Tiền đến tay mỗi người cũng có tính khí riêng như thế. Phần này đo xem tiền của bạn đến dồn dập hay nhỏ giọt, và ở lại lâu hay chóng đi."
  ];
  K.toc_do = [
    "Kiếm nhanh thì cần kỷ luật giữ; kiếm chậm thì cần kiên nhẫn để lãi chồng lên lãi. Mỗi tốc độ có cách thắng riêng.",
    "Hãy đo tài sản bằng thứ còn lại sau mười năm, đừng đo bằng thứ đi qua tay trong một tháng.",
    "Nếu tay bạn rộng, hãy để một phần tiền tự chuyển vào chỗ khó rút ngay khi vừa về tài khoản."
  ];
  T.toc_do = "Sao ở cung Tài Bạch và cung Điền Trạch cho thấy nhịp kiếm tiền và độ kín của cái kho giữ tiền.";

  M.mao_hiem = [
    "Trong một bữa tiệc, khi ai đó kể vừa lãi lớn nhờ một khoản đầu tư táo bạo, người thì mắt sáng lên, người thì thấy bụng thắt lại. Phản ứng tự nhiên ấy nói nhiều về khẩu vị rủi ro của mỗi người. Lá số không bàn nên mua gì, nhưng cho thấy {ten} chịu được bao nhiêu sóng trước khi mất ngủ.",
    "Có người liều một lần mà đổi đời, có người liều một lần mà mất mười năm gây dựng. Chuyện thứ nhất được kể nhiều, chuyện thứ hai thì ít. Mạo hiểm không xấu, nhưng mức mạo hiểm phải vừa với vai mình. Mục này đọc từ cung Mệnh và cung Tài Bạch để xem vai bạn gánh được bao nhiêu.",
    "Người leo núi lâu năm không phải người không biết sợ, mà là người biết rõ khi nào nên quay đầu. Chuyện tiền bạc cũng vậy: thứ giữ ta an toàn không phải sự gan dạ, mà là điểm dừng định sẵn. Phần này giúp bạn biết mình hợp leo dốc đứng hay đi đường vòng an toàn.",
    "Hai người cùng có một khoản dư: một người gửi tiết kiệm và ngủ ngon, một người dồn vào một dự án đầy hứa hẹn và thức trắng mấy đêm. Không ai sai, nhưng mỗi người chỉ hợp với một trong hai giấc ngủ ấy. Mục này đọc lá số của {ten} để xem bạn hợp kiểu đặt tiền nào."
  ];
  K.mao_hiem = [
    "Mức rủi ro hợp là mức để bạn vẫn ngủ ngon. Ngủ không yên tức là đã đặt quá tay.",
    "Chỉ mạo hiểm bằng phần tiền mà mất đi bạn vẫn sống bình thường. Phần còn lại là nền nhà, đừng đem nó ra thử sóng.",
    "Hãy viết điểm dừng ra giấy trước khi xuống tiền. Lúc thị trường dậy sóng, cái đầu nóng không đáng tin bằng tờ giấy."
  ];
  T.mao_hiem = "Đọc từ {sao} thủ Mệnh và thế cung Tài Bạch: khẩu vị rủi ro và mức sóng bạn chịu được.";

  M.dien_trach = [
    "Có người ở thuê cả đời mà lòng vẫn yên, có người phải có mảnh đất đứng tên mới thấy mình có chỗ bám. Nhà cửa với mỗi người mang một sức nặng khác nhau. Cung Điền Trạch (cung về nhà đất, của để dành và không khí trong nhà) cho thấy {ten} cần bao nhiêu “gốc” để thấy vững.",
    "Tiền trong ví là nước chảy, còn nhà đất và của để dành là cái ao giữ nước. Nhiều người kiếm giỏi mà không có ao, nên mùa khô đến là trắng tay. Lá số dành riêng cung Điền Trạch để nói về cái ao ấy: rộng hay hẹp, đào lúc nào thì dễ, và nên đào ở đâu.",
    "Mỗi căn nhà có một không khí riêng, có nhà bước vào là thấy ấm, có nhà rộng mà lạnh tanh. Không khí ấy không chỉ do đồ đạc, mà do cách người trong nhà sống với nhau và với đồ vật. Mục này đọc cung Điền Trạch theo cả hai nghĩa: tài sản bạn giữ, và tổ ấm bạn dựng.",
    "Có những gia đình đất đai truyền qua mấy đời, có gia đình mỗi thế hệ lại phải gây dựng từ đầu. Chuyện nhà đất vì vậy vừa là chuyện của mình, vừa là chuyện của dòng họ. Cung Điền Trạch nhìn cả hai mặt: phần hưởng từ người trước, và phần bạn tự tay xây thêm."
  ];
  K.dien_trach = [
    "Cái kho tốt không cần to, chỉ cần kín và được bỏ vào đều đặn. Kho nhỏ mà đều vẫn đầy dần theo năm tháng.",
    "Nhà là nơi để về, không chỉ là tài sản. Đừng để món nợ mua nhà lấy mất sự yên ổn mà căn nhà lẽ ra phải mang lại.",
    "Dù cung Điền Trạch dày hay mỏng, hãy bắt đầu đào ao từ một khoản nhỏ không đụng tới. Thời gian sẽ làm phần việc còn lại."
  ];
  T.dien_trach = "Cung Điền Trạch tại {chi} có {sao}: nhà cửa, của để dành và không khí trong tổ ấm.";

  M.an_cu = [
    "Mua nhà là quyết định tiền bạc lớn nhất mà nhiều người làm trong đời, vậy mà không ít người quyết chỉ trong vài tuần vì sợ lỡ dịp. Có người mua đúng lúc thì nhẹ nhõm nhiều năm, có người mua lệch nhịp thì gánh nợ mỏi vai. Mục này đặt các năm tới lên bàn để xem năm nào thuận cho {ten} an cư.",
    "Người xưa xem ngày làm nhà, ngày dọn về rất kỹ, không hẳn vì mê tín mà vì hiểu rằng việc lớn cần đúng mùa. Ngày nay ta có lãi suất, có giá đất để cân nhắc, nhưng nhịp riêng của mỗi người vẫn đáng xem. Bảng dưới đây ghép nhịp lưu niên với cung Điền Trạch để gợi ý những năm thuận.",
    "Có năm mọi thứ về nhà cửa diễn ra trơn tru: tìm được chỗ ưng, giấy tờ nhanh, người bán dễ chịu. Có năm lại vấp liên tục dù đã chuẩn bị kỹ. Không phải lúc nào cũng chờ được, nhưng nếu được chọn, nên chọn năm có gió thuận. Phần này chỉ ra những năm ấy trong tám năm tới."
  ];
  K.an_cu = [
    "Năm thuận giúp việc trơn hơn, nhưng khoản vay vừa sức mới là thứ giữ cho căn nhà là chốn yên ổn.",
    "Nếu năm thuận chưa đến, hãy dùng thời gian ấy để tích vốn và xem nhà thật kỹ. Chờ có chuẩn bị không phải là chậm.",
    "Đọc bảng này như dự báo thời tiết: nắng thì đi, mưa thì mang áo. Không ai vì dự báo mà bỏ hẳn chuyến đi."
  ];
  T.an_cu = "Ghép nhịp lưu niên tám năm với cung Điền Trạch: những năm thuận để mua, dọn về hoặc sửa nhà.";

  M.nguong_du = [
    "Có người kiếm thêm bao nhiêu cũng thấy chưa đủ, có người với mức sống vừa phải đã thấy lòng an. Cái “đủ” không nằm ở con số trong tài khoản, mà ở chỗ ta đặt vạch đích ở đâu. Không có vạch đích, cuộc đua tiền bạc sẽ không bao giờ có hồi kết, và người chạy thì mỗi năm một mệt.",
    "Một cái ly đầy thì rót thêm chỉ tràn ra bàn. Nhiều người đã có ly đầy mà vẫn rót, rồi đánh đổi sức khỏe, đánh đổi thời gian bên gia đình cho phần nước tràn. Mục này giúp {ten} nhìn rõ cái ly của mình to cỡ nào, để biết khi nào nên dừng rót và bắt đầu uống.",
    "Hỏi người già điều gì họ tiếc nhất, hiếm ai nói tiếc vì không kiếm thêm được một khoản nào đó. Họ tiếc những bữa cơm bỏ lỡ, những chuyến đi chưa thực hiện. Ngưỡng đủ là một câu hỏi rất riêng, và lá số có những gợi ý về cái đủ hợp với bạn.",
    "Có người lương tăng gấp đôi mà vẫn thấy chật vật y như cũ, vì chi tiêu cứ tăng theo từng bậc lương. Cái “đủ” chạy trước mặt như cái bóng lúc chiều. Phần này giúp bạn đứng lại một chút, nhìn xem cái bóng ấy dài bao nhiêu, và cái đủ thật của bạn nằm ở đâu."
  ];
  K.nguong_du = [
    "Biết đủ không phải là ngừng cố gắng, mà là cố gắng cho đúng những thứ đáng có.",
    "Hãy viết con số đủ của mình ra giấy. Khi chạm tới, cho phép mình thở chậm lại và nhìn quanh.",
    "Ngưỡng đủ sẽ đổi theo từng chặng đời. Mỗi năm xem lại nó một lần, như xem chiếc áo còn vừa người không."
  ];
  T.nguong_du = "Phúc Đức, Tài Bạch và {sao} thủ Mệnh gợi ra cái đủ hợp với bạn: cần bao nhiêu để thấy an.";

  M.viec_tien = [
    "Lời khuyên về tiền thì đầy rẫy: để dành một phần mười, đầu tư sớm, cắt khoản không cần. Ai cũng nghe, ít ai làm đều, vì lời khuyên chung không vừa với người cụ thể. Ba việc dưới đây được rút riêng từ phần tài lộc của {ten}, để vừa với thói quen và dòng tiền của chính bạn.",
    "Người làm vườn không sửa cả khu vườn trong một ngày. Họ nhổ một bụi cỏ, đào một rãnh nước, trồng một cây mới, rồi đợi mùa sau. Chuyện tiền bạc cũng nên làm như vậy. Phần này chọn ra ba việc nhỏ, làm được ngay, có sức đổi dòng tiền của bạn về lâu dài.",
    "Một con số nhỏ cứ đều đặn lặp lại sẽ thắng một quyết tâm lớn chỉ kéo dài vài tuần. Tiền bạc chuộng sự đều tay hơn sự hăng hái. Ba việc dưới đây được chọn sao cho bạn làm đều được mà không phải gồng, dựa trên chính cấu trúc tiền vào, tiền ra trong lá số."
  ];
  K.viec_tien = [
    "Bắt đầu với việc dễ nhất trong ba việc. Thắng nhỏ đầu tiên sẽ tạo đà cho những việc sau.",
    "Ba tháng nữa, hãy xem lại sổ chi tiêu. Con số sẽ nói rõ hơn mọi lời hứa với bản thân.",
    "Tiền là công cụ cho đời sống bạn muốn, không phải mục tiêu tự thân. Hãy để ba việc này phục vụ đời sống ấy."
  ];
  T.viec_tien = "Rút từ cung Tài Bạch, Điền Trạch và những cửa tiền ra: ba việc cụ thể để dòng tiền vững hơn.";

  /* ======================================================================
   * IV. NHÂN HÒA — Tình duyên và gia đạo
   * ==================================================================== */

  M.phu_the = [
    "Có người yêu ai cũng hết lòng mà vẫn hay gặp người hờ hững, có người đi qua vài mối tình mới hiểu mình thật sự cần gì. Chuyện duyên không chỉ là gặp đúng người, mà còn là hiểu mình đang tìm gì và mang gì vào mối quan hệ. Cung Phu Thê (cung về bạn đời và đời sống lứa đôi) là nơi bắt đầu câu chuyện ấy.",
    "Hai người sống chung giống như hai dòng sông nhập lại: chỗ gặp nhau bao giờ cũng có xoáy nước, rồi mới thành một dòng. Có dòng nhập êm, có dòng va nhau lâu mới hòa. Mục này đọc cung Phu Thê của {ten} để xem chỗ giao nhau ấy thường êm hay xoáy, và vì sao.",
    "Bạn bè hay trêu nhau rằng ai cũng có một “kiểu người” mình dễ phải lòng, dù đã tự nhủ lần sau sẽ khác. Kiểu người ấy không xuất hiện tình cờ. Trong Tử Vi, nó được phác khá rõ ở cung Phu Thê, cùng những sao chiếu về từ ba phía của cung này.",
    "Hôn nhân không chỉ là chuyện của hai trái tim, mà còn là chuyện tiền bạc, chuyện nếp nhà, chuyện hai người cãi nhau và làm lành ra sao. Mỗi lá số có một cách riêng để bước vào đời sống lứa đôi. Phần này mở cung Phu Thê như mở cánh cửa vào căn phòng chung của hai người."
  ];
  K.phu_the = [
    "Cung Phu Thê không định sẵn người bạn sẽ gặp; nó chỉ nói bạn dễ rung động với ai và cần gì để ở lại.",
    "Mối quan hệ tốt không phải là không có xoáy nước, mà là hai người biết cùng bơi qua chỗ xoáy.",
    "Hiểu cung Phu Thê của mình là để chọn tỉnh hơn và thương khéo hơn, không phải để đổ lỗi cho số."
  ];
  T.phu_the = "Cung Phu Thê tại {chi} có {sao}: kiểu duyên, kiểu người bạn đời và nhịp sống lứa đôi.";

  M.ban_doi = [
    "Nhiều người lúc trẻ vẽ ra hình mẫu người yêu rất rõ: cao ráo, vui tính, thành đạt. Đến khi gặp người thật sự ở lại, họ lại khác hẳn bức vẽ, vậy mà lòng vẫn thấy đúng. Lá số không vẽ được khuôn mặt, nhưng phác được những nét tính cách mà người đi cùng {ten} lâu dài thường có.",
    "Thứ khiến ta phải lòng lúc đầu và thứ khiến ta ở lại sau mười năm thường không giống nhau. Lúc đầu có khi là nụ cười, là sự hài hước; về sau lại là sự kiên nhẫn, là cách người ấy chăm mình lúc ốm. Mục này tả người bạn đời theo cả hai lớp: dáng vẻ gây thương và tính nết giữ chân.",
    "Có những cặp đôi nhìn bên ngoài chẳng hợp nhau chút nào, một người ồn ào, một người lặng lẽ, vậy mà sống với nhau rất êm. Có cặp giống nhau như đúc lại hay va chạm. Người bạn đời hợp không nhất thiết giống mình, mà là người bù đúng chỗ mình còn thiếu.",
    "Người lớn hay dặn: chọn người đi cùng là chọn người mình muốn ngồi ăn cơm mỗi tối, chứ không phải người mình muốn khoe trong ngày cưới. Lời dặn giản dị ấy chạm đúng chỗ cốt lõi. Mục này phác chân dung người dễ cùng {ten} ngồi chung mâm cơm lâu dài."
  ];
  K.ban_doi = [
    "Chân dung này là phác thảo, không phải ảnh thẻ. Người thật sẽ luôn có những nét mà không lá số nào tả hết.",
    "Hãy tìm người cùng hướng, đừng chỉ tìm người cùng sở thích. Sở thích đổi theo năm tháng, hướng đi thì ít đổi.",
    "Nếu đã có người bên cạnh, hãy đọc phần này như một cách hiểu thêm về họ, chứ không phải để so đo."
  ];
  T.ban_doi = "Đọc từ {sao} ở cung Phu Thê: dáng vẻ, tính nết và vai trò của người bạn đời trong đời bạn.";

  M.trong_tinh = [
    "Khi mới yêu, ai cũng là phiên bản dễ thương nhất của mình. Vài năm sau, những thói quen thật bắt đầu hiện ra: người cần nhiều khoảng riêng, người cần được hỏi han liên tục, người im lặng khi giận, người phải nói ra ngay. Mục này phác lại {ten} trong một mối quan hệ, khi lớp áo đầu tiên đã cởi ra.",
    "Mỗi người mang vào tình yêu một chiếc ba lô: những gì học được từ cha mẹ, những vết xước từ mối tình cũ, những mong đợi chưa nói thành lời. Người kia không nhìn thấy chiếc ba lô ấy, chỉ thấy cách ta phản ứng. Lá số giúp mở chiếc ba lô của bạn ra xem bên trong có gì.",
    "Có người thương bằng hành động, nấu một bữa cơm, sửa một chiếc xe; có người thương bằng lời, bằng tin nhắn mỗi tối. Khi hai ngôn ngữ ấy gặp nhau mà không ai phiên dịch, cả hai đều thấy mình thương nhiều mà không được hiểu. Phần này tìm ngôn ngữ thương yêu bạn nói tự nhiên nhất.",
    "Khi người kia về muộn mà không báo, có người lo đến mất ngủ, có người giận mà im, có người chẳng để tâm. Một tình huống nhỏ như thế đủ cho thấy cách mỗi người gắn bó. Phần này đọc cung Mệnh và cung Phu Thê để hiểu {ten} gắn bó ra sao, cần gì để yên lòng, và dễ chênh vênh ở đâu."
  ];
  K.trong_tinh = [
    "Biết mình yêu thế nào là món quà cho cả người kia. Hãy kể cho họ nghe, đừng bắt họ tự đoán.",
    "Thói quen trong tình cảm đổi được, nhưng chỉ khi bạn nhìn thấy nó trước khi người kia phải chỉ ra.",
    "Hãy thương theo cách người kia cần nhận, thay vì chỉ thương theo cách mình quen cho."
  ];
  T.trong_tinh = "{sao} thủ Mệnh cùng cung Phu Thê cho thấy cách bạn thương, cách bạn giận và điều bạn cần ở người kia.";

  M.dao_hoa = [
    "Có người đi đâu cũng được để ý, nói vài câu đã có người nhớ; có người tốt tính mà cứ lặng lẽ, mãi không ai ngỏ lời. Sức hút ấy không hẳn do ngoại hình, mà ở một thứ khí chất khó gọi tên. Tử Vi gọi nhóm sao mang khí chất ấy là đào hoa, và mục này xem chúng đóng ở đâu trên lá số của {ten}.",
    "Đào hoa thường bị hiểu hẹp thành chuyện trăng hoa, nhưng thật ra nó rộng hơn nhiều: là sức duyên trong giao tiếp, là khả năng khiến người khác thấy dễ chịu, là nét khéo trong nghệ thuật. Đặt đúng chỗ, nó là món quà; đặt sai chỗ, nó thành rắc rối. Phần này xem món quà ấy trong lá số của bạn.",
    "Một bông hoa đẹp trong vườn nhà thì làm ấm cả ngôi nhà, nhưng mọc sát mép đường thì ai đi qua cũng muốn hái. Sức hút cũng thế, nó cần được đặt ở chỗ thích hợp. Mục này đọc các sao đào hoa trong lá số, xem sức hút của bạn đang nở ở khu vườn nào.",
    "Ai cũng từng gặp một người mà chỉ cần họ bước vào, cuộc trò chuyện tự nhiên rôm rả hơn. Họ không nhất thiết đẹp nhất phòng, nhưng có duyên nhất phòng. Trong lá số, nét duyên ấy có những ngôi sao riêng đánh dấu, và vị trí của chúng cho biết bạn tỏa duyên mạnh nhất ở mảng đời nào."
  ];
  K.dao_hoa = [
    "Sức hút là năng lượng, không tốt không xấu. Hãy dùng nó cho công việc và tình bạn, không chỉ cho chuyện tình.",
    "Người có đào hoa cần ranh giới rõ hơn người khác một chút. Rõ ràng sớm là cách giữ cho mình và cho người.",
    "Nếu đào hoa mỏng, đừng lo. Duyên bền thường đến từ sự chân thành hơn là từ sức hút lúc ban đầu."
  ];
  T.dao_hoa = "Đào Hoa, Hồng Loan, Thiên Hỷ, Thiên Diêu đóng ở đâu: sức hút của bạn nở ở mảng đời nào.";

  M.vong_lap = [
    "Có những cặp đôi cãi nhau mười năm mà thật ra chỉ cãi một chuyện, mỗi lần khoác một chiếc áo khác: lúc là chuyện tiền, lúc là chuyện nhà nội, lúc là chuyện ai rửa bát. Gốc rễ vẫn nằm yên bên dưới. Mục này tìm gốc rễ ấy trong lá số của {ten}, để những cuộc cãi vã thôi quay về chỗ cũ.",
    "Một bản nhạc có điệp khúc nghe mãi thì thuộc, có khi thuộc luôn cả những đoạn ta không thích. Xung đột trong tình cảm cũng có điệp khúc: cùng một câu nói đụng vào cùng một vết thương. Biết điệp khúc của mình, bạn có thể đổi một nốt, và cả bài sẽ khác đi.",
    "Người ngoài nhìn vào thường thấy rõ hơn người trong cuộc: “Hai đứa nó cứ đến đoạn ấy là lại căng”. Người trong cuộc thì lần nào cũng nghĩ đây là chuyện mới. Phần này đứng ở chỗ người ngoài, đọc từ cung Mệnh và cung Phu Thê để chỉ ra chỗ xung đột hay lặp lại.",
    "Có những trận cãi nhau ta đọc thuộc lòng được: người này nói câu ấy, người kia đáp câu kia, rồi cả hai bỏ đi hai phòng. Kịch bản lặp lại vì cả hai đều đang diễn vai quen. Mục này tìm vai quen của {ten} trong những lúc căng thẳng, để bạn có thể thử một lời thoại khác."
  ];
  K.vong_lap = [
    "Lần tới khi sắp cãi nhau, hãy dừng một nhịp và tự hỏi: chuyện này có phải chuyện cũ khoác áo mới không?",
    "Phá một vòng lặp chỉ cần một người đổi một phản ứng. Người đó hoàn toàn có thể là bạn.",
    "Hãy nói về vòng lặp vào lúc êm, đừng đợi lúc đang nóng. Lúc êm, người ta mới nghe được nhau."
  ];
  T.vong_lap = "Cung Mệnh và cung Phu Thê cùng sát tinh quanh đó: kiểu xung đột hay lặp lại và cách gỡ.";

  M.hon_nhan = [
    "Hỏi những cặp vợ chồng sống với nhau mấy chục năm rằng bí quyết là gì, câu trả lời thường rất giản dị: biết nhường, biết nói, biết cùng nhau làm một việc chung. Mỗi nhà một bí quyết, và không bí quyết nào hợp với mọi nhà. Mục này tìm sợi dây giữ hôn nhân bền nhất với lá số của {ten}.",
    "Một ngôi nhà bền không nhờ một cây cột to, mà nhờ nhiều cây kèo nhỏ đan vào nhau. Hôn nhân cũng vậy: có nhà bền nhờ sự tôn trọng, có nhà nhờ tiếng cười, có nhà nhờ một mục tiêu chung như nuôi con hay dựng nghiệp. Phần này xem cây kèo nào chịu lực chính trong nhà bạn.",
    "Tình yêu đưa hai người đến với nhau, nhưng thứ giữ họ lại sau những năm đầu thường là điều khác: sự tin cậy, nhịp sống hợp nhau, cách cùng vượt qua khó khăn. Có lá số giữ lửa nhờ đam mê, có lá số giữ nhờ sự yên ổn. Mục này đọc xem nhà bạn được giữ ấm bằng thứ gì.",
    "Có đôi vợ chồng già ngày nào cũng cãi nhau vài câu về chuyện tưới cây, vậy mà mấy chục năm vẫn nắm tay nhau đi chợ. Người ngoài nhìn vào không hiểu nổi. Mỗi cuộc hôn nhân có một chất keo riêng mà chỉ người trong cuộc biết. Phần này đọc lá số để gọi tên chất keo của nhà bạn."
  ];
  K.hon_nhan = [
    "Hãy chăm sợi dây giữ nhà bền nhất của mình mỗi tuần, như tưới một cái cây, đừng đợi nó héo mới lo.",
    "Hôn nhân bền không nhờ trời không có giông, mà nhờ cả hai biết tìm lại nhau sau mỗi cơn giông.",
    "Một việc nhỏ làm cùng nhau mỗi ngày đôi khi giữ nhà tốt hơn một chuyến đi xa mỗi năm."
  ];
  T.hon_nhan = "Cung Phu Thê, Phúc Đức và Điền Trạch: điều giữ hôn nhân bền và chỗ cần chăm thêm.";

  M.duyen_chin = [
    "Có người hai mươi hai tuổi đã yên bề, có người ngoài ba mươi lăm mới gặp người ở lại, và cả hai đều có thể hạnh phúc như nhau. Áp lực “đến tuổi rồi” khiến nhiều người vội vàng, rồi chọn người chưa hợp. Mục này xem nhịp duyên trong lá số của {ten}, để chờ cho thong thả và chọn cho tỉnh.",
    "Trái cây hái sớm thì chát, để lâu thì nẫu; chín đúng độ mới ngọt. Duyên tình cũng có độ chín của nó, và độ chín ấy không đo bằng tuổi trên giấy. Bảng dưới đây ghép nhịp lưu niên với cung Phu Thê để gợi ý những năm duyên dễ chín, dễ thành.",
    "Nhiều người nhớ lại thấy mình gặp người quan trọng vào những năm rất lạ: năm vừa đổi việc, năm chuyển nhà, năm tưởng như rối nhất. Duyên hay đến khi đời đang lật sang một trang mới. Phần này tìm những năm như thế trong tám năm tới của bạn."
  ];
  K.duyen_chin = [
    "Năm duyên thuận chỉ là cánh cửa mở. Bước qua hay không, và đi cùng ai, vẫn là lựa chọn của bạn.",
    "Đừng để con số tuổi quyết định thay trái tim. Duyên chín đúng lúc ngọt hơn duyên bị ép cho chín.",
    "Trong những năm chưa thuận, hãy chăm chính mình. Người đến đúng lúc sẽ gặp một phiên bản tốt hơn của bạn."
  ];
  T.duyen_chin = "Ghép nhịp lưu niên tám năm với cung Phu Thê và các sao hỷ: những năm duyên dễ chín, dễ thành.";

  M.tu_tuc = [
    "Có người từ nhỏ đã mơ một ngôi nhà đông con, có người thấy một đứa là đủ đầy, có người chọn sống không con mà vẫn trọn vẹn. Chuyện con cái là lựa chọn rất riêng. Cung Tử Tức (cung về con cái và thế hệ sau) không bắt ai phải chọn, chỉ cho thấy {ten} và thế hệ sau dễ gắn bó theo cách nào.",
    "Nhiều cha mẹ bất ngờ khi thấy con mình giống mình đúng ở những điểm mình ít muốn nhất: cái tính nóng, cái sự cầu toàn. Con cái như tấm gương soi lại cha mẹ. Mục này đọc cung Tử Tức để xem mối duyên giữa bạn và con trẻ, và bạn dễ trao lại cho chúng những gì.",
    "Một cái cây không chỉ cho trái, nó còn cho bóng mát và hạt giống cho mùa sau. Cung Tử Tức trong Tử Vi không chỉ nói về con ruột, mà còn về học trò, về những dự án ta ươm như ươm con. Phần này đọc cung ấy theo cả hai nghĩa.",
    "Có những người không sinh con nhưng lại là người lớn mà bao đứa trẻ trong họ tìm đến, là thầy cô mà học trò nhớ suốt đời. Sợi dây với thế hệ sau không chỉ có một dạng. Mục này đọc cung Tử Tức của {ten} theo nghĩa rộng ấy: bạn dễ nuôi dưỡng, dẫn dắt ai, và bằng cách nào."
  ];
  K.tu_tuc = [
    "Con cái không cần cha mẹ hoàn hảo, chỉ cần cha mẹ có mặt và biết nhận lỗi khi mình sai.",
    "Thứ quý nhất bạn để lại cho thế hệ sau thường không phải tài sản, mà là cách bạn sống mỗi ngày trước mắt chúng.",
    "Dù cung Tử Tức đậm hay nhạt, sự ân cần với người nhỏ hơn mình luôn là một cách gieo phúc."
  ];
  T.tu_tuc = "Cung Tử Tức tại {chi} có {sao}: duyên với con cái, thế hệ sau và những gì bạn ươm trồng.";

  M.phu_mau = [
    "Có người lớn lên trong vòng tay ấm, có người từ nhỏ đã phải tự lo, có người thương cha mẹ mà nói với nhau vài câu đã căng. Mối quan hệ với cha mẹ là lớp nền đầu tiên của cách ta nhìn thế giới. Cung Phụ Mẫu (cung về cha mẹ, bề trên và những người đi trước) mở lại lớp nền ấy của {ten}.",
    "Đến một tuổi nào đó, ta bắt đầu thấy cha mẹ không còn là người khổng lồ, mà là những con người có nỗi sợ, có giới hạn như mình. Khoảnh khắc ấy thường làm lòng mềm lại. Mục này đọc cung Phụ Mẫu để hiểu thêm về cha mẹ bạn, và về những gì bạn mang theo từ họ.",
    "Cách ta đối xử với sếp, với thầy cô, với người lớn tuổi thường in dấu cách ta từng đối xử với cha mẹ. Người quen vâng lời dễ ngại phản biện, người quen tự lập dễ khó mở lời nhờ vả. Cung Phụ Mẫu vì thế không chỉ nói về gia đình, mà còn về mọi “bề trên” trong đời bạn.",
    "Mỗi dịp Tết về nhà, nhiều người thấy mình như nhỏ lại mười tuổi: vẫn bị nhắc mặc thêm áo, vẫn cãi nhau vì những chuyện cũ. Gia đình có cách kéo ta về đúng vai ngày bé. Phần này đọc cung Phụ Mẫu để hiểu vai ấy, và cách giữ tình thân mà vẫn là người lớn của chính mình."
  ];
  K.phu_mau = [
    "Thương cha mẹ không có nghĩa là phải sống theo ý họ. Có thể vừa biết ơn, vừa đi con đường của mình.",
    "Nếu còn có thể, hãy gọi một cuộc điện thoại trong tuần này. Những cuộc gọi ngắn đôi khi giữ được cả một mối thân tình.",
    "Hiểu được cha mẹ cũng là một cách tự chữa lành. Điều ta đã hiểu thì ít khi còn làm ta đau."
  ];
  T.phu_mau = "Cung Phụ Mẫu tại {chi} có {sao}: duyên với cha mẹ, bề trên và những gì bạn thừa hưởng.";

  M.huynh_de = [
    "Anh chị em ruột là những người hiếm hoi đi cùng ta gần như suốt đời: biết ta từ thuở còn lẫm chẫm, và thường vẫn còn đó khi cha mẹ đã đi xa. Vậy mà quan hệ ấy có lúc thân, có lúc lại xa như người dưng. Cung Huynh Đệ (cung về anh chị em và người ngang hàng thân thiết) kể lại câu chuyện ấy của {ten}.",
    "Trong một nhà có mấy anh em, mỗi người thường nhận một vai không ai giao: người làm anh cả lo toan, người làm út được chiều, người làm cầu nối khi cả nhà giận nhau. Vai ấy theo ta đến tận khi trưởng thành. Mục này xem vai của bạn trong nhà, và duyên giữa bạn với anh chị em.",
    "Có những anh em lớn lên mỗi người một phương, vậy mà gặp lại vẫn hiểu nhau chỉ qua ánh mắt. Có những anh em ở cùng phố mà nhiều năm không ngồi với nhau một bữa. Cung Huynh Đệ cho thấy sợi dây giữa bạn và anh chị em dễ bền hay dễ chùng, và nên chăm từ phía nào.",
    "Có những cuộc chia tài sản khiến anh em không nhìn mặt nhau, có những lúc hoạn nạn chỉ còn anh em ở lại. Tình ruột thịt vừa bền vừa dễ tổn thương. Mục này đọc cung Huynh Đệ của {ten} để xem sợi dây ấy chịu lực tốt ở đâu, và dễ sờn ở chỗ nào."
  ];
  K.huynh_de = [
    "Tình anh em không cần ngày nào cũng gặp, chỉ cần khi một người cần, người kia vẫn còn bắt máy.",
    "Đừng để một chuyện tiền bạc nhỏ làm sứt mối dây mấy chục năm. Rõ ràng trong tiền là để giữ trọn trong tình.",
    "Nếu không có anh chị em ruột, cung này nói về những người bạn ngang hàng mà bạn coi như ruột thịt."
  ];
  T.huynh_de = "Cung Huynh Đệ tại {chi} có {sao}: duyên với anh chị em và những người ngang hàng thân thiết.";

  M.ban_be = [
    "Thời đi học có cả chục người bạn thân, ra trường còn vài người, đến tuổi bốn mươi có khi chỉ còn một hai người để gọi lúc nửa đêm. Bạn bè thưa dần là chuyện tự nhiên, nhưng người còn ở lại thì nói nhiều về mình. Mục này đọc lá số để xem {ten} kết bạn theo kiểu nào và giữ bạn ra sao.",
    "Có người đi đâu cũng quen được người mới, có người chỉ thân với vài người nhưng thân rất sâu. Người thứ nhất như con sông rộng, người thứ hai như cái giếng sâu. Không kiểu nào hơn kiểu nào, nhưng mỗi kiểu dễ gặp một nỗi hụt hẫng riêng. Phần này xem vòng bạn bè của bạn mang dáng nào.",
    "Câu “hãy cho tôi biết bạn chơi với ai” đã cũ, nhưng vẫn đúng: những người ở quanh ta lâu dần nhuộm màu lên ta. Có người bạn kéo ta lên, có người bạn kéo ta vào những vòng quẩn quanh. Mục này đọc cung Nô Bộc và cung Thiên Di để xem ai dễ tìm đến bạn và ai nên giữ lại.",
    "Khi gặp chuyện vui, bạn muốn gọi cho ai trước? Khi gặp chuyện buồn, ai là người bạn dám kể? Hai danh sách ấy không phải lúc nào cũng trùng nhau, và chính độ vênh đó nói lên nhiều về vòng bạn bè của mỗi người. Phần này xem những người quanh bạn đang đóng vai gì."
  ];
  K.ban_be = [
    "Một người bạn thật ở lại qua mười năm quý hơn trăm người quen chỉ ghé qua một mùa.",
    "Hãy chủ động hẹn một người bạn cũ trong tuần này. Tình bạn cũng cần được tưới, như mọi thứ đang sống.",
    "Học cách để vài mối quan hệ khép lại nhẹ nhàng. Chỗ trống ấy dành cho những người hợp với bạn hôm nay."
  ];
  T.ban_be = "Cung Nô Bộc và Thiên Di có {sao}: cách bạn kết bạn, giữ bạn và vòng người quanh mình.";

  M.viec_tinh = [
    "Sau khi đọc về duyên, về vòng lặp, về người bạn đời, điều còn lại là một câu hỏi: ngày mai mình làm gì khác đi? Tình cảm không đổi nhờ hiểu biết suông, mà nhờ những việc nhỏ lặp lại. Phần này gói phần nhân hòa của {ten} thành ba việc cụ thể, làm được ngay.",
    "Một mối quan hệ giống khu vườn nhỏ trước hiên: không cần làm gì to tát, chỉ cần mỗi ngày tưới một chút, nhổ một cọng cỏ. Ba việc dưới đây là những lần tưới như thế, được chọn từ chính điểm mạnh và chỗ dễ vấp trong lá số của bạn.",
    "Người ta thường đợi đến khi có chuyện mới tìm cách chữa, trong khi giữ gìn lúc êm ả dễ hơn nhiều. Ba việc dưới đây không dành cho lúc khủng hoảng, mà cho những ngày bình thường, khi mọi thứ có vẻ ổn. Chính những ngày ấy quyết định độ bền của một mối quan hệ."
  ];
  K.viec_tinh = [
    "Chọn một việc trong ba, làm đều trong một tháng, rồi để ý người bên cạnh đổi khác ra sao.",
    "Tình cảm không cần làm hoàn hảo, chỉ cần làm thật lòng và làm lại sau mỗi lần vấp.",
    "Ba việc này cũng dùng được cho tình thân và tình bạn. Thương khéo ở đâu cũng làm lòng mình nhẹ hơn."
  ];
  T.viec_tinh = "Rút từ cung Phu Thê, vòng lặp xung đột và nhịp duyên: ba việc cụ thể cho chuyện tình cảm.";

  /* ======================================================================
   * V. THÂN TÂM — Sức khỏe và nhịp sống
   * ==================================================================== */

  M.tat_ach = [
    "Có người thức khuya mấy đêm liền vẫn tỉnh táo, có người chỉ thiếu ngủ một đêm là cả tuần lừ đừ. Cơ thể mỗi người có chỗ chịu tải và chỗ dễ đuối riêng. Cung Tật Ách (cung về sức khỏe, cơ địa và cách thân thể phản ứng khi quá sức) cho thấy tấm bản đồ ấy của {ten}, đọc như xu hướng chứ không phải chẩn đoán.",
    "Chiếc xe nào cũng có bộ phận hay hỏng trước: xe này yếu phanh, xe kia hay nóng máy. Người lái giỏi không đợi hỏng mới sửa, mà biết chỗ nào cần kiểm tra thường xuyên. Mục này đọc cung Tật Ách như cuốn sổ bảo dưỡng của cơ thể bạn, để biết nên để ý chỗ nào trước.",
    "Cơ thể ít khi đổ bệnh đột ngột; nó thường thì thầm trước bằng những dấu hiệu nhỏ: một cơn đau lưng, một lần mất ngủ, một chút khó tiêu. Người ta hay bỏ qua vì bận. Phần này giúp bạn biết lời thì thầm nào đáng lắng nghe nhất, dựa trên cơ địa mà lá số gợi ra.",
    "Ông bà ta hay nói “có sức khỏe là có tất cả”, nhưng sức khỏe không phải một con số chung cho mọi người. Người này cần ăn đúng giờ, người kia cần vận động đều, người khác lại cần nhất là được nghỉ ngơi tinh thần. Cung Tật Ách cho thấy thân thể của bạn ưu tiên điều gì."
  ];
  K.tat_ach = [
    "Cung Tật Ách là lời nhắc chăm sóc, không phải lời báo trước. Khám định kỳ vẫn là cách đọc cơ thể chính xác nhất.",
    "Hãy lắng nghe cơ thể lúc nó còn thì thầm, đừng đợi đến khi nó phải lên tiếng thật to.",
    "Chỗ yếu trong lá số là chỗ đáng đầu tư chăm sóc nhất. Chăm đúng chỗ, sức bền sẽ đi xa hơn bạn nghĩ."
  ];
  T.tat_ach = "Cung Tật Ách tại {chi} có {sao}: chỗ cơ thể dễ chịu tải và cách giữ nhịp khỏe, đọc như xu hướng.";

  M.tang_phu = [
    "Y học cổ truyền phương Đông nhìn cơ thể như một vòng ngũ hành: gan thuộc Mộc, tim thuộc Hỏa, tỳ vị thuộc Thổ, phổi thuộc Kim, thận thuộc Thủy. Khi một hành quá vượng hay quá suy, tạng tương ứng dễ chịu tải trước. Mục này đặt ngũ hành trong lá số của {ten} lên bàn cân để xem chỗ nào đang nặng.",
    "Khi căng thẳng kéo dài, có người đau dạ dày, có người đau đầu, có người nổi mẩn, có người thấy tức ngực. Cùng một áp lực, mỗi cơ thể lại xả ra một cửa khác nhau. Cửa ấy không tình cờ, nó gắn với cơ địa. Phần này tìm cửa xả quen thuộc của bạn qua ngũ hành và cung Tật Ách.",
    "Một ngôi nhà có năm cây cột, nếu một cột phải đỡ phần lớn mái thì cột ấy mòn nhanh nhất. Cơ thể cũng có những “cột” như vậy, và lá số cho thấy cột nào đang gánh nhiều. Đây là gợi ý để chăm sóc sớm, không thay cho lời khuyên của thầy thuốc."
  ];
  K.tang_phu = [
    "Tạng chịu tải trước là chỗ nên khám kỹ hơn mỗi năm, không phải chỗ để lo lắng mỗi ngày.",
    "Cân bằng ngũ hành bắt đầu từ những việc rất thường: ngủ đủ, ăn đúng bữa, đi bộ, và bớt giữ nỗi bực trong lòng.",
    "Hãy dùng phần này để hỏi bác sĩ những câu đúng hơn, chứ không phải để tự chẩn đoán cho mình."
  ];
  T.tang_phu = "Ngũ hành bản mệnh {hanhMenh} và cung Tật Ách có {sao}: hệ tạng dễ chịu tải trước, cần chăm sớm.";

  M.cam_xuc = [
    "Có người khi buồn thì mất ngủ, có người khi lo thì ăn không ngon, có người khi giận thì đau đầu đến chiều. Cảm xúc không ở yên trong đầu, nó đi xuống thân thể và để lại dấu. Mục này tìm con đường mà cảm xúc của {ten} hay đi qua cơ thể, để bạn nhận ra sớm hơn.",
    "Một ấm nước sôi mà đậy nắp quá chặt thì sớm muộn cũng trào. Nhiều người giỏi giữ bình tĩnh trước mặt người khác, rồi về nhà mới thấy người rã rời, vai cứng như đá. Lá số cho thấy bạn có xu hướng xả hơi nước ra ngay, hay đậy nắp lại và để nó dồn trong người.",
    "Có những ngày không làm gì nặng mà vẫn thấy mệt rũ, đi khám thì mọi chỉ số đều bình thường. Thường đó là cái mệt của cảm xúc chưa được xả. Phần này đọc từ cung Mệnh và cung Tật Ách để thấy khi áp lực tới, bạn phản ứng ra sao và cơ thể trả giá ở đâu.",
    "Có người vui buồn hiện hết lên mặt, có người cười nói bình thường trong khi lòng đang rối bời. Kiểu thứ hai thường được khen là bản lĩnh, nhưng thân thể họ lại là nơi gánh phần cảm xúc không được nói ra. Mục này xem {ten} hay để cảm xúc đi ra đằng nào: qua lời, qua việc, hay qua thân thể."
  ];
  K.cam_xuc = [
    "Gọi tên được cảm xúc là đã xả được một nửa áp lực. Nửa còn lại, hãy để cơ thể được vận động.",
    "Đừng đợi cơ thể báo động mới cho mình nghỉ. Một buổi chiều chậm lại đôi khi đỡ được cả tuần mệt.",
    "Có một người để nói chuyện thật lòng là liều thuốc rẻ nhất mà hiệu nghiệm nhất cho cả thân lẫn tâm."
  ];
  T.cam_xuc = "{sao} thủ Mệnh và cung Tật Ách: cách bạn phản ứng khi áp lực, mệt mỏi và nơi cơ thể giữ lại căng thẳng.";

  M.an_uong = [
    "Cùng một bát chè đậu đen, người này ăn thấy mát, người kia ăn xong lạnh bụng. Ông bà ta gọi đó là cơ địa hàn, nhiệt, và dặn mỗi người ăn theo cơ thể mình chứ đừng theo trào lưu. Mục này đọc ngũ hành và cung Tật Ách để gợi ý cách ăn hợp với cơ địa của {ten}.",
    "Có người ăn đúng giờ mới khỏe, lệch một bữa là uể oải; có người ăn thất thường mà vẫn ổn, nhưng hễ ăn khuya là khó ngủ. Thói quen ăn uống ảnh hưởng đến sức khỏe nhiều hơn bất cứ món thuốc bổ nào. Phần này gợi ý nhịp ăn và nhóm món hợp với bạn, như những xu hướng để thử.",
    "Bếp nhà nào cũng có những món quen, nấu đi nấu lại mà không ai hỏi vì sao. Có món hợp với cả nhà, có món chỉ hợp với vài người. Lá số không thay được chuyên gia dinh dưỡng, nhưng có thể nhắc bạn để ý những vị và kiểu ăn mà cơ thể mình thường ưa hay thường ngại.",
    "Có người lúc căng thẳng ăn không ngừng, có người lại quên ăn cả ngày. Cách ta ăn thường phản chiếu cách ta sống: vội, chậm, đều hay thất thường. Phần này không đưa ra thực đơn, mà nhìn vào nhịp ăn và cơ địa trong lá số để gợi ý những điều chỉnh nhỏ, dễ giữ."
  ];
  K.an_uong = [
    "Hãy ăn như đang chăm một khu vườn: đều, đủ, và đúng mùa. Cơ thể sẽ trả lại bằng sức bền.",
    "Gợi ý ở đây chỉ là xu hướng. Cơ thể bạn mới là người thầy chính xác nhất, hãy để ý nó phản ứng sau mỗi bữa.",
    "Đổi một thói quen ăn mỗi tháng là đủ. Đổi cùng lúc quá nhiều, cả cơ thể lẫn ý chí đều dễ bỏ cuộc."
  ];
  T.an_uong = "Hành bản mệnh {hanhMenh} và cung Tật Ách có {sao}: nhịp ăn và nhóm vị hợp với cơ địa.";

  M.van_dong = [
    "Có người chạy bộ mỗi sáng thấy sảng khoái cả ngày, có người thử ba lần đã bỏ vì thấy cực hình. Không phải ai lười, chỉ là môn ấy không hợp. Mục này gợi ý kiểu vận động hợp với cơ địa và tính cách của {ten}, để việc giữ sức thành niềm vui chứ không phải nghĩa vụ.",
    "Phòng tập nào đầu năm cũng đông, đến tháng ba thì thưa dần. Quyết tâm thì có, nhưng môn tập không vừa với người tập nên khó kéo dài. Người hợp nhịp nhanh cần môn có chút ganh đua; người cần tĩnh lại hợp với những môn chậm, đều và sâu. Lá số gợi ra bạn thuộc nhóm nào.",
    "Một con sông muốn trong thì phải chảy; nước đọng lâu ngày sẽ đục. Cơ thể cũng cần chuyển động để khí huyết lưu thông, nhưng mỗi dòng sông chảy một tốc độ. Phần này đọc từ cung Mệnh, cung Tật Ách và ngũ hành để tìm tốc độ chảy hợp với bạn.",
    "Một chú chó cần được chạy mỗi ngày, một chú mèo chỉ cần vài phút vờn đồ chơi; bắt đổi cho nhau thì cả hai đều khổ. Con người cũng có nhu cầu vận động rất khác nhau. Mục này xem cơ thể của {ten} cần được chạy, được vươn, hay cần được thả lỏng."
  ];
  K.van_dong = [
    "Môn tập tốt nhất là môn bạn còn muốn quay lại vào tuần sau. Hãy chọn theo niềm vui trước, theo hiệu quả sau.",
    "Mười lăm phút mỗi ngày bền hơn hai tiếng mỗi tháng. Cơ thể nhớ những gì được lặp lại đều đặn.",
    "Nếu đang có vấn đề sức khỏe, hãy hỏi bác sĩ trước khi bắt đầu một môn mới, dù môn ấy nhẹ đến đâu."
  ];
  T.van_dong = "Tính của {sao} thủ Mệnh và ngũ hành bản mệnh: kiểu vận động dễ duy trì và hợp với cơ địa.";

  M.giac_ngu = [
    "Có người đặt lưng là ngủ, có người nằm cả tiếng vẫn nghĩ chuyện hôm nay, chuyện ngày mai. Có người như chim sơn ca thức dậy cùng mặt trời, có người như cú đêm, đầu óc sáng nhất sau mười giờ tối. Mục này đọc lá số của {ten} để xem nhịp ngủ, nhịp thức nào là tự nhiên với bạn.",
    "Một đêm ngủ ngon có thể làm nhẹ những lo lắng tưởng không gỡ nổi, và một tuần mất ngủ có thể biến chuyện nhỏ thành núi. Giấc ngủ là nơi cơ thể và tâm trí tự sửa chữa. Phần này tìm những thứ dễ làm giấc ngủ của bạn chập chờn, và cách để ngủ sâu hơn.",
    "Đồng hồ trên tường chỉ cùng một giờ cho mọi người, nhưng đồng hồ trong cơ thể thì mỗi người một khác. Sống ngược với đồng hồ bên trong lâu ngày giống như lái xe mà kéo hờ phanh tay: vẫn chạy, nhưng mòn nhanh. Lá số gợi ý đồng hồ bên trong của bạn đang chạy theo nhịp nào.",
    "Ai từng chăm con nhỏ đều biết, chỉ vài tháng ngủ đứt quãng là đủ khiến tâm trạng, trí nhớ và sức đề kháng tụt hẳn. Giấc ngủ là nền móng mà ta chỉ nhận ra khi nó lung lay. Mục này đọc lá số để xem giấc ngủ của {ten} dễ bị lay bởi điều gì: lo nghĩ, nhịp làm việc, hay thói quen buổi tối."
  ];
  K.giac_ngu = [
    "Giấc ngủ không phải phần thưởng sau khi xong việc, mà là một phần của chính công việc giữ sức.",
    "Hãy cho đầu óc một nghi thức tắt máy trước khi ngủ: tắt màn hình, ghi ra giấy việc ngày mai, rồi buông.",
    "Nếu mất ngủ kéo dài nhiều tuần, hãy đi khám. Đó là lời nhắc của cơ thể, đừng chỉ cắn răng chịu đựng."
  ];
  T.giac_ngu = "{sao} thủ Mệnh và cung Tật Ách gợi ra nhịp thức ngủ tự nhiên và những thứ dễ làm giấc ngủ chập chờn.";

  M.va_cham = [
    "Có người cả năm chẳng va quệt gì, có người cứ vài tháng lại trầy tay, trẹo chân, vấp bậc cửa. Phần nhiều không phải xui, mà vì vội, vì mải nghĩ, vì sự chú ý bị kéo đi chỗ khác. Mục này đọc lá số của {ten} để chỉ ra những lúc và những nơi bạn dễ sơ ý nhất, đọc như một lời nhắc cẩn trọng.",
    "Người lái xe lâu năm biết đoạn đường nào hay có ổ gà, khúc cua nào hay khuất tầm nhìn, và tự giảm tốc khi tới đó. Lá số cũng có những đoạn đường như thế: không phải chỗ nhất định xảy ra chuyện, mà là chỗ nên đi chậm. Phần này đánh dấu những khúc cua ấy trên bản đồ của bạn.",
    "Tai nạn nhỏ thường đến vào lúc ta tưởng an toàn nhất: đang vội đi đón con, đang bực một chuyện ở chỗ làm, đang làm một việc quen đến mức không cần nhìn. Biết mình dễ sơ ý trong trạng thái nào là cách phòng tốt nhất. Mục này gợi ra trạng thái ấy từ các sát tinh trong lá số.",
    "Có người làm việc với đôi tay rất khéo nhưng lại hay va đầu vào cánh tủ, có người đi đường cẩn thận nhưng nấu ăn hay bỏng tay. Sơ ý thường có quy luật riêng của nó. Phần này tìm quy luật ấy trong lá số của bạn, để nhắc mình chậm lại đúng lúc, đúng chỗ."
  ];
  K.va_cham = [
    "Chậm lại năm giây ở chỗ quen là cách phòng tai nạn rẻ nhất. Phần lớn va chạm đến từ sự vội.",
    "Hãy đọc phần này như biển báo bên đường: không để sợ, mà để giảm tốc đúng chỗ.",
    "Những ngày đầu óc rối, hãy tránh lái xe đường dài hay làm việc với dụng cụ sắc. Để mai làm cũng chưa muộn."
  ];
  T.va_cham = "Kình Dương, Đà La, Hỏa Tinh, Linh Tinh, Thiên Hình quanh cung Mệnh và Tật Ách: những lúc dễ sơ ý, nên đi chậm.";

  M.hoi_phuc = [
    "Sau một trận ốm, có người ba ngày đã khỏe lại như chưa có gì, có người mất cả tháng mới lấy lại sức. Sau một cú vấp trong đời cũng thế. Khả năng hồi phục là thứ vốn ít ai để ý cho đến khi cần đến. Mục này đọc lá số để xem {ten} hồi lại nhanh hay chậm, và nhờ điều gì.",
    "Cây tre gặp bão thì cong rạp xuống, bão qua lại đứng thẳng; cây gỗ cứng đứng hiên ngang nhưng gió lớn có khi gãy ngang. Sức bền không chỉ là không ngã, mà là biết đứng dậy. Phần này xem bạn giống cây tre hay cây gỗ, và thứ gì giúp bạn đứng dậy sau mỗi cơn gió.",
    "Có người hồi sức nhờ ngủ một giấc thật dài, có người nhờ một chuyến đi xa, có người nhờ được ngồi với bạn thân, có người cần ở một mình hoàn toàn. Không có công thức chung. Lá số gợi ra liều thuốc hồi sức hợp nhất với bạn, để lần tới khi kiệt sức, bạn biết tìm đến đâu.",
    "Một cánh đồng sau mùa gặt cần thời gian nghỉ: có ruộng chỉ vài tuần đã xanh lại, có ruộng phải bón thêm mới hồi. Sức người cũng có lúc hồi nhanh, có lúc hồi chậm, tùy tuổi, tùy cách sống, tùy cả cơ địa. Mục này đọc lá số để xem {ten} hồi sức bằng gì nhanh nhất, và điều gì vô tình làm sức hao mòn."
  ];
  K.hoi_phuc = [
    "Hồi phục cũng cần thời gian như làm việc. Hãy xếp lịch cho nó, đừng chỉ nghỉ khi đã kiệt.",
    "Khi đã biết liều thuốc hồi sức của mình, hãy giữ nó trong tầm tay: một nơi chốn, một người, một thói quen.",
    "Mỗi lần đứng dậy sau vấp ngã, bạn lại hiểu thêm về sức bền của chính mình. Hãy ghi nhớ điều đó."
  ];
  T.hoi_phuc = "Thiên Giải, Địa Giải, Giải Thần, Thiên Y và vòng Tràng sinh: khả năng hồi sức sau ốm đau, vấp ngã.";

  M.viec_suc = [
    "Lời khuyên sức khỏe hay gặp nhất là ngủ đủ, ăn lành, tập đều, và ai cũng biết cả. Cái khó không nằm ở biết, mà ở chọn việc nào làm trước cho hợp với mình. Phần này rút từ phần thân tâm của {ten} ra ba việc cụ thể, đặt đúng chỗ cơ thể bạn cần nhất.",
    "Bảo dưỡng một ngôi nhà không bắt đầu bằng việc sơn lại mặt tiền, mà bằng việc vá mái dột và thông cống. Cơ thể cũng có những chỗ ưu tiên như vậy. Ba việc dưới đây là phần vá mái, thông cống, được chọn theo chỗ chịu tải trong lá số của bạn.",
    "Một thói quen nhỏ giữ được mười năm có sức mạnh hơn một kế hoạch lớn bỏ dở sau hai tuần. Vì thế ba việc dưới đây được chọn sao cho đủ nhỏ để bắt đầu ngay hôm nay, và đủ hợp với cơ địa để bạn không thấy mình đang phải gồng."
  ];
  K.viec_suc = [
    "Sức khỏe là khoản để dành duy nhất không ai rút hộ được. Hãy gửi vào đều đặn mỗi ngày một ít.",
    "Bắt đầu với việc dễ nhất. Khi nó đã thành nếp, việc thứ hai sẽ nhẹ hơn nhiều.",
    "Ba việc này đi kèm, chứ không thay thế, lịch khám sức khỏe định kỳ của bạn."
  ];
  T.viec_suc = "Rút từ cung Tật Ách, ngũ hành và nhịp sinh học: ba việc cụ thể để giữ sức bền.";

  /* ======================================================================
   * VI. THIÊN THỜI — Đại vận và lưu niên
   * ==================================================================== */

  M.thoi_gian = [
    "Cùng một hạt giống, gieo vào tháng Giêng thì nảy mầm, gieo vào tháng Mười có khi thối. Hạt không đổi, chỉ có mùa đổi. Tử Vi nhìn đời người cũng như vậy: lá số là hạt giống, còn thời gian là mùa. Trước khi xem các chặng của {ten}, mục này giải thích thời gian trong Tử Vi vận hành theo những vòng nào.",
    "Có những năm làm gì cũng thuận, có những năm cố mấy cũng như đẩy xe lên dốc. Người ta hay gọi đó là “vận”. Trong Tử Vi, vận không phải thứ mơ hồ mà có cấu trúc rõ ràng: chặng mười năm, từng năm, rồi từng tháng, lồng vào nhau như những bánh răng trong một chiếc đồng hồ.",
    "Một bản nhạc có nhịp lớn của cả bài, nhịp của từng khổ và nhịp của từng ô nhịp nhỏ. Người nghe tinh ý cảm được cả ba lớp cùng lúc. Thời gian trong lá số cũng có ba lớp như thế. Hiểu cách chúng chồng lên nhau, bạn sẽ đọc được những phần sau mà không bị rối."
  ];
  K.thoi_gian = [
    "Lá số là bản đồ, thời gian là thời tiết. Biết cả hai, bạn chọn được lúc nào nên đi, lúc nào nên nghỉ.",
    "Không có chặng nào chỉ toàn xấu hay chỉ toàn tốt. Mỗi mùa có phần việc riêng của nó.",
    "Hãy đọc các chặng phía sau như dự báo dài hạn: đủ để chuẩn bị, chưa đủ để quyết định thay bạn."
  ];
  T.thoi_gian = "Đại vận mười năm, tiểu hạn từng năm và nguyệt hạn từng tháng: ba lớp thời gian lồng vào nhau.";

  M.ban_do_van = [
    "Đi một chuyến đường dài, ai cũng muốn biết trước đoạn nào đường cao tốc, đoạn nào đèo dốc, đoạn nào có trạm nghỉ. Biết trước không làm con đường ngắn lại, nhưng giúp ta không hoảng khi gặp dốc. Mục này trải toàn bộ các chặng mười năm trong đời {ten} lên một đường thẳng để nhìn từ xa.",
    "Nhìn lại cuộc đời của ông bà, cha mẹ, ta thường thấy rõ những chặng: chặng vất vả lập nghiệp, chặng ổn định, chặng an nhàn. Lúc đang sống trong đó thì không ai thấy rõ như vậy. Bản đồ đại vận giúp bạn nhìn đời mình từ trên cao, như nhìn một dòng sông từ đỉnh núi.",
    "Mười năm là khoảng đủ dài để đổi một con người: đổi nghề, đổi chỗ ở, đổi cả cách nghĩ. Tử Vi chia đời người thành những chặng mười năm như thế, mỗi chặng ứng với một cung và mang màu của cung ấy. Phần này cho bạn thấy cả chuỗi chặng, từ thuở nhỏ đến tuổi xế chiều."
  ];
  K.ban_do_van = [
    "Chặng thấp trên bản đồ không phải vực thẳm, chỉ là đoạn đường cần đi chậm và mang theo nhiều nước hơn.",
    "Hãy đánh dấu chặng hiện tại và chặng kế tiếp. Hai chặng ấy đáng để bạn chuẩn bị nhất lúc này.",
    "Nhìn cả bản đồ để thấy không có chặng nào kéo dài mãi. Dốc rồi sẽ qua, đỉnh rồi cũng tới lúc xuống."
  ];
  T.ban_do_van = "Các chặng đại vận mười năm khởi từ cung Mệnh theo {cuc}: điểm từng chặng và vị trí chặng đang đi.";

  M.chang_nay = [
    "Khi đang đứng giữa một khu rừng, ta chỉ thấy những thân cây trước mặt, khó biết mình đã đi được nửa đường hay mới bắt đầu. Đời người cũng thế, đang ở trong một chặng thì khó nhìn ra hình dáng của nó. Mục này soi chặng mười năm mà {ten} đang đi: nó mang màu gì, mở ra cửa nào, và đòi hỏi điều gì.",
    "Có những giai đoạn ta cảm thấy mọi thứ đang dịch chuyển, dù không gọi được tên: những ưu tiên cũ không còn hấp dẫn, những mối quan tâm mới nổi lên. Đó thường là dấu hiệu của một chặng vận đang định hình. Phần này đặt tên cho chặng bạn đang sống, để bạn sống nó có chủ đích hơn.",
    "Người đi biển biết rằng con nước đang lên hay đang ròng quyết định nên ra khơi hay nằm bờ. Chặng đại vận hiện tại là con nước của bạn trong mười năm này. Biết nước đang lên, bạn mạnh dạn hơn; biết nước đang ròng, bạn neo thuyền chắc hơn và chờ con nước sau.",
    "Hỏi một người rằng mười năm trước họ có hình dung được cuộc sống hôm nay không, phần đông sẽ lắc đầu. Mười năm đủ để đổi gần như mọi thứ. Mục này không nói về mười năm đã qua, mà về mười năm {ten} đang ở giữa: chặng này nghiêng về điều gì, và đang mời bạn học bài gì."
  ];
  K.chang_nay = [
    "Mỗi chặng đều có một bài học chính. Nhận ra bài học sớm, chặng ấy sẽ bớt nặng đi nhiều.",
    "Hãy tự hỏi: trước khi chặng này khép lại, mình muốn hoàn thành điều gì để mang sang chặng mới?",
    "Sống trọn vẹn chặng hiện tại là cách chuẩn bị tốt nhất cho chặng sau, hơn mọi dự tính xa xôi."
  ];
  T.chang_nay = "Đại vận hiện tại đóng ở cung {cung} có {sao}: màu của chặng mười năm bạn đang sống.";

  M.chang_toi = [
    "Những người từng trải hay nói: lúc tốt nhất để chuẩn bị cho mùa đông là khi trời còn nắng. Chặng tới trong đời cũng nên được nhìn từ khi chưa bước vào. Mục này xem trước chặng mười năm kế tiếp của {ten}: đường sẽ êm hơn hay lắm đá hơn, và nên mang theo gì.",
    "Bước qua một ngưỡng tuổi mới, nhiều người thấy mình như vừa đổi mùa: những gì từng hợp bỗng chật, những gì từng xa bỗng gần. Sự chuyển chặng ấy hiếm khi đến đột ngột mà thường báo trước vài năm. Phần này giúp bạn đọc những tín hiệu báo trước, để bước sang chặng mới không bị bất ngờ.",
    "Trước khi rẽ vào một con đường mới, người lái xe cẩn thận nhìn biển báo từ xa và giảm tốc kịp lúc. Chặng đại vận kế tiếp là khúc rẽ phía trước của bạn. Biết nó dẫn về đâu, bạn có thời gian sắp xếp hành lý, chọn người đồng hành, và đổi số cho hợp.",
    "Mỗi lần chuyển nhà, ta mới nhận ra mình đã tích bao nhiêu thứ không còn dùng. Chuyển chặng đời cũng thế: muốn mang theo cái mới, phải dám bỏ lại vài thứ cũ. Phần này xem chặng tới của bạn cần mang theo gì, và nên nhẹ nhàng để lại những gì."
  ];
  K.chang_toi = [
    "Chuẩn bị cho chặng tới không có nghĩa là bỏ dở chặng này, mà là gieo sẵn vài hạt giống cho mùa sau.",
    "Nếu chặng tới sáng hơn, hãy chuẩn bị năng lực để đón; nếu mỏng hơn, hãy chuẩn bị nền để đỡ.",
    "Không ai bước vào một chặng mới mà hoàn toàn sẵn sàng. Đủ hiểu đường đi là đã hơn phần đông."
  ];
  T.chang_toi = "Đại vận kế tiếp đóng ở cung {cung} có {sao}: chặng mười năm sắp tới và những gì nên chuẩn bị.";

  M.dinh_cao = [
    "Có người đạt đỉnh ở tuổi ba mươi rồi dành phần đời còn lại để nhớ về nó, có người đến tuổi sáu mươi mới chạm tới điều mình mong nhất. Đỉnh cao không có lịch chung. Mục này đọc toàn bộ các chặng vận của {ten} để xem chặng nào hội đủ điều kiện nhất để đời bạn nở rộ.",
    "Leo núi, người ta thường nghĩ đỉnh là đích. Nhưng ai từng leo đều biết, đỉnh chỉ là một điểm, cả hành trình mới là thứ đọng lại. Dẫu vậy, biết đỉnh nằm ở đâu giúp ta chia sức, không kiệt quá sớm. Phần này chỉ ra những đỉnh trong đời bạn trên bản đồ đại vận.",
    "Đỉnh cao không nhất thiết là chức vị hay tài sản lớn nhất. Với người này, đó là lúc gia đình đầy đủ nhất; với người kia, là lúc làm được việc mình tâm huyết nhất. Lá số cho thấy chặng nào hội nhiều cát tinh nhất, còn ý nghĩa của đỉnh ấy là do bạn tự định.",
    "Nhiều người chỉ nhận ra mình từng ở đỉnh khi đã đi qua nó, rồi tiếc vì lúc ấy quá bận để tận hưởng. Biết trước đỉnh ở đâu không phải để ngồi chờ, mà để khi đến, ta đủ tỉnh táo mà sống trọn. Mục này tìm những quãng đời mà lá số của {ten} hội nhiều thuận lợi nhất."
  ];
  K.dinh_cao = [
    "Đỉnh cao chỉ đẹp khi ta còn sức tận hưởng nó. Hãy giữ sức khỏe và các mối quan hệ trên đường leo.",
    "Nếu đỉnh đã qua, hãy nhìn nó như nền móng; nếu đỉnh chưa tới, hãy nhìn nó như lý do để chuẩn bị.",
    "Đời người có thể có nhiều đỉnh nhỏ thay vì một đỉnh lớn. Đừng bỏ qua những đỉnh nhỏ ngay trước mặt."
  ];
  T.dinh_cao = "Chặng đại vận có điểm cao nhất và nhiều cát tinh hội nhất: nơi đời bạn dễ nở rộ.";

  M.nam_nay = [
    "Đầu năm, nhiều người hay xin một quẻ, đọc một lá số năm, không phải để biết trước mọi chuyện, mà để trong lòng có chút chuẩn bị. Mục này làm điều tương tự một cách có hệ thống: xem tiểu hạn năm nay của {ten} rơi vào cung nào, có những sao lưu nào chiếu đến, và năm này nghiêng về mở hay giữ.",
    "Mỗi năm có một màu riêng: năm của những khởi đầu, năm của gặt hái, năm của dọn dẹp và nghỉ ngơi. Sống thuận với màu của năm, mọi việc nhẹ nhàng hơn; sống ngược, ta dễ thấy như bơi ngược dòng. Phần này gọi tên màu của năm nay trong lá số của bạn.",
    "Thời tiết của một năm không quyết định ta sống thế nào, nhưng biết trời sẽ mưa nhiều thì ta mang ô, biết nắng gắt thì ta đội nón. Lưu niên trong Tử Vi là bản dự báo thời tiết cho một năm. Mục này đọc bản dự báo ấy cho năm nay của bạn.",
    "Có năm ta đặt ra mười mục tiêu rồi chẳng làm được mấy, có năm chỉ định làm một việc mà mọi thứ khác tự xếp vào chỗ. Biết năm nay của mình nghiêng về đâu giúp chọn đúng một việc để dồn sức. Phần này đọc tiểu hạn và sao lưu năm nay của {ten} để tìm ra việc ấy."
  ];
  K.nam_nay = [
    "Năm thuận thì mở rộng, năm chậm thì gia cố. Không có năm nào là năm bỏ đi cả.",
    "Hãy chọn một việc trọng tâm cho năm nay, thay vì mười việc dàn trải. Một việc làm trọn quý hơn mười việc dở dang.",
    "Dự báo là để chuẩn bị, không phải để lo trước. Phần còn lại của năm vẫn nằm trong tay bạn."
  ];
  T.nam_nay = "Tiểu hạn năm nay rơi vào cung {cung}, cùng các sao lưu chiếu đến: màu chủ đạo của năm.";

  M.nam_toi = [
    "Lập kế hoạch cho năm sau từ khi năm nay còn chưa hết là thói quen của những người biết đi trước một bước. Họ không đoán tương lai, họ chuẩn bị cho nó. Mục này xem trước năm tới trong lá số của {ten}, để bạn có thời gian sắp xếp những việc cần làm sớm.",
    "Có những cánh cửa chỉ mở trong một năm nhất định, và nếu không biết trước, ta có thể đi ngang mà không nhận ra. Có những ổ gà nếu biết trước thì chỉ cần bước tránh. Năm tới trong lá số của bạn có cả cửa mở lẫn ổ gà, và phần này chỉ ra cả hai.",
    "Nhìn năm tới giống như nhìn ra cửa sổ buổi sáng trước khi chọn quần áo: không biết hết những gì sẽ xảy ra trong ngày, nhưng đủ để biết nên mặc gì. Phần này đọc tiểu hạn và sao lưu của năm tới để bạn chọn hành trang cho đúng mùa.",
    "Người bán hàng Tết lâu năm không đợi tháng Chạp mới đi đặt hàng; họ chuẩn bị từ giữa thu. Năm tới cũng nên được đón như thế: biết trước nó mang màu gì, ta có cả một mùa để sửa soạn. Mục này đọc trước năm tới trong lá số của {ten}, để bạn bước vào với tâm thế sẵn sàng."
  ];
  K.nam_toi = [
    "Những việc quan trọng của năm tới nên được bắt đầu chuẩn bị từ những tháng cuối năm nay.",
    "Năm tới sáng hơn thì hãy sẵn sàng đón; mỏng hơn thì hãy chuẩn bị một chiếc ô ngay từ bây giờ.",
    "Biết trước một năm là đủ để đổi một kế hoạch, chưa đủ để đổi cả cuộc đời. Hãy dùng nó vừa phải."
  ];
  T.nam_toi = "Tiểu hạn năm tới rơi vào cung {cung}: những cửa mở và những chỗ cần đi chậm.";

  M.muoi_hai_thang = [
    "Người làm nông nhìn lịch theo tháng: tháng nào cày, tháng nào cấy, tháng nào để đất nghỉ. Nhịp ấy giúp họ không phí sức. Một năm của mỗi người cũng có tháng nên làm mạnh và tháng nên chậm lại. Mục này trải mười hai tháng của năm nay ra, để {ten} thấy nhịp nóng lạnh của từng tháng.",
    "Có người làm việc theo năm, có người theo quý, nhưng đời sống hằng ngày lại trôi theo tháng: tháng nhận lương, tháng đóng học phí, tháng có ngày giỗ, ngày Tết. Biết tháng nào thuận, tháng nào nên giữ giúp bạn xếp những việc lớn nhỏ cho hợp nhịp. Bảng nhiệt dưới đây làm việc đó.",
    "Một năm không đều như một đường thẳng; nó lên xuống như nhịp thở. Có tháng cơ hội tới dồn dập, có tháng chỉ nên ngồi yên củng cố. Nhìn bảng nhiệt mười hai tháng, bạn sẽ thấy năm nay của mình có hình dáng ra sao, và nên đặt việc gì vào khe nào."
  ];
  K.muoi_hai_thang = [
    "Tháng nóng để hành động, tháng mát để chuẩn bị. Đặt việc đúng tháng là đã thắng được một nửa.",
    "Đừng xếp mọi việc quan trọng vào cùng một tháng. Dàn đều sức là cách đi hết năm mà không kiệt.",
    "Bảng nhiệt là gợi ý, không phải lệnh cấm. Việc cần làm thì cứ làm, chỉ cần cẩn trọng hơn ở tháng mát."
  ];
  T.muoi_hai_thang = "Nguyệt hạn mười hai tháng tính từ cung tiểu hạn: tháng nào nóng, tháng nào mát trong năm nay.";

  M.tam_nam = [
    "Tám năm là khoảng đủ để một đứa trẻ vào lớp một rồi lên cấp hai, đủ để một cửa hàng nhỏ thành hình, đủ để một người đổi hẳn nghề. Nhìn trước tám năm, ta có thể xếp các việc lớn sao cho thuận nhịp. Mục này đặt tám năm tới của {ten} thành một hàng, năm nào mở, năm nào giữ.",
    "Người chơi cờ giỏi không chỉ nghĩ nước đi tiếp theo, mà nghĩ trước vài nước. Đời người cũng có những nước đi như vậy: năm nay chuẩn bị, năm sau bắt đầu, năm sau nữa mở rộng. Bảng tám năm dưới đây giúp bạn nhìn trước vài nước trên bàn cờ của mình.",
    "Khi nhìn từng năm riêng lẻ, ta dễ bị cuốn theo cảm giác năm này tốt, năm kia xấu. Khi nhìn cả chuỗi, ta thấy một nhịp: lên, lặng, lên, nghỉ. Nhịp ấy mới là điều đáng chú ý. Phần này cho bạn thấy nhịp tám năm tới trong lá số, để xếp việc theo sóng."
  ];
  K.tam_nam = [
    "Đặt những việc lớn vào năm mở, đặt việc gia cố vào năm giữ. Tám năm đi qua sẽ nhẹ nhàng hơn nhiều.",
    "Hãy đánh dấu năm có điểm cao nhất trong bảng. Đó là năm đáng để chuẩn bị ngay từ bây giờ.",
    "Năm giữ không phải năm mất. Đó là năm rễ cây đâm sâu, để đến năm mở cây vươn cao."
  ];
  T.tam_nam = "Điểm lưu niên của tám năm tới, tính từ năm nay: năm nào nên mở rộng, năm nào nên giữ.";

  M.viec_lon = [
    "Cưới hỏi, mua nhà, đổi việc là ba quyết định lớn mà phần đông chúng ta đều gặp, đôi khi dồn vào cùng vài năm. Làm cùng lúc cả ba thì áp lực chồng lên áp lực. Mục này đặt ba việc ấy lên ma trận tám năm của {ten}, để thấy năm nào hợp với việc nào.",
    "Người xưa kiêng cưới vào năm Kim Lâu, kiêng làm nhà vào năm Hoang Ốc, cho thấy từ lâu người ta đã muốn xếp việc lớn theo nhịp. Ngày nay không cần kiêng khem cứng nhắc, nhưng ý xếp việc theo nhịp vẫn còn hữu ích. Bảng dưới đây làm điều đó dựa trên lưu niên và các cung liên quan.",
    "Có năm tình cảm chín mà công việc còn chênh vênh, có năm công việc vững mà nhà cửa chưa thuận. Hiếm khi mọi thứ cùng thuận một lúc. Biết năm nào hợp việc gì, bạn có thể sắp thứ tự: việc nào làm trước, việc nào đợi thêm một năm cho chắc."
  ];
  K.viec_lon = [
    "Ma trận này là gợi ý thứ tự, không phải lệnh cấm. Hoàn cảnh thực tế của bạn vẫn là điều cân nhắc chính.",
    "Đừng dồn ba việc lớn vào cùng một năm nếu có thể giãn ra. Giãn ra là cách giữ sức và giữ hòa khí.",
    "Với năm được đánh dấu nên giữ, nếu buộc phải làm, hãy chuẩn bị kỹ hơn, chứ không cần hủy bỏ."
  ];
  T.viec_lon = "Ghép lưu niên tám năm với cung Phu Thê, Điền Trạch, Quan Lộc: năm hợp cưới hỏi, mua nhà, đổi việc.";

  M.tam_tai = [
    "Nhiều người nghe tới “năm tam tai” là thấy lo, hủy bớt kế hoạch, kiêng khem đủ thứ. Thật ra tam tai và xung Thái Tuế giống những tấm biển “đường trơn” hơn là lệnh cấm đi. Mục này giải thích rõ chúng là gì, khi nào {ten} gặp, và nên làm gì để đi cho vững.",
    "Có những năm mọi thứ cứ trục trặc lặt vặt: hỏng xe, ốm vặt, giấy tờ chậm trễ. Dân gian thường quy cho hạn tam tai hay năm phạm Thái Tuế. Lá số giúp phân biệt đâu là năm thật sự cần cẩn trọng, đâu chỉ là chuỗi xui ngẫu nhiên, và cách đi qua mà không lo thái quá.",
    "Một người đi đường biết trước có đoạn ngập nước sẽ chọn giờ đi, mang ủng, và đi chậm. Biết trước không làm nước rút, nhưng giúp người đi không bị ướt sũng. Tam tai và xung Thái Tuế là những đoạn ngập như thế; phần này chỉ ra chúng nằm ở đâu trong những năm tới.",
    "Ông bà ta xưa gặp năm hạn thường dặn con cháu đi đứng cẩn thận, bớt cãi vã, giữ hòa khí trong nhà. Những lời dặn ấy, bỏ đi phần kiêng khem, vẫn là lời khuyên rất tỉnh. Mục này giữ tinh thần đó khi đọc tam tai và xung Thái Tuế trong lá số của bạn: biết để giữ, không phải để sợ."
  ];
  K.tam_tai = [
    "Năm hạn là năm nên làm chắc, không phải năm nên sợ. Cẩn trọng hơn một chút là đủ.",
    "Gặp năm hạn, hãy ưu tiên giữ sức khỏe, giữ hòa khí trong nhà và giấy tờ rõ ràng. Ba điều ấy đỡ được nhiều chuyện.",
    "Lo lắng thái quá vì hạn có khi còn mệt hơn chính cái hạn. Biết rồi thì cứ đi tiếp, nhẹ chân mà tỉnh táo."
  ];
  T.tam_tai = "Năm tam tai và năm phạm, xung Thái Tuế trong những năm tới: khi nào cần đi chậm và giữ chắc.";

  /* ======================================================================
   * VII. ĐÚC KẾT — Tổng luận và cải mệnh
   * ==================================================================== */

  M.tu_hoa_mach = [
    "Một câu chuyện hay thường có một sợi chỉ đỏ xuyên suốt: điều nhân vật mong, điều họ nắm giữ, điều họ được biết đến, và điều họ trăn trở. Lá số cũng có một sợi chỉ như thế, được đánh dấu bằng bốn ngôi sao hóa. Mục này nối bốn điểm ấy lại để thấy mạch chuyện đời {ten}.",
    "Có bốn câu hỏi mà hầu như ai cũng từng tự hỏi: mình được gì, mình nắm gì, mình được nhìn nhận ra sao, và mình vướng ở đâu. Trong Tử Vi, bốn câu hỏi ấy ứng với Hóa Lộc, Hóa Quyền, Hóa Khoa và Hóa Kỵ. Đọc riêng từng sao đã có ích; đọc nối thành một mạch còn rõ hơn.",
    "Những dòng nước chảy trên một ngọn đồi trông như ngẫu nhiên, nhưng nhìn từ trên cao sẽ thấy chúng cùng đổ về vài thung lũng. Bốn sao hóa trong lá số cũng vậy: tưởng rời rạc ở bốn cung, nhưng khi nối lại, chúng vẽ ra hướng chảy chính của đời bạn.",
    "Có những người nhìn lại đời mình và thấy một điệp khúc: cái được nhiều nhất và cái vướng nhiều nhất hóa ra xoay quanh cùng một chuyện. Không hẳn là trùng hợp. Bốn sao hóa trong Tử Vi thường vẽ ra đúng điệp khúc ấy. Phần này nối chúng lại để {ten} nghe rõ giai điệu chính của đời mình."
  ];
  K.tu_hoa_mach = [
    "Khi đã thấy mạch tứ hóa, bạn sẽ nhận ra những điều tưởng rời rạc trong đời thật ra liên quan đến nhau.",
    "Dùng Lộc để nuôi, Quyền để làm, Khoa để giữ tiếng, và nhìn Kỵ như một bài học. Bốn sao, một con đường.",
    "Sợi chỉ đỏ không quyết định câu chuyện kết thúc thế nào, nó chỉ cho thấy câu chuyện xoay quanh điều gì."
  ];
  T.tu_hoa_mach = "Hóa Lộc, Hóa Quyền, Hóa Khoa, Hóa Kỵ năm sinh đóng ở bốn cung: mạch chuyện chính của lá số.";

  M.manh_mong = [
    "Không có ngôi nhà nào mọi bức tường đều dày như nhau: có tường chịu lực, có tường chỉ để ngăn phòng. Biết bức nào chịu lực, ta mới dám treo đồ nặng lên. Mục này xếp mười hai cung của {ten} theo điểm, từ dày nhất đến mỏng nhất, để thấy nên dựa vào đâu, nên gia cố chỗ nào.",
    "Nhìn bảng điểm của một học trò, người thầy tinh ý không chỉ nhìn môn điểm cao, mà còn nhìn khoảng cách giữa các môn. Khoảng cách ấy nói lên nhiều điều về cách học. Lá số cũng có bảng điểm mười hai cung, và khoảng cách giữa cung dày với cung mỏng nói lên cách đời bạn giữ thăng bằng.",
    "Một cây đàn có dây căng, dây chùng; người chơi phải biết dây nào cần lên lại cho đều tiếng. Đời người cũng có những mảng căng tràn và những mảng còn chùng. Phần này đặt cả mười hai cung lên một hàng, để bạn nhìn thấy chỗ dày, chỗ mỏng trên toàn lá số.",
    "Người huấn luyện giỏi không bắt cả đội tập giống nhau; họ xem mỗi người mạnh chỗ nào, yếu chỗ nào rồi mới xếp đội hình. Mục này làm điều tương tự với mười hai cung trong lá số của {ten}: xếp chúng từ chỗ dày đến chỗ mỏng, để biết nên đặt sức nặng vào đâu."
  ];
  K.manh_mong = [
    "Cung dày là nơi để dựa, cung mỏng là nơi để chăm. Đừng bỏ bê chỗ mỏng, cũng đừng mải chăm chỗ mỏng mà quên chỗ dày.",
    "Cung mỏng không phải cung xấu, chỉ là nơi bạn cần cẩn trọng hơn. Nhiều người trưởng thành nhất lại chính từ chỗ mỏng ấy.",
    "Một lá số cân bằng không phải lá số toàn điểm cao, mà là lá số có chủ nhân biết rõ chỗ nào cần đỡ."
  ];
  T.manh_mong = "Mười hai cung xếp theo điểm từ cao xuống thấp: chỗ dày để dựa và chỗ mỏng cần gia cố.";

  M.doi_chieu_bt = [
    "Khi đi khám, bác sĩ cẩn thận thường cho làm hai loại xét nghiệm khác nhau: kết quả trùng thì yên tâm, kết quả lệch thì xem kỹ hơn. Tử Vi và Bát Tự là hai cách đọc ngày giờ sinh rất khác nhau về phương pháp. Mục này đặt hai hệ cạnh nhau để xem chúng nói gì giống và gì khác về {ten}.",
    "Hai người họa sĩ vẽ cùng một người mẫu, một người vẽ bằng chì than, một người vẽ bằng màu nước. Hai bức tranh khác hẳn nhau, nhưng ai quen người mẫu đều nhận ra. Tử Vi vẽ đời bạn bằng sao và cung, Bát Tự vẽ bằng can chi và ngũ hành. Phần này đặt hai bức tranh cạnh nhau.",
    "Khi hai người bạn không quen biết nhau mà cùng nhận xét về ta một điều, ta thường tin điều đó hơn. Tử Vi và Bát Tự giống hai người bạn như thế, mỗi người nhìn ta từ một góc. Chỗ hai hệ cùng nói là chỗ đáng tin; chỗ hai hệ nói khác là chỗ đáng suy ngẫm thêm.",
    "Một căn phòng được đo bằng thước dây rồi đo lại bằng máy laser; nếu hai cách cho cùng một con số, người thợ yên tâm mà làm. Phần này dùng hai cây thước của phương Đông, Tử Vi và Bát Tự, để đo cùng một người. Những chỗ khớp và những chỗ vênh đều đáng để bạn chú ý."
  ];
  K.doi_chieu_bt = [
    "Chỗ hai hệ cùng gật đầu là chỗ bạn có thể dựa vào. Chỗ chúng nói khác là chỗ đời bạn còn nhiều lựa chọn.",
    "Hai hệ, một người. Đừng chọn tin riêng hệ nào, hãy dùng cả hai như hai ngọn đèn soi từ hai phía.",
    "Không hệ nào nói hết một con người. Phần còn lại nằm trong những gì bạn chọn làm mỗi ngày."
  ];
  T.doi_chieu_bt = "Tứ trụ và nhật chủ trong Bát Tự đặt cạnh cung Mệnh Tử Vi: chỗ hai hệ cùng nói và chỗ còn khác nhau.";

  M.mau_huong = [
    "Có người mặc màu xanh thì thấy tươi tỉnh, mặc màu đỏ lại thấy bức bối; có người ngồi làm việc quay mặt về một hướng thì tập trung hơn hẳn. Những cảm nhận nhỏ ấy, người xưa giải thích bằng ngũ hành. Mục này gợi ý màu sắc, hướng và khung giờ hợp với bản mệnh của {ten}, như một cách điều chỉnh nhỏ.",
    "Bước vào một căn phòng sơn màu dịu, nhiều người tự nhiên thấy lòng lắng xuống. Màu sắc, ánh sáng, hướng ngồi tác động lên tâm trạng nhiều hơn ta tưởng. Phong tục phương Đông gắn những điều ấy với ngũ hành. Phần này gợi ý những lựa chọn hợp mệnh, như chút gia vị cho đời sống thường ngày.",
    "Những điều chỉnh nhỏ thường dễ làm nhất: đổi màu ốp điện thoại, xoay bàn làm việc, chọn khung giờ cho việc quan trọng. Chúng không đổi được cả cuộc đời, nhưng giúp ta thấy thuận tay hơn mỗi ngày. Mục này dựa trên hành bản mệnh để gợi ý những điều chỉnh như thế."
  ];
  K.mau_huong = [
    "Màu và hướng hợp mệnh là gia vị, không phải món chính. Món chính vẫn là cách bạn sống và làm việc.",
    "Hãy thử một điều chỉnh nhỏ trong một tháng. Nếu thấy dễ chịu hơn, giữ lại; nếu không, cứ nhẹ nhàng bỏ qua.",
    "Đừng để màu sắc thành gánh nặng kiêng khem. Thứ khiến bạn thấy dễ chịu cũng là một kiểu hợp mệnh."
  ];
  T.mau_huong = "Hành bản mệnh {hanhMenh} ({napAm}): màu sắc, hướng và khung giờ nên ưu tiên.";

  M.nguoi_hop = [
    "Có những người ngồi cạnh thì ý tưởng tuôn ra, có người ở cạnh thì tự nhiên thấy mệt. Chuyện hợp người không chỉ là cảm tính, mà còn là nhịp, là cách hai người bù trừ cho nhau. Mục này gợi ý kiểu người dễ đưa {ten} lên, trong công việc, trong làm ăn và trong đời sống.",
    "Người xưa chọn bạn đồng hành, chọn người hùn vốn, chọn thầy cho con đều cân nhắc tuổi, mệnh, tính nết. Cách làm có khi máy móc, nhưng ý tưởng phía sau vẫn đúng: có những người bù được chỗ thiếu của ta. Phần này dùng ngũ hành và các cung trong lá số để phác kiểu người hợp với bạn.",
    "Một đội chèo thuyền không cần mọi người giống nhau; cần người giữ nhịp, người khỏe tay, người cầm lái. Muốn đi xa, bạn cũng cần những người bổ sung cho mình chứ không chỉ người giống mình. Mục này chỉ ra những vai bạn nên để người khác đảm nhận để cả đội cùng tới đích."
  ];
  K.nguoi_hop = [
    "Người hợp không phải người luôn đồng ý với bạn, mà là người khiến bạn tốt hơn khi ở cạnh họ.",
    "Hãy để ý ai khiến bạn thấy nhiều năng lượng hơn sau mỗi lần gặp. Đó là dấu hiệu đáng tin hơn mọi phép tính tuổi.",
    "Gợi ý về tuổi, mệnh chỉ để tham khảo. Sự tôn trọng và tin cậy mới là chất keo thật của mọi mối hợp tác."
  ];
  T.nguoi_hop = "Hành bản mệnh {hanhMenh} cùng cung Nô Bộc, Phu Thê: kiểu người dễ đưa bạn lên khi đồng hành.";

  M.giai_han = [
    "Khi biết trước có bão, người ta chằng chống nhà cửa, tích nước, gom đồ vào trong. Không ai ngăn được bão, nhưng chuẩn bị tốt thì thiệt hại nhỏ đi nhiều. Giải hạn, hiểu theo cách thiết thực, cũng như thế: không phải làm gì đó để đổi số, mà là những việc cụ thể giúp {ten} đi qua chặng khó vững vàng hơn.",
    "Mỗi vùng quê đều có cách “giải hạn” riêng, từ làm việc thiện, ăn chay vài ngày, đến đi lễ đầu năm. Điểm chung của những tục lệ ấy là khiến người ta sống chậm lại, tử tế hơn, cẩn trọng hơn. Mục này giữ phần cốt lõi đó và chuyển thành những việc cụ thể, hợp với lá số của bạn.",
    "Một con thuyền đi qua vùng nước động không cần thần chú, chỉ cần dây chắc, buồm hạ bớt và người lái tỉnh táo. Năm hạn cũng thế. Phần này liệt kê những việc nên làm để giảm sóng trong năm khó: giữ sức, giữ tiền, giữ người, và giữ lòng mình bình an."
  ];
  K.giai_han = [
    "Việc giải hạn tốt nhất là việc làm cho mình khỏe hơn, tỉnh hơn và tử tế hơn. Những thứ đó không bao giờ phí.",
    "Hãy chọn hai ba việc trong danh sách và làm thật đều, thay vì làm qua loa tất cả.",
    "Hạn đến rồi đi, nhưng thói quen tốt bạn xây trong năm hạn sẽ ở lại với bạn rất lâu."
  ];
  T.giai_han = "Đọc từ hành bản mệnh {hanhMenh}, cung tiểu hạn và các năm cần giữ: những việc thiết thực để đi qua chặng khó.";

  M.khong_quyet = [
    "Hai người sinh cùng giờ, cùng ngày, cùng năm, có lá số giống hệt nhau, vậy mà sống hai cuộc đời khác hẳn. Chuyện ấy không hiếm. Nó nhắc rằng lá số chỉ là bản đồ địa hình, còn ai đi đường nào, đi nhanh hay chậm, đi cùng ai, phần lớn vẫn do người cầm bản đồ quyết định.",
    "Gần đến cuối một bài luận dài, có lẽ {ten} đã thấy mình trong nhiều đoạn, và cũng có đoạn thấy chưa đúng. Cả hai cảm giác đều đáng giữ. Mục này nói rõ những điều lá số không thể và không nên quyết thay bạn, để bạn cầm tấm bản đồ này với tâm thế của người đi đường, không phải người chờ phán.",
    "Một hạt giống tốt vẫn cần người tưới, một mảnh đất cằn vẫn có thể thành vườn nhờ người chăm. Lá số cho biết hạt giống và đất đai, nhưng không cho biết người làm vườn sẽ chăm thế nào. Phần quan trọng nhất ấy, từ trước đến nay, vẫn luôn thuộc về bạn."
  ];
  K.khong_quyet = [
    "Lá số nói về địa hình, còn bước chân là của bạn. Hãy đi bằng đôi chân của mình, với tấm bản đồ trong túi.",
    "Điều lá số không quyết thay chính là phần đẹp nhất của đời người: lựa chọn, nỗ lực và lòng tốt.",
    "Hãy giữ lại những gì giúp bạn hiểu mình, và nhẹ nhàng bỏ qua những gì chỉ làm bạn thêm sợ hãi."
  ];
  T.khong_quyet = "Những điều lá số không quyết thay bạn: lựa chọn, nỗ lực, các mối quan hệ và cách bạn sống mỗi ngày.";

  M.cam_tay = [
    "Sau một chuyến đi dài, thứ ta giữ lại thường không phải cả cuốn nhật ký, mà là một tấm ảnh nhỏ trong ví. Sau một bài luận dài cũng vậy. Trang cuối này gói cả lá số của {ten} thành vài dòng ngắn và ba lời khuyên, đủ gọn để mang theo và đọc lại khi cần.",
    "Ai từng ôn thi đều biết giá trị của tờ giấy tóm tắt: mọi thứ quan trọng nhất nằm gọn trên một mặt giấy. Trang này là tờ tóm tắt cho lá số của bạn, gồm những điểm chính đáng nhớ nhất và vài lời khuyên ngắn để mở ra những lúc phân vân.",
    "Có những lời dặn ngắn của người thân mà ta nhớ cả đời, chỉ vì nó được nói đúng lúc và đủ gọn để nhớ. Trang cầm tay này cố làm điều tương tự: chắt lọc từ bảy phần của bài luận ra những gì cốt lõi nhất về bạn, gói vừa một trang giấy."
  ];
  K.cam_tay = [
    "Hãy cất trang này ở nơi dễ tìm. Những lúc phân vân, đọc lại một lần sẽ thấy lòng rõ hơn.",
    "Một lá số, một đời người, một trang giấy. Phần còn lại được viết bằng chính những ngày bạn sống.",
    "Cảm ơn bạn đã đọc đến đây. Mong tấm bản đồ này giúp bạn đi đường đời vững chân và nhẹ lòng hơn."
  ];
  T.cam_tay = "Gói cả lá số vào một trang: sao thủ Mệnh, cục, chặng đang đi, năm nay và ba lời khuyên.";
})(typeof window !== "undefined" ? window : globalThis);
