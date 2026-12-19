---
key: lich-su-tri-tue-nhan-tao
title: "Lịch sử trí tuệ nhân tạo: từ Turing đến ChatGPT và vì sao AI từng hai lần \"đóng băng\""
slug: lich-su-tri-tue-nhan-tao
summary: "Trí tuệ nhân tạo ra đời năm 1956, qua hai mùa đông rồi trở lại nhờ dữ liệu, GPU và Transformer. Các mốc chính có nguồn và bài học khi đọc tin AI hôm nay."
takeaways:
  - "AI không bắt đầu từ ChatGPT: ngành này đã 70 năm tuổi và từng hai lần hụt hơi vì hứa nhiều hơn làm được."
  - "Đợt trỗi dậy hiện nay đứng trên ba chân: dữ liệu lớn, sức tính toán của GPU và kiến trúc Transformer."
  - "Khi đọc tin AI, hãy hỏi công nghệ đó đã chạy được ngoài bản demo chưa, cần gì để chạy và ai kiểm tra khi kết quả sai."
category: news
tags:
  - chatgpt
date: 2026-12-19
draft: false
author: "Lê Tuấn Anh"
sources:
  - title: "A Proposal for the Dartmouth Summer Research Project on Artificial Intelligence (31/8/1955)"
    publisher: "J. McCarthy, M. L. Minsky, N. Rochester, C. E. Shannon (bản lưu tại Stanford University)"
    url: "https://www-formal.stanford.edu/jmc/history/dartmouth/dartmouth.html"
  - title: "A brief history of AI: how to prevent another winter (a critical review), PET Clinics 16(4), 2021"
    publisher: "A. Toosi, A. Bottino, B. Saboury, E. Siegel, A. Rahmim (bản arXiv)"
    url: "https://arxiv.org/abs/2109.01517"
  - title: "ImageNet Classification with Deep Convolutional Neural Networks (NIPS 2012)"
    publisher: "A. Krizhevsky, I. Sutskever, G. E. Hinton"
    url: "https://papers.nips.cc/paper_files/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html"
  - title: "Introducing ChatGPT (30/11/2022)"
    publisher: "OpenAI"
    url: "https://openai.com/index/chatgpt/"
  - title: "Computing Machinery and Intelligence, Mind LIX(236), tháng 10/1950"
    publisher: "A. M. Turing, Oxford Academic"
    url: "https://academic.oup.com/mind/article/LIX/236/433/986238"
  - title: "The Turing Test"
    publisher: "Stanford Encyclopedia of Philosophy"
    url: "https://plato.stanford.edu/entries/turing-test/"
  - title: "Artificial Intelligence: A General Survey (báo cáo Lighthill, tháng 7/1972)"
    publisher: "Sir James Lighthill, bản lưu tại Chilton Computing"
    url: "https://www.chilton-computing.org.uk/inf/literature/reports/lighthill_report/p001.htm"
  - title: "Deep Blue"
    publisher: "IBM"
    url: "https://www.ibm.com/history/deep-blue"
  - title: "AlphaGo"
    publisher: "Google DeepMind"
    url: "https://deepmind.google/research/breakthroughs/alphago/"
  - title: "Attention Is All You Need (12/6/2017)"
    publisher: "A. Vaswani và cộng sự, arXiv"
    url: "https://arxiv.org/abs/1706.03762"
  - title: "GPT-4 Technical Report (15/3/2023)"
    publisher: "OpenAI, arXiv"
    url: "https://arxiv.org/abs/2303.08774"
  - title: "AI Act enters into force (1/8/2024)"
    publisher: "European Commission"
    url: "https://commission.europa.eu/news-and-media/news/ai-act-enters-force-2024-08-01_en"
  - title: "The Nobel Prize in Physics 2024 (8/10/2024)"
    publisher: "Royal Swedish Academy of Sciences"
    url: "https://www.kva.se/en/news/the-nobel-prize-in-physics-2024/"
  - title: "The Nobel Prize in Chemistry 2024 (9/10/2024)"
    publisher: "Royal Swedish Academy of Sciences"
    url: "https://www.kva.se/en/news/the-nobel-prize-in-chemistry-2024/"
  - title: "The games that helped AI evolve"
    publisher: "IBM"
    url: "https://www.ibm.com/history/early-games"
  - title: "Đề cương môn học CTT303 Cơ sở trí tuệ nhân tạo (Chương trình Chất lượng cao, 2016)"
    publisher: "Trường Đại học Khoa học Tự nhiên, ĐHQG TP.HCM"
    url: "https://www.ctda.hcmus.edu.vn/wp-content/uploads/2016/01/CTT303_Co-so-tri-tue-nhan-tao.pdf"
---

Trí tuệ nhân tạo (AI) không bắt đầu từ ChatGPT. Ngành này chính thức ra đời tại hội thảo Dartmouth năm 1956, còn tên gọi thì đã có từ năm trước. Bảy mươi năm sau đó là một chặng đường nhiều thăng trầm, với hai lần "mùa đông" khi tiền và sự quan tâm rút đi gần hết. Xuyên suốt chặng đường ấy là cuộc đua giữa hai hướng đi: viết sẵn luật để máy làm theo, hay để máy tự học từ dữ liệu. Hướng thứ hai chỉ thật sự vượt lên từ năm 2012, và chính hướng này dẫn tới ChatGPT.

Bài viết dành cho người đi làm và sinh viên đang dùng AI hằng ngày, muốn biết công nghệ này từ đâu ra và nên tin đến mức nào. Đọc xong, bạn sẽ có vài câu hỏi đơn giản để tự đánh giá mỗi tin tức AI mới.

## Những cột mốc quan trọng trong lịch sử trí tuệ nhân tạo

| Năm | Sự kiện | Ý nghĩa |
|---|---|---|
| 1950 | Alan Turing đặt câu hỏi: máy có biết suy nghĩ không? | Câu hỏi mở đầu cho cả lĩnh vực |
| 1955 | Bản đề xuất hội thảo Dartmouth dùng thuật ngữ "artificial intelligence" | Lĩnh vực có tên gọi |
| 1956 | Hội thảo Dartmouth | Ngành AI chính thức ra đời |
| 1957 | Frank Rosenblatt chế tạo máy Mark I Perceptron | Mạng nơ-ron trở thành máy thật |
| 1962 | Chương trình cờ đam của Arthur Samuel thắng kỳ thủ Robert Nealey | Máy tự giỏi lên qua từng ván cờ |
| 1966 | ELIZA ra đời và báo cáo ALPAC chê dịch máy | Chatbot đầu tiên theo nhiều tài liệu |
| 1972 – 1973 | Báo cáo Lighthill ở Anh | Mùa đông AI thứ nhất bắt đầu |
| Đầu thập niên 1980 | Hệ chuyên gia được dùng trong doanh nghiệp | AI lần đầu mang lại doanh thu |
| Cuối 1980 – giữa 1990 | Mùa đông AI thứ hai | Thị trường hệ chuyên gia sụp đổ |
| 1997 | Deep Blue thắng Garry Kasparov | Máy thắng nhà vô địch cờ vua thế giới |
| 2011 | IBM Watson thắng các nhà vô địch Jeopardy! | Máy thắng người trong trò đố vui truyền hình |
| 2012 | AlexNet thắng cuộc thi nhận dạng ảnh ImageNet | Học sâu bắt đầu chiếm ưu thế |
| 2016 | AlphaGo thắng Lee Sedol | Máy thắng kỳ thủ cờ vây hàng đầu |
| 2017 | Transformer ra đời | Kiến trúc mà GPT-4 dựa vào |
| 2022 | ChatGPT ra mắt | AI đến tay người dùng phổ thông |

## Trí tuệ nhân tạo ra đời khi nào và ai được xem là cha đẻ?

Năm 1950, nhà toán học người Anh Alan Turing đăng bài "Computing Machinery and Intelligence" trên tạp chí *Mind*, mở đầu bằng câu hỏi: máy có biết suy nghĩ không? Thay vì sa vào chuyện định nghĩa thế nào là "suy nghĩ", Turing đề xuất một phép thử. Người hỏi chỉ được nhắn tin với hai bên, một bên là người, một bên là máy, rồi đoán xem bên nào là máy. Cách kiểm tra ấy về sau được gọi là **phép thử Turing**.

Năm năm sau, câu hỏi của Turing có tên gọi riêng. Ngày 31/8/1955, John McCarthy cùng Marvin Minsky, Nathaniel Rochester và Claude Shannon gửi bản đề xuất mời mười nhà nghiên cứu đến Dartmouth College làm việc trong hai tháng hè năm sau, với chủ đề họ gọi là "artificial intelligence". Nhiều bài viết tiếng Việt cho rằng thuật ngữ này ra đời tại hội thảo năm 1956, nhưng thực tế thuật ngữ đã nằm trong bản đề xuất từ một năm trước [1].

Vì vậy, câu hỏi ai là "cha đẻ" của AI không có một câu trả lời duy nhất. McCarthy hay được gọi như vậy, vì ông đứng tên đầu tiên trong bản đề xuất đặt tên cho ngành. Turing là người đặt ra câu hỏi ban đầu, còn hội thảo Dartmouth là công sức chung của cả bốn người. Ngay từ đầu, kỳ vọng đã đi trước máy móc: nhóm Dartmouth tin rằng chỉ cần một nhóm chuyên gia làm việc cùng nhau trong một mùa hè là có thể đạt bước tiến đáng kể.

## Hai hướng đi từ những năm đầu: viết luật hay cho máy tự học

Ngay sau Dartmouth, hai cách làm AI cùng xuất hiện. Cách thứ nhất là viết sẵn luật để máy suy luận, như Logic Theorist của Allen Newell và Herbert Simon, chương trình tự chứng minh được định lý toán học. Cách thứ hai là để máy tự rút kinh nghiệm. Ở IBM, Arthur Samuel viết chương trình chơi cờ đam trên máy IBM 701. Chương trình tự chơi hàng nghìn ván với chính mình và càng chơi càng giỏi, đến năm 1962 thì thắng kỳ thủ Robert Nealey. Theo IBM, Samuel gọi quá trình này là **học máy** (machine learning), thuật ngữ do chính ông đặt ra [15].

Năm 1957, Frank Rosenblatt ở Đại học Cornell chế tạo máy Mark I Perceptron theo cùng tinh thần tự học. Cỗ máy hoạt động theo kiểu **mạng nơ-ron nhân tạo**, gồm nhiều đơn vị tính toán nhỏ nối với nhau, mô phỏng đơn giản cách tế bào thần kinh truyền tín hiệu và tự điều chỉnh sau khi học từ ví dụ. Năm 1966, Joseph Weizenbaum ở MIT viết ELIZA, chương trình thường được xem là chatbot đầu tiên.

Cả hai hướng đều chạy tốt với những bài toán nhỏ, và chính những thành công ban đầu ấy khiến kỳ vọng tăng nhanh hơn nhiều so với khả năng của máy tính thời đó. Turing dự đoán đến khoảng năm 2000, máy tính sẽ giỏi đến mức người hỏi bình thường khó nhận ra sau năm phút trò chuyện. Khoảng cách giữa lời hứa và thực tế ấy là mầm mống của mùa đông đầu tiên.

## Mùa đông AI là gì và vì sao xảy ra hai lần?

Khi kỳ vọng không thành hiện thực, dòng tiền rút đi và sự quan tâm nguội dần. Giới nghiên cứu gọi những giai đoạn như thế là **mùa đông AI**. AI đã trải qua hai mùa đông và lần nào lời hứa cũng đi trước khả năng của công nghệ.

Mùa đông thứ nhất ập đến sau hai bản báo cáo. Năm 1966, báo cáo ALPAC ở Mỹ đánh giá rất thấp triển vọng của dịch máy, tức là dùng máy tính để dịch từ ngôn ngữ này sang ngôn ngữ khác. Ở Anh, Hội đồng Nghiên cứu Khoa học mời giáo sư James Lighthill viết báo cáo tổng quan về AI. Ông ký báo cáo vào tháng 7/1972, dù nhiều tài liệu ghi là năm 1973 [7]. Lighthill chỉ trích giới nghiên cứu chưa lường trước hiện tượng ông gọi là "bùng nổ tổ hợp": chỉ cần bài toán lớn hơn một chút, số trường hợp phải xét đã tăng vọt, vượt quá khả năng của máy tính thời đó.

Sau hai báo cáo, chính phủ Mỹ và Anh cắt dần tiền cho nghiên cứu AI ở các trường đại học. Cơ quan nghiên cứu quốc phòng Mỹ (DARPA) từng tài trợ nhiều cho AI suốt thập niên 1960, nay đòi mỗi dự án phải nêu rõ thời hạn và kết quả cụ thể. Hướng tự học cũng bị vạ lây. Năm 1969, Minsky chỉ ra perceptron có những giới hạn cơ bản, ngay cả bài toán logic đơn giản như XOR cũng không giải được, và nhận định này góp phần khiến mạng nơ-ron bị cắt tài trợ. Nguyên nhân của mùa đông thứ nhất vì thế khá rõ: máy tính quá yếu so với tham vọng, còn lời hứa thì đã đi quá xa.

## Hệ chuyên gia và mùa đông AI lần thứ hai

Đầu thập niên 1980, AI trở lại theo hướng thực tế hơn với **hệ chuyên gia**, và lần này cách viết luật thắng thế. Thay vì theo đuổi một cỗ máy biết suy nghĩ, các nhóm nghiên cứu phỏng vấn chuyên gia thật rồi ghi lại kinh nghiệm của họ thành hàng trăm quy tắc dạng "nếu… thì…", để máy làm tốt một việc cụ thể. MYCIN, phát triển từ giữa thập niên 1970, dùng khoảng 600 quy tắc như vậy để chẩn đoán nhiễm trùng máu, chính xác ngang chuyên gia và tốt hơn hẳn bác sĩ nội trú. Hãng máy tính DEC dùng hệ R1 để cấu hình đơn hàng, và theo một bài tổng quan năm 2021, hệ thống này giúp hãng có thêm 40 triệu USD doanh thu trong gần bốn năm [2].

Ngay sau đó, dòng tiền đổ vào. Nhật Bản đầu tư hơn 1,3 tỷ USD vào một kế hoạch mười năm, còn cả ngành AI tăng từ vài triệu USD năm 1980 lên hàng tỷ USD vào cuối thập niên. Bài tổng quan của Toosi và cộng sự gọi giai đoạn này là "mùa hè" của AI.

Rồi lịch sử lặp lại. Nhiều công ty không làm được như đã hứa, phần cứng không đáp ứng kịp yêu cầu riêng của hệ chuyên gia và DARPA lại cắt tài trợ. Mùa đông thứ hai kéo dài từ cuối thập niên 1980 đến giữa thập niên 1990, khó khăn đến mức nhiều nhà nghiên cứu tránh dùng cả từ "AI" và chuyển sang gọi là "informatics" hay "analytics". Bài học lặp lại lần thứ hai: viết luật bằng tay chỉ giúp máy giỏi một việc hẹp, trong khi kỳ vọng của thị trường rộng hơn nhiều.

## Hướng tự học âm thầm trở lại

Ngay giữa mùa đông thứ hai, nhiều nhóm nghiên cứu quay lại với mạng nơ-ron nhờ thuật toán **lan truyền ngược** (backpropagation), phương pháp giúp mạng tự điều chỉnh sau mỗi lần đoán sai. Bài báo nổi tiếng nhất về thuật toán này do David Rumelhart, Geoffrey Hinton và Ronald Williams viết, đăng trên tạp chí *Nature* tháng 10/1986. Sang thập niên 1990, giới nghiên cứu thận trọng hơn hẳn và chuyển dần sang các phương pháp thống kê, ít gây chú ý nhưng dựa trên toán học và học từ dữ liệu thực tế.

Công chúng thì nhớ đến các trận đấu giữa người và máy. Tháng 5/1997 tại New York, máy Deep Blue của IBM thắng nhà vô địch cờ vua thế giới Garry Kasparov với tỉ số 3,5 – 2,5, một năm sau khi Kasparov thắng chính cỗ máy này. Năm 2011, hệ thống Watson cũng của IBM thắng các nhà vô địch của chương trình đố vui truyền hình Jeopardy! Những trận đấu ấy cho thấy máy đã giỏi trong những việc rất cụ thể, nhưng hướng tự học vẫn còn thiếu dữ liệu và sức máy để bứt phá.

## Năm 2012: bước ngoặt của học sâu

Cuối thập niên 2000, hai thứ còn thiếu ấy lần lượt xuất hiện. Năm 2009, bộ dữ liệu ImageNet ra đời với hàng triệu ảnh đã được gắn nhãn, chẳng hạn "con mèo" hay "chiếc xe". Đến năm 2011, GPU (chip đồ họa, vốn được làm ra để xử lý hình ảnh) đã đủ mạnh để huấn luyện các mạng nơ-ron lớn nhanh hơn nhiều.

Năm 2012, dữ liệu, phần cứng và thuật toán cùng hội tụ trong AlexNet, mạng nơ-ron của Alex Krizhevsky, Ilya Sutskever và Geoffrey Hinton. AlexNet dùng **học sâu** (deep learning), tức mạng nơ-ron nhiều lớp tự rút ra quy luật từ dữ liệu. Trước đó, muốn máy nhận dạng ảnh, các nhà nghiên cứu phải tự thiết kế sẵn những đặc điểm cần tìm, còn AlexNet học trực tiếp từ ảnh gốc. Mạng này chạy trên GPU và thắng cuộc thi ImageNet với tỉ lệ lỗi 15,3% (theo cách tính của cuộc thi), bỏ xa đội xếp thứ hai ở mức 26,2% [3].

Từ đây, hướng tự học vượt lên dẫn trước, và sự kiện năm 2012 thường được xem là khởi đầu cho làn sóng phát triển thứ ba của AI. Bốn năm sau, tháng 3/2016 tại Seoul, AlphaGo của DeepMind thắng kỳ thủ cờ vây Lee Sedol với tỉ số 4 – 1.

## Từ Transformer đến ChatGPT: bước tiến của mô hình ngôn ngữ

Ngày 12/6/2017, Ashish Vaswani và bảy đồng tác giả đăng bài báo "Attention Is All You Need", giới thiệu kiến trúc mạng nơ-ron mới có tên **Transformer**. Transformer chỉ dựa vào cơ chế "attention": khi xử lý một từ, mô hình tự xác định những từ nào khác trong câu là quan trọng nhất để hiểu từ đó.

GPT-4 của OpenAI được xây dựng trên kiến trúc này. GPT-4 thuộc loại **mô hình ngôn ngữ lớn**, tức chương trình được huấn luyện trên lượng văn bản khổng lồ để viết tiếp văn bản. Theo báo cáo kỹ thuật của OpenAI, GPT-4 dựa trên Transformer và được huấn luyện để dự đoán từ tiếp theo. Nói đơn giản, cốt lõi của chatbot hiện nay vẫn là hướng tự học từ dữ liệu mà Samuel và Rosenblatt theo đuổi từ thập niên 1950, chỉ có điều ở quy mô lớn hơn rất nhiều.

Ngày 30/11/2022, OpenAI ra mắt ChatGPT, được huấn luyện thêm cho việc trò chuyện từ một mô hình thuộc dòng GPT-3.5, chứ không phải GPT-3 như một số bài viết vẫn ghi [4]. Điểm mới của ChatGPT không nằm ở một thuật toán chưa ai biết, mà ở chỗ người dùng phổ thông chỉ cần gõ vào khung chat là dùng được mô hình ngôn ngữ lớn. Nếu bạn dùng chatbot hằng ngày, bài [ba thói quen giúp câu lệnh gửi AI rõ ràng hơn](/posts/clear-prompts-three-habits/) có vài gợi ý để câu trả lời dùng được ngay từ lần đầu.

## Những bước phát triển của AI từ năm 2023 đến nay

Từ năm 2023, AI không còn chỉ là chuyện của phòng thí nghiệm mà đã đi vào cả luật pháp lẫn giải Nobel. Tháng 3/2023, OpenAI công bố báo cáo kỹ thuật GPT-4. Ngày 1/8/2024, Đạo luật AI của Liên minh châu Âu có hiệu lực, nhằm thúc đẩy AI ở EU được phát triển và sử dụng có trách nhiệm. Tháng 10/2024, giải Nobel Vật lý được trao cho John Hopfield và Geoffrey Hinton vì những khám phá nền tảng giúp máy học bằng mạng nơ-ron. Cùng năm, một nửa giải Nobel Hóa học thuộc về Demis Hassabis và John Jumper của Google DeepMind nhờ công trình dự đoán cấu trúc protein; nửa còn lại thuộc về David Baker với công trình thiết kế protein bằng máy tính.

Với hướng tự học, giải Nobel năm 2024 khép lại một vòng dài. Từ lúc mạng nơ-ron bị cắt tài trợ năm 1969 đến khi được trao Nobel là hơn năm mươi năm, và tên tuổi Geoffrey Hinton gắn với ba cột mốc trên chặng đường ấy: lan truyền ngược năm 1986, AlexNet năm 2012 và giải Nobel năm 2024. Bài viết dừng ở những mốc đã được kiểm chứng. Các sản phẩm mới ra mắt hằng tháng sẽ được đề cập trong những bài riêng.

## Lịch sử AI qua trải nghiệm của một lập trình viên

Những năm đi học, từ khoảng 2012 đến 2016, AI với tôi là chuyện của sách vở và phim ảnh. Tôi biết đến AI qua môn Cơ sở trí tuệ nhân tạo, một môn học khó. Theo đề cương môn này của trường, sinh viên học cách cho máy giải bài toán bằng tìm kiếm (như thuật toán A* hay tìm nước đi trong trò chơi), biểu diễn tri thức bằng logic để máy tự suy luận và xây dựng hệ chuyên gia, rồi mới đến vài thuật toán học máy cơ bản như cây quyết định. Nhìn lại, môn học gói gọn đúng hai hướng đi trong bài này là viết luật và cho máy tự học, nhưng chưa có học sâu, dù AlexNet đã thắng cuộc thi ImageNet từ năm 2012. Ngoài giờ học, tôi biết thêm về AI qua những bản tin máy thắng người trong các trò chơi, như AlphaGo năm 2016, nhưng chưa hình dung được AI sẽ chạm vào công việc của mình ra sao. Cảm giác lúc ấy là tò mò nhiều hơn tin tưởng.

Những năm đầu đi làm, AI xuất hiện dày đặc trên báo và mạng xã hội, kèm theo nhiều lời hứa lớn. Tôi nghe về AI rất nhiều nhưng gần như không dùng tới, và có phần hoài nghi, vì những gì đọc được thường lớn hơn những gì thấy chạy được thật. Nhìn lại, đó cũng chính là khoảng cách giữa lời hứa và thực tế mà lịch sử AI đã lặp lại nhiều lần.

Cuối năm 2022, ChatGPT ra mắt và lần đầu tiên tôi thấy máy trò chuyện tự nhiên đến vậy. Cảm giác đầu tiên là bất ngờ, ngay sau đó là nghi ngờ: câu trả lời rất trôi chảy, nhưng tôi không chắc câu nào đúng, câu nào sai.

Đến nay, AI đã thành công cụ tôi dùng thường xuyên, và tôi đã thấy tận mắt AI làm rất nhanh nhưng cũng có lúc sai. Vì thế, tôi coi AI như một đồng nghiệp giỏi mà mọi kết quả đều cần người review, giống như những đoạn code tôi vẫn duyệt mỗi ngày.

Lần tới đọc một tin AI mới, bạn hãy tự hỏi công nghệ đó đã chạy được ngoài bản demo chưa, cần những gì để chạy và ai sẽ phát hiện khi kết quả sai.
