# Hàng đợi chủ đề blog

Mỗi ngày lấy dòng `- [ ]` ĐẦU TIÊN từ trên xuống, viết bài, rồi đổi thành `- [x] YYYY-MM-DD`.
Đức có thể sửa, xoá, chèn hoặc đổi thứ tự dòng bất cứ lúc nào. Dòng bắt đầu bằng `- [skip]` thì bỏ qua.

Định dạng: `loại | slug bài | tiêu đề tạm | nguồn`
- `case`: case study từ projects.json (nguồn = slug dự án, có thể nhiều slug).
- `howto`: hướng dẫn theo từ khoá người ta hay tìm; lấy ví dụ từ các dự án nguồn.
- `soishop`: bài cho người bán Shopee/TikTok, có nhắc Soi Shop (nguồn = content-plan/soi-shop-brief.md).
- `ai`: Claude Code / AI cho người không biết code, dẫn tới khoá học hoặc ducopc Studio (nguồn = src/content/products/*.md).
- `opinion`: góc nhìn rút ra từ nhiều dự án.

## Hàng đợi

- [x] 2026-12-10 case | xu-ly-don-hang-zalo-bang-gemini | Đơn hàng nằm trong nhóm Zalo, làm sao khỏi chép tay | xu-ly-don-hang-tu-tin-nhan-zalo-bang-gemini, bot-zalo-ghi-don-vao-google-sheet-theo-lenh
- [x] 2026-12-10 opinion | 80-du-an-tu-dong-hoa-chu-shop-can-gi | Làm 80 dự án tự động hoá, chủ shop Việt cần gì nhất | src/data/projects.json (thống kê theo category)
- [x] 2026-12-11 soishop | so-cai-don-hang-shopee-tiktok-shop | Sổ cái đơn hàng và doanh thu Shopee, TikTok Shop | so-cai-don-hang-shopee-tiktok-shop, content-plan/soi-shop-brief.md
- [x] 2026-12-12 case | gan-10-bot-ai-vao-zalo-ca-nhan | Gắn 10 bot AI vào một tài khoản Zalo cá nhân | zalo-ca-nhan-gan-10-bot-ai
- [x] 2026-12-13 howto | cach-lam-chatbot-zalo-tra-loi-theo-google-sheet | Cách làm chatbot Zalo trả lời theo dữ liệu Google Sheet | chatbot-zalo-ca-nhan-tu-van-tu-sheet, bot-nhom-zalo-tra-cuu-khach-hang-google-sheet
- [x] 2026-12-14 case | bot-zalo-tra-cuu-vat-tu-hai-kho | Bot nhóm Zalo tra cứu vật tư trong hai kho | bot-zalo-tra-cuu-ton-kho-vat-tu
- [x] 2026-12-15 ai | claude-code-cho-nguoi-khong-biet-code | Người không biết code dùng Claude Code làm được gì | src/content/products/claude-code-opc.md
- [x] 2026-12-16 case | dang-bai-nhieu-fanpage-tu-google-sheet | Lên lịch bài và reel cho nhiều fanpage từ một Google Sheet | dang-bai-reel-len-nhieu-fanpage-tu-sheet, dang-post-story-reel-facebook-instagram
- [x] 2026-12-17 soishop | doi-soat-don-tiktok-shop-shopee | Đối soát đơn TikTok Shop và Shopee: shop hay sai ở đâu | tu-dong-lay-don-doi-soat-tiktok-shop-shopee, content-plan/soi-shop-brief.md
- [x] 2026-12-18 case | chatbot-ban-rem-tham-zalo-fanpage | Chatbot tư vấn rèm, thảm trên Zalo và Fanpage | chatbot-tu-van-rem-tham-zalo-fanpage, nang-cap-chatbot-ban-tham-chuyen-sale
- [x] 2026-12-19 howto | zalo-oa-hay-zalo-ca-nhan-lam-chatbot | Làm chatbot nên dùng Zalo OA hay Zalo cá nhân | chatbot-zalo-oa-tra-cuu-qdrant, chatbot-zalo-ca-nhan-tu-van-tu-sheet, chatbot-zalo-oa-loc-don-bao-telegram
- [x] 2026-12-20 case | doc-anh-hoa-don-len-sheet | Chụp hoá đơn, AI đọc rồi ghi vào Sheet, đối chiếu Sapo | doc-anh-hoa-don-dien-sheet-doi-chieu-sapo
- [x] 2026-12-21 case | bao-cong-no-tu-dong-nhanh-vn | Báo công nợ tự động từ Nhanh.vn | thong-bao-va-bao-cao-cong-no-tu-nhanh-vn
- [x] 2026-12-22 ai | lam-video-tiktok-tu-slide-html | Làm video TikTok dọc từ slide HTML không cần API key | src/content/products/ducopc-studio.md
- [x] 2026-12-23 case | video-douyin-viet-lai-caption | Lấy video Douyin, viết lại caption, đăng Fanpage | video-douyin-viet-lai-caption-dang-fanpage
- [x] 2026-12-24 soishop | theo-doi-doi-thu-tiktok-shop | Theo dõi sản phẩm mới của đối thủ trên TikTok Shop | theo-doi-san-pham-doi-thu-tiktok-shop, content-plan/soi-shop-brief.md
- [x] 2026-12-25 case | bao-diem-danh-hoc-phi-qua-zalo | Trung tâm học báo điểm danh, nhắc học phí qua Zalo phụ huynh | bao-diem-danh-hoc-phi-cho-phu-huynh, gui-diem-tuan-vao-nhom-zalo-phu-huynh
- [x] 2026-12-26 howto | n8n-ket-noi-kiotviet | Kết nối n8n với KiotViet qua node HTTP | ket-noi-n8n-http-voi-kiotviet, tu-dong-tao-van-don-va-don-nhap-kiotviet
- [x] 2026-12-27 case | crm-spa-lich-hen-zalo-oa | App CRM cho spa: lịch hẹn, liệu trình, xác nhận qua Zalo OA | app-crm-spa-lich-hen-zalo-oa
- [ ] case | chatbot-messenger-gui-anh-san-pham | Chatbot Messenger nhớ hội thoại và gửi ảnh sản phẩm | chatbot-messenger-nho-hoi-thoai-gui-anh-san-pham, chatbot-fanpage-instagram-luu-khach
- [ ] opinion | khi-nao-khong-nen-lam-chatbot | Khi nào shop chưa nên làm chatbot | chatbot-tu-van-rem-tham-zalo-fanpage, sua-loi-chatbot-fanpage-tra-loi-lap, nang-cap-chatbot-ban-tham-chuyen-sale
- [ ] case | cao-san-pham-1688-dich-anh | Cào sản phẩm 1688, dịch và làm sạch ảnh bằng AI | cao-san-pham-1688-dich-va-xu-ly-anh
- [ ] soishop | bao-cao-shopee-moi-ngay-xem-gi | Mỗi sáng chủ shop Shopee nên xem những số nào | content-plan/soi-shop-brief.md, so-cai-don-hang-shopee-tiktok-shop
- [ ] case | bot-giam-sat-zalo-canh-bao-telegram | Bot canh hội thoại Zalo, có chuyện thì báo Telegram | bot-giam-sat-tin-nhan-zalo-canh-bao-telegram
- [ ] howto | dong-bo-don-sapo-ve-database | Đồng bộ đơn Sapo về database để làm báo cáo riêng | dong-bo-don-sapo-ve-postgres
- [ ] case | tach-so-lieu-cong-trinh-tu-zalo | Tách số liệu công trình từ tin nhắn Zalo vào Sheet | zalo-tin-nhan-cong-trinh-vao-sheet, ai-agent-hermes-bao-cao-cong-trinh-hoi-gia
- [ ] ai | tu-build-tool-noi-bo-bang-claude-code | Tự build tool nội bộ cho shop bằng Claude Code | src/content/products/claude-code-opc.md
- [ ] case | tu-khoa-thanh-bai-seo-va-video | Từ một dòng từ khoá trên Sheet ra bài SEO, video, đăng đa kênh | tu-khoa-sheet-thanh-bai-seo-va-video, tu-dong-viet-bai-wordpress-tu-tu-khoa
- [ ] case | affiliate-shopee-qua-nhom-zalo | Chuyển tiếp tin nhóm Zalo kèm link affiliate Shopee | chuyen-tiep-tin-zalo-gan-link-affiliate-shopee, whatsapp-cong-dong-dang-san-pham-affiliate
- [ ] soishop | sao-luu-du-lieu-shop-shopee | Sao lưu dữ liệu shop Shopee để không mất lịch sử | content-plan/soi-shop-brief.md
- [ ] case | thu-trai-tham-bang-ai | Cho khách thử trải thảm vào ảnh phòng bằng AI | thu-trai-tham-ai-wordpress, chatbot-web-tao-anh-phong-co-tham
- [ ] howto | cao-du-lieu-hop-phap | Cào dữ liệu web: làm sao cho đúng và bền | cao-tin-tai-chinh-ngan-hang-hang-ngay, theo-doi-bien-dong-san-pham-amazon-theo-asin, cao-du-lieu-xuat-nhap-khau-theo-ma-hs
- [ ] case | quan-ly-ban-hang-kho-qua-chatbot-zalo | Quản lý bán hàng, kho và báo cáo ngay trong chat Zalo | chatbot-zalo-quan-ly-ban-hang-bao-cao, quan-ly-don-hang-cong-no-chatbot-zalo
- [ ] case | xuat-tem-nhan-phu-hang-nhap-khau | Web xuất tem nhãn phụ cho hàng nhập khẩu | web-xuat-tem-nhan-hang-nhap-khau
- [ ] opinion | thue-lam-tu-dong-hoa-can-chuan-bi-gi | Trước khi thuê người làm tự động hoá, chuẩn bị gì | src/data/projects.json
- [ ] case | hoa-don-quang-cao-giao-dich-ve-telegram | Gom hoá đơn quảng cáo và giao dịch ngân hàng về Telegram | hoa-don-quang-cao-va-giao-dich-ve-telegram
- [ ] case | phan-mem-kho-nganh-nuoi-tom | Phần mềm bán hàng và kho cho ngành nuôi tôm | phan-mem-ban-hang-quan-ly-kho-nganh-nuoi-tom
- [ ] soishop | hieu-shop-moi-ngay | "Hiểu shop mỗi ngày": theo dõi shop theo thời gian thay vì xem từng ngày rời rạc | content-plan/soi-shop-brief.md
- [ ] case | ocr-tom-tat-van-ban-gui-zalo | Tự tải văn bản, OCR, tóm tắt rồi gửi Zalo | tu-dong-tai-ocr-tom-tat-van-ban-zalo
- [ ] howto | gui-tin-zalo-hang-loat-rui-ro | Gửi tin Zalo hàng loạt: làm được gì và rủi ro khoá nick | zalo-ca-nhan-ket-ban-gui-tin-hang-loat
- [ ] case | cms-doi-soat-doanh-thu-koc | CMS đối soát doanh thu và theo dõi kênh KOC | cms-doi-soat-doanh-thu-kenh-koc
- [ ] ai | ai-doc-video-youtube-bang-n8n | Cho AI xem và tóm tắt video YouTube bằng n8n | phan-tich-video-youtube-bang-ai-n8n
- [ ] case | dang-san-pham-woocommerce-len-fanpage | Đăng sản phẩm WooCommerce lên Fanpage tự động | tu-dong-dang-san-pham-woocommerce-len-fanpage
- [ ] case | bo-anh-nguoi-mau-nhat-quan-bang-ai | Tạo bộ ảnh người mẫu nhất quán bằng AI từ Google Sheet | tao-bo-anh-nguoi-mau-nhat-quan-bang-ai
- [ ] soishop | quang-cao-shopee-co-lai-khong | Quảng cáo Shopee có lãi không: tách số ads khỏi doanh thu | content-plan/soi-shop-brief.md, so-cai-don-hang-shopee-tiktok-shop
- [ ] case | extension-tu-dien-ho-so-benh-an | Chrome extension tự điền hồ sơ bệnh án điện tử | extension-chrome-tu-dien-ho-so-benh-an
- [ ] case | cao-truong-hoc-gui-email-ai | Cào danh sách trường học và gửi email chào hàng bằng AI | cao-danh-sach-truong-ngoai-ngu-gui-email-ai
- [ ] opinion | n8n-hay-code-rieng | Làm tự động hoá: dùng n8n hay viết code riêng | src/data/projects.json (so sánh stack)
- [ ] case | ghi-lenh-xu-ly-don-vao-sheet | Bot ghi lệnh xử lý đơn vào Sheet theo cú pháp chat | bot-chat-ghi-lenh-vao-sheet-theo-cu-phap, xu-ly-don-gia-han-tai-khoan-tu-lenh-chat
- [ ] case | lich-trinh-du-lich-web-app | Nâng cấp web app lập lịch trình du lịch | web-app-lap-lich-trinh-du-lich
