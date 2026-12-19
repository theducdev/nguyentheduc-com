---
title: "Làm chatbot nên dùng Zalo OA hay Zalo cá nhân?"
description: "Mình đã làm chatbot cả trên Zalo OA lẫn Zalo cá nhân. Đây là cách mình chọn kênh trước khi viết dòng code nào."
pubDatetime: 2026-12-19T01:05:00Z
readingTime: 5 phút đọc
tags: [zalo, chatbot, n8n, automation]
---

Khi ai đó nhờ làm chatbot Zalo, câu đầu tiên mình hỏi là "khách của bạn đang nhắn vào đâu". Một tài khoản Zalo cá nhân, hay một Official Account (OA)? Câu trả lời quyết định gần hết cách mình làm.

Mình đã làm cả hai kiểu, nên kể theo ba dự án thật mình có trong tay.

## Ba dự án, hai kênh

Dự án đầu tiên chạy trên Zalo OA. Doanh nghiệp đưa tài liệu của họ, mình đưa vào Qdrant (một kho tìm kiếm theo ngữ nghĩa). Khách nhắn vào OA thì bot tìm đoạn liên quan, rồi AI soạn câu trả lời gửi lại. Mình dựng bằng n8n.

<figure class="post-sketch" data-sketch='{"type":"flow","steps":[{"t":"Zalo OA","s":"khách nhắn tin"},{"t":"Qdrant","s":"tìm đoạn liên quan"},{"t":"AI","s":"soạn câu trả lời"},{"t":"Zalo OA","s":"gửi phản hồi"}],"labels":["câu hỏi","ngữ cảnh","câu trả lời"],"loop":null}'><figcaption>Chatbot OA trả lời theo tài liệu riêng của doanh nghiệp.</figcaption></figure>

Dự án thứ hai cũng trên OA nhưng làm việc khác. Doanh nghiệp nhận nhiều tin nhắn, cần tách nhanh ai đang chốt đơn và ai hỏi làm đại lý. Mình dùng một AI Agent đọc hội thoại. Khách đồng ý đặt hàng thì nó trích tên, địa chỉ, số lượng theo loại, số điện thoại và ghi chú, rồi gửi về Telegram. Khách hỏi làm đại lý thì được ghi nhận và báo riêng.

Dự án thứ ba chạy trên Zalo cá nhân. Chủ tài khoản quản lý dữ liệu trong Google Sheet và muốn tư vấn khách ngay trên Zalo cá nhân của họ. Mình làm chatbot đọc Sheet để soạn câu trả lời dạng văn bản.

## Mình chọn kênh như thế nào

Mình không có công thức. Mình hỏi ba câu, và câu nào cũng xuất phát từ việc khách đang nhắn ở đâu.

<figure class="post-sketch" data-sketch='{"type":"list","title":"3 câu mình hỏi trước","items":["Khách đang nhắn vào OA hay Zalo cá nhân","Bot trả lời hay chỉ lọc tin","Dữ liệu nằm ở đâu: tài liệu hay Sheet"],"mark":"number"}'><figcaption>Ba câu hỏi đầu tiên khi chọn kênh cho chatbot.</figcaption></figure>

Nếu khách của bạn đã quen nhắn vào OA thì dựng bot trên OA. Đổi kênh nghĩa là bắt khách đổi thói quen, mà việc đó mình thấy khó hơn làm bot nhiều.

Nếu việc chính là tư vấn từ một bảng dữ liệu đã có sẵn, như dự án thứ ba, mình thấy Google Sheet là đủ. Chưa cần kho tìm kiếm ngữ nghĩa. Qdrant hợp hơn khi dữ liệu là tài liệu dài mà mình khó nhét vào các hàng cột.

<figure class="post-sketch" data-sketch='{"type":"compare","left":{"title":"Zalo OA","items":["Tài liệu dài: Qdrant","Lọc đơn, báo Telegram","Kênh của doanh nghiệp"]},"right":{"title":"Zalo cá nhân","items":["Dữ liệu trong Google Sheet","Tư vấn bằng văn bản","Kênh của một người"]},"arrow":false}'><figcaption>Hai kênh, ba dự án mình đã làm, đặt cạnh nhau.</figcaption></figure>

## Chỗ dễ làm sai

Mình nói phần này theo kinh nghiệm chung, không phải số liệu từ dự án nào. Với Zalo cá nhân, cách bot nối vào tài khoản phụ thuộc vào công cụ mình dùng. Vì vậy mình luôn nói trước với khách rằng chạy trên tài khoản cá nhân có rủi ro riêng so với kênh chính thức, và để họ quyết định. Việc này mình không muốn giấu.

Lỗi thứ hai mình hay gặp là bot trả lời mà không biết lúc nào nên im. Với bot lọc đơn, nếu AI Agent đoán sai ý định thì một đơn thật có thể trôi mất. Mình thường cho bot gửi cả đoạn hội thoại gốc cùng thông tin đã trích về Telegram, để người xử lý nhìn lại được ngay.

Thứ ba là dữ liệu. Bot tư vấn từ Sheet chỉ đúng khi Sheet đúng. Nếu một hàng giá trong Sheet đã cũ thì bot vẫn trả lời rất mượt, chỉ là sai. Mình luôn dặn khách giữ Sheet cập nhật trước khi trách bot.

## Ai nên chọn kênh nào

Mình hay khuyên thế này. Bạn là doanh nghiệp có OA, khách nhắn vào đó mỗi ngày: làm trên OA. Bạn là một người bán hàng, tư vấn thẳng bằng Zalo của mình và dữ liệu nằm trong Sheet: chatbot Zalo cá nhân đọc Sheet là cách gọn nhất, miễn là bạn chấp nhận rủi ro mình nói ở trên.

Nếu chưa chắc, bạn đừng vội chọn. Mình thường bắt đầu từ việc xem khách đang nhắn gì nhiều nhất, rồi mới quyết định kênh.

Bài này nối tiếp [cách làm chatbot Zalo trả lời theo Google Sheet](/posts/cach-lam-chatbot-zalo-tra-loi-theo-google-sheet). Bạn muốn xem một chatbot chạy thật ở shop bán hàng thì mình có bài về [chatbot tư vấn rèm, thảm](/posts/chatbot-ban-rem-tham-zalo-fanpage). Các dự án khác mình để ở [trang dự án](/projects).

Bạn đang phân vân giữa OA và Zalo cá nhân thì nhắn Zalo mình (0834 869 558), mình xem giúp kênh nào hợp với shop của bạn.
