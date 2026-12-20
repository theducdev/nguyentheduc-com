---
title: "Chụp hoá đơn, AI đọc rồi ghi vào Google Sheet"
description: "Cách mình cho AI đọc ảnh hoá đơn trong Drive, ghi vào Sheet và tra nốt phần thiếu từ Sapo, để nhân viên khỏi nhập tay."
pubDatetime: 2026-12-20T01:05:00Z
readingTime: 4 phút đọc
tags: [n8n, googlesheet, ai, sapo]
---

Một khách nhờ mình xem giúp việc này: nhân viên nhận ảnh hoá đơn, mở từng ảnh ra, rồi gõ lại từng dòng vào Google Sheet. Ảnh nào cũng phải nhìn bằng mắt, gõ bằng tay, và hôm nào nhiều ảnh thì cả buổi chỉ làm đúng việc đó.

## Chỗ mất công thật sự

Nhập tay thì chậm, đó là chuyện ai cũng thấy. Cái khó hơn là ảnh hoá đơn không đồng đều. Có ảnh thiếu một vài trường, có ảnh chụp lệch, nên nhân viên còn phải đi tra thêm ở chỗ khác cho đủ.

Mình hỏi khách vì sao không mua phần mềm đọc hoá đơn có sẵn. Dữ liệu của họ nằm sẵn trên Sapo, và phần thiếu trong ảnh phải bù từ đó. Mình thấy một công cụ chỉ đọc ảnh rồi dừng thì chưa giải quyết được nửa việc còn lại.

<figure class="post-sketch" data-sketch='{"type":"compare","left":{"title":"Trước","items":["Mở từng ảnh hoá đơn","Gõ tay vào Sheet","Tự tra phần còn thiếu"]},"right":{"title":"Sau","items":["Bỏ ảnh vào thư mục Drive","AI đọc và ghi vào Sheet","Trường thiếu tự lấy từ Sapo"]},"arrow":true}'><figcaption>Việc của nhân viên trước và sau khi có workflow.</figcaption></figure>

## Mình làm như thế nào

Mình dựng workflow trên n8n. Nhân viên chỉ việc bỏ ảnh vào một thư mục Google Drive. Workflow lấy ảnh từ thư mục đó, đưa cho AI đọc, rồi ghi các trường đọc được vào Google Sheet.

Nếu ảnh thiếu trường nào, mình cho workflow lấy mã đơn đọc được, hỏi API của Sapo, rồi điền phần còn thiếu vào cùng dòng. Đơn giá và số lượng cuối cùng nằm gọn trong Sheet.

<figure class="post-sketch" data-sketch='{"type":"flow","steps":[{"t":"Google Drive","s":"thư mục ảnh hóa đơn"},{"t":"AI đọc ảnh","s":"trích xuất từng file"},{"t":"Sapo API","s":"tra mã đơn còn thiếu"},{"t":"Google Sheet","s":"ghi đơn giá, số lượng"}],"labels":["ảnh","dữ liệu đơn","đủ trường"],"loop":null}'><figcaption>Luồng xử lý từ ảnh hoá đơn tới dòng trong Sheet.</figcaption></figure>

## Lỗi mình gặp: làm nhiều file một lúc

Bản đầu mình cho workflow xử lý cả đống ảnh trong một lượt. Khi thư mục có nhiều file, nó chạy chậm rồi dừng giữa chừng, và mình phải đi tìm xem ảnh nào đã vào Sheet, ảnh nào chưa.

Mình sửa bằng cách xử lý từng file một. Mỗi lượt chạy chỉ lo một ảnh, nên không chạm giới hạn thời gian chạy của workflow, và có ảnh lỗi thì chỉ ảnh đó dừng chứ không kéo cả mẻ theo. Đây là kinh nghiệm chung khi làm workflow với AI đọc ảnh: việc nặng thì cắt nhỏ ra.

Mình cũng không tin AI đọc đúng hoàn toàn. Mình khuyên khách giữ Sheet làm chỗ nhân viên liếc qua và sửa những dòng nghi ngờ, thay vì để dữ liệu đi thẳng sang bước sau mà không ai nhìn.

<figure class="post-sketch" data-sketch='{"type":"list","title":"Nên làm kiểu này khi","items":["Hoá đơn về dưới dạng ảnh","Có nhiều ảnh mỗi ngày","Phần thiếu tra được từ Sapo"],"mark":"check"}'><figcaption>Ba dấu hiệu cho thấy shop hợp với cách làm này.</figcaption></figure>

## Ai nên làm, ai chưa cần

Nếu mỗi tuần shop bạn chỉ có vài ảnh hoá đơn thì cứ gõ tay, dựng workflow cho vài ảnh là tốn công hơn lợi. Còn nếu nhân viên đang mất nhiều giờ để chép ảnh vào Sheet, và dữ liệu bổ sung nằm sẵn trên Sapo, thì cách này đáng thử.

Bạn có thể xem thêm cách mình xử lý đơn từ tin nhắn ở [bài về nhóm Zalo và Gemini](/posts/xu-ly-don-hang-zalo-bang-gemini), hoặc các dự án khác tại [/projects](/projects).

Shop bạn cũng đang gõ tay hoá đơn từ ảnh thì nhắn Zalo mình (0834 869 558), mình xem giúp có tự động được không.
