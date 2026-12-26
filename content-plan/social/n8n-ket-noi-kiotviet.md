# Kết nối n8n với KiotViet qua node HTTP Request

Bài: https://nguyentheduc.com/posts/n8n-ket-noi-kiotviet/

## Facebook

Có người nhờ mình xem giúp một việc nhỏ: node HTTP Request trong n8n cứ báo lỗi khi gọi API KiotViet, và họ không biết sai ở đâu.

Mình ngồi cấu hình lại cùng họ. Hoá ra n8n không hỏng, họ chỉ gọi dữ liệu khi chưa xin token. Thứ tự mình làm:

- Xin token bằng một node riêng
- Dùng token đó gọi dữ liệu ở node kế tiếp
- Cất Client Secret trong Credentials, không gõ vào node

Mình viết chi tiết các chỗ dễ kẹt ở đây:

https://nguyentheduc.com/posts/n8n-ket-noi-kiotviet/?utm_source=facebook&utm_medium=social&utm_campaign=blog

## Zalo

Gọi API KiotViet từ n8n bằng node HTTP Request: mình tách hai node, một node xin token ở đầu mỗi lần chạy, một node cầm token đi gọi dữ liệu. Làm vậy khỏi lo token hết hạn giữa chừng. Client Secret để trong Credentials. Lỗi hay gặp nhất là thiếu header tên gian hàng dù token vẫn đúng. Mọi người đang xử lý token KiotViet kiểu gì?

https://nguyentheduc.com/posts/n8n-ket-noi-kiotviet/?utm_source=zalo&utm_medium=social&utm_campaign=blog
