---
title: "Làm 80 dự án tự động hoá, chủ shop Việt cần gì nhất"
description: "Mình đếm lại danh sách dự án đã làm: Zalo, Google Sheet, cào dữ liệu, đăng bài. Chủ shop nhờ việc gì nhiều nhất, và vì sao toàn việc nhỏ."
pubDatetime: 2026-12-10T15:02:42Z
readingTime: 5 phút đọc
tags: [automation, n8n, zalo]
---

Hôm nay mình ngồi đếm lại danh sách dự án đã làm, hiện có 82 mục. Mình đoán sẽ thấy nhiều thứ cao siêu như AI agent, hệ thống phức tạp. Kết quả ngược lại: phần lớn là mấy việc chép qua chép lại, giống nhau đến buồn cười.

Số dưới đây là đếm từ chính danh sách đó, không phải khảo sát gì to tát. Nó chỉ phản ánh những khách tìm tới mình, nên đừng xem là bức tranh cả thị trường.

## Cào dữ liệu đứng đầu, nhiều hơn mình tưởng

Nhóm đông nhất là cào dữ liệu: 14 dự án. Theo dõi giá và đánh giá sản phẩm, lấy tin tài chính ngân hàng mỗi ngày, gom danh sách trường học để gửi email, canh sản phẩm mới của đối thủ trên TikTok Shop.

Điểm chung là khách đang có một người ngồi mở web, xem, chép vào bảng, ngày nào cũng vậy. Việc này không khó về kỹ thuật, nhưng không ai muốn làm, và hôm nào bận thì bỏ.

Chỗ dễ làm sai là trang nguồn đổi giao diện thì bộ cào gãy. Có một dự án mình chỉ làm đúng việc sửa extension bị lệch cột khi trang nguồn đổi cấu trúc bảng. Cào dữ liệu không phải làm một lần là xong, nó cần người xem lại.

## Zalo, Google Sheet và n8n lặp đi lặp lại

Đếm theo công cụ thì rõ hơn. Trong 82 dự án:

- 42 dự án có Google Sheet
- 40 dự án dùng n8n
- 21 dự án có Zalo (cá nhân hoặc OA)

Google Sheet nhiều vậy vì với shop nhỏ, Sheet đã là "cơ sở dữ liệu" sẵn rồi. Bảng giá, tồn kho, danh sách khách, lịch đăng bài đều nằm đó. Mình ít khi bắt khách chuyển sang hệ thống mới. Mình nối cái họ đang dùng với nhau.

Zalo thì ai cũng biết: đơn hàng, báo cáo công trình, tin nhắn phụ huynh đều đi qua Zalo. Bài trước mình đã kể chi tiết về việc [ghi đơn từ tin nhắn Zalo](/posts/xu-ly-don-hang-zalo-bang-gemini). Các bot kiểu tra tồn kho vật tư hay tra công nợ khách chỉ cần nhắn một mã trong nhóm là có câu trả lời, nhân viên khỏi mở Sheet.

## Việc nhỏ lặp mỗi ngày mới đáng làm

Mấy nhóm tiếp theo cũng cùng mẫu:

- Đăng bài tự động (9 dự án): lên lịch bài, reel cho nhiều fanpage từ một Sheet, đăng sản phẩm WooCommerce lên Fanpage.
- Làm nội dung bằng AI (8 dự án): viết bài từ từ khoá, tạo bộ ảnh người mẫu, cho khách thử trải thảm vào ảnh phòng.
- Đơn hàng và kho (7 dự án): đối soát đơn TikTok Shop và Shopee, đồng bộ đơn Sapo, nhập liệu từ ảnh hoá đơn.
- Báo tin tự động (7 dự án): nhắc công nợ, báo điểm danh và học phí cho phụ huynh, gom hoá đơn quảng cáo về Telegram.
- Chatbot Zalo và Fanpage (11 dự án gộp lại): tư vấn sản phẩm, nhớ hội thoại, chuyển cho người khi bot không chắc.

Chatbot ít hơn mình nghĩ nếu so với độ ồn ào của nó trên mạng. Và một số dự án chatbot trong danh sách là nâng cấp hoặc sửa lỗi cho bot có sẵn, chứ không phải dựng mới từ đầu.

## Cái chủ shop thật sự nhờ

Nhìn lại cột "vấn đề" của 82 dự án, mình thấy khách ít khi nhờ "làm AI". Họ nhờ:

- Đừng bắt nhân viên chép tay nữa.
- Đừng để sót đơn, sót khách.
- Cho tôi nhìn số liệu mà khỏi mở năm cái file.

AI chỉ xuất hiện khi dữ liệu đầu vào lộn xộn: ảnh hoá đơn, tin nhắn viết tự do, PDF. Còn dữ liệu có sẵn dạng bảng thì một workflow thường là đủ, rẻ hơn và dễ kiểm soát hơn.

Cũng có dự án lớn, như phần mềm bán hàng và kho cho một doanh nghiệp bán vật tư nuôi tôm, hay CMS đối soát doanh thu cho mạng lưới KOC. Nhưng đó là số ít, và thường bắt đầu từ một việc nhỏ khách đã tự làm tay lâu năm.

## Nếu bạn muốn thử trước khi thuê ai

Một cách kiểm tra đơn giản: viết ra việc bạn hoặc nhân viên làm lặp lại mỗi ngày, ghi cạnh nó dữ liệu lấy từ đâu và kết quả ghi vào đâu. Nếu cả hai đầu đều là thứ có sẵn (Zalo, Sheet, một sàn, một phần mềm bán hàng) thì khả năng cao làm tự động được.

Nếu chỉ vài việc mỗi tuần thì chưa cần. Một người làm cẩn thận vẫn rẻ hơn dựng và bảo trì workflow.

Các dự án mình đã làm có liệt kê ở [trang dự án](/projects), bạn xem có việc nào giống việc của shop mình không. Có thì nhắn Zalo mình (0834 869 558), mình xem giúp có tự động được không.
