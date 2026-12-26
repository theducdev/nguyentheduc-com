---
title: "Kết nối n8n với KiotViet qua node HTTP Request"
description: "Cách mình cấu hình node HTTP Request trong n8n để gọi API KiotViet, và những chỗ người mới hay kẹt: lấy token, header, đơn nháp."
pubDatetime: 2026-12-26T01:05:00Z
readingTime: 4 phút đọc
tags: [n8n, kiotviet, automation, googlesheet]
---

Tháng 11 năm ngoái có người nhờ mình xem giúp một việc nghe rất nhỏ: họ cần gọi API KiotViet từ n8n, nhưng node HTTP Request cứ báo lỗi và họ không biết sai ở đâu. Mình ngồi cùng họ cấu hình lại từng ô. Hoá ra chuyện khó không nằm ở n8n, mà ở thứ tự: phải xin token trước, rồi mới gọi dữ liệu.

Bài này mình ghi lại thứ tự đó. Với mình, nó cũng là bước đầu của mọi dự án có KiotViet.

## Ba chặng của một lần gọi API

Luồng mình dựng gồm ba chặng. n8n gửi một request tới KiotViet, bước xác thực nằm ở giữa, rồi KiotViet trả dữ liệu về.

<figure class="post-sketch" data-sketch='{"type":"flow","steps":[{"t":"n8n","s":"node HTTP Request"},{"t":"Xác thực","s":"cấu hình kết nối"},{"t":"KiotViet API","s":"trả dữ liệu"}],"labels":["cấu hình","request"],"loop":null}'><figcaption>Ba chặng của một lần gọi API KiotViet từ n8n.</figcaption></figure>

Người mới hay làm ngược: dán thẳng địa chỉ API vào node rồi bấm chạy. KiotViet không cho vào kiểu đó, nên node trả lỗi xác thực và người làm tưởng node hỏng.

## Xin token trước, gọi dữ liệu sau

Mình dùng hai node HTTP Request nối nhau. Node thứ nhất đi xin token. Node thứ hai cầm token đó đi gọi dữ liệu.

Theo cách KiotViet mô tả trong tài liệu API của họ, bạn lấy Client ID và Client Secret trong phần cài đặt kết nối API của gian hàng. Mình gửi hai giá trị này tới địa chỉ cấp token để đổi lấy access token. Phần chi tiết như địa chỉ chính xác và tên các trường, bạn nên mở tài liệu KiotViet đối chiếu, vì mình không muốn bạn tin vào trí nhớ của mình khi họ có thể đã đổi.

Một việc mình luôn làm: để Client Secret trong phần Credentials của n8n, không gõ thẳng vào node. Workflow có thể được chia sẻ hoặc xuất ra file, và lúc đó secret đi theo nếu nó nằm trong node.

## Chỗ mình thấy dễ sai

Đây là kinh nghiệm chung mình rút ra, không riêng của một dự án nào.

<figure class="post-sketch" data-sketch='{"type":"list","title":"Chỗ hay kẹt (kinh nghiệm chung)","items":["Gọi dữ liệu khi chưa có token","Quên header tên gian hàng","Token hết hạn giữa chừng","Secret gõ thẳng vào node"],"mark":"cross"}'><figcaption>Bốn chỗ người mới hay kẹt khi nối n8n với KiotViet.</figcaption></figure>

Token có hạn dùng. Workflow chạy thử thì ổn, nhưng để chạy tự động cả tuần thì một ngày nào đó nó sẽ báo lỗi xác thực. Vì vậy mình cho workflow xin token mới ở đầu mỗi lần chạy, thay vì lưu token cũ rồi hy vọng nó còn sống.

KiotViet cũng thường đòi một header cho biết bạn đang gọi vào gian hàng nào. Thiếu header này, token vẫn đúng mà request vẫn bị từ chối. Lỗi kiểu này mất công nhất, vì mọi thứ trông đều đúng.

Khi lỗi, mình mở tab kết quả của node HTTP Request trong n8n, đọc nguyên văn nội dung KiotViet trả về. Mình thấy thông báo lỗi của họ thường đã chỉ ra thiếu gì, chỉ là người ta hay nhìn vào mã lỗi rồi bỏ qua phần chữ.

## Sau khi gọi được thì làm gì

Gọi thông rồi mới là điểm bắt đầu. Ở một dự án khác (hiện vẫn đang làm), mình dùng cùng cách kết nối này để nối Google Sheet với KiotViet. Nhân viên nhập đơn vào Sheet, hệ thống kiểm 5 điều kiện, tạo vận đơn, rồi tạo đơn nháp trên KiotViet. Dự án đó có trong trang [dự án](/projects).

<figure class="post-sketch" data-sketch='{"type":"table","title":"Sheet đơn hàng (minh hoạ)","columns":["Đơn","Kiểm tra","Trạng thái"],"rows":[["Dòng 1","Đủ điều kiện","Đã tạo nháp"],["Dòng 2","Thiếu thông tin","Chờ sửa"]],"highlight":1}'><figcaption>Minh hoạ: kết quả được ghi ngược về Sheet để nhân viên nhìn thấy.</figcaption></figure>

Nếu bạn cũng muốn đẩy dữ liệu từ Sheet đi, mình thường làm bước đọc dữ liệu ổn định trước rồi mới thêm bước ghi lên KiotViet. Mình chọn đơn nháp trước vì nó còn cho người kiểm lại, chưa chốt luôn.

## Ai nên tự làm, ai nên nhờ

Bạn quen n8n, biết đọc một tài liệu API vài trang, thì cứ tự làm theo thứ tự trên, mình nghĩ không mất lâu để gọi thông. Nếu bạn chưa mở n8n bao giờ, hoặc cần chạy thật cho cửa hàng đang bán, mình nghĩ nên nhờ người làm cùng một lần để khỏi gặp lỗi giữa giờ cao điểm.

Bạn đang kẹt đúng chỗ này thì nhắn Zalo mình (0834 869 558), gửi ảnh chụp lỗi của node, mình xem giúp.
