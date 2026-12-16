---
title: "Lên lịch bài và reel cho nhiều fanpage từ một Google Sheet"
description: "Cách mình dựng luồng n8n để một khách quản lý nhiều fanpage lên lịch post, story, reel lên Facebook và Instagram từ một Google Sheet."
pubDatetime: 2026-12-16T01:05:00Z
readingTime: 5 phút đọc
tags: [n8n, googlesheet, facebook, automation]
---

Một khách của mình quản lý nhiều fanpage cùng lúc. Việc hằng ngày của họ là nghĩ nội dung cho từng page, vào từng page đặt lịch đăng, rồi làm lại y vậy với reel. Page càng nhiều thì càng phải chuyển qua lại giữa các tab, và chỉ cần nhầm một lần là bài của page này nằm sai trang kia.

Họ nhờ mình một thứ nghe đơn giản: gom hết vào một bảng tính. Mỗi dòng là một bài, ghi rõ đăng ở page nào, loại gì, mấy giờ. Phần còn lại để máy làm.

<figure class="post-sketch" data-sketch='{"type":"table","title":"Sheet lịch đăng (minh hoạ)","columns":["Page","Loại bài","Giờ đăng","Chủ đề"],"rows":[["Page A","Post","09:00","Mẹo chọn size"],["Page B","Reel","12:30","Hậu trường"],["Page A","Reel","19:00","Khách phản hồi"]],"highlight":1}'><figcaption>Mỗi dòng một bài: chọn page, chọn loại, đặt giờ. Dữ liệu mẫu để minh hoạ, không phải dữ liệu khách.</figcaption></figure>

## Vì sao mình không dùng công cụ lên lịch có sẵn

Công cụ lên lịch có sẵn thì nhiều. Nhưng khách muốn nội dung do AI viết theo chủ đề của từng dòng, và muốn điều khiển mọi thứ từ chính cái Sheet họ đã quen. Vì vậy mình dựng bằng n8n, nối Google Sheet, AI và Facebook Page với nhau.

Trước đó mình đã có sẵn một luồng đăng post. Mình tái dùng nó thay vì làm lại từ đầu, rồi làm thêm một luồng đăng reel có lên lịch.

## Luồng chạy ra sao

Mình thiết kế Sheet có ba cột điều khiển: chọn page, loại bài, giờ đăng. Mọi thứ khác bám theo ba cột này.

<figure class="post-sketch" data-sketch='{"type":"flow","steps":[{"t":"Google Sheet","s":"page, loại, giờ đăng"},{"t":"AI","s":"viết nội dung"},{"t":"Lịch đăng","s":"đến giờ từng page"},{"t":"Facebook Page","s":"post hoặc reel"}],"labels":["chủ đề","nội dung","đến hạn"],"loop":null}'><figcaption>Từ dòng trong Sheet đến bài đăng trên đúng page.</figcaption></figure>

1. Bot đọc dòng mới trong Sheet, biết page nào, loại gì, giờ nào.
2. AI viết nội dung theo chủ đề của dòng đó.
3. Bài nằm chờ trong lịch cho đến giờ của từng page.
4. Đến giờ, bot đăng post hoặc reel lên đúng page.

Mình để giờ đăng nằm trong Sheet chứ không cài cứng trong workflow. Khách muốn dời bài từ sáng sang tối thì sửa một ô, không cần gọi mình.

## Mở rộng sang story và Instagram

Sau đó mình gặp một khách có nhu cầu gần giống. Họ đã có sẵn nội dung và muốn đăng cả story, cả Instagram, cho nhiều fanpage và tài khoản. Mình mở rộng luồng cũ thay vì dựng luồng mới: thêm đăng story Facebook và Instagram, thêm đăng post Instagram (không ảnh, nhiều ảnh hoặc video), tất cả vẫn có lên lịch.

<figure class="post-sketch" data-sketch='{"type":"flow","steps":[{"t":"Google Sheet","s":"nội dung, page, giờ"},{"t":"Phân loại","s":"post/story/reel"},{"t":"Lịch đăng","s":"chờ đến giờ"},{"t":"FB + IG","s":"đăng đúng tài khoản"}],"labels":["dòng mới","loại bài","đến hạn"],"loop":null}'><figcaption>Bản mở rộng: thêm bước phân loại để một Sheet đăng được nhiều kiểu bài lên Facebook và Instagram.</figcaption></figure>

Điểm mình thấy đáng giá là bước phân loại. Mỗi kiểu bài đi một nhánh riêng, nên thêm một kiểu mới sau này chỉ là thêm nhánh, không đụng các nhánh đã chạy ổn.

## Chỗ dễ làm sai

Phần này là kinh nghiệm chung của mình khi làm kiểu luồng này, không phải số đo từ dự án cụ thể.

Chỗ mình hay cẩn thận nhất là cột chọn page. Gõ sai tên page thì bài đi nhầm nơi, và đăng nhầm thì không rút lại dễ như sửa một ô Sheet. Mình thường cho cột này là danh sách chọn sẵn, không cho gõ tay.

Chỗ thứ hai là nội dung AI viết. Mình khuyên khách đọc lướt bài trước giờ đăng, ít nhất ở tuần đầu. Mình không tin để AI đăng thẳng lên page thật mà chưa ai nhìn.

<figure class="post-sketch" data-sketch='{"type":"list","title":"Mình hay làm trước khi bật tự đăng","items":["Cột page là danh sách chọn sẵn","Chạy thử trên một page phụ","Đọc lướt nội dung AI tuần đầu"],"mark":"check"}'><figcaption>Ba việc mình làm trước khi cho luồng đăng thật.</figcaption></figure>

## Ai nên làm kiểu này

Nếu bạn quản lý từ vài page trở lên và mỗi ngày mất thời gian đặt lịch từng cái, kiểu này đáng làm. Nếu bạn chỉ có một page, mỗi tuần đăng vài bài, thì công cụ lên lịch có sẵn của Facebook là đủ và mình sẽ nói thẳng như vậy.

Mình cũng làm việc tương tự cho nhiều dự án đăng bài khác, bạn xem thêm ở [trang dự án](/projects). Bài [làm 80 dự án tự động hoá](/posts/80-du-an-tu-dong-hoa-chu-shop-can-gi) cũng kể những việc lặp lại hay gặp nhất.

Bạn đang quản lý nhiều fanpage và còn đặt lịch bằng tay thì nhắn Zalo mình (0834 869 558), mình xem giúp có đưa vào một Sheet được không.
