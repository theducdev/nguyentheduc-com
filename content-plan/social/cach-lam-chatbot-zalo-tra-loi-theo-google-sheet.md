# Cách làm chatbot Zalo trả lời theo dữ liệu Google Sheet

Bài: https://nguyentheduc.com/posts/cach-lam-chatbot-zalo-tra-loi-theo-google-sheet/

## Facebook

Đang nói chuyện với khách trong nhóm Zalo thì nhân viên phải thoát ra, mở Google Sheet, lọc tên khách để xem công nợ, rồi quay lại gõ vào nhóm. Một phút mỗi lần, lặp cả ngày.

Mình làm bot cho việc này: gõ tên khách theo một cú pháp quy ước, bot tra Sheet rồi trả lại mã khách, người phụ trách, công nợ và trạng thái. Shop vẫn cập nhật Sheet như trước, không phải đổi thói quen.

Chỗ mình thấy dễ sai nhất là hai khách trùng tên và chuyện ai đó chèn thêm một cột vào Sheet. Mình viết chi tiết ở đây:

https://nguyentheduc.com/posts/cach-lam-chatbot-zalo-tra-loi-theo-google-sheet/?utm_source=facebook&utm_medium=social&utm_campaign=blog

#zalo #googlesheet #n8n

## Zalo

Mình làm bot nhóm Zalo tra Google Sheet bằng n8n: tách tên khách ở phần trước dấu ":", tìm dòng trong Sheet, soạn text rồi gửi lại nhóm. Chỗ tốn công nhất là định dạng câu trả lời, còn tra cứu thì đơn giản. Dễ sai ở tên trùng và việc đổi cột trong Sheet làm bot đọc lệch. Chi tiết: https://nguyentheduc.com/posts/cach-lam-chatbot-zalo-tra-loi-theo-google-sheet/?utm_source=zalo&utm_medium=social&utm_campaign=blog

Mọi người đang xử lý vụ tên khách trùng nhau kiểu gì?
