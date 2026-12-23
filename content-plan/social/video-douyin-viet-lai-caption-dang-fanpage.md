# Tự động lấy video Douyin, viết lại caption, đăng Fanpage

Bài: https://nguyentheduc.com/posts/video-douyin-viet-lai-caption-dang-fanpage/

## Facebook

Cứ 30 phút, luồng này lấy 5 video mới từ các kênh Douyin mình chọn sẵn, nhờ AI viết lại caption rồi đăng lên 2 Fanpage.

Trước đó khách của mình làm tay: vào từng kênh xem có video mới chưa, tự nhớ video nào đã đăng, rồi ngồi nghĩ caption. Mình thay cả ba việc đó bằng một luồng chạy nền.

Mình chặn đăng trùng bằng video ID, cho độ trễ ngẫu nhiên 1 đến 5 phút giữa các lần đăng, và ghi mọi kết quả vào Google Sheet để khách nhìn là biết luồng còn chạy hay không.

Mình viết chi tiết cách làm ở đây:

https://nguyentheduc.com/posts/video-douyin-viet-lai-caption-dang-fanpage/?utm_source=facebook&utm_medium=social&utm_campaign=blog

## Zalo

Luồng đăng Fanpage từ Douyin: cứ 30 phút lấy 5 video qua API, lọc trùng theo video ID, AI viết lại caption theo system prompt, đăng 2 page với delay ngẫu nhiên 1 đến 5 phút, log vào Google Sheet. Chỗ mình thấy dễ hỏng nhất là lọc trùng: ghi ID sau khi đăng thì một lần đăng lỗi giữa chừng sẽ làm video bị xử lý lại ở lượt sau.
https://nguyentheduc.com/posts/video-douyin-viet-lai-caption-dang-fanpage/?utm_source=zalo&utm_medium=social&utm_campaign=blog
Mọi người đang chặn đăng trùng kiểu gì?
