---
title: "Bot nhóm Zalo tra cứu vật tư trong hai kho bằng n8n"
description: "Nhân viên nhắn mã vật tư vào nhóm Zalo, bot tra Google Sheet của hai kho và trả vị trí, số lượng. Mình làm thế nào và chỗ nào dễ sai."
pubDatetime: 2026-12-14T01:00:00Z
readingTime: 4 phút đọc
tags: [zalo, n8n, googlesheet, ai]
---

Một đơn vị có hai kho vật tư nhờ mình xem giúp: nhân viên cần biết một món đang nằm ở đâu và còn bao nhiêu, mà muốn hỏi ngay trong nhóm Zalo đang chat với nhau. Trước đó họ phải mở file kho, tìm mã, rồi gõ lại kết quả cho người hỏi. Hai kho thì phải mở hai file.

Mình làm một con bot đứng trong nhóm. Ai cần tra thì nhắn mã vật tư, vài giây sau bot trả vị trí và số lượng.

## Hỏi trong nhóm thì ai cũng gõ mỗi kiểu một khác

Lúc đầu mình nghĩ chỉ cần bắt đúng một mã rồi tra. Nhưng người ta không nhắn thống nhất. Có người gõ mã phụ, có người gõ mã đơn, có người thêm tên kho vào để khỏi tra nhầm bên kia.

Cuối cùng mình chia thành 3 kiểu nhập: mã phụ, mã đơn, và chỉ định kho. Với mỗi kiểu, bot biết cần tìm ở cột nào, và biết tìm ở một kho hay cả hai.

<figure class="post-sketch" data-sketch='{"type":"chat","title":"Nhóm Zalo (minh hoạ)","messages":[{"from":"Nhân viên","text":"VT-0123"},{"from":"Bot","text":"Kho 1: kệ B2, còn 40","me":true},{"from":"Nhân viên","text":"VT-0123 kho 2"},{"from":"Bot","text":"Kho 2: kệ A5, còn 12","me":true}]}'><figcaption>Tin nhắn mẫu để minh hoạ, mã và số lượng là giả định.</figcaption></figure>

## Việc mình để AI làm, và việc mình không để

Mình dùng n8n để nối mọi thứ. Tin nhắn trong nhóm Zalo đi vào n8n, rồi qua một bước GPT của OpenAI chỉ để nhận diện xem người này đang nhập kiểu nào. Bước đó không tự trả lời gì cả.

Sau khi biết kiểu nhập, n8n tra Google Sheet của kho tương ứng, một kho hoặc hai kho. Kết quả được xếp theo một khuôn cố định rồi gửi lại nhóm.

Mình chọn tách ra như vậy vì số lượng tồn kho là thứ không được phép sai. Nếu để AI tự đọc rồi tự trả lời, nó có thể nói trơn tru một con số không có trong Sheet. Mình chỉ cho AI phân loại, còn con số luôn lấy thẳng từ Sheet.

<figure class="post-sketch" data-sketch='{"type":"flow","steps":[{"t":"Nhóm Zalo","s":"nhắn mã vật tư"},{"t":"AI (GPT)","s":"nhận diện kiểu nhập"},{"t":"Tra Sheet","s":"1 hoặc 2 kho"},{"t":"Trả kết quả","s":"vị trí, số lượng"}],"labels":["tin nhắn","loại tra cứu","dữ liệu kho"],"loop":null}'><figcaption>Luồng của bot, chạy trên n8n.</figcaption></figure>

## Chỗ dễ làm sai khi tự làm

Phần này là kinh nghiệm chung của mình với loại bot tra cứu, không phải số liệu riêng của dự án.

Chỗ đầu tiên là dữ liệu trong Sheet. Bot chỉ đúng khi Sheet đúng. Nếu cùng một mã mà mỗi kho ghi một kiểu, hoặc thừa dấu cách, bot tra không ra và nhân viên sẽ nghĩ bot hỏng. Mình hay dọn cột mã trước, rồi mới dựng bot.

Chỗ thứ hai là kết quả trả về. Mình thấy câu trả lời nên có đúng thứ người hỏi cần: vị trí và số lượng, đặt ở đầu tin. Trả cả dòng dữ liệu thì người đọc phải tự lọc, tức là quay về như lúc mở file.

Chỗ thứ ba là mã tra không có. Mình cho bot nói thẳng là không thấy mã này trong kho nào, thay vì im hoặc đoán mã gần giống. Với kho, một câu trả lời sai còn tệ hơn không trả lời.

<figure class="post-sketch" data-sketch='{"type":"list","title":"Kiểm tra trước khi cho bot chạy","items":["Cột mã đã dọn sạch","Hai kho cùng cách ghi mã","Có câu trả lời khi không tìm thấy"],"mark":"check"}'><figcaption>Ba việc mình thường kiểm tra trước.</figcaption></figure>

## Ai nên làm kiểu này

Mình thấy cách này hợp khi dữ liệu kho đã nằm sẵn trong Google Sheet và cả nhóm vốn hay hỏi nhau trên Zalo. Bot chỉ thay công đoạn mở file và gõ lại.

Nếu kho của bạn chưa có Sheet nào, hoặc mỗi người ghi mỗi kiểu, thì mình sẽ khuyên dọn dữ liệu trước. Làm bot lúc đó chỉ là chuyển cái lộn xộn lên Zalo.

Cách làm gần giống đã nằm trong bài [chatbot Zalo trả lời theo dữ liệu Google Sheet](/posts/cach-lam-chatbot-zalo-tra-loi-theo-google-sheet), nơi mình kể chi tiết cho tra cứu công nợ và khách hàng. Các dự án khác mình đã làm có ở trang [/projects](/projects).

Kho của bạn cũng đang có người mở file chỉ để trả lời một câu "món này nằm đâu" thì nhắn Zalo mình (0834 869 558), mình xem giúp dữ liệu hiện tại có làm bot được không.
