// Five Facebook posts for 2026-12-21. `cards` become 1080x1080 images, `comments` are pasted by the author under the post in order.
const utm = '?utm_source=facebook&utm_medium=comment&utm_campaign=daily';

const yearPrompts = [
  ['Cho AI đọc dữ liệu cả năm trước', `"Đọc file đơn hàng cả năm tôi gửi. CHƯA kết luận. Cho tôi biết: có bao nhiêu dòng, khoảng thời gian từ ngày nào tới ngày nào, cột nào là doanh thu, giá vốn, phí sàn. Tháng nào thiếu dữ liệu hoặc ít bất thường thì nêu riêng, không tự điền."`],
  ['Doanh thu từng tháng, tháng nào lệch', `"Tính doanh thu và số đơn theo từng tháng. Tháng nào cao hoặc thấp hơn trung bình trên [30]% thì đánh dấu, rồi đối chiếu với các đợt sale [ghi tên các đợt] tôi đã chạy. Nói rõ chỗ nào là số trong file, chỗ nào là suy đoán của bạn."`],
  ['Top món sinh lãi và món chỉ tốn kho', `"Ghép với bảng giá vốn. Lập 10 sản phẩm có tổng lãi gộp cao nhất cả năm và 10 sản phẩm bán dưới [20] cái mà vẫn nằm trong kho. Mã nào thiếu giá vốn thì để riêng."`],
  ['Khách quay lại và khách bỏ đi', `"Dựa trên số điện thoại đã được tôi mã hoá, đếm khách mua từ 2 lần trở lên, khách chỉ mua 1 lần, và khách từng mua nhiều nhưng 90 ngày gần đây không quay lại. Cho tôi 3 con số, kèm cách bạn đếm."`],
  ['Biến số liệu thành 3 việc cho quý 1', `"Từ những gì bạn vừa tính, đề xuất 3 việc cụ thể tôi nên làm trong quý 1 năm sau. Mỗi việc ghi: dựa trên con số nào, cần làm gì, cách đo xem có hiệu quả không. Việc nào dữ liệu chưa đủ căn cứ thì nói thẳng."`],
];

const TAX_VNECONOMY = 'https://vneconomy.vn/ba-nguong-tinh-thue-doanh-thu-tu-nam-2027-voi-ho-kinh-doanh-thuong-mai-dien-tu.htm';
const TAX_VNEXPRESS = 'https://vnexpress.net/ho-kinh-doanh-thu-den-10-ty-dong-co-the-duoc-nop-thue-theo-doanh-thu-5133647.html';
const TAX_CAFEBIZ = 'https://cafebiz.vn/nang-nguong-doanh-thu-tinh-thue-don-gian-len-10-ty-dong-nam-nhung-thay-doi-dang-chu-y-voi-ho-kinh-doanh-176261123104447917.chn';

export default [
  {
    kind: 'prompt',
    slug: 'tong-ket-nam-tu-file-don-hang',
    time: '08:00',
    note: 'Đăng kèm cả bộ ảnh. Câu lệnh đầy đủ nằm ở comment để người đọc copy. Nhắc người đọc xoá cột tên, số điện thoại trước khi gửi file.',
    caption: `😱 Cuối năm bạn gõ "tổng kết năm giúp tôi" rồi ném file đơn hàng cho AI. Nó trả về một bài văn khen shop ổn và chẳng có việc nào để làm quý sau.

5 câu lệnh để moi ra tháng nào lệch, món nào nuôi lãi, món nào chỉ tốn kho, khách nào bỏ đi 👇

Lưu lại kẻo trôi.`,
    page: {
      caption: `📈 Shop nào cũng có một file đơn hàng cả năm nằm đó mà chưa ai ngồi đọc kỹ. Cuối năm là lúc nên mở nó ra.

Cách làm: cho AI đọc file trước, tính theo tháng, ghép giá vốn để biết món nào thật sự sinh lãi, rồi mới hỏi nên làm gì cho quý đầu năm sau.

5 câu lệnh nằm trong ảnh. Bản chữ để copy mình dán ở comment đầu tiên 👇

⚠️ Xoá cột tên, số điện thoại và địa chỉ khách trước khi gửi file. Con số AI trả về nên cộng lại vài dòng bằng tay.

Năm nay tháng nào của shop bạn tốt nhất?`,
      comment: `${yearPrompts.map(([title, text], i) => `${i + 1}. ${title}\n${text}`).join('\n\n')}

Chỗ trong [ngoặc vuông] thì thay bằng số của shop bạn.`,
    },
    label: 'CÂU LỆNH TỔNG KẾT NĂM',
    cards: yearPrompts,
    comments: [
      `${yearPrompts.map(([title, text], i) => `${i + 1}. ${title}\n${text}`).join('\n\n')}

Chỗ trong [ngoặc vuông] thì thay bằng số của shop bạn. Xoá cột tên, số điện thoại, địa chỉ khách trước khi gửi file, và cộng lại vài dòng bằng tay để chắc AI tính đúng.`,
      `Bạn bán ngành nào thì comment bên dưới, mình viết lại câu số 3 cho đúng ngành đó 👇

👉 Muốn theo dõi đơn và báo cáo Shopee, TikTok Shop ở một chỗ thì xem Soi Shop, extension Chrome mình làm: https://soishop.vn/vi/${utm}`,
    ],
  },
  {
    kind: 'news',
    slug: 'thue-ho-kinh-doanh-nguong-10-ty-2027',
    time: '11:30',
    note: 'Đăng kèm 1 ảnh. Đây là tin đã qua 30 ngày một chút: Quốc hội thông qua ngày 20/11/2026, nhưng tháng 12 các báo vẫn đang giải thích cho hộ kinh doanh và mốc 31/1 sắp tới nên mình vẫn chọn. Chưa mở được bài gốc (môi trường cloud chặn báo Việt Nam), tin lấy từ tóm tắt tìm kiếm của VnEconomy, VnExpress, CafeBiz. Đức bấm 3 link ở comment đầu đọc lại trước khi đăng, nhất là các ngưỡng 1 tỷ, 10 tỷ và hạn 31/1. Mình KHÔNG đưa thuế suất vì các nguồn mình thấy chưa thống nhất. Đây không phải tư vấn thuế, caption đã nói rõ.',
    caption: `🚨 Bán online doanh thu 3 đến 10 tỷ một năm: từ 2027 bạn được chọn cách tính thuế. Trước đây nhóm này bị ép một cách.

Theo các báo, Luật số 33/2026/QH, Quốc hội thông qua ngày 20/11/2026, nâng ngưỡng được chọn từ 3 tỷ lên 10 tỷ đồng một năm, áp dụng từ kỳ tính thuế 2027.

Tóm lại theo các báo:
👉 Từ 1 tỷ trở xuống: không phải nộp thuế thu nhập cá nhân và GTGT từ kinh doanh, nhưng vẫn phải thông báo doanh thu thực tế chậm nhất ngày 31/1 năm sau.
👉 Trên 1 đến 10 tỷ: chọn một trong hai cách, tính theo doanh thu hoặc tính theo thu nhập (doanh thu trừ chi phí được trừ).
👉 Trên 10 tỷ: bắt buộc tính theo thu nhập.

Chỗ dễ vấp: các chuyên gia cảnh báo nếu thiếu chứng từ chi phí, tính theo thu nhập có thể ra số thuế cao hơn tính theo doanh thu.

Nếu là shop của mình, mình làm 3 việc ngay tháng này:
1. Chốt tổng doanh thu cả năm từ file đơn của các sàn, đừng ước chừng.
2. Gom hoá đơn, chứng từ chi phí đang nằm rải rác trong Zalo, email.
3. Hỏi kế toán trước khi chọn cách tính cho năm 2027.

Đây là tóm tắt báo chí, không phải tư vấn thuế. Shop bạn nằm ở nhóm doanh thu nào, dưới 1 tỷ hay trên? 👇`,
    card: {
      kicker: 'THUẾ HỘ KINH DOANH · TỪ KỲ 2027',
      title: 'Doanh thu đến 10 tỷ được chọn cách tính thuế',
      rows: [['Trên 1 đến 10 tỷ', 'ĐƯỢC CHỌN', 'tính theo doanh thu hoặc theo thu nhập'], ['Trên 10 tỷ', 'THEO THU NHẬP', 'bắt buộc, không được chọn']],
      foot: 'Nguồn: VnEconomy, VnExpress, CafeBiz. Dưới 1 tỷ vẫn thông báo doanh thu trước 31/1',
    },
    comments: [
      `📌 Nguồn mình đọc:
- VnEconomy: ${TAX_VNECONOMY}
- VnExpress: ${TAX_VNEXPRESS}
- CafeBiz: ${TAX_CAFEBIZ}`,
      `Mình chưa ghi thuế suất vì các bài mình thấy chưa thống nhất và còn chờ văn bản hướng dẫn của Chính phủ. Ngưỡng xuất hoá đơn điện tử 1 tỷ là chuyện riêng, theo một nguồn thì chưa có văn bản nào nâng lên 10 tỷ. Anh em kế toán nào đã nắm văn bản hướng dẫn thì bổ sung giúp mình nhé.`,
      `👉 Shop nào đang bán trên Shopee và TikTok Shop thì xem Soi Shop mình làm, extension Chrome đồng bộ báo cáo ngay trên máy bạn, dùng thử 3 ngày: https://soishop.vn/vi/${utm}`,
    ],
  },
  {
    kind: 'astra',
    slug: 'astra-63-thiet-ke-giao-dien',
    time: '15:00',
    note: 'Bài dẫn về oder.vn, link chỉ nằm ở comment cuối. Đăng kèm cả 4 ảnh showcase. Mình không xem được video nên khung hình chọn theo vị trí, Đức xem lại ảnh trước khi đăng. Số 3 là video ngang, số 2 là video dọc. Chủ đề hôm nay là thiết kế, chưa phải việc bán hàng nên caption đã nói rõ.',
    caption: `😱 Một người làm xong một thiết kế trong 8 phút, không sửa lần nào. Một người làm video chuyển động 15 giây mất 15 phút và khoảng 4 đô tiền dùng. Theo lời chính họ.

Đó là Astra 6.3, mới ra ngày 11/12. Mình lọc trong kho showcase 4 sản phẩm cùng một kiểu việc: thiết kế và dựng hình 👇

1️⃣ Video chuyển động 15 giây, không dùng ảnh hay tài nguyên ngoài. Theo lời tác giả: khoảng 15 phút, API tốn 4,36 đô
2️⃣ Một thiết kế làm trong 8 phút, theo lời tác giả là không sửa lần nào
3️⃣ Một thiết kế làm từ một câu lệnh. Tác giả nói là hơn Opus 5.5 về thiết kế hình ảnh, đây là ý kiến của họ
4️⃣ Trang giới thiệu sản phẩm được dựng từ chính mã nguồn dự án. Theo tác giả, AI tự đọc mã nguồn để lấy nội dung

Với người bán hàng, mình thấy hợp nhất là số 1 và số 4: video ngắn quảng cáo, và trang giới thiệu dựng từ tài liệu có sẵn.

Nếu AI dựng cho bạn một video 15 giây giới thiệu sản phẩm, bạn muốn nó nhấn vào điểm nào? Câu lệnh để làm thử mình để ở comment 👇`,
    shots: [
      { title: 'Video chuyển động 15 giây', text: 'Không dùng ảnh hay tài nguyên ngoài. Theo tác giả: khoảng 15 phút, API tốn 4,36 đô.', by: '@notjazii', cols: 1, frames: [{ mp4: 'https://video.twimg.com/amplify_video/2131489280434585601/vid/avc1/1920x1080/z84kkECIf13ZH_sQ.mp4', at: 0.25 }, { mp4: 'https://video.twimg.com/amplify_video/2131489280434585601/vid/avc1/1920x1080/z84kkECIf13ZH_sQ.mp4', at: 0.75 }] },
      { title: 'Thiết kế làm trong 8 phút', text: 'Theo tác giả: không sửa lần nào, và hỏi liệu người không biết thiết kế đã làm được gần chuyên nghiệp.', by: '@tobiadonadon_', cols: 2, frames: [{ mp4: 'https://video.twimg.com/amplify_video/2131745475732668416/vid/avc1/1440x1800/kO5DAUWYCVzdUWOo.mp4', at: 0.25 }, { mp4: 'https://video.twimg.com/amplify_video/2131745475732668416/vid/avc1/1440x1800/kO5DAUWYCVzdUWOo.mp4', at: 0.75 }] },
      { title: 'Thiết kế từ một câu lệnh', text: 'Theo tác giả: một câu lệnh, và hơn Opus 5.5 về thiết kế hình ảnh. Đây là ý kiến của họ.', by: '@_adishj', cols: 1, frames: [{ mp4: 'https://video.twimg.com/amplify_video/2131587368947982336/vid/avc1/1920x1080/64oIaMOFIzeRVMVQ.mp4', at: 0.25 }, { mp4: 'https://video.twimg.com/amplify_video/2131587368947982336/vid/avc1/1920x1080/64oIaMOFIzeRVMVQ.mp4', at: 0.75 }] },
      { title: 'Trang web dựng từ mã nguồn', text: 'AI đọc mã nguồn dự án để lấy nội dung, rồi dựng trang giới thiệu. Video 40 giây.', by: '@op7418', cols: 1, frames: [{ mp4: 'https://video.twimg.com/amplify_video/2131739038185132032/vid/avc1/1920x1080/TbtInYnoKvAd0AwW.mp4', at: 0.25 }, { mp4: 'https://video.twimg.com/amplify_video/2131739038185132032/vid/avc1/1920x1080/TbtInYnoKvAd0AwW.mp4', at: 0.75 }] },
    ],
    comments: [
      `1️⃣ Thử làm video quảng cáo ngắn cho sản phẩm
"Làm video chuyển động 15 giây, tỷ lệ [9:16], giới thiệu [tên sản phẩm]. Chỉ dùng chữ, hình khối và màu, không dùng ảnh bên ngoài. Nhấn vào 3 điểm: [điểm 1], [điểm 2], [điểm 3]. Không ghi giá hay khuyến mãi tôi chưa đưa."

Bản gốc của notjazii: https://x.com/notjazii/status/2131490904997515461`,
      `2️⃣ Thử làm một mẫu thiết kế gọn
"Thiết kế [banner / thiệp / ảnh bìa] cho [ngành hàng], phong cách [tối giản / ấm / hiện đại]. Dùng đúng màu thương hiệu [mã màu]. Chữ viết đúng dấu tiếng Việt, tên shop là '[tên shop]'. Làm 3 phương án khác nhau để tôi chọn."

Bản gốc của tobiadonadon_: https://x.com/tobiadonadon_/status/2131781121486577831`,
      `3️⃣ Thử một câu lệnh duy nhất cho giao diện
"Làm một màn hình [trang chọn sản phẩm / trang đặt lịch] cho shop [ngành hàng]. Có đầu trang, danh sách [số] món, nút đặt hàng rõ ràng. Dễ bấm trên điện thoại. Nội dung mẫu thì ghi chú là nội dung mẫu."

Bản gốc của _adishj: https://x.com/_adishj/status/2131587424883212452`,
      `4️⃣ Thử dựng trang giới thiệu từ tài liệu có sẵn
"Đây là tài liệu mô tả [dự án / sản phẩm] của tôi: [dán nội dung]. Chỉ dựa vào tài liệu này, dựng trang giới thiệu một trang. Chỗ nào tài liệu không nói thì để trống và ghi chú, đừng tự bịa tính năng hay giá."

Bản gốc của op7418: https://x.com/op7418/status/2131739152882573441`,
      `📌 Nói trước cho công bằng: đây là những bản được người ta chọn khoe. Làm lần đầu chưa chắc ra như vậy, thường phải sửa vài lượt. Các câu lệnh trên là mình viết lại theo ý tưởng, không phải câu lệnh gốc của tác giả, và các con số thời gian, chi phí đều là lời tác giả. Mình chưa tự thử, nên chưa thể nói kết quả cho shop của bạn sẽ ra sao.

Xem cả kho showcase: https://github.com/flowith-ai/awesome-gpt-6.3-astra`,
      `👉 Bản 6.3 đang mở dần cho các gói trả phí. Ai muốn dùng thử cho công việc thì bên mình có gói theo tháng, xem ở đây: https://oder.vn/?utm_source=facebook&utm_medium=comment&utm_campaign=astra

Chưa biết gói nào hợp thì nhắn Zalo mình: 0834 869 558`,
    ],
  },
  {
    kind: 'repo',
    slug: 'repo-docuseal-ky-hop-dong-online',
    time: '18:30',
    note: 'Đăng kèm cả bộ ảnh chụp trang repo và trang dùng thử. Mình đọc README thật. Số sao mình không gọi được GitHub từ cloud, tìm thấy khoảng 17.500 đến 18.200 sao hồi giữa năm 2026 nên viết "hơn 17.000 sao". Đức mở trang repo xem lại. Mình chưa tự cài. DocuSeal là chữ ký điện tử thường, mình không biết nó có giá trị pháp lý ở Việt Nam trong từng loại hợp đồng hay không, nên caption không nói điều đó và comment có dặn hỏi luật sư hoặc kế toán.',
    captures: ['https://github.com/docusealco/docuseal', 'https://demo.docuseal.tech'],
    caption: `✍️ Gửi hợp đồng cho khách rồi ngồi chờ họ in ra, ký tay, chụp ảnh gửi lại? Có phần mềm miễn phí, mã nguồn mở: tải file PDF lên, kéo ô ký vào, gửi link cho khách ký ngay trên điện thoại.

Tên nó là DocuSeal, hơn 17.000 sao trên GitHub, nhiều người gọi là bản mã nguồn mở thay cho mấy dịch vụ ký tài liệu trả phí.

Theo trang của dự án:
📝 Tự tạo biểu mẫu từ PDF, kéo thả các ô: chữ ký, ngày, tích chọn, tải file
👥 Một tài liệu cho nhiều người ký
📱 Ký được trên điện thoại, có app iOS và Android
📧 Gửi email nhắc qua SMTP của bạn
🔒 Dữ liệu nằm trên máy chủ của bạn nếu tự cài
💸 Bản tự cài miễn phí, giấy phép AGPL-3.0. Một số tính năng như gửi hàng loạt từ file Excel, nhắc tự động nằm ở bản trả phí

Có bản dùng thử trên web để bấm xem trước khi quyết định.

Bạn hay phải gửi loại giấy tờ nào cho khách ký nhất: hợp đồng, biên bản, phiếu nhận hàng? 👇

Link và lưu ý khi cài mình để ở comment.`,
    page: {
      caption: `✍️ Thử đếm xem tháng này bạn đã in, ký tay, chụp ảnh gửi lại bao nhiêu tờ hợp đồng, biên bản.

Có một dự án miễn phí trên GitHub tên DocuSeal làm đúng việc này: tải PDF lên, kéo các ô ký vào, gửi link cho khách ký trên điện thoại.
📝 Tạo biểu mẫu từ PDF, nhiều loại ô: chữ ký, ngày, tích chọn
👥 Một tài liệu cho nhiều người ký
📱 Có app iOS và Android
📧 Gửi email nhắc qua SMTP của bạn

⚠️ Bản tự cài thì cần Docker hoặc một dịch vụ cho thuê máy chủ, người không rành kỹ thuật sẽ cần người giúp. Chữ ký này là chữ ký điện tử thường, loại hợp đồng nào cần chữ ký số theo luật thì hỏi kế toán hoặc luật sư trước.

Link dự án và bản dùng thử ở comment đầu tiên. Bạn hay gửi loại giấy tờ nào cho khách ký nhất? 👇`,
      comment: `🔗 Link dự án: https://github.com/docusealco/docuseal
Bản dùng thử trên web: https://demo.docuseal.tech`,
    },
    threads: {
      text: `Ký hợp đồng với khách mà vẫn phải in ra, ký tay, chụp ảnh gửi lại thì chậm lắm.

Có dự án miễn phí tên DocuSeal: tải PDF lên, kéo ô ký vào, gửi link để khách ký trên điện thoại. Mã nguồn mở, tự cài trên máy chủ của mình thì dữ liệu nằm ở mình.

Bạn hay phải gửi loại giấy tờ nào cho khách ký nhất?`,
      reply: `Link dự án: https://github.com/docusealco/docuseal
Bản dùng thử: https://demo.docuseal.tech

Lưu ý: bản tự cài cần Docker. Đây là chữ ký điện tử thường, hợp đồng nào cần chữ ký số theo luật thì hỏi kế toán hoặc luật sư trước.`,
    },
    comments: [
      `🔗 Link dự án: https://github.com/docusealco/docuseal
Bản dùng thử trên web: https://demo.docuseal.tech`,
      `⚠️ Đọc trước khi cài:
- Tự cài thì chạy bằng Docker (hoặc các nút triển khai có sẵn trên Heroku, Railway, DigitalOcean, Render). Người không rành kỹ thuật nên nhờ người giúp.
- Đây là chữ ký điện tử thông thường. Hợp đồng nào cần chữ ký số, hoặc giá trị pháp lý ra sao tại Việt Nam, mình không khẳng định được, bạn hỏi kế toán hoặc luật sư.
- Giấy phép AGPL-3.0 kèm điều khoản bắt giữ dòng ghi nguồn DocuSeal trên giao diện. Tính năng như gửi hàng loạt từ Excel, nhắc tự động, đổi logo nằm ở bản trả phí.
- Mình chưa tự cài, những điều trên mình đọc từ README của dự án.`,
      `Anh em muốn mình tìm repo cho việc gì tiếp theo? Comment việc đang làm tay, mình đi lục GitHub giúp 👇

👉 Còn đây là những thứ mình tự làm: https://nguyentheduc.com/projects/${utm}`,
    ],
  },
  {
    kind: 'story',
    slug: 'khach-thu-tham-vao-phong-bang-ai',
    time: '21:00',
    note: 'Đăng kèm 1 ảnh. Chỉ dùng dữ kiện trong projects.json (thu-trai-tham-ai-wordpress). Không nêu tên khách, không nói kết quả bán hàng vì nguồn không có.',
    caption: `Khách muốn mua thảm nhưng không biết nó trông thế nào trong phòng mình. Không chắc thì họ không mua.

Đó là chuyện của một shop bán thảm mà mình làm cho. Ảnh thảm trên web thì đẹp. Nhưng đặt vào sàn nhà của khách, dưới ánh sáng nhà khách, màu và kích thước ra sao thì chỉ biết khi mua về.

Mình làm một tính năng trên website WordPress của shop: khách tải ảnh phòng và ảnh tấm thảm lên. Gemini ghép tấm thảm vào đúng sàn, theo phối cảnh và ánh sáng của căn phòng. Khách xem trước được, thích thì tải ảnh về.

Mình giới hạn mỗi người 3 lần một ngày, vì mỗi lần ghép ảnh là một lần gọi AI và tốn tiền.

Cái này nghe thì hay, nhưng AI ghép ảnh không thay được việc đo phòng. Ảnh chỉ để khách hình dung, kích thước thật vẫn phải đo.

Shop bạn có món nào khách hay ngập ngừng vì "không biết trông thế nào ở nhà mình" không? Kể mình nghe, mình nói thẳng là làm được hay không 👇`,
    threads: {
      text: `Khách muốn mua thảm nhưng không biết nó trông thế nào trong phòng mình, nên chần chừ.

Mình làm cho một shop thảm một tính năng trên WordPress: khách tải ảnh phòng và ảnh thảm lên, Gemini ghép thảm vào sàn theo phối cảnh và ánh sáng. Xem trước rồi tải ảnh về.

Mình giới hạn 3 lần một ngày mỗi người, vì mỗi lần ghép là một lần tốn tiền AI.

Shop bạn có món nào khách hay ngập ngừng kiểu này không?`,
      reply: `Mình ghi lại các dự án đã làm ở đây: https://nguyentheduc.com/projects/?utm_source=threads&utm_medium=comment&utm_campaign=daily

Lưu ý: ảnh AI ghép chỉ để khách hình dung, kích thước thật vẫn phải đo.`,
    },
    card: {
      kicker: 'CHUYỆN THẬT TỪ MỘT DỰ ÁN',
      title: 'Khách chưa mua thảm vì không hình dung được',
      rows: [['Trước', 'Đoán', 'thảm trông thế nào trong phòng mình'], ['Sau', 'Xem thử', 'AI ghép thảm vào ảnh phòng khách']],
      foot: 'Giới hạn 3 lần mỗi ngày cho mỗi người dùng',
    },
    comments: [
      `🔧 Ai tò mò cách làm: plugin WordPress có shortcode cho khách tải ảnh phòng và ảnh thảm, gửi sang Gemini để ghép thảm vào sàn theo phối cảnh và ánh sáng, trả ảnh xem trước để khách tải về. Có giới hạn 3 lần mỗi ngày.`,
      `⚠️ Chỗ cần nói thẳng: ảnh ghép chỉ để hình dung. Màu trên màn hình và kích thước thật vẫn cần khách đo phòng và đọc thông số. Mình không hứa tính năng này làm tăng đơn, vì mình không có số liệu để nói như vậy.`,
      `👉 Mình ghi lại các dự án đã làm ở đây: https://nguyentheduc.com/projects/${utm}

Muốn mình xem giúp việc nào trong shop bạn tự động được thì nhắn Zalo 0834 869 558, buổi khám đầu miễn phí.`,
    ],
  },
];
