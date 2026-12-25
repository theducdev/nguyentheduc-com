// Five Facebook posts for one day. `cards` become 1080x1080 images, `comments` are pasted by the author under the post in order.
const utm = '?utm_source=facebook&utm_medium=comment&utm_campaign=daily';

const planPrompts = [
  ['Bắt nó hỏi shop trước', `"Tôi bán [loại hàng] cho [khách là ai] ở [khu vực]. Trước khi lên kế hoạch đăng fanpage tháng 1/2027, hỏi tôi tối đa 8 câu về: món bán chạy, món muốn đẩy, khách hay hỏi gì, ảnh và video tôi đang có, ngày tôi rảnh làm nội dung. Chưa được viết kế hoạch."`],
  ['Chia lịch 30 ngày', `"Dựa trên câu trả lời của tôi, lập lịch đăng fanpage 30 ngày, mỗi ngày một dòng: ngày, dạng bài (ảnh, video ngắn, tin nhắn khách, hỏi đáp), chủ đề, việc tôi phải chuẩn bị. Tối đa [4] bài một tuần, đừng xếp ngày nào tôi bận."`],
  ['Viết 5 bài mẫu', `"Viết 5 bài đầu tiên trong lịch, giọng như chủ shop nói chuyện, câu ngắn, không dùng từ sáo như 'giải pháp tối ưu'. Mỗi bài kết bằng một câu hỏi khách dễ trả lời. Chỗ nào cần số liệu hoặc giá mà tôi chưa đưa thì để [ghi rõ chỗ trống], không tự bịa."`],
  ['Soát lời hứa trong bài', `"Đọc lại 5 bài vừa viết. Gạch ra mọi câu nói về công dụng, xuất xứ, chất lượng, giá hoặc khuyến mại. Với từng câu, cho tôi biết tôi cần giấy tờ hay bằng chứng gì để chứng minh. Câu nào tôi không chứng minh được thì viết lại cho khiêm tốn hơn."`],
  ['Bắt nó tự phản biện', `"Đóng vai khách đang phân vân, đọc lịch này và nói 3 chỗ khiến bạn lướt qua không dừng lại. Sau đó sửa lịch, giữ nguyên số bài. Cuối cùng cho tôi 3 việc phải làm ngay trong ngày mai để kịp đăng bài đầu tiên."`],
];

export default [
  {
    kind: 'prompt',
    slug: 'lich-fanpage-30-ngay-2027',
    time: '08:00',
    note: 'Đăng kèm cả bộ ảnh. Câu lệnh có trong comment để người đọc copy được.',
    caption: `😱 Ai cũng định "tháng sau đăng bài đều tay", rồi tuần thứ 2 là bỏ. Lỗi thường không nằm ở chuyện lười, mà ở chỗ không có lịch sẵn.

Đây là 5 CÂU LỆNH để AI lập lịch đăng fanpage 30 ngày cho tháng 1/2027, và còn soát giúp bạn chỗ lỡ lời hứa quá tay 👇`,
    page: {
      caption: `📅 Lịch đăng fanpage hay đổ vỡ ở tuần thứ hai, vì đến lúc đó bạn không còn nhớ nên đăng gì.

Nhờ AI lập lịch cả tháng thì được, miễn là bạn bắt nó hỏi về shop của bạn trước, rồi mới chia ngày, viết bài mẫu, và cuối cùng soát lại lời hứa trong bài.

5 câu lệnh nằm trong ảnh. Bản chữ để copy mình dán ở comment đầu tiên 👇

⚠️ Bài nào nói về công dụng, xuất xứ, giá hay khuyến mại thì phải có bằng chứng đi kèm.

Fanpage của bạn tuần này đã đăng mấy bài rồi?`,
      comment: `${planPrompts.map(([title, text], i) => `${i + 1}. ${title}\n${text}`).join('\n\n')}

Chỗ trong [ngoặc vuông] thì thay bằng thông tin của shop bạn.

👉 Muốn đăng bài lên nhiều fanpage từ một file Google Sheet thì xem cách mình làm: https://nguyentheduc.com/posts/dang-bai-nhieu-fanpage-tu-google-sheet/?utm_source=fanpage&utm_medium=comment&utm_campaign=daily`,
    },
    label: 'CÂU LỆNH CLAUDE',
    cards: planPrompts,
    comments: [
      `${planPrompts.map(([title, text], i) => `${i + 1}. ${title}\n${text}`).join('\n\n')}

Chỗ trong [ngoặc vuông] thì thay bằng thông tin của shop bạn.`,
      `💡 Mình làm theo đúng thứ tự này: cho nó hỏi trước, lập lịch sau. Bỏ bước 1 thì lịch ra rất chung chung, shop nào đọc cũng thấy giống nhau.`,
      `👉 Đăng nhiều fanpage mà ngại làm tay thì mình có viết cách lên lịch từ Google Sheet: https://nguyentheduc.com/posts/dang-bai-nhieu-fanpage-tu-google-sheet/${utm}

Anh em bán gì thì comment, mình xem giúp lịch tuần đầu 👇`,
    ],
  },
  {
    kind: 'news',
    slug: 'nghi-dinh-444-livestream-gian-doi',
    time: '11:30',
    note: 'Đăng kèm 1 ảnh. Chưa mở được bài gốc, Đức bấm link đọc lại trước khi đăng, nhất là mức phạt tổ chức và affiliate (các báo viết hơi khác nhau, bài này chỉ nêu mức phạt cá nhân 10 đến 20 triệu ở Điều 67 và ngày hiệu lực 1/2/2027). Con số 5 đơn chỉ là ví dụ nhẩm.',
    caption: `🚨 Livestream nói quá về hàng: từ 1/2/2027 cá nhân có thể bị phạt đến 20 TRIỆU!

Chính phủ vừa ban hành Nghị định 444/2026/NĐ-CP, xử phạt vi phạm trong thương mại, hàng giả, hàng cấm. Có hiệu lực từ 1/2/2027.

👉 Người livestream đưa thông tin gian dối hoặc gây nhầm lẫn về công dụng, xuất xứ, chất lượng, giá cả, khuyến mại: phạt từ 10 đến 20 triệu đồng, kèm buộc đính chính.

Những câu quen tai như "hàng chính hãng 100%", "hôm nay giá rẻ nhất năm", "chỉ còn 3 suất cuối" mà không có thật là chỗ dễ vướng nhất.

Nếu là shop của mình, mình làm 3 việc trước Tết:
1. Lọc lại các câu hứa hẹn trong kịch bản livestream, câu nào không có giấy tờ hay hoá đơn nhập hàng chứng minh thì bỏ.
2. Giá và khuyến mại nói trên live phải khớp với giá trên giỏ hàng.
3. Tách riêng thông tin có bằng chứng (xuất xứ, thành phần, hạn dùng) ra một tờ ghi chú để người livestream nói đúng.

Theo anh em, mức phạt này đủ sức chặn nói quá hay chỉ doạ vài tháng đầu? 👇`,
    card: {
      kicker: 'NGHỊ ĐỊNH 444/2026 · TỪ 1/2/2027',
      title: 'Livestream thông tin gian dối bị phạt bao nhiêu?',
      rows: [['Cá nhân livestream', '10-20 tr', 'thông tin gian dối, gây nhầm lẫn'], ['Có hiệu lực', '1/2/2027', 'còn khoảng 5 tuần để sửa kịch bản']],
      foot: 'Về công dụng, xuất xứ, chất lượng, giá cả, khuyến mại. Theo Điều 67',
    },
    comments: [
      `📌 Mấy điểm dễ hiểu nhầm:
- Mức 10 đến 20 triệu là cho cá nhân livestream thông tin gian dối. Một số báo còn nêu mức khác cho tổ chức, nền tảng và người làm affiliate không gỡ link hàng vi phạm, mỗi báo viết một khác nên mình không kể ở bài này.
- Nghị định còn nói về hàng giả, hàng cấm. Riêng phần kinh doanh rượu áp dụng muộn hơn, từ 1/3/2027 theo một số báo.
- Mình đọc qua báo, chưa đọc từng điều trong văn bản gốc. Shop nào có luật sư hoặc kế toán thì nhờ xem lại.`,
      `Nguồn đọc thêm:
Kenh14: https://kenh14.vn/tu-01-2-2027-livestream-ban-hang-cung-cap-thong-tin-gian-doi-bi-phat-den-20-trieu-dong-215261223154741941.chn
Hà Nội Online: https://hanoionline.vn/tu-1-2-2027-livestream-ban-hang-gian-doi-co-the-bi-phat-den-20-trieu-dong-246261223204811678.htm
Báo Lào Cai: https://baolaocai.vn/tu-ngay-122027-ca-nhan-livestream-ban-hang-cung-cap-thong-tin-gian-doi-bi-phat-den-20-trieu-dong-post918231.html`,
      `Anh em chốt đơn qua livestream thì thử dán kịch bản vào AI rồi hỏi "câu nào là lời hứa tôi cần chứng minh?". Làm vậy mình thấy soát nhanh hơn đọc lại bằng mắt.

👉 Còn đây là những thứ mình tự làm cho shop: https://nguyentheduc.com/projects/${utm}`,
    ],
  },
  {
    kind: 'astra',
    slug: 'astra-63-lam-xong-trong-vai-phut',
    time: '15:00',
    note: 'Bài dẫn về oder.vn, link chỉ nằm ở comment cuối. Đăng kèm cả 4 ảnh showcase. Mình không xem được video nên khung hình lấy theo vị trí, Đức xem ảnh trước khi đăng, khung nào xấu thì bỏ. Tác giả số 1 và số 4 không nói rõ video là gì, caption đã ghi như vậy.',
    caption: `⏱ Một đoạn dựng chuyển động theo lời tác giả làm xong trong 29 phút 56 giây. Một video giới thiệu sản phẩm, theo lời tác giả mất 26 phút từ đúng một dòng lệnh.

Astra 6.3 mới ra ngày 11/12. Trên mạng có kho gần 2.900 sản phẩm người ta làm bằng bản này. Hôm nay mình chọn 4 cái có chung một thứ: tác giả đều khoe thời gian làm 🕐

1️⃣ Video 10 giây, theo lời tác giả một câu lệnh, 3 phút, không dùng ảnh hay công cụ bên ngoài
2️⃣ Video 30 giây giới thiệu một công ty, theo lời tác giả mất 26 phút từ một dòng lệnh
3️⃣ Đoạn dựng chuyển động 30 giây, theo lời tác giả mất 29 phút 56 giây
4️⃣ Đoạn 2 phút, theo lời tác giả làm một lần và chạy offline trên Chrome từ một file HTML

Với người bán hàng, mình thấy số 2 gần việc thật nhất: một video giới thiệu ngắn thay vì thuê dựng cả buổi. Thời gian họ khoe thường là của bản đẹp nhất sau nhiều lần thử.

Nếu có nó trong tay, bạn sẽ làm video giới thiệu cho món nào trước? Câu lệnh để làm thử mình để ở comment 👇`,
    shots: [
      { title: 'Làm xong trong 3 phút', text: 'Video 10 giây. Theo tác giả: một câu lệnh, 3 phút, không dùng ảnh hay công cụ ngoài.', by: '@DamianoNotes', cols: 1, frames: [{ mp4: 'https://video.twimg.com/amplify_video/2132059550404554752/vid/avc1/1920x1080/FPyu8oG02E_PZ9uH.mp4', at: 0.25 }, { mp4: 'https://video.twimg.com/amplify_video/2132059550404554752/vid/avc1/1920x1080/FPyu8oG02E_PZ9uH.mp4', at: 0.7 }] },
      { title: 'Video giới thiệu sau 26 phút', text: 'Video 30 giây giới thiệu một công ty từ một dòng lệnh. Theo tác giả mất 26 phút.', by: '@baran__robin', cols: 1, frames: [{ mp4: 'https://video.twimg.com/amplify_video/2131544282443988992/vid/avc1/1920x1080/0Zlkv0Dpma7hx-B_.mp4', at: 0.25 }, { mp4: 'https://video.twimg.com/amplify_video/2131544282443988992/vid/avc1/1920x1080/0Zlkv0Dpma7hx-B_.mp4', at: 0.7 }] },
      { title: 'Dựng chuyển động 29 phút', text: 'Đoạn 30 giây. Theo tác giả mất 29 phút 56 giây. Bài đăng không mô tả nội dung.', by: '@redkendl', cols: 1, frames: [{ mp4: 'https://video.twimg.com/amplify_video/2131808010511028224/vid/avc1/1920x1080/e-Tft8C_F2eRP73a.mp4', at: 0.25 }, { mp4: 'https://video.twimg.com/amplify_video/2131808010511028224/vid/avc1/1920x1080/e-Tft8C_F2eRP73a.mp4', at: 0.7 }] },
      { title: 'Một file HTML, chạy offline', text: 'Đoạn 2 phút. Theo tác giả làm một lần, chạy offline trên Chrome. Bài không nói nội dung.', by: '@kimmonismus', cols: 1, frames: [{ mp4: 'https://video.twimg.com/amplify_video/2131680888798777344/vid/avc1/1920x1080/q6rC2UNLKtwZcZK2.mp4', at: 0.25 }, { mp4: 'https://video.twimg.com/amplify_video/2131680888798777344/vid/avc1/1920x1080/q6rC2UNLKtwZcZK2.mp4', at: 0.7 }] },
    ],
    comments: [
      `1️⃣ Thử một câu lệnh, một đoạn ngắn
"Làm đoạn video 10 giây giới thiệu [tên sản phẩm]. Chỉ dùng chữ và hình tôi đưa, không tự thêm giá hay lời hứa. Chữ trên hình viết tiếng Việt có dấu, to đọc được trên điện thoại."

Bản gốc của @DamianoNotes: https://x.com/DamianoNotes/status/2132060145362305428
Con số 3 phút và chuyện không dùng công cụ ngoài là lời tác giả, mình không kiểm chứng được. Tác giả còn nhắc một file miễn phí trên trang riêng, mình chưa mở nên không dẫn.`,
      `2️⃣ Thử video giới thiệu ngắn từ một dòng lệnh
"Làm video 30 giây giới thiệu [tên shop hoặc sản phẩm]. Mở bằng vấn đề khách hay gặp, rồi cho thấy sản phẩm giải quyết thế nào. Kết bằng tên shop và cách đặt hàng. Trước khi làm, liệt kê các bước để tôi duyệt."

Bản gốc của @baran__robin: https://x.com/baran__robin/status/2131546810984603878
Con số 26 phút là lời tác giả.`,
      `3️⃣ Thử một đoạn chuyển động giới thiệu
"Làm đoạn chuyển động 15 giây có chữ [nội dung], màu chủ đạo [mã màu], dùng làm phần mở đầu cho video bán hàng. Chữ tiếng Việt có dấu, không che sản phẩm."

Bản gốc của @redkendl: https://x.com/redkendl/status/2131810927817466221
Tác giả không nói rõ video làm ra sao nên mình không biết đã thử bao nhiêu lần.`,
      `4️⃣ Thử gói mọi thứ vào một file HTML
"Làm một trang HTML duy nhất giới thiệu [sản phẩm] có hiệu ứng chuyển động, chạy được khi không có mạng. Không dùng ảnh hay phông chữ tải từ ngoài."

Bản gốc của @kimmonismus: https://x.com/kimmonismus/status/2131681541709295912
Tác giả nói làm một lần và chạy offline trên Chrome, mình không kiểm chứng được.`,
      `⚠️ Mấy điều nên nhớ: câu lệnh ở trên là mình viết lại để làm thử, không phải câu gốc của tác giả. Thời gian họ khoe thường là của bản đẹp nhất. Làm cho shop thì luôn đối chiếu giá, màu, chữ với sản phẩm thật trước khi đăng.`,
      `👉 Muốn dùng Astra 6.3 mà ngại tự đăng ký thì bên mình có gói theo tháng. Đây là dịch vụ của mình, link: https://oder.vn/?utm_source=facebook&utm_medium=comment&utm_campaign=astra63

Hoặc nhắn Zalo 0834 869 558 để hỏi trước.`,
    ],
  },
  {
    kind: 'repo',
    slug: 'repo-chatwoot-gom-tin-nhan-khach',
    time: '18:30',
    note: 'Đăng kèm cả bộ ảnh chụp trang repo. Mình chưa tự cài. Đức kiểm tra lại số sao trên GitHub trước khi đăng (các trang thống kê ghi từ 25.000 đến hơn 40.000, caption để mức thấp nhất là "hơn 25.000"). README không ghi Zalo trong danh sách kênh, caption đã nói rõ.',
    captures: ['https://github.com/chatwoot/chatwoot'],
    caption: `📥 Tin nhắn khách rải ở Facebook, Instagram, email, web, mỗi nơi một app, trả lời xong chỗ này là quên chỗ kia? Có phần mềm miễn phí gom hết vào MỘT hộp thư.

Tên nó là Chatwoot, mã nguồn mở, hơn 25.000 sao trên GitHub. Theo README, nó gom tin từ:
💬 Khung chat trên web của shop
📧 Email
📘 Facebook, Instagram
📱 WhatsApp, Telegram, Line, SMS

Cả đội cùng vào một hộp thư. Mình thấy hợp với shop có vài người trực tin nhắn:
🏷 Gắn nhãn cuộc trò chuyện
⚡ Câu trả lời soạn sẵn, gõ tắt là ra
👥 Tự chia khách cho người đang rảnh
🕐 Đặt giờ làm việc, ngoài giờ tự trả lời
📊 Báo cáo xem ai trả lời nhanh, khách hỏi gì nhiều

Nói thẳng: README không ghi Zalo trong danh sách kênh. Shop bán chủ yếu qua Zalo thì chưa thay được. Và đây là phần mềm tự dựng trên máy chủ, cần người biết kỹ thuật.

Bạn đang phải mở mấy app để trả lời khách mỗi ngày? 👇

Link và lưu ý khi cài mình để ở comment.`,
    page: {
      caption: `🗂 Khách nhắn Facebook, Instagram, email, khung chat trên web. Mỗi nơi một app, trả lời xong nơi này là quên nơi kia.

Có một phần mềm mã nguồn mở tên Chatwoot gom hết vào một hộp thư chung cho cả đội:
💬 Khung chat trên web, email
📘 Facebook, Instagram
📱 WhatsApp, Telegram, Line, SMS
🏷 Gắn nhãn, câu trả lời soạn sẵn, tự chia khách cho người đang rảnh

⚠️ Trước khi thử: README không ghi Zalo trong danh sách kênh. Bản tự cài cần người biết kỹ thuật và một máy chủ, một số tính năng (như trợ lý AI Captain) nằm ở phần trả phí.

Link dự án ở comment.

Bạn đang phải mở mấy app để trả lời khách mỗi ngày? 👇`,
      comment: `🔗 Link dự án: https://github.com/chatwoot/chatwoot
Tài liệu và hướng dẫn cài: https://www.chatwoot.com/help-center`,
    },
    threads: {
      text: `Khách nhắn Facebook, Instagram, email, web. Mỗi nơi một app, trả lời xong chỗ này là quên chỗ kia.

Có phần mềm mã nguồn mở tên Chatwoot gom hết vào một hộp thư chung cho cả đội, có nhãn và câu trả lời soạn sẵn.

Nhưng README không ghi Zalo, và phải tự dựng máy chủ.

Bạn đang mở mấy app để trả lời khách mỗi ngày?`,
      reply: `Link dự án: https://github.com/chatwoot/chatwoot

Lưu ý: bản tự cài cần người biết kỹ thuật. Một số tính năng nằm ở phần doanh nghiệp có giấy phép riêng, đọc kỹ giấy phép trước khi dùng cho shop.`,
    },
    label: 'PHẦN MỀM MIỄN PHÍ',
    cards: [
      ['Chatwoot', 'Hộp thư chung cho đội chăm khách, mã nguồn mở, có thể tự cài trên máy chủ riêng. Là bản thay thế cho các phần mềm như Intercom, Zendesk.', 'Hơn 25.000 sao GitHub', 'github.com/chatwoot/chatwoot'],
      ['Gom tin từ nhiều nơi', 'Khung chat trên web, email, Facebook, Instagram, WhatsApp, Telegram, Line, SMS về một chỗ. README không ghi Zalo.', 'Theo README của dự án', 'github.com/chatwoot/chatwoot'],
      ['Làm việc theo đội', 'Gắn nhãn, câu trả lời soạn sẵn, tự chia khách cho người rảnh, đặt giờ làm việc, ghi chú nội bộ, báo cáo từng người.', 'Theo README của dự án', 'github.com/chatwoot/chatwoot'],
      ['Cần người biết cài', 'Có nút cài nhanh lên Heroku và DigitalOcean, hoặc tự dựng máy chủ. Phần doanh nghiệp (thư mục enterprise) có giấy phép riêng.', 'Đọc kỹ giấy phép', 'github.com/chatwoot/chatwoot'],
    ],
    comments: [
      `🔗 Link dự án: https://github.com/chatwoot/chatwoot
Tài liệu: https://www.chatwoot.com/help-center`,
      `⚠️ Đọc trước khi cài:
- README không ghi Zalo trong danh sách kênh. Shop bán chủ yếu qua Zalo thì cần nghiên cứu thêm trước khi chọn.
- Đây là phần mềm tự dựng trên máy chủ. Có nút cài nhanh lên Heroku và DigitalOcean, nhưng vẫn cần người biết cấu hình.
- Giấy phép: phần lớn mã nguồn là mã mở, riêng thư mục enterprise có giấy phép riêng. Theo một trang đánh giá, tính năng trợ lý AI Captain nằm ở phần trả phí. Mình chưa tự cài, anh em đọc kỹ giấy phép và bảng giá trên trang chính chủ.`,
      `💡 Không biết cài từ GitHub thì dán câu này cho Claude hoặc ChatGPT:
"Tôi không biết code, dùng [Windows 11 / macOS]. Hướng dẫn tôi dựng thử phần mềm ở link này trên máy chủ nhỏ: [dán link]. Chỉ từng bước một, đợi tôi báo xong mới sang bước tiếp theo, và nói rõ chỗ nào có rủi ro mất dữ liệu."`,
      `👉 Mình viết thêm về chatbot và tự động hoá chăm khách cho shop ở đây: https://nguyentheduc.com/${utm}

Anh em đang trả lời khách ở mấy nơi? Comment, mình xem giúp nên gom thế nào 👇`,
    ],
  },
  {
    kind: 'story',
    slug: 'hoa-don-quang-cao-meta-ve-telegram',
    threads: {
      text: `Một khách chạy quảng cáo Meta nhờ mình: hoá đơn thanh toán nằm trong Gmail, giao dịch ngân hàng nằm trong app khác, muốn xem thì phải mở từng chỗ.

Mình làm cho email hoá đơn tự được đọc, ghi vào Google Sheet và báo vào nhóm Telegram. Giao dịch ngân hàng từ điện thoại cũng đi cùng đường đó.

Bạn đang phải mở mấy chỗ để biết hôm nay đã chi bao nhiêu tiền quảng cáo?`,
      reply: `Mình kể thêm các dự án tự động hoá khác ở đây: https://nguyentheduc.com/projects/?utm_source=threads&utm_medium=comment&utm_campaign=daily

Dự án này làm bằng n8n, Gmail, Google Sheet và Telegram.`,
    },
    time: '21:00',
    note: 'Đăng kèm 1 ảnh. Bài chỉ dùng dữ kiện trong mô tả dự án, không có số liệu tiền hay số hoá đơn nên đừng thêm.',
    caption: `Cuối tháng đối chiếu tiền quảng cáo, bạn mở bao nhiêu chỗ?

Một khách của mình chạy quảng cáo Meta. Hoá đơn thanh toán thì nằm trong Gmail. Giao dịch ngân hàng thì nằm trong điện thoại. Muốn biết đã chi bao nhiêu thì phải mở từng nơi, mở xong còn phải chép lại.

Mình làm khác: cho một luồng n8n quét email hoá đơn Meta, tách các trường từ nội dung HTML của email rồi ghi một dòng mới vào Google Sheet. Sheet có dòng mới thì bot Telegram báo vào nhóm của khách.

Sau đó mình thêm một luồng nữa cho giao dịch ngân hàng: đẩy từ điện thoại lên Sheet, rồi cũng báo qua Telegram.

Tiền quảng cáo giờ nằm chung một bảng, chủ shop khỏi mở từng hộp thư tìm hoá đơn.

Cái mình thấy hay ở dự án này là nó nhỏ. Không có AI cầu kỳ gì, chỉ là bắt máy làm việc chép từ email sang bảng.

Ở chỗ bạn, thông tin nào đang nằm rải ở nhiều nơi mà mỗi lần cần phải đi gom? Kể mình nghe, mình nói thẳng là tự động được hay không 👇`,
    card: {
      kicker: 'CHUYỆN THẬT TỪ MỘT DỰ ÁN',
      title: 'Hoá đơn quảng cáo tự báo về Telegram',
      rows: [['Trước', 'Mở từng nơi', 'Gmail, rồi app ngân hàng'], ['Sau', 'Một bảng', 'Sheet ghi, Telegram báo']],
      foot: 'Hoá đơn Meta và giao dịch ngân hàng về cùng một chỗ',
    },
    comments: [
      `🔧 Ai tò mò cách làm: n8n quét Gmail tìm email hoá đơn Meta, tách các trường từ HTML, ghi vào Google Sheet, rồi bot Telegram báo vào nhóm. Giao dịch ngân hàng đi từ điện thoại lên Sheet và Telegram theo một luồng riêng.`,
      `⚠️ Chỗ cần cẩn thận: email hoá đơn là HTML, nếu Meta đổi mẫu email thì phần tách các trường có thể hỏng. Nếu tự làm, anh em nhớ cho luồng báo lỗi về một nhóm riêng, đừng để nó im lặng.`,
      `👉 Các dự án khác mình đã làm: https://nguyentheduc.com/projects/${utm}

Muốn mình xem giúp việc nào trong công ty bạn tự động được thì nhắn Zalo 0834 869 558, buổi khám đầu miễn phí.`,
    ],
  },
];
