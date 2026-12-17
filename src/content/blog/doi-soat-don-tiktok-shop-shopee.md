---
title: "Đối soát đơn TikTok Shop và Shopee: shop hay sai ở đâu"
description: "Mình làm đối soát đơn TikTok Shop, Shopee cho một doanh nghiệp nhiều shop. Đây là mấy chỗ dễ lệch số nhất và cách mình chặn từ đầu."
pubDatetime: 2026-12-17T01:00:00Z
readingTime: 4 phút đọc
tags: [shopee, tiktokshop, googlesheet, soishop]
---

Một doanh nghiệp bán nhiều shop trên TikTok Shop và Shopee nhờ mình làm lại khâu báo cáo cho kế toán. Mỗi kỳ, người trong team phải vào từng shop, tải báo cáo đơn và báo cáo đối soát về, rồi ghép tay. Số lệch thì không ai biết lệch từ shop nào.

Mình ghi lại mấy chỗ hay sai, vì thấy shop nào bán đa kênh cũng vấp đúng những chỗ này.

## Đơn hôm nay chưa phải doanh thu thật

Đơn hoàn và đơn huỷ là chỗ lệch số đầu tiên. Đơn nằm trong báo cáo hôm nay, vài ngày sau khách trả hàng, tiền không về. Nếu bạn chốt doanh thu ngay lúc đơn phát sinh thì con số đó sẽ sai.

Nên mình tách việc làm hai nhịp. Nhịp một là lấy đơn mỗi ngày để có số theo dõi. Nhịp hai là đối soát sau 15 ngày, lúc đó đơn nào hoàn, đơn nào huỷ đã rõ. Mình cho đơn hoàn, huỷ ra một sheet riêng để kế toán nhìn là thấy ngay.

<figure class="post-sketch" data-sketch='{"type":"compare","left":{"title":"Chốt ngay","items":["Lấy đơn là tính tiền","Đơn hoàn lọt vào số"]},"right":{"title":"Đối soát sau 15 ngày","items":["Đơn hoàn tách riêng","Đơn huỷ tách riêng"]},"arrow":true}'><figcaption>Hai nhịp: theo dõi hằng ngày, đối soát sau 15 ngày.</figcaption></figure>

## Nhiều shop thì đừng gộp từ đầu

Với một shop, ai cũng ghép được. Với nhiều shop, mình làm theo từng ShopID: mỗi shop có một lượt lấy đơn riêng mỗi ngày, rồi mới gộp. Lúc lệch số, mình lần ngược được về đúng shop và đúng ngày.

Gộp sớm thì nhanh hơn lúc đầu. Đến khi có một con số không khớp, bạn phải mở từng báo cáo gốc ra dò, và đó là lúc mất nhiều công nhất.

## Hai sàn, hai kiểu báo cáo

Shopee và TikTok Shop gọi cùng một thứ bằng tên khác nhau, cột cũng xếp khác nhau. Mình thêm một bước chuẩn hoá: kéo dữ liệu hai sàn về cùng một bộ cột trong Google Sheet. Khoản này nghe nhàm nhưng là bước làm hệ thống chạy ổn. Không chuẩn hoá thì mỗi lần sàn đổi cột, công thức trong Sheet vỡ theo.

Về nguồn dữ liệu, mình lấy đơn qua API hoặc qua trình duyệt, tuỳ sàn và tuỳ loại báo cáo cho phép cách nào. Dự án này mình chạy bằng n8n.

<figure class="post-sketch" data-sketch='{"type":"flow","steps":[{"t":"Lịch hằng ngày","s":"theo từng ShopID"},{"t":"Lấy đơn","s":"API hoặc trình duyệt"},{"t":"Chuẩn hoá","s":"gộp dữ liệu"},{"t":"Sheet & Drive","s":"lưu báo cáo gốc"},{"t":"Đối soát","s":"tách đơn hoàn, huỷ"}],"labels":["đến giờ","báo cáo","dữ liệu sạch","sau 15 ngày"],"loop":null}'><figcaption>Luồng mình chạy cho doanh nghiệp nhiều shop.</figcaption></figure>

## Báo cáo gốc phải còn nguyên

Mình lưu file báo cáo gốc trên Google Drive, song song với dữ liệu đã chuẩn hoá trong Sheet. Lý do thì thực tế: kế toán hỏi "con số này từ đâu ra" là mình mở được đúng file sàn xuất ra. Nếu chỉ giữ bản đã xử lý, mỗi câu hỏi kiểu đó thành một buổi đi tìm.

Theo kinh nghiệm của mình, shop thường làm hỏng đúng chỗ này: tải báo cáo về, sửa thẳng trên file, rồi mất bản gốc.

<figure class="post-sketch" data-sketch='{"type":"list","title":"Mấy chỗ hay lệch số","items":["Chốt doanh thu quá sớm","Gộp nhiều shop ngay từ đầu","Mỗi sàn một kiểu cột","Sửa trực tiếp trên file gốc"],"mark":"cross"}'><figcaption>Bốn chỗ mình gặp nhiều nhất khi làm đối soát.</figcaption></figure>

## Khi nào tự làm, khi nào dùng công cụ

Doanh nghiệp trên có nhiều shop và kế toán tách riêng, nên mình dựng hệ thống riêng bằng n8n. Nếu bạn chỉ có một hai shop và cần theo dõi số liệu thường ngày, dựng riêng là hơi quá tay.

Trường hợp đó mình hay gợi ý Soi Shop, tiện ích Chrome mình làm cho người bán Shopee và TikTok Shop. Nó đồng bộ báo cáo từ Seller Centre ngay trong Chrome, lưu theo thời gian để bạn xem diễn biến shop mỗi ngày, và có thể xuất bản sao SQLite để sao lưu. Mình gói lại thành tiện ích vì làm nhiều dự án đối soát, thấy shop nào cũng cần cùng một thứ.

<figure class="post-sketch" data-sketch='{"type":"list","title":"Cách dùng Soi Shop","items":["Đăng nhập Seller Centre trên Chrome","Mở Soi Shop, bấm Đồng bộ","Xác nhận đúng shop","Mở Dashboard xem báo cáo"],"mark":"number"}'><figcaption>Bốn bước dùng Soi Shop lần đầu.</figcaption></figure>

Soi Shop cho dùng thử đầy đủ 3 ngày, không cần key. Mình không đòi mật khẩu Shopee, nó dùng phiên Seller Centre bạn đang đăng nhập. Hướng dẫn cài ở đây: https://soishop.vn/vi/huong-dan/

Mình có làm một bài khác về việc gom đơn và doanh thu hai sàn thành sổ cái theo ngày, bạn xem thêm ở [sổ cái đơn hàng Shopee và TikTok Shop](/posts/so-cai-don-hang-shopee-tiktok-shop). Còn nếu cần hệ thống riêng cho nhiều shop thì nhắn Zalo mình (0834 869 558), mình xem giúp trước khi bạn tốn công dựng.
