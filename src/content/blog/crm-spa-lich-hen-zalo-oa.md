---
title: "App CRM cho spa: lịch hẹn, liệu trình, xác nhận qua Zalo OA"
description: "Mình làm một app CRM cho spa: lịch hẹn gắn với buổi điều trị, phân quyền theo vai trò, và Zalo OA nhắn khách xác nhận hoặc dời lịch trước 2 ngày."
pubDatetime: 2026-12-27T01:05:00Z
readingTime: 4 phút đọc
tags: [zalo, webapp, crm, automation]
---

Một spa nhờ mình xem giúp vì lịch hẹn và buổi điều trị của họ nằm ở hai chỗ khác nhau. Khách đặt lịch là một chuyện, khách đang theo liệu trình đến buổi thứ mấy là chuyện khác, và không ai nối hai thứ này lại với nhau. Thêm vào đó, khách hay quên giờ hoặc nhắn đổi lịch vào phút chót.

Mình chọn làm một app nhỏ theo đúng quy trình của spa đó, thay vì mua phần mềm to rồi bắt nhân viên làm quen.

## Lịch hẹn và buổi điều trị phải đi cùng nhau

Chỗ mình sửa đầu tiên là cách dữ liệu nối với nhau. Mỗi lịch hẹn gắn 1-1 với một buổi điều trị. Khi buổi này xong, app tự tạo buổi kế tiếp trong liệu trình, nên lễ tân không phải mở sổ ra tính xem khách còn mấy buổi.

Mình làm app web chạy trên một database, có xuất Excel cho những lúc chủ spa muốn mang số liệu đi đối chiếu bằng tay.

<figure class="post-sketch" data-sketch='{"type":"compare","left":{"title":"Trước","items":["Lịch hẹn một nơi","Buổi điều trị một nơi","Khách quên hoặc đổi sát giờ"]},"right":{"title":"Sau","items":["Lịch gắn buổi điều trị","Tự tạo buổi kế tiếp","Zalo OA nhắc trước 2 ngày"]},"arrow":true}'><figcaption>Dữ liệu spa trước và sau khi nối lịch hẹn với buổi điều trị.</figcaption></figure>

## Phân quyền theo menu

Lễ tân, người phụ trách điều trị và chủ spa không cần nhìn thấy cùng một thứ. Mình chia 3 vai trò, mỗi vai trò thấy một số menu nhất định. Cái này nghe nhàm nhưng mình hay làm sớm, vì để app chạy một thời gian rồi mới thêm phân quyền thì rất mệt.

## Zalo OA nhắn khách trước 2 ngày

Phần khách thấy được là tin nhắn. Còn 2 ngày thì app quét lịch, gửi qua Zalo OA một đường link. Khách mở link, bấm xác nhận hoặc chọn dời lịch. Kết quả được ghi ngược vào database, lễ tân nhìn là biết ai đã chắc chắn đến.

<figure class="post-sketch" data-sketch='{"type":"flow","steps":[{"t":"Lịch hẹn","s":"gắn buổi điều trị"},{"t":"Còn 2 ngày","s":"quét lịch"},{"t":"Zalo OA","s":"gửi link xác nhận"},{"t":"Khách chọn","s":"xác nhận / dời"},{"t":"Database","s":"cập nhật trạng thái"}],"labels":["đến hạn","tin nhắn","mở link","lưu lại"],"loop":null}'><figcaption>Luồng nhắc lịch và xác nhận qua Zalo OA.</figcaption></figure>

Mình chọn gửi link thay vì bắt khách nhắn lại "ok" vì tin nhắn tự do rất khó đọc. Khách trả lời "mai mình bận, chiều kia được không" thì bot phải hiểu ý, còn bấm vào link thì chỉ có hai kết quả rõ ràng. Nếu bạn đang cân nhắc giữa OA và Zalo cá nhân cho việc kiểu này, mình có viết riêng một bài: [làm chatbot nên dùng Zalo OA hay Zalo cá nhân](/posts/zalo-oa-hay-zalo-ca-nhan-lam-chatbot).

## Chỗ dễ làm sai khi tự làm

Đây là kinh nghiệm chung của mình, không riêng dự án này. Chỗ dễ sai nhất là trạng thái. Khách dời lịch thì buổi điều trị gắn với lịch đó phải dời theo, và buổi kế tiếp cũng phải tính lại. Nếu hai bảng không nối với nhau từ đầu thì sẽ có ngày lịch một đằng, liệu trình một nẻo.

Chỗ thứ hai là lúc gửi tin. Mình luôn thử gửi thật với vài số điện thoại trước khi cho chạy cả danh sách khách.

<figure class="post-sketch" data-sketch='{"type":"list","title":"Spa nên làm kiểu này khi","items":["Bán liệu trình nhiều buổi","Khách hay quên hoặc dời lịch","Lễ tân vẫn gọi nhắc từng người"],"mark":"check"}'><figcaption>Dấu hiệu một spa nên có app riêng cho lịch hẹn.</figcaption></figure>

## Ai nên làm, ai chưa cần

Spa bán liệu trình nhiều buổi thì mình thấy hợp, vì khách đến đều và chuyện quên lịch lặp đi lặp lại. Nếu chỗ bạn chủ yếu khách đến lẻ một lần, một cuốn sổ hay Google Sheet vẫn đủ, chưa cần dựng app.

Cách nối lịch với xác nhận qua Zalo mình cũng dùng ở nơi khác, ví dụ trung tâm học báo điểm danh cho phụ huynh, mình kể ở bài [báo điểm danh và nhắc học phí qua Zalo](/posts/bao-diem-danh-hoc-phi-qua-zalo).

Spa của bạn cũng đang nhắc lịch bằng tay thì nhắn Zalo mình (0834 869 558), mình xem giúp có làm gọn được không.
