---
title: "Báo công nợ tự động từ Nhanh.vn vào Lark và Zalo"
description: "Cách mình nối Nhanh.vn với nhóm Lark và Zalo để công nợ, đơn sỉ, tồn kho tự báo, không phải nhắc nhân viên từng lần."
pubDatetime: 2026-12-21T01:00:00Z
readingTime: 5 phút đọc
tags: [nhanhvn, lark, zalo, automation]
---

Có một chủ shop nhờ mình xem giúp chuyện này: công nợ nằm trong Nhanh.vn đầy đủ, nhưng ngày nào chủ shop cũng phải nhắn nhắc nhân viên "kiểm tra công nợ chưa". Sản phẩm mới lên, đơn sỉ mới vào, tồn kho tụt, tất cả đều phải có người tình cờ mở phần mềm ra thì mới biết.

Dữ liệu thì có sẵn rồi. Mình thấy shop còn thiếu một đường để số liệu tự chạy tới chỗ nhân viên đang ngồi, tức là nhóm chat.

## Vì sao nhắc miệng không bền

Nhắc nhân viên thì hôm nay nhớ, tuần sau quên. Người nhắc cũng mệt, vì phải nhớ cả việc đi nhắc.

Mình cũng không muốn bắt nhân viên mở Nhanh.vn mỗi sáng để tự đi tìm. Việc đó nghe nhỏ, nhưng chỉ cần một người bận là cả nhóm trễ. Tin nhắn tự đến nhóm chat thì ai cũng thấy cùng lúc.

<figure class="post-sketch" data-sketch='{"type":"compare","left":{"title":"Trước","items":["Chủ shop nhắc từng lần","Mở Nhanh.vn mới biết đơn sỉ","Tồn kho tụt không ai báo"]},"right":{"title":"Sau","items":["Số tự đến nhóm chat","Đơn sỉ báo ngay khi vào","Tồn kho có cảnh báo"]},"arrow":true}'><figcaption>Cùng dữ liệu trong Nhanh.vn, khác ở chỗ ai phải đi tìm nó.</figcaption></figure>

## Mình chia làm hai luồng

Hai việc này có nhịp khác nhau nên mình tách thành hai luồng.

Luồng thứ nhất là thông báo sự kiện: có sản phẩm mới, có đơn sỉ mới, tồn kho biến động thì mình cho gửi vào nhóm Lark, chia theo chủ đề, và cả Zalo. Mình chia theo chủ đề để người lo kho không phải đọc tin về đơn sỉ, và ngược lại.

Luồng thứ hai là báo cáo: công nợ, bút toán, đơn hàng. Cái này chạy theo lịch, hoặc khi ai đó bấm chạy. Mình để thêm cách bấm chạy tay, phòng khi ai đó cần số ngay mà chưa tới giờ hẹn.

<figure class="post-sketch" data-sketch='{"type":"flow","steps":[{"t":"Nhanh.vn API","s":"đơn, SP, tồn kho"},{"t":"Phân loại","s":"sự kiện / báo cáo"},{"t":"Tổng hợp số","s":"kèm link chi tiết"},{"t":"Lark / Zalo","s":"gửi theo chủ đề"}],"labels":["dữ liệu","theo lịch","tin nhắn"],"loop":null}'><figcaption>Luồng xử lý mình dùng cho cả hai việc.</figcaption></figure>

## Bên trong chạy thế nào

Mình lấy dữ liệu qua API của Nhanh.vn, rồi phân loại: cái này là sự kiện cần báo ngay, cái kia là báo cáo theo lịch. Sau đó mình tổng hợp số và gắn kèm link chi tiết, để ai đọc tin cũng bấm vào xem được chi tiết mà không phải tự tìm lại trong phần mềm. Cuối cùng tin được gửi vào đúng chủ đề trên Lark hoặc vào Zalo.

Mình chọn Lark làm nơi chính vì nhóm có chủ đề, tin không bị trôi lẫn vào nhau. Zalo thì mình giữ lại vì nhân viên vẫn mở nó cả ngày.

<figure class="post-sketch" data-sketch='{"type":"chat","title":"Nhóm Lark, chủ đề Công nợ (minh hoạ)","messages":[{"from":"Bot","text":"Báo cáo công nợ hôm nay","me":true},{"from":"Bot","text":"Tổng số kèm link chi tiết","me":true},{"from":"Kế toán","text":"Đã xem, mình đối chiếu"}]}'><figcaption>Tin nhắn mẫu để hình dung, không phải dữ liệu thật.</figcaption></figure>

## Chỗ dễ làm sai

Theo kinh nghiệm chung của mình, chỗ hay hỏng nhất là báo quá nhiều. Cảnh báo tồn kho mà bắn liên tục thì sau vài ngày nhân viên tắt tiếng nhóm, và lúc đó có sự cố thật cũng không ai đọc. Mình thường bắt đầu với ít loại tin nhất, chạy một thời gian rồi mới thêm.

Chỗ thứ hai là con số tổng hợp phải khớp với Nhanh.vn. Nếu bot báo một số mà nhân viên mở phần mềm ra thấy số khác, họ sẽ ngừng tin bot. Vì vậy mình luôn đính kèm link tới chi tiết, để ai nghi ngờ thì kiểm được ngay.

## Ai nên làm kiểu này

Nếu shop bạn đã dùng Nhanh.vn để quản lý đơn và công nợ, và chủ shop vẫn phải đi nhắc người khác xem số, thì kiểu này đáng làm. Nhóm chat sẵn có, dữ liệu sẵn có, chỉ thiếu đoạn nối.

Còn shop chỉ vài đơn mỗi ngày, một người ôm hết mọi việc, thì mình thấy chưa cần. Người đó tự mở phần mềm là đủ.

Mình làm dự án này vào khoảng tháng 10/2025. Các việc tương tự mình có kể ở [danh sách dự án](/projects), và cách đối soát đơn giữa các sàn ở bài [đối soát đơn TikTok Shop và Shopee](/posts/doi-soat-don-tiktok-shop-shopee).

Shop bạn đang dùng Nhanh.vn mà số liệu vẫn phải nhắc từng lần thì nhắn Zalo mình (0834 869 558), mình xem giúp có tự động được không.
