---
title: "Theo dõi sản phẩm mới của đối thủ trên TikTok Shop tự động"
description: "Mình dựng bảng theo dõi sản phẩm mới của khoảng 10 shop đối thủ trên TikTok Shop, ghi thẳng vào Google Sheet. Đây là cách làm và chỗ dễ vướng."
pubDatetime: 2026-12-24T01:00:00Z
readingTime: 4 phút đọc
tags: [tiktokshop, scraping, googlesheet, soishop]
---

Một khách của mình bán hàng trên TikTok Shop, và mỗi sáng có người trong team mở khoảng 10 shop đối thủ ra xem hôm qua họ lên sản phẩm gì. Xem tay thì vừa mất công, vừa sót, vì shop nào cũng đăng lúc khác nhau và danh sách sản phẩm cuộn dài.

Mình nhận làm lại việc này vào tháng 3/2026. Yêu cầu của khách khá gọn: biết đối thủ vừa ra món nào, giá bao nhiêu, bán được bao nhiêu, mà không ai phải mở app.

## Vì sao xem tay không trụ được lâu

Việc này nghe nhẹ, nên ban đầu ai cũng nghĩ cứ giao cho một bạn nhân viên. Mình thấy nó hỏng ở hai chỗ. Chỗ thứ nhất là không ai nhớ nổi hôm qua shop A có những gì, nên "mới" chỉ là cảm giác. Chỗ thứ hai là khi bận, việc này bị bỏ đầu tiên vì không ai giục.

Mua phần mềm có sẵn cũng không đơn giản. Khách muốn đúng những cột họ cần, nằm trong Google Sheet mà team đang dùng hằng ngày, chứ không phải thêm một dashboard nữa để mở.

<figure class="post-sketch" data-sketch='{"type":"compare","left":{"title":"Xem tay","items":["Mở từng shop mỗi sáng","Không nhớ hôm qua có gì","Bận là bỏ"]},"right":{"title":"Có bảng theo dõi","items":["Sản phẩm mới tự lên Sheet","Có giá và lượt bán","Không ai phải nhớ"]},"arrow":true}'><figcaption>Cùng một việc, trước và sau khi mình tự động hoá.</figcaption></figure>

## Mình làm thế nào

Mình giữ danh sách khoảng 10 shop đối thủ trong một sheet. Với mỗi shop, mình gọi một API cào dữ liệu để lấy danh sách sản phẩm của họ. Mỗi sản phẩm trả về có tên, giá, lượt bán, link video và thời gian tạo.

Bước quyết định là lọc theo thời gian tạo. Mình chỉ giữ sản phẩm mới, tức là món vừa xuất hiện so với lần trước, rồi ghi vào Google Sheet. Nhờ vậy khách mở Sheet là thấy ngay danh sách đáng xem, không phải lội qua hàng trăm sản phẩm cũ.

<figure class="post-sketch" data-sketch='{"type":"flow","steps":[{"t":"Danh sách shop","s":"10 đối thủ"},{"t":"Scraping API","s":"lấy sản phẩm"},{"t":"Lọc SP mới","s":"theo thời gian tạo"},{"t":"Google Sheet","s":"tên, giá, lượt bán"}],"labels":["tài khoản","dữ liệu SP","SP mới"],"loop":null}'><figcaption>Luồng mình dựng cho khách, đi từ danh sách shop tới Google Sheet.</figcaption></figure>

Mình để dữ liệu ra Google Sheet vì khách đã quen nó. Muốn sắp theo lượt bán, lọc theo giá, hay chia sẻ cho người khác xem thì làm ngay được, không cần học thêm công cụ.

## Một dòng trong Sheet trông thế nào

Mình hay cho khách xem một dòng mẫu trước khi làm, để họ chốt cột nào cần, cột nào thừa. Số liệu dưới đây là minh hoạ, không phải dữ liệu thật của ai.

<figure class="post-sketch" data-sketch='{"type":"table","title":"Sheet sản phẩm mới (minh hoạ)","columns":["Shop","Sản phẩm","Giá","Lượt bán"],"rows":[["Shop A","Tên sản phẩm mẫu","000.000","00"],["Shop B","Tên sản phẩm mẫu","000.000","00"]],"highlight":0}'><figcaption>Các cột mình ghi cho mỗi sản phẩm mới. Số trong bảng chỉ để minh hoạ.</figcaption></figure>

Cột link video mình giữ lại vì mình thấy xem đối thủ làm video thế nào cho món mới cũng là thông tin có ích.

## Chỗ dễ làm sai khi tự làm

Đây là kinh nghiệm chung của mình với các dự án cào dữ liệu, không riêng dự án này.

Thứ nhất, "mới" phải có mốc rõ. Nếu bạn chỉ so thời gian tạo với một ngày cố định mà quên ghi lại lần chạy trước, sản phẩm sẽ bị ghi trùng hoặc bị bỏ sót. Mình luôn kiểm tra sản phẩm đã có trong Sheet chưa trước khi thêm dòng.

Thứ hai, lượt bán là con số đổi theo ngày. Ghi một lần lúc sản phẩm mới ra thì chỉ biết nó khởi đầu thế nào. Muốn biết món nào bán tốt thật, bạn cần ghi lại theo thời gian.

Thứ ba, nguồn dữ liệu có thể đổi. Mình dùng API cào dữ liệu nên khi bên kia đổi cấu trúc, luồng có thể lỗi. Mình coi đó là chi phí bảo trì thật, và nói với khách ngay từ đầu.

<figure class="post-sketch" data-sketch='{"type":"list","title":"Hay vướng khi cào đối thủ","items":["Không có mốc để biết SP nào mới","Ghi trùng một sản phẩm nhiều lần","Chỉ ghi lượt bán một lần","Nguồn đổi cấu trúc mà không ai biết"],"mark":"cross"}'><figcaption>Bốn chỗ mình để ý khi dựng bảng theo dõi.</figcaption></figure>

## Ai nên làm, ai chưa cần

Nếu bạn bán cùng một ngách với vài shop cố định và sáng nào cũng ngồi xem họ, thì dựng bảng như vậy đáng làm. Mình thấy nó hợp nhất khi số shop cần theo dõi từ chục cái trở lên, vì xem tay mất công nhất ở mức đó.

Nếu bạn mới bán và chưa rõ đối thủ là ai, mình khuyên chưa cần. Việc đầu tiên là nắm số liệu của chính shop mình đã.

Phần đó thì mình làm Soi Shop, tiện ích Chrome cho người bán Shopee và TikTok Shop. Nó đồng bộ báo cáo từ Seller Centre ngay trong Chrome để bạn xem diễn biến shop mỗi ngày. Soi Shop lo số liệu của shop bạn, còn theo dõi đối thủ như trong bài này là một việc riêng. Bạn cài thử theo hướng dẫn ở https://soishop.vn/vi/huong-dan/, có 3 ngày dùng thử đầy đủ, không cần key.

Về đối soát đơn thì mình có viết riêng ở [đối soát đơn TikTok Shop và Shopee](/posts/doi-soat-don-tiktok-shop-shopee). Còn nếu bạn đang ngồi mở từng shop đối thủ mỗi sáng thì nhắn Zalo mình (0834 869 558), mình xem giúp có tự động được không. Các dự án tương tự mình để ở trang [/projects](/projects).
