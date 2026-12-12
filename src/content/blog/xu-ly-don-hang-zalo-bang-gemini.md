---
title: "Đơn hàng nằm trong nhóm Zalo, làm sao khỏi chép tay"
description: "Hai cách mình đã làm để tự ghi đơn từ tin nhắn Zalo: bot đọc lệnh theo cú pháp, và dùng Gemini đọc cả chữ, ảnh, PDF."
pubDatetime: 2026-12-10T15:30:00Z
readingTime: 6 phút đọc
tags: [zalo, n8n, automation, ai]
---

Mình gặp rất nhiều shop chốt đơn ngay trong nhóm Zalo. Cộng tác viên nhắn vào nhóm, khách gửi ảnh chụp đơn, có người gửi hẳn file PDF. Cuối ngày có một người ngồi đọc lại toàn bộ rồi gõ vào Google Sheet hoặc phần mềm bán hàng.

Lúc ít đơn thì không sao. Đơn nhiều lên là bắt đầu sót. Tin bị trôi, hai người gửi cùng lúc, một tin chứa ba đơn mà người nhập chỉ thấy hai. Sai một đơn là mất thời gian đối soát, có khi mất luôn khách.

<figure class="post-sketch" data-sketch='{"type":"chat","title":"Nhóm Zalo chốt đơn (minh hoạ)","messages":[{"from":"CTV A","text":"chốt 2 đơn: chị Hoa 1 gói tháng, anh Nam 1 gói năm"},{"from":"Khách","text":"[ảnh chụp đơn hàng]"},{"from":"CTV B","text":"đơn hôm qua của em đổi sang gói 6 tháng nhé"},{"from":"Người nhập đơn","text":"ơ tin nào là đơn mới, tin nào là đổi gói vậy?","me":true}]}'><figcaption>Đơn đến lẫn lộn trong nhóm: chữ, ảnh, sửa đơn cũ. Tin nhắn minh hoạ, không phải dữ liệu khách.</figcaption></figure>

Mình đã làm việc này cho hai khách, theo hai cách khá khác nhau. Mình kể lại cả hai, vì chọn sai cách thì làm xong vẫn phải sửa tay.

## Cách 1: quy ước cú pháp, bot chỉ việc đọc

Khách đầu tiên của mình bán hàng qua một đội cộng tác viên. Đơn đi theo vài loại việc lặp lại: chốt đơn mới, hoàn tiền, đổi gói. Mỗi loại cần ghi vào sheet một kiểu, có ngày bắt đầu, ngày kết thúc, số ngày còn lại.

Mình chốt với khách một bộ lệnh ngắn để cộng tác viên gõ vào nhóm, kiểu `/done` cho đơn mới. Sau đó mình dựng một workflow n8n đọc tin nhắn trong nhóm Zalo và Telegram:

<figure class="post-sketch" data-sketch='{"type":"flow","steps":[{"t":"Nhóm Zalo","s":"tin nhắn lệnh"},{"t":"Kiểm tra lệnh","s":"cú pháp, nhiều đơn"},{"t":"Tách dữ liệu","s":"CTV, sản phẩm, mail"},{"t":"Google Sheet","s":"ghi, cập nhật đơn"},{"t":"Phản hồi","s":"báo thành công/lỗi"}],"labels":["/done, -rf","lệnh hợp lệ","dòng đơn","kết quả"],"loop":null}'><figcaption>Luồng bot đọc lệnh trong nhóm rồi ghi vào Google Sheet.</figcaption></figure>

1. Bot kiểm tra tin có đúng cú pháp không. Một tin có thể chứa nhiều đơn, bot tách ra từng đơn.
2. Bot lấy thông tin cần thiết: cộng tác viên nào, sản phẩm gì, email khách.
3. Bot ghi dòng mới hoặc cập nhật dòng cũ trong Google Sheet.
4. Bot trả lời ngay trong nhóm là ghi thành công hay sai cú pháp chỗ nào.

Bước 4 quan trọng hơn mình tưởng lúc đầu. Gõ sai mà bot im lặng thì người gửi tưởng đã xong, cuối tháng mới lộ ra. Mình cho bot báo lỗi ngay để người gửi sửa luôn khi còn nhớ đơn.

Mình thích cách này vì rẻ, chạy ổn định, không tốn tiền AI. Đổi lại, nó cần người gửi chịu học cú pháp. Với đội cộng tác viên nội bộ thì dễ. Với khách lẻ nhắn tin tự do thì mình chưa thấy ai chịu gõ `/done` cả.

## Cách 2: để Gemini đọc tin nhắn tự do

Khách thứ hai thì khác hẳn. Đơn đến từ nhiều nhóm Zalo, người gửi đủ kiểu: gõ chữ, chụp ảnh, gửi PDF. Mình không thể bắt ai theo cú pháp, và đơn cần vào thẳng hệ thống của khách chứ không phải Google Sheet.

<figure class="post-sketch" data-sketch='{"type":"flow","steps":[{"t":"Zalo cá nhân","s":"tin nhóm, cá nhân"},{"t":"Lọc tin","s":"bỏ sticker, admin"},{"t":"Gemini","s":"text, ảnh, PDF → đơn"},{"t":"Gọi API","s":"lưu vào database"}],"labels":["tin nhắn","tin hợp lệ","JSON đơn"],"loop":null}'><figcaption>Luồng dùng Gemini đọc đơn từ chữ, ảnh và PDF.</figcaption></figure>

Mình làm luồng gồm 4 bước:

1. Nhận tin từ tài khoản Zalo cá nhân, cả tin nhóm lẫn tin riêng.
2. Lọc bỏ thứ không phải đơn: sticker, tin của admin.
3. Đưa phần còn lại cho Gemini, yêu cầu trả về đúng một cấu trúc JSON cố định cho đơn hàng. Chữ, ảnh hay PDF đều đi qua bước này.
4. Gọi API của hệ thống khách để lưu đơn vào database.

Mình chọn Gemini ở đây vì nó đọc được ảnh và PDF trong cùng một lần gọi, mình không phải dựng riêng một bước OCR.

Phần mình tốn công nhất là bước 2 và bước 3. Lọc không kỹ thì AI cố "nặn" ra đơn từ một câu chào hỏi. Không ép định dạng đầu ra chặt thì mỗi lần nó trả một kiểu, bước gọi API phía sau lỗi lung tung. Giờ mình luôn bắt AI trả về JSON theo khuôn cố định, và đơn nào thiếu trường bắt buộc thì mình không cho ghi vào hệ thống.

## Mình chọn cách nào cho shop nào

<figure class="post-sketch" data-sketch='{"type":"compare","left":{"title":"Cách 1: cú pháp lệnh","items":["Người gửi là nhân viên, cộng tác viên","Đơn chỉ có vài dạng lặp lại","Không tốn tiền AI","Sai cú pháp là biết ngay chỗ sai"]},"right":{"title":"Cách 2: Gemini đọc tự do","items":["Người gửi là khách, nhắn đủ kiểu","Có ảnh, PDF lẫn trong tin","Tốn phí gọi AI mỗi tin","Cần người xem lại đơn AI không chắc"]}}'><figcaption>Hai cách, hai kiểu shop.</figcaption></figure>

Nếu người gửi đơn là người của bạn (nhân viên, cộng tác viên) và đơn chỉ có vài dạng, mình sẽ làm theo cách 1. Rẻ hơn, dễ kiểm soát hơn, sai thì biết sai ở đâu.

Nếu đơn đến từ khách, dạng gì cũng có, kèm ảnh và file, mình thấy cách 2 đáng tiền hơn. Nhưng thời gian đầu mình luôn để một người xem lại những đơn AI không chắc, chứ không tin 100% ngay từ ngày đầu.

Nếu mỗi ngày chỉ vài đơn thì mình khuyên chưa cần làm gì cả. Một người chép tay cẩn thận vẫn rẻ hơn dựng và bảo trì một workflow.

Cả hai cách mình làm đều chạy trên Zalo cá nhân, không phải Zalo OA. Zalo cá nhân tiện vì đơn vốn đã nằm sẵn trong các nhóm đó, nhưng đi kèm rủi ro tài khoản. Mình sẽ viết riêng một bài so sánh hai loại này.

Các dự án tương tự mình làm, bạn xem thêm ở [trang dự án](/projects). Nếu shop bạn cũng đang chép đơn từ Zalo bằng tay, nhắn Zalo mình (0834 869 558), mình xem giúp trường hợp của bạn hợp cách nào.
