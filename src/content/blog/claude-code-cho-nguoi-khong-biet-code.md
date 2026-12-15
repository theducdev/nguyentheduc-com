---
title: "Người không biết code dùng Claude Code làm được gì"
description: "Claude Code đọc file, sửa file, chạy lệnh trên project thật. Mình kể người không biết code làm được gì với nó, và chỗ nào phải cẩn thận."
pubDatetime: 2026-12-15T01:00:00Z
readingTime: 4 phút đọc
tags: [ai, claude, nocode]
---

Câu mình nghe nhiều nhất từ người làm kinh doanh là: "AI viết code hay đấy, nhưng lỡ nó phá cả project thì sao?" Mình hiểu nỗi sợ đó. Nó cũng là lý do nhiều người dùng ChatGPT hay Claude.ai hằng ngày mà chưa bao giờ thử Claude Code.

Mình dùng Claude Code mỗi ngày để làm website, landing page, tool nội bộ, nội dung và automation cho hệ sinh thái Techla. Bài này mình kể nó khác chat thông thường ở đâu, và người không biết code làm được gì với nó.

## Khác gì so với hỏi AI trong khung chat

Khi chat với ChatGPT hay Claude.ai, bạn hỏi, nó trả lời, rồi bạn tự copy đoạn code sang chỗ khác. Claude Code thì khác ở chỗ nó làm việc trực tiếp trên project của bạn. Nó đọc file, sửa file và chạy lệnh trên máy bạn.

Mình thấy đây vừa là chỗ mạnh nhất vừa là chỗ đáng sợ nhất. Mạnh vì bạn nói bằng tiếng Việt, nó sửa thẳng vào file thật. Đáng sợ vì sửa thật nghĩa là sai thật.

<figure class="post-sketch" data-sketch='{"type":"compare","left":{"title":"Chat thông thường","items":["Bạn hỏi, AI trả lời","Bạn tự copy code","Bạn tự dán, tự chạy"]},"right":{"title":"Claude Code","items":["Đọc file trong project","Sửa file thật","Chạy lệnh, chạy thử"]},"arrow":false}'><figcaption>Khác biệt chính: Claude Code làm việc trên project thật chứ không chỉ trả lời.</figcaption></figure>

## Người không biết code làm được gì

Từ chính khóa học mình đang làm, mình gom lại những việc thật mà non-dev, founder, freelancer hay chủ doanh nghiệp nhỏ làm được: tạo landing page bán hàng, website cá nhân hoặc website doanh nghiệp nhỏ, tool AI nội bộ, chatbot theo dữ liệu của riêng mình, và automation cho những việc lặp lại.

Mình thích nhất ở chỗ bạn tự sửa được website, thêm tính năng, kiểm tra lỗi mà không phải chờ dev. Ví dụ demo chính mình dùng trong khóa là tạo một landing page bán hàng từ con số 0: viết nội dung, tạo giao diện, sửa file thật, chạy thử và chuẩn bị deploy.

<figure class="post-sketch" data-sketch='{"type":"list","title":"Việc tự làm được","items":["Landing page bán hàng","Website nhỏ","Tool AI nội bộ","Chatbot theo dữ liệu riêng","Automation việc lặp lại"],"mark":"check"}'><figcaption>Những việc mình thấy người không chuyên code làm được với Claude Code.</figcaption></figure>

## Chỗ phải cẩn thận trước khi giao việc

Claude Code có lúc làm sai, mình gặp thường xuyên. Theo mình thấy, người dùng được và người bỏ cuộc khác nhau ở chỗ có sẵn nút undo hay không.

Vì vậy mình dạy Git rất sớm, ở mức đủ dùng thôi. Trước khi giao việc lớn, mình commit để có điểm quay lại. Mình bắt Claude lập plan trước rồi mới làm, xem diff trước khi nhận thay đổi, và rollback khi nó làm bừa. Nếu bạn từng nghĩ "lỡ nó phá project thì sao", thì phần Git và plan mode là phần mình khuyên bạn học kỹ nhất.

<figure class="post-sketch" data-sketch='{"type":"flow","steps":[{"t":"Commit","s":"tạo điểm quay lại"},{"t":"Lên plan","s":"Claude nêu kế hoạch"},{"t":"Làm từng bước","s":"chia task nhỏ"},{"t":"Xem diff","s":"nhận hoặc rollback"}],"labels":["trước khi giao","duyệt plan","kiểm tra"],"loop":null}'><figcaption>Quy trình an toàn mình dùng khi giao việc cho Claude Code.</figcaption></figure>

## Không cần thuộc terminal

Nhiều người dừng lại ở bước cài đặt vì sợ terminal. Mình nghĩ nỗi sợ này hơi thừa. Bạn chỉ cần vài lệnh cần thiết, còn lỗi hiện ra bằng tiếng Anh thì bạn đưa nguyên cho Claude đọc và sửa tiếp. Mình ra lệnh bằng tiếng Việt, và bạn cũng làm được vậy.

Có một điều bạn cần: máy tính Windows hoặc macOS. Mình không khuyên làm trên điện thoại vì phải cài, mở terminal, sửa file, chạy project và deploy.

## Ai nên thử, ai chưa cần

Mình thấy hợp với người muốn tự build sản phẩm mà đang sợ code, với PM hoặc founder muốn có bản MVP trước khi thuê team, với freelancer muốn nhận việc landing page, tool nội bộ, chatbot. Cũng hợp với ai đã dùng ChatGPT hoặc Claude.ai và muốn AI làm việc trực tiếp trên project thật.

Còn nếu bạn muốn học lập trình bài bản từ đầu theo kiểu truyền thống, hoặc chỉ thích xem cho biết mà không định dùng vào việc hằng ngày, thì mình nghĩ chưa cần. Và mình không hứa học xong là kiếm tiền ngay. Kết quả còn phụ thuộc vào thị trường, khả năng bán hàng và việc bạn thực hành bao nhiêu.

Mình có làm một khóa Claude Code cho Doanh nghiệp 1 người, đang nhận pre-order, kèm bộ Techla Kit gồm template `CLAUDE.md`, slash commands, skills và starter projects để bạn đỡ phải tự nghĩ prompt từ đầu. Chi tiết ở trang [Claude Code cho Doanh nghiệp 1 người](/products/claude-code-opc). Nếu bạn muốn xem mình dùng Claude Code hằng ngày ra sao thì đọc thêm [workflow lập trình với Claude Code](/posts/claude-code-workflow).
