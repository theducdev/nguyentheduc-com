# Brief: Soi Shop (Chrome extension của Đức)

Nguồn: tài liệu phát hành trong repo riêng `shopee-crawl-seller` (không có trên cloud). Chỉ dùng thông tin trong file này khi viết về Soi Shop.

- Tên: Soi Shop. Website: https://soishop.vn (tiếng Việt: https://soishop.vn/vi/, hướng dẫn cài: https://soishop.vn/vi/huong-dan/).
- Dành cho: nhà bán hàng trên Shopee và TikTok Shop.
- Làm gì: đồng bộ báo cáo từ Shopee Seller Centre / TikTok Seller Center ngay trong Chrome, theo dõi số liệu shop theo thời gian, sao lưu dữ liệu.
- Mục "Hiểu shop mỗi ngày": tổng hợp số liệu để theo dõi diễn biến shop hằng ngày. Có Dashboard xem báo cáo.
- Báo cáo của shop được lưu trên Chrome của người dùng (đúng câu chữ trong mô tả store; không viết thêm "không gửi gì lên server", vì máy chủ cấp phép vẫn nhận dữ liệu key/dùng thử). Có thể xuất bản sao SQLite (.db) và khôi phục lại trong trang Dữ liệu.
- Cách dùng: đăng nhập Seller Centre trong cùng hồ sơ Chrome → mở Soi Shop → Đồng bộ → xác nhận đúng shop → Cập nhật dữ liệu gần đây → mở Dashboard.
- Dùng thử đầy đủ 3 ngày, không cần key (mỗi shop một lần). Sau đó mua gói Pro theo tuần, tháng, 6 tháng hoặc năm, chuyển khoản VietQR. Hết hạn vẫn xem được số liệu cũ và xuất bản sao.
- Không ghi giá cụ thể (chưa có trong brief). Link Chrome Web Store đã xác nhận 13/12/2026 (soishop.vn đang dùng): https://chromewebstore.google.com/detail/soi-shop/kahhjgklbejcmjnfoommhpagnabfllna?hl=vi. Hướng dẫn cài: https://soishop.vn/vi/huong-dan/.
- Chỉ cài được trên Chrome máy tính. Không cần nhập mật khẩu Shopee, dùng phiên Seller Centre đang đăng nhập (theo soishop.vn).
- Ảnh màn hình thật (số liệu minh hoạ) lấy từ repo website soishop: website/out/images/screens/vi/*.webp.
- Câu chuyện gốc: Đức làm nhiều dự án đồng bộ đơn, đối soát doanh thu Shopee/TikTok cho khách (xem projects.json: so-cai-don-hang-shopee-tiktok-shop, tu-dong-lay-don-doi-soat-tiktok-shop-shopee, theo-doi-san-pham-doi-thu-tiktok-shop), thấy shop nào cũng cần nên gói thành extension tự cài.
