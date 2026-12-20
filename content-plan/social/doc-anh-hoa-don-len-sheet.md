# Chụp hoá đơn, AI đọc rồi ghi vào Google Sheet

Bài: https://nguyentheduc.com/posts/doc-anh-hoa-don-len-sheet/

## Facebook

Một khách của mình có nhân viên ngồi mở từng ảnh hoá đơn rồi gõ lại vào Google Sheet. Ảnh nào cũng phải nhìn bằng mắt, và ảnh nào thiếu trường thì còn phải đi tra thêm.

Mình làm thế này: nhân viên bỏ ảnh vào một thư mục Drive, AI đọc ảnh rồi ghi vào Sheet, phần thiếu thì mình cho workflow tra theo mã đơn trên Sapo. Bản đầu mình làm hỏng vì cho xử lý cả đống ảnh một lúc, nên nó chạy chậm rồi dừng giữa chừng. Mình đổi sang xử lý từng file một thì hết.

Mình viết chi tiết cách làm ở đây:

https://nguyentheduc.com/posts/doc-anh-hoa-don-len-sheet/?utm_source=facebook&utm_medium=social&utm_campaign=blog

## Zalo

Workflow n8n đọc ảnh hoá đơn từ thư mục Drive, AI trích xuất ghi vào Sheet, trường thiếu thì tra theo mã đơn qua API Sapo. Chỗ mình bị là xử lý nhiều file một lượt thì chậm và dừng giữa chừng, giờ mình cho chạy từng file. Mọi người đang xử lý vụ ảnh hoá đơn kiểu gì?

https://nguyentheduc.com/posts/doc-anh-hoa-don-len-sheet/?utm_source=zalo&utm_medium=social&utm_campaign=blog
