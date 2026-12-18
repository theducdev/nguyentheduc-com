---
title: "Chatbot tư vấn rèm, thảm trên Zalo và Fanpage"
description: "Cửa hàng rèm, thảm cần trả lời khách đúng giá, đúng tồn kho và biết lúc nào giao cho sale. Mình dựng chatbot như thế nào."
pubDatetime: 2026-12-18T01:02:00Z
readingTime: 5 phút đọc
tags: [chatbot, zalo, facebook, ai]
---

Một cửa hàng bán rèm và thảm nhờ mình xem giúp chuyện tin nhắn. Khách hỏi trên Zalo và Fanpage suốt ngày, mà câu hỏi nào cũng cụ thể: mẫu này giá bao nhiêu, còn hàng không, có ảnh thật không. Trả lời chậm là khách sang cửa hàng khác. Trả lời sai giá hoặc báo còn hàng khi đã hết thì còn tệ hơn.

Cái họ cần là một người trực thay, nói đúng giá, đúng tồn kho, và biết lúc nào phải gọi sale vào.

## Chatbot trả lời chung chung thì không bán được rèm

Mình thử nghĩ như người đứng quầy. Rèm và thảm có rất nhiều mẫu, mỗi mẫu một giá, một kích thước. Bot mà chỉ trả lời "bên em có nhiều mẫu đẹp, anh chị để lại số điện thoại nhé" thì khách bỏ đi ngay.

Nên mình cho bot đọc thẳng tài liệu sản phẩm của cửa hàng. Kỹ thuật này gọi là RAG: khi khách hỏi, bot tìm đúng đoạn tài liệu liên quan rồi mới trả lời dựa trên đó, không tự nghĩ ra. Mình dùng OpenAI cho phần này.

<figure class="post-sketch" data-sketch='{"type":"flow","steps":[{"t":"Zalo/Fanpage","s":"khách nhắn tin"},{"t":"Nhận diện","s":"khách cũ hay mới"},{"t":"AI (RAG)","s":"tư vấn theo SP"},{"t":"Kiểm tồn kho","s":"API Misa"},{"t":"Chốt đơn","s":"chốt hoặc chuyển sale"}],"labels":["tin nhắn","lịch sử","ý định mua","còn hàng"],"loop":null}'><figcaption>Luồng của chatbot, từ tin nhắn đầu tiên đến lúc chốt hoặc chuyển sale.</figcaption></figure>

## Bot phải nhớ khách là ai

Bước thứ hai trong luồng nhìn nhỏ nhưng mình thấy nó quan trọng. Khách cũ nhắn lại thì không ai muốn bị chào như người lạ. Mình cho bot lưu lịch sử trò chuyện vào database, nhờ vậy mỗi tin nhắn đến, bot biết đây là khách mới hay đã từng hỏi.

Bot cũng gửi được ảnh sản phẩm. Với rèm và thảm, mình đoán khách sẽ muốn xem ảnh trước, nên mình đưa phần này vào ngay từ đầu.

## Chốt đơn thì phải hỏi kho

Chỗ dễ làm sai nhất là tồn kho. Bot tư vấn xong, khách đồng ý, đến lúc chốt mới phát hiện mẫu đó hết hàng. Mình chọn kiểm tồn kho vào đúng lúc chốt, qua API của Misa, phần mềm cửa hàng đang dùng. Còn hàng thì chốt tiếp, không thì bot báo lại và gợi ý mẫu khác.

Mình không kiểm kho ở mỗi câu hỏi vì khách hỏi thăm thì nhiều, chốt thì ít. Gọi API liên tục chỉ làm bot chậm đi.

<figure class="post-sketch" data-sketch='{"type":"chat","title":"Hội thoại (minh hoạ)","messages":[{"from":"Khách","text":"mẫu thảm này còn không"},{"from":"Bot","text":"Mình kiểm kho rồi, còn hàng","me":true},{"from":"Khách","text":"ok chốt cho mình"},{"from":"Bot","text":"Mình chuyển bạn sang sale nhé","me":true}]}'><figcaption>Đoạn chat minh hoạ, không phải tin nhắn thật của khách.</figcaption></figure>

## Đơn lớn thì để người thật lo

Mình không muốn bot ôm hết. Đơn giá trị cao là chỗ khách hay cần một người thật nói chuyện, nên mình cho bot chuyển sang sale khi gặp loại đơn đó. Sale vào tiếp đúng lúc cần, khỏi phải ngồi canh từng khung chat.

Ngoài ra, cửa hàng còn có file kết quả quảng cáo. Mình làm thêm phần phân tích file đó để họ đọc nhanh, không phải ngồi lọc từng dòng.

## Mình nâng cấp thêm ở lần sau

Dùng một thời gian, cửa hàng nhờ mình chỉnh lại bản chatbot bán thảm (tháng 3/2026) vì có ba chỗ chưa vừa ý.

<figure class="post-sketch" data-sketch='{"type":"compare","left":{"title":"Bản đầu","items":["Khách im là bỏ qua","Chốt xong vẫn gợi ý","Khách sỉ hỏi như khách lẻ"]},"right":{"title":"Bản nâng cấp","items":["Nhắn lại sau 10 phút","Chốt xong là dừng","Khách sỉ chuyển cho sale"]},"arrow":true}'><figcaption>Những chỗ mình sửa sau khi cửa hàng dùng thử.</figcaption></figure>

Với đơn giá trị cao, nếu khách im lặng 10 phút thì bot nhắn lại một câu. Sau khi khách chốt đơn, bot dừng gợi ý, vì tiếp tục mời mua thêm lúc đó nghe rất phiền. Còn khách sỉ thì bot nhận ra qua từ khoá và lịch sử chat, thu tên, số điện thoại rồi chia ngẫu nhiên cho sale. Câu hỏi về sản phẩm ngoài dữ liệu cũng đi đường đó.

Lúc đầu mình nghĩ bot nên cố trả lời hết. Làm xong mới thấy bot biết dừng và giao việc cho người thì cửa hàng yên tâm hơn nhiều.

## Ai nên làm kiểu này

Theo kinh nghiệm của mình, kiểu này hợp với cửa hàng có nhiều mẫu, giá khác nhau, khách hỏi nhiều qua Zalo và Fanpage, và đã có phần mềm quản lý kho có API. Nếu bạn mới có vài chục mẫu và vài tin nhắn mỗi ngày thì tự trả lời còn rẻ hơn. Chatbot có chỗ dùng khi tin nhắn đã nhiều tới mức bạn bỏ sót khách.

<figure class="post-sketch" data-sketch='{"type":"list","title":"Nên làm khi","items":["Nhiều mẫu, nhiều mức giá","Khách hỏi Zalo và Fanpage mỗi ngày","Kho đã nằm trong phần mềm có API"],"mark":"check"}'><figcaption>Ba dấu hiệu cho thấy chatbot đáng làm.</figcaption></figure>

Nếu bạn muốn xem cách mình cho bot đọc dữ liệu từ Google Sheet thay vì tài liệu, mình có viết ở [bài chatbot Zalo trả lời theo Google Sheet](/posts/cach-lam-chatbot-zalo-tra-loi-theo-google-sheet). Các dự án khác nằm ở [trang dự án](/projects).

Cửa hàng bạn cũng đang trả lời khách bằng tay trên Zalo hay Fanpage thì nhắn Zalo mình (0834 869 558), mình xem giúp có làm được bot cho bạn không.
