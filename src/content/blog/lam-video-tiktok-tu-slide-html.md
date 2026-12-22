---
title: "Làm video TikTok dọc từ slide HTML, không cần API key"
description: "Mình dựng video 9:16 từ slide HTML bằng Claude Code, Edge TTS và Playwright, chạy trên máy mình, không trả tiền API cho giọng đọc hay model."
pubDatetime: 2026-12-22T01:02:00Z
readingTime: 4 phút đọc
tags: [tiktok, ai, claudecode, video]
---

Làm video TikTok kiểu giải thích, mỗi video vài slide kèm giọng đọc, nghe thì đơn giản. Đến lúc làm đều mỗi ngày mới thấy mệt: viết kịch bản, dựng slide, thu giọng, ghép hình với tiếng, xuất file. Mình ngại nhất là cảnh mỗi bước lại một công cụ, mỗi công cụ lại một khoản phí.

Nên mình dựng một cái studio chạy ngay trên máy mình, đặt tên là ducopc Studio. Bài này kể nó chạy thế nào và ai nên dùng.

## Bốn bước từ ý tưởng ra file MP4

Mình chia việc làm bốn bước, và chỉ có bước đầu cần "nghĩ".

<figure class="post-sketch" data-sketch='{"type":"flow","steps":[{"t":"Claude Code","s":"viết script, slide"},{"t":"slide:emit","s":"ra index.html"},{"t":"Edge TTS","s":"sinh giọng đọc"},{"t":"Playwright","s":"render ra MP4"}],"labels":["kịch bản","slide","audio"],"loop":null}'><figcaption>Bốn bước từ chủ đề đến file final_video.mp4.</figcaption></figure>

Đầu tiên, mình nhờ Claude Code viết script và kế hoạch slide ngay trong project. Mình đọc, sửa vài chỗ cho đúng ý, rồi chạy `pnpm slide:emit` để build ra một file `index.html`. Lệnh này luôn cho ra cùng một kết quả với cùng một đầu vào, nên mình sửa chữ rồi build lại không sợ slide tự đổi bố cục.

Sau đó Edge TTS sinh giọng đọc tiếng Việt. Cuối cùng Playwright mở slide, chạy cùng audio rồi quay lại thành `final_video.mp4`, tỉ lệ 9:16 để đăng TikTok hoặc Shorts.

## Vì sao mình chọn slide HTML

Lúc đầu mình nghĩ sẽ dùng một công cụ dựng video có sẵn. Mình bỏ ý đó vì mỗi lần muốn đổi một chữ trên hình là phải mở lại phần mềm, kéo timeline. Slide HTML thì khác: nó chỉ là chữ và CSS, Claude Code đọc và sửa được, mình xem bằng trình duyệt là thấy ngay.

Còn một lý do thực tế hơn. Mình không muốn mỗi video kéo theo một khoản trả cho API. Edge TTS miễn phí, Playwright chạy trên máy, Claude Code là công cụ mình vốn đã dùng hằng ngày, nên studio không đòi thêm API key của Gemini hay Anthropic.

<figure class="post-sketch" data-sketch='{"type":"compare","left":{"title":"Cách làm tay","items":["Mỗi bước một công cụ","Đổi chữ là dựng lại","Giọng đọc tính phí"]},"right":{"title":"Studio chạy local","items":["Một project, bốn bước","Sửa slide rồi build lại","Edge TTS miễn phí"]},"arrow":true}'><figcaption>Khác biệt mình thấy rõ nhất khi làm video đều tay.</figcaption></figure>

## Chỗ dễ làm sai nếu bạn tự dựng

Đây là kinh nghiệm chung chứ không riêng studio của mình. Chỗ hay hỏng nhất là khớp tiếng với hình: nếu slide chuyển không theo độ dài câu đọc thì video nhìn rất lệch. Vì vậy mình cho audio sinh ra trước, rồi mới render hình theo đó.

Giọng đọc cũng cần thử nhiều. Mình dùng hơn sáu giọng Microsoft đã tinh chỉnh cho tiếng Việt, và nghe thử từng giọng trước khi chọn cho kênh. Với video chuyên mục cố định, mình dùng sẵn sáu template starter cho các dạng nội dung TikTok phổ biến, đỡ phải dựng bố cục từ đầu mỗi lần.

Phần dashboard mình viết bằng Next.js 16, lưu dữ liệu trong SQLite, còn pipeline render bằng Python với các lệnh `render`, `tts`, `validate`, `split`. Mình để lệnh `validate` kiểm tra trước khi render, vì render xong mới biết lỗi thì mất công làm lại cả video.

<figure class="post-sketch" data-sketch='{"type":"list","title":"Hợp với ai","items":["Làm video giải thích đều đặn","Muốn tránh trả phí API mỗi video","Quen mở terminal hoặc sẵn sàng học"],"mark":"check"}'><figcaption>Studio đang ở bản beta, nên mình ghi rõ ai thật sự hợp.</figcaption></figure>

## Ai nên dùng, ai chưa cần

Nếu bạn làm một hai video mỗi tháng thì cứ dùng công cụ dựng video quen tay, không cần cài gì thêm. Studio của mình hợp hơn với người cần ra video đều, nội dung chủ yếu là chữ và giọng đọc, không phải quay người thật.

Mình nói thẳng: nó đang ở bản beta. Bạn cần quen với việc chạy lệnh trong terminal, dù mình có kèm hướng dẫn cài cho Windows, macOS và Linux. Video mẫu mình đã làm bằng chính studio này nằm ở TikTok @ducopc, bạn xem để biết chất lượng thật trước khi quyết định.

Muốn xem chi tiết, giá và cách nhận license thì vào trang sản phẩm: [ducopc Studio](/products/ducopc-studio). Bạn đang làm kênh TikTok và muốn thử dựng video theo hướng này thì nhắn Zalo mình (0834 869 558), mình xem giúp có hợp với kênh của bạn không. Nếu bạn đang phải đăng nội dung đều lên Fanpage, bài [lên lịch nhiều fanpage từ một Google Sheet](/posts/dang-bai-nhieu-fanpage-tu-google-sheet) cũng là một cách mình làm.
