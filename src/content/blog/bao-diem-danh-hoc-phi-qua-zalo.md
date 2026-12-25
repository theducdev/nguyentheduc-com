---
title: "Báo điểm danh, nhắc học phí cho phụ huynh tự động"
description: "Cách mình cho workflow n8n đọc Google Sheet của lớp rồi báo điểm danh, nhắc học phí và gửi điểm tuần vào đúng nhóm Zalo phụ huynh."
pubDatetime: 2026-12-25T01:05:00Z
readingTime: 4 phút đọc
tags: [zalo, n8n, googlesheet, automation]
---

Một lớp học nhờ mình xem giúp chuyện báo phụ huynh. Họ muốn báo tình hình điểm danh và việc đóng học phí, mà lúc đó toàn nhắn tay. Lớp càng nhiều học viên thì tin nhắn càng nhiều, và nhắn sót một phụ huynh là có người hỏi lại.

## Dữ liệu có sẵn, chỉ thiếu người chuyển nó đi

Điều mình để ý đầu tiên là trung tâm không thiếu dữ liệu. Điểm danh và học phí đã nằm trong Google Sheet rồi. Việc tốn công là ngồi nhìn Sheet, chọn từng học viên, gõ lại thành câu rồi gửi.

Mình không vội khuyên mua phần mềm quản lý lớp học để thay Sheet. Đổi công cụ thì cả đội phải học lại, trong khi chỗ đau chỉ là khâu nhắn tin. Nên mình giữ Sheet, làm thêm một workflow đứng sau nó.

<figure class="post-sketch" data-sketch='{"type":"compare","left":{"title":"Nhắn tay","items":["Nhìn Sheet từng học viên","Gõ lại thành tin nhắn","Gửi từng phụ huynh"]},"right":{"title":"Workflow n8n","items":["Đọc thẳng từ Sheet","Soạn tin theo mẫu","Gửi đúng người nhận"]},"arrow":true}'><figcaption>Giữ nguyên Sheet, chỉ thay khâu nhắn tin.</figcaption></figure>

## Mình làm gì

Mình cài lại một workflow n8n có sẵn cho đúng lớp của khách. Nó đọc dữ liệu lớp từ Google Sheet, lọc ra học viên cần báo, soạn nội dung thông báo rồi gửi cho phụ huynh. Mình cũng viết kèm hướng dẫn để khách tự vận hành, vì mình không muốn họ phải gọi mình mỗi lần đổi lớp.

Mình chọn dùng lại workflow có sẵn thay vì dựng mới. Theo kinh nghiệm của mình, phần lọc theo học viên và soạn tin ở các lớp khá giống nhau, nên sửa tên cột, sửa mẫu tin là xong phần lớn việc.

<figure class="post-sketch" data-sketch='{"type":"flow","steps":[{"t":"Google Sheet","s":"điểm danh, học phí"},{"t":"Workflow n8n","s":"lọc theo học viên"},{"t":"Soạn tin","s":"nội dung thông báo"},{"t":"Phụ huynh","s":"nhận tin báo"}],"labels":["dữ liệu","học viên","tin nhắn"],"loop":null}'><figcaption>Luồng báo điểm danh và nhắc học phí.</figcaption></figure>

## Điểm tuần vào đúng nhóm Zalo

Một trung tâm tiếng Anh khác cần gửi điểm bài tập tuần của từng học viên vào đúng nhóm Zalo phụ huynh, theo một mẫu tin mới. Mình sửa workflow cũ cho việc này. Nó đọc điểm từ Sheet, tính ngày đạt hay chưa đạt theo ngưỡng, chọn lời nhận xét theo từng trường hợp rồi gửi vào nhóm Zalo tương ứng.

Chỗ mình thấy đáng làm là phần chọn lời nhận xét. Một bảng điểm trơ trọi dễ làm phụ huynh lo. Còn một câu nhận xét đi kèm, đúng với kết quả của con, thì đọc ra như thầy cô viết, dù mẫu đã soạn từ trước.

<figure class="post-sketch" data-sketch='{"type":"chat","title":"Nhóm Zalo phụ huynh (minh hoạ)","messages":[{"from":"Bot","text":"Điểm tuần của bé A: đạt 4/5 ngày","me":true},{"from":"Bot","text":"Bé làm bài đều, cần ôn thêm 1 buổi","me":true},{"from":"Phụ huynh","text":"Cảm ơn trung tâm"}]}'><figcaption>Tin nhắn mẫu để hình dung, không phải dữ liệu thật.</figcaption></figure>

## Chỗ dễ làm sai

Theo kinh nghiệm chung của mình với luồng đọc từ Sheet, hỏng thường bắt đầu từ chính cái Sheet. Một ô nhập thiếu, một học viên gõ tên hai kiểu, thế là tin gửi sai người hoặc không gửi. Mình hay khuyên khách chốt một cách nhập duy nhất cho tên và cột trạng thái trước khi bật workflow.

Chỗ thứ hai là gửi vào nhóm. Tin báo học phí là chuyện riêng của từng nhà, nên mình nghĩ kỹ xem tin nào nên đi nhóm chung, tin nào nên gửi riêng. Điểm tuần vào nhóm thì ổn, còn nhắc nợ học phí thì mình sẽ ngần ngại khi để cả nhóm cùng đọc.

## Ai nên làm kiểu này

Trung tâm có vài chục học viên trở lên, dữ liệu đã nằm trong Sheet và tuần nào cũng nhắn phụ huynh thì đáng làm. Lớp nhỏ vài em, cô giáo nhắn riêng từng nhà và phụ huynh thích được hỏi thăm trực tiếp thì chưa cần. Tin nhắn tay lúc đó có giá trị hơn.

Mình từng kể một luồng cùng tinh thần cho đơn hàng trong [bài xử lý đơn Zalo bằng Gemini](/posts/xu-ly-don-hang-zalo-bang-gemini), và các dự án khác nằm ở [trang dự án](/projects).

Trung tâm của bạn cũng đang nhắn phụ huynh bằng tay thì nhắn Zalo mình (0834 869 558), mình xem giúp có tự động được không.
