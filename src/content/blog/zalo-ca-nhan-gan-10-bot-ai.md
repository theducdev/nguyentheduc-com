---
title: "Gắn 10 bot AI vào một tài khoản Zalo cá nhân"
description: "Khách có sẵn 10 bot AI qua API và muốn gọi từng con bằng tên ngay trong Zalo. Mình nối chúng bằng n8n như thế nào."
pubDatetime: 2026-12-12T01:00:00Z
readingTime: 4 phút đọc
tags: [zalo, n8n, ai, automation]
---

Có khách đến với mình trong tay mười con bot AI, mỗi con làm một việc riêng, và tất cả đều gọi được qua API. Cái họ chưa có là chỗ để dùng chúng hằng ngày. Mở từng công cụ một thì phiền, trong khi cả ngày họ vốn đã ở trên Zalo.

Yêu cầu nghe đơn giản: một tài khoản Zalo cá nhân, gõ tên bot nào thì nói chuyện với bot đó.

## Vì sao không để mười cuộc trò chuyện riêng

Cách dễ nghĩ nhất là mỗi bot một tài khoản Zalo. Mình không chọn cách này vì mười tài khoản nghĩa là mười lần đăng nhập, mười danh bạ, và khách phải nhớ con nào nằm ở đâu. Họ muốn một chỗ duy nhất.

Mười bot này là của riêng khách, nên mình dựng phần nối bằng n8n thay vì tìm công cụ làm sẵn.

## Mình nối như thế nào

Luồng chỉ có bốn bước. Người dùng nhắn tin trên Zalo cá nhân, n8n đọc tin để nhận ra tên bot, gửi nội dung sang đúng bot qua API, rồi đưa câu trả lời về lại Zalo.

<figure class="post-sketch" data-sketch='{"type":"flow","steps":[{"t":"Zalo cá nhân","s":"người dùng nhắn tin"},{"t":"Đọc lệnh","s":"nhận diện tên bot"},{"t":"Bot AI","s":"1 trong 10 bot qua API"},{"t":"Trả lời","s":"gửi lại trên Zalo"}],"labels":["tin nhắn","tên bot","câu trả lời"],"loop":null}'><figcaption>Luồng từ tin nhắn Zalo tới bot và ngược lại.</figcaption></figure>

Phần đáng nghĩ nhất là bước đọc lệnh. Mình để người dùng gõ đúng tên bot để chuyển sang bot đó, rồi cứ thế trò chuyện tiếp. Mình chọn kiểu gõ tên vì ai cũng làm được ngay, không cần học menu hay nhớ mã số.

<figure class="post-sketch" data-sketch='{"type":"chat","title":"Zalo cá nhân (minh hoạ)","messages":[{"from":"Khách","text":"Bot Dịch"},{"from":"Bot","text":"Đã chuyển sang Bot Dịch","me":true},{"from":"Khách","text":"Dịch giúp mình đoạn này"},{"from":"Bot","text":"Mình dịch ngay đây","me":true}]}'><figcaption>Gõ tên bot là chuyển bot. Tên và nội dung chat chỉ để minh hoạ.</figcaption></figure>

## Chỗ dễ làm sai

Mình thấy khó nhất là nhận diện tên. Người ta gõ hoa thường lẫn lộn, thêm dấu cách, hoặc gõ một câu bình thường có chứa đúng chữ trùng tên bot. Đây là kinh nghiệm chung của mình với mọi bot đọc lệnh: nếu luật đọc quá lỏng thì bot nhảy lung tung, quá chặt thì khách gõ lệch một chữ là không ăn.

Mười bot cũng là mười chỗ có thể lỗi. Mình khuyên nên cho luồng báo rõ khi một bot không trả lời, để người dùng biết bot đó trục trặc chứ tin của mình không bị mất.

## Để khách tự thêm bot mới

Bot thì sẽ còn tăng, mà mình không muốn mỗi lần thêm một con khách lại phải nhờ mình. Nên mình viết kèm một hướng dẫn ngắn để họ tự thêm bot mới vào danh sách.

<figure class="post-sketch" data-sketch='{"type":"list","title":"Thêm bot mới (minh hoạ)","items":["Có sẵn API của bot","Đặt một tên ngắn dễ gõ","Khai báo vào danh sách","Nhắn thử trên Zalo"],"mark":"number"}'><figcaption>Các bước thêm bot, viết lại ngắn gọn để minh hoạ.</figcaption></figure>

## Ai nên làm kiểu này

Cách này hợp với người đã có nhiều bot hoặc nhiều công cụ AI chạy qua API và muốn gom về một chỗ quen thuộc. Mình hay nói với khách: nếu bạn mới có một bot thì chưa cần cơ chế gọi tên, nối thẳng là đủ.

Nếu bạn cần làm việc với khách hay nhân viên qua nhóm thay vì tài khoản cá nhân, mình đã viết cách khác trong bài [đơn hàng nằm trong nhóm Zalo](/posts/xu-ly-don-hang-zalo-bang-gemini). Các dự án cùng kiểu mình để ở [trang dự án](/projects).

Bạn cũng đang có vài bot AI rời rạc mà muốn gọi chúng ngay trên Zalo thì nhắn Zalo mình (0834 869 558), mình xem giúp nối được không.
