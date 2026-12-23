---
title: "Tự động lấy video Douyin, viết lại caption, đăng Fanpage"
description: "Cách mình dựng luồng lấy video từ kênh Douyin chọn sẵn, nhờ AI viết lại caption rồi đăng lên 2 Fanpage mà không phải làm tay."
pubDatetime: 2026-12-23T01:03:00Z
readingTime: 4 phút đọc
tags: [facebook, douyin, ai, googlesheet]
---

Một khách nhờ mình xem giúp chuyện đăng video lên Fanpage. Họ đã chọn sẵn vài kênh Douyin hay, và việc hằng ngày là vào từng kênh, xem có video mới không, tải về, nghĩ caption, rồi đăng. Làm một lần thì nhanh. Làm đều mỗi ngày cho hai Fanpage thì thành một việc ngốn thời gian, mà quên một hôm là page im ắng.

## Chỗ mất công nằm ở đâu

Mình thấy việc này có ba khâu tốn sức. Khâu đầu là canh kênh xem có video mới chưa. Khâu hai là nhớ video nào đã đăng rồi, vì đăng trùng thì rất dở. Khâu ba là caption: đăng nguyên văn thì không dùng được, mà ngồi nghĩ từng caption mỗi ngày thì chán.

Mình không khuyên khách mua một phần mềm hẹn giờ đăng bài có sẵn. Loại đó giúp được khâu đăng, còn lấy video từ kênh chọn sẵn và viết caption riêng cho từng page thì vẫn phải làm tay.

<figure class="post-sketch" data-sketch='{"type":"compare","left":{"title":"Làm tay mỗi ngày","items":["Vào từng kênh xem video mới","Tự nhớ video nào đã đăng","Nghĩ caption cho từng page"]},"right":{"title":"Luồng tự chạy","items":["Cứ 30 phút lấy 5 video mới","Lọc trùng theo video ID","AI viết caption theo prompt"]},"arrow":true}'><figcaption>Ba khâu tốn công và cách mình thay từng khâu.</figcaption></figure>

## Mình làm gì

Mình cho luồng chạy mỗi 30 phút. Mỗi lượt, nó gọi Douyin API lấy 5 video mới nhất từ các kênh đã chọn.

Bước tiếp theo mình đặt là lọc trùng. Mỗi video có một ID riêng, nên mình lưu ID những video đã xử lý và bỏ qua chúng ở lượt sau. Cách này đơn giản hơn nhiều so với so tên hay so ngày đăng.

Video mới thì sang AI. Mình viết một system prompt mô tả giọng caption khách muốn, AI viết lại caption theo đó. Sau cùng luồng đăng lên 2 Fanpage, và mình để độ trễ ngẫu nhiên từ 1 đến 5 phút giữa các lần đăng, để hai page không bắn video cùng một giây. Kết quả mỗi video được ghi vào Google Sheet.

<figure class="post-sketch" data-sketch='{"type":"flow","steps":[{"t":"Douyin API","s":"5 video mới"},{"t":"Lọc trùng","s":"theo video ID"},{"t":"AI","s":"viết lại caption"},{"t":"Fanpage","s":"đăng, delay 1–5p"},{"t":"Google Sheet","s":"log trạng thái"}],"labels":["video","video mới","caption","kết quả"],"loop":"mỗi 30 phút"}'><figcaption>Luồng chạy lặp mỗi 30 phút, từ lấy video đến ghi log.</figcaption></figure>

## Google Sheet để làm gì

Mình hay thêm một cái Sheet log vào mọi luồng kiểu này, và lần này cũng vậy. Khi page im một buổi, khách mở Sheet là biết luồng không chạy, hay chạy rồi mà AI viết caption lỗi, hay Facebook từ chối đăng.

Không có log thì mình phải mở từng lượt chạy ra đọc. Với khách không rành kỹ thuật, một dòng "đã đăng" hoặc "lỗi" nằm trong Sheet dễ hiểu hơn bất kỳ màn hình quản trị nào mình dựng.

<figure class="post-sketch" data-sketch='{"type":"table","title":"Sheet log (minh hoạ)","columns":["Video ID","Page","Trạng thái"],"rows":[["ID-001","Page A","Đã đăng"],["ID-001","Page B","Đã đăng"],["ID-002","Page A","Lỗi đăng"]],"highlight":2}'><figcaption>Dòng mẫu để hình dung, không phải dữ liệu thật.</figcaption></figure>

## Chỗ dễ làm sai

Theo kinh nghiệm của mình với các luồng lấy dữ liệu từ nguồn ngoài, chỗ hay hỏng đầu tiên là lọc trùng. Nếu mình lưu ID sau khi đăng thay vì trước, một lần đăng lỗi giữa chừng sẽ làm video bị xử lý hai lần ở lượt kế. Mình nghiêng về ghi ID ngay khi nhận video, rồi cập nhật trạng thái sau.

Chỗ thứ hai là caption. AI viết theo prompt, nên prompt mơ hồ thì caption lệch giọng. Với luồng kiểu này mình hay chỉnh prompt vài lần trước khi cho đăng thật, và khuyên khách liếc Sheet mỗi tuần.

Còn một điều nằm ngoài kỹ thuật: video là của người khác làm ra. Bạn nên tự cân nhắc chuyện bản quyền và điều khoản của từng nền tảng trước khi đăng lại.

## Ai nên làm kiểu này

Nếu bạn đang đăng đều đặn cho một hai page từ vài nguồn cố định, luồng này đáng làm. Còn nếu mỗi tuần chỉ đăng vài bài và mỗi bài bạn đều muốn tự viết, thì chưa cần, tay làm vẫn ổn hơn.

Mình từng kể một luồng cùng tinh thần cho đơn hàng trong [bài về xử lý đơn Zalo bằng Gemini](/posts/xu-ly-don-hang-zalo-bang-gemini), và các dự án khác mình đã làm nằm ở [trang dự án](/projects).

Page của bạn cũng đang đăng tay từ vài nguồn cố định thì nhắn Zalo mình (0834 869 558), mình xem giúp có tự động được không.
