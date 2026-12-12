---
title: "Sổ cái đơn hàng, doanh thu Shopee và TikTok Shop"
description: "Cách mình gom báo cáo đơn, income, ví của Shopee và TikTok Shop thành một sổ cái theo ngày để kế toán đối soát, và khi nào bạn nên dùng Soi Shop."
pubDatetime: 2026-12-11T01:00:00Z
readingTime: 5 phút đọc
tags: [shopee, tiktokshop, googlesheet, soishop]
---

Một doanh nghiệp nhờ mình làm việc này: họ bán nhiều nhãn hàng trên cả Shopee và TikTok Shop, và kế toán cần dữ liệu đơn hàng, income, ví của hai sàn nằm liền mạch theo ngày, tách riêng từng nhãn hàng để đối soát. Trước đó, người làm phải vào từng sàn, tải từng loại báo cáo về rồi tự ghép.

Mình ghi lại cách làm vì thấy shop nào bán đa kênh cũng sớm muộn gặp đúng chuyện này.

## Ba loại báo cáo, hai sàn, mỗi sàn một kiểu

Đơn hàng cho biết khách mua gì. Income cho biết sàn tính cho shop bao nhiêu sau khi trừ các khoản. Ví cho biết tiền thật sự về lúc nào. Ba thứ này nằm ở ba chỗ khác nhau, và mỗi sàn có cách trình bày riêng.

Mình thấy mệt nhất không phải khâu tải về mà khâu ghép. Cùng một đơn, dòng đơn hàng ở một file, dòng tiền ở file khác. Làm tay vài shop còn được. Nhiều nhãn hàng nhân với hai sàn thì kế toán dễ sai, và sai rồi thì không biết sai từ đâu.

<figure class="post-sketch" data-sketch='{"type":"list","title":"Ba báo cáo kế toán cần từ mỗi sàn","items":["Đơn hàng","Income","Ví"],"mark":"number"}'><figcaption>Cả Shopee và TikTok Shop đều có ba loại này, nhưng cách trình bày khác nhau.</figcaption></figure>

## Mình làm thế nào

Mình cho hệ thống tự tải báo cáo Đơn hàng, Income, Wallet từ hai sàn mỗi ngày. File gốc mình lưu lên Google Drive trước, chưa đụng vào. Lý do là khi số trong Sheet nhìn lạ, kế toán còn mở được file gốc của sàn để đối chiếu, khỏi phải nhớ đã tải lúc nào.

Sau đó mình chuẩn hoá: đưa cột của hai sàn về cùng một kiểu, gộp theo nhãn hàng, rồi nối bản ghi mới vào sổ cái theo ngày. Kết quả nằm trong Google Sheet cho kế toán dùng.

<figure class="post-sketch" data-sketch='{"type":"flow","steps":[{"t":"Shopee/TikTok","s":"đơn, income, ví"},{"t":"Google Drive","s":"lưu file gốc"},{"t":"Chuẩn hóa","s":"gộp theo nhãn hàng"},{"t":"Sổ cái","s":"nối liền theo ngày"},{"t":"Google Sheet","s":"phục vụ đối soát"}],"labels":["file tải về","dữ liệu thô","bản ghi mới","đồng bộ"],"loop":null}'><figcaption>Luồng của dự án sổ cái đơn hàng, doanh thu.</figcaption></figure>

Dự án này mình làm xong vào tháng 12 năm 2025. Mình để kết quả ở Google Sheet, chỗ kế toán dễ mở và đối chiếu.

## Chỗ dễ làm sai khi tự làm

Đây là kinh nghiệm chung, không riêng dự án này. Mình hay thấy ba chỗ vấp.

Chỗ đầu là ghi đè. Nếu mỗi ngày tải lại cả báo cáo rồi dán đè lên Sheet, bạn mất lịch sử và khó biết hôm qua số là bao nhiêu. Mình chọn nối thêm bản ghi mới và giữ file gốc.

Chỗ thứ hai là một đơn xuất hiện lại. Báo cáo của hai ngày liền nhau có thể chứa cùng một đơn, nên khi nối vào sổ cái mình phải kiểm tra trùng.

Chỗ thứ ba là sàn đổi định dạng file. Khi đó bước chuẩn hoá hỏng đầu tiên, nên mình luôn dặn khách là hệ thống kiểu này cần người xem lại khi sàn cập nhật.

<figure class="post-sketch" data-sketch='{"type":"compare","left":{"title":"Làm tay","items":["Tải từng báo cáo","Ghép cột bằng tay","Dán đè lên Sheet"]},"right":{"title":"Sổ cái tự động","items":["Tải mỗi ngày","Chuẩn hoá một kiểu","Nối thêm, giữ file gốc"]},"arrow":true}'><figcaption>So sánh cách làm tay với sổ cái tự động.</figcaption></figure>

## Còn Soi Shop thì sao

Làm nhiều dự án đồng bộ đơn, đối soát doanh thu cho khách, mình thấy shop nào cũng cần một thứ gần giống nhau. Vì vậy mình gói phần chung thành Soi Shop, một Chrome extension cho người bán Shopee và TikTok Shop.

Soi Shop đồng bộ báo cáo từ Shopee Seller Centre và TikTok Seller Center ngay trong Chrome, theo dõi số liệu shop theo thời gian và sao lưu dữ liệu. Báo cáo của shop được lưu trên Chrome của bạn. Bạn có thể xuất bản sao SQLite (.db) rồi khôi phục lại trong trang Dữ liệu.

Cách dùng khá ngắn, mình xếp thành các bước dưới đây.

<figure class="post-sketch" data-sketch='{"type":"flow","steps":[{"t":"Seller Centre","s":"đăng nhập"},{"t":"Soi Shop","s":"bấm Đồng bộ"},{"t":"Xác nhận shop","s":"đúng shop"},{"t":"Cập nhật","s":"dữ liệu gần đây"},{"t":"Dashboard","s":"xem báo cáo"}],"labels":["cùng hồ sơ Chrome","chọn shop","tải về","mở"],"loop":null}'><figcaption>Các bước dùng Soi Shop, đăng nhập Seller Centre trong cùng hồ sơ Chrome.</figcaption></figure>

Mình khuyên thử Soi Shop trước nếu shop bạn tự xem số liệu, chưa cần nối vào Sheet của kế toán. Dùng thử đầy đủ 3 ngày, không cần key, mỗi shop một lần. Hết hạn bạn vẫn xem được số cũ và xuất bản sao.

## Ai cần sổ cái riêng

Nếu bạn bán nhiều nhãn hàng, kế toán cần số theo từng nhãn và theo ngày, hoặc quy trình đối soát của bạn đã có sẵn trong Google Sheet, thì làm sổ cái riêng như dự án trên hợp hơn. Mình làm theo đúng cách kế toán đang làm việc.

Shop nhỏ chỉ cần biết hôm nay bán thế nào thì chưa cần dựng hệ thống riêng. Mình thấy extension là đủ. Bạn cũng có thể đọc thêm cách mình [ghi đơn từ tin nhắn Zalo vào Sheet](/posts/xu-ly-don-hang-zalo-bang-gemini), hoặc xem [các dự án mình đã làm](/projects).

Muốn cài thử Soi Shop thì xem hướng dẫn ở https://soishop.vn/vi/huong-dan/. Còn nếu bạn cần sổ cái kiểu riêng cho kế toán, nhắn Zalo mình (0834 869 558), mình xem giúp có làm được không.
