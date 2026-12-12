# Đơn hàng nằm trong nhóm Zalo, làm sao khỏi chép tay

Bài: https://nguyentheduc.com/posts/xu-ly-don-hang-zalo-bang-gemini/

## Facebook

Một tin nhắn chứa ba đơn, người nhập chỉ thấy hai. Mình gặp chuyện này ở rất nhiều shop chốt đơn trong nhóm Zalo rồi cuối ngày ngồi chép lại sang Sheet.

Mình đã làm cho hai khách theo hai cách khác nhau:
- Cộng tác viên gõ lệnh theo cú pháp, bot đọc rồi ghi vào Google Sheet, sai cú pháp là bot báo ngay trong nhóm.
- Khách nhắn tự do, gửi cả ảnh và PDF, mình cho Gemini đọc rồi đẩy thẳng đơn vào hệ thống.

Cách đầu rẻ và chắc. Cách sau linh hoạt hơn nhưng tốn phí AI và thời gian đầu vẫn cần người xem lại. Còn mỗi ngày chỉ vài đơn thì mình khuyên chưa cần làm gì.

Mình viết chi tiết từng bước và cách chọn ở đây:

https://nguyentheduc.com/posts/xu-ly-don-hang-zalo-bang-gemini/?utm_source=facebook&utm_medium=social&utm_campaign=blog

## Zalo

Mình vừa viết lại 2 cách đã làm để ghi đơn từ nhóm Zalo: bot n8n đọc lệnh theo cú pháp ghi vào Sheet, và Gemini đọc tin tự do (chữ, ảnh, PDF) rồi gọi API lưu đơn. Chỗ mình tốn công nhất là lọc tin rác và ép AI trả JSON đúng khuôn.

https://nguyentheduc.com/posts/xu-ly-don-hang-zalo-bang-gemini/?utm_source=zalo&utm_medium=social&utm_campaign=blog

Mọi người đang xử lý đơn từ Zalo kiểu gì?
