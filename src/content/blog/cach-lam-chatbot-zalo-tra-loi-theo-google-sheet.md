---
title: "Cách làm chatbot Zalo trả lời theo dữ liệu Google Sheet"
description: "Dữ liệu khách, công nợ, sản phẩm đã nằm trong Google Sheet thì cho bot Zalo tra thay người. Mình làm bằng n8n như thế nào, chỗ nào dễ sai."
pubDatetime: 2026-12-13T01:00:00Z
readingTime: 4 phút đọc
tags: [zalo, googlesheet, n8n, chatbot]
---

Nhân viên đang trao đổi với khách trong nhóm Zalo thì cần biết khách này còn nợ bao nhiêu. Họ thoát ra, mở Google Sheet, lọc tên khách, đọc dòng, rồi quay lại gõ vào nhóm. Việc này mất chừng một phút, nhưng lặp đi lặp lại cả ngày và lần nào cũng cắt ngang cuộc nói chuyện.

Mình đã làm hai bot cho tình huống này, và cách làm giống nhau đến mức mình viết gộp lại thành một bài.

## Hai bot, cùng một ý

Bot thứ nhất chạy trong nhóm Zalo nội bộ. Nhân viên gõ tên khách theo một cú pháp quy ước, bot tra Sheet rồi trả lại mã khách, người phụ trách, công nợ và trạng thái.

Bot thứ hai là chatbot trên Zalo cá nhân, khách nhắn hỏi thì bot soạn câu tư vấn từ dữ liệu trong Sheet. Một bên phục vụ người trong shop, một bên phục vụ khách, nhưng nguồn dữ liệu đều là cái Sheet mà shop đã dùng sẵn.

Mình thích hướng này vì shop không phải đổi thói quen. Họ cứ cập nhật Sheet như trước, bot đọc lại đúng chỗ đó.

## Luồng của bot tra cứu trong nhóm

Mình chia thành năm bước. Tin nhắn vào nhóm, mình tách phần tên khách ra, tìm dòng khớp trong Google Sheet, soạn thành đoạn chữ dễ đọc, rồi gửi lại vào nhóm. Phần dựng luồng mình làm trên n8n, kết nối với Zalo cá nhân.

<figure class="post-sketch" data-sketch='{"type":"flow","steps":[{"t":"Nhóm Zalo","s":"tin nhắn có tên khách"},{"t":"Tách tên","s":"phần trước dấu :"},{"t":"Google Sheet","s":"tìm dòng khách"},{"t":"Định dạng","s":"soạn text dễ đọc"},{"t":"Gửi vào nhóm","s":"trả kết quả"}],"labels":["tin nhắn","tên khách","thông tin","tin trả lời"],"loop":null}'><figcaption>Luồng bot tra cứu khách trong nhóm Zalo.</figcaption></figure>

Trong thực tế mình thấy bước "soạn text dễ đọc" hay bị xem nhẹ. Dữ liệu thô từ Sheet là một hàng ô rời rạc, mà người đọc trong nhóm cần một đoạn ngắn, mỗi thông tin một dòng, nhìn lướt là hiểu. Mình mất nhiều thời gian chỉnh chỗ này hơn chỗ tra cứu.

<figure class="post-sketch" data-sketch='{"type":"chat","title":"Nhóm Zalo (minh hoạ)","messages":[{"from":"Nhân viên","text":"Khách A:"},{"from":"Bot","text":"Mã khách, người phụ trách, công nợ, trạng thái","me":true}]}'><figcaption>Tên và nội dung chỉ để minh hoạ. Bot trả đủ bốn thông tin trong một tin.</figcaption></figure>

## Bot tư vấn cho khách khác gì

Với khách nhắn riêng, luồng dài hơn một chút. Chatbot phải hiểu câu hỏi trước, rồi mới tra Sheet, rồi soạn câu trả lời dạng văn bản tư vấn và gửi lại.

<figure class="post-sketch" data-sketch='{"type":"flow","steps":[{"t":"Khách nhắn","s":"Zalo cá nhân"},{"t":"Chatbot","s":"hiểu câu hỏi"},{"t":"Google Sheet","s":"tra dữ liệu"},{"t":"Trả lời","s":"văn bản tư vấn"}],"labels":["tin nhắn","truy vấn","dữ liệu"],"loop":"gửi lại khách"}'><figcaption>Luồng chatbot tư vấn cho khách trên Zalo cá nhân.</figcaption></figure>

Điểm khác lớn nhất là cú pháp. Người trong shop chịu gõ đúng quy ước. Khách thì không, họ hỏi bằng câu tự nhiên, nên bước hiểu câu hỏi mới là chỗ quyết định bot trả lời đúng hay trật.

## Chỗ dễ làm sai

Đây là kinh nghiệm chung của mình với kiểu bot này, không phải số liệu của riêng khách nào.

Chỗ đầu tiên là tên khách. Hai khách trùng tên, hoặc một người gõ thiếu dấu, thì bot có thể tra nhầm dòng. Mình thường khuyên shop có một cột mã khách duy nhất và cho bot trả về mã để người hỏi tự đối chiếu.

Chỗ thứ hai là cấu trúc Sheet. Bot tìm theo tên cột và thứ tự cột, nên ai đó chèn thêm một cột giữa chừng là bot đọc lệch. Mình dặn khách: muốn đổi cấu trúc thì báo mình trước.

Chỗ thứ ba là dữ liệu cũ. Bot chỉ đúng khi Sheet đúng. Nếu công nợ cập nhật chậm vài ngày thì bot trả lời chậm vài ngày, và người ta sẽ trách bot.

## Ai nên làm, ai chưa cần

Mình thấy cách này hợp khi dữ liệu đã nằm gọn trong Google Sheet và có người tra đi tra lại nhiều lần mỗi ngày. Nếu Sheet còn lộn xộn, mỗi người một kiểu ghi, thì mình sẽ dọn Sheet trước rồi mới nói chuyện bot.

Còn nếu một tuần chỉ tra vài lần thì chưa cần. Mở Sheet bằng tay vẫn rẻ hơn.

Nếu bạn quan tâm phần đọc lệnh trong nhóm, mình có kể ở bài [đơn hàng nằm trong nhóm Zalo](/posts/xu-ly-don-hang-zalo-bang-gemini). Các dự án cùng kiểu nằm ở [trang dự án](/projects).

Dữ liệu của bạn cũng đang nằm trong Google Sheet và nhân viên hay phải mở ra tra, nhắn Zalo mình (0834 869 558), mình xem giúp có cho bot tra được không.
