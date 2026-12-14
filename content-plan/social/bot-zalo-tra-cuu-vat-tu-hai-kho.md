# Bot nhóm Zalo tra cứu vật tư trong hai kho bằng n8n

Bài: https://nguyentheduc.com/posts/bot-zalo-tra-cuu-vat-tu-hai-kho/

## Facebook

Một đơn vị có hai kho vật tư, mỗi lần cần biết món nào nằm ở đâu là nhân viên phải mở file kho, tìm mã, rồi gõ lại vào nhóm Zalo cho người hỏi. Hai kho thì mở hai file.

Mình làm một con bot đứng ngay trong nhóm:
- Ai cần tra thì nhắn mã vật tư
- Bot tra Google Sheet của kho tương ứng
- Vài giây sau trả vị trí và số lượng

Phần AI mình chỉ cho làm một việc là nhận diện người ta đang nhập kiểu nào. Con số tồn kho luôn lấy thẳng từ Sheet, vì số này không được phép sai.

Mình viết chi tiết cách làm và mấy chỗ dễ sai ở đây:

https://nguyentheduc.com/posts/bot-zalo-tra-cuu-vat-tu-hai-kho/?utm_source=facebook&utm_medium=social&utm_campaign=blog

## Zalo

Bot tra vật tư hai kho trong nhóm Zalo, chạy bằng n8n. Có 3 kiểu nhập: mã phụ, mã đơn, chỉ định kho. GPT chỉ nhận diện kiểu nhập, còn số lượng và vị trí mình lấy thẳng từ Google Sheet của kho tương ứng để AI không tự bịa con số. Kinh nghiệm của mình: dọn cột mã cho hai kho ghi cùng một kiểu trước khi dựng bot, không thì bot tra không ra. Mọi người đang xử lý vụ tra cứu kho kiểu gì?

https://nguyentheduc.com/posts/bot-zalo-tra-cuu-vat-tu-hai-kho/?utm_source=zalo&utm_medium=social&utm_campaign=blog
