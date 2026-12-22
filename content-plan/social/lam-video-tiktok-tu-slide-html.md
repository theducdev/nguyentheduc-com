# Làm video TikTok dọc từ slide HTML, không cần API key

Bài: https://nguyentheduc.com/posts/lam-video-tiktok-tu-slide-html/

## Facebook

Mỗi video TikTok giải thích mình làm gồm vài slide và một giọng đọc, nhưng làm đều mỗi ngày thì mỗi bước một công cụ, mỗi công cụ một khoản phí.

Nên mình dựng một studio chạy ngay trên máy: Claude Code viết script và slide, Edge TTS đọc tiếng Việt miễn phí, Playwright render ra file MP4 dọc 9:16. Mình không cần API key của Gemini hay Anthropic cho phần này.

Mình sửa chữ trên slide rồi build lại là xong, không phải mở phần mềm dựng video kéo timeline. Mình viết cách nó chạy và ai nên dùng ở đây:

https://nguyentheduc.com/posts/lam-video-tiktok-tu-slide-html/?utm_source=facebook&utm_medium=social&utm_campaign=blog

#tiktok #claudecode #automation

## Zalo

Mình dựng video TikTok 9:16 từ slide HTML: Claude Code viết script và slide, pnpm slide:emit build ra index.html, Edge TTS sinh giọng tiếng Việt, Playwright render slide cùng audio thành MP4. Không cần API key trả phí. Chỗ dễ lệch nhất là khớp tiếng với hình, nên mình sinh audio trước rồi mới render. https://nguyentheduc.com/posts/lam-video-tiktok-tu-slide-html/?utm_source=zalo&utm_medium=social&utm_campaign=blog

Mọi người đang dựng video ngắn tự động kiểu gì?
