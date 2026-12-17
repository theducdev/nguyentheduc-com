// Five Facebook posts for 2026-12-18. `cards` become 1080x1080 images, `comments` are pasted by the author under the post in order.
const utm = '?utm_source=facebook&utm_medium=comment&utm_campaign=daily';

const followPrompts = [
  ['Gom khách hỏi giá rồi im', `"Đây là [30] cuộc chat khách hỏi giá rồi im (đã xoá tên, số điện thoại). Chia nhóm lý do khách rời đi: chê giá, chờ so sánh, thiếu thông tin, mình trả lời chậm. Mỗi nhóm trích 2 dòng nguyên văn. Nhóm dưới [3] cuộc thì ghi là chưa đủ kết luận."`],
  ['Viết tin nhắc sau 1 ngày', `"Khách hỏi về [tên sản phẩm] hôm qua rồi im. Viết 3 tin nhắn Zalo ngắn, mỗi tin dưới 2 câu, giọng như chủ shop nhắn tay chứ không phải tin nhắn tự động. Không dùng 'ưu đãi có hạn', không hối thúc. Mỗi tin nhắc đúng một chi tiết khách đã hỏi: [chi tiết]."`],
  ['Viết tin nhắc sau 3 ngày', `"Khách vẫn chưa trả lời sau 3 ngày. Viết 2 tin khác hướng: một tin hỏi khách còn băn khoăn chỗ nào, một tin gửi thêm thông tin khách hay hỏi sau khi mua ([bảo hành / đổi trả / cách dùng]). Không giảm giá trừ khi tôi cho phép."`],
  ['Soạn câu trả lời khi khách chê đắt', `"Khách nói 'đắt quá'. Tôi bán [sản phẩm] giá [số]. Soạn 3 cách trả lời khác nhau: một cách hỏi lại khách đang so với gì, một cách nói rõ khác biệt thật của hàng mình, một cách đưa lựa chọn rẻ hơn. Chỉ dùng thông tin tôi cung cấp, không bịa khác biệt."`],
  ['Biết lúc nào nên dừng', `"Dựa vào các tin nhắn trên, đề xuất quy tắc: nhắc tối đa mấy lần, cách nhau bao lâu, và dấu hiệu nào của khách thì nên ngừng nhắn. Kết thúc bằng 1 tin nhắn cuối lịch sự để khách biết khi cần cứ nhắn lại."`],
];

const NEAC = 'https://mst.gov.vn/neac-va-zalo-hop-tac-dua-chu-ky-so-den-gan-hon-voi-nguoi-dan-197261204203925704.htm';

export default [
  {
    kind: 'prompt',
    slug: 'nhac-khach-hoi-gia-roi-im',
    time: '08:00',
    note: 'Đăng kèm cả bộ ảnh. Câu lệnh đầy đủ nằm ở comment để người đọc copy.',
    caption: `😱 Khách hỏi giá rồi im, bạn nhắn "anh/chị còn quan tâm không ạ?" và bị đọc không trả lời. Nhờ AI viết tin nhắc thì nó viết y như mọi shop khác.

5 câu lệnh để biết khách bỏ đi vì đâu, rồi nhắc đúng chỗ, đúng lúc, và biết khi nào nên dừng 👇

Lưu lại kẻo trôi.`,
    page: {
      caption: `💬 Khách hỏi giá xong thì im. Phần lớn shop xử lý bằng cách nhắn lại đúng một câu giống nhau, và khách đọc xong cũng im tiếp.

Cách khác: bắt AI đọc lại những cuộc chat khách rời đi, tìm lý do thật (chê giá, chờ so sánh, hay hỏi thiếu thông tin), rồi mới viết tin nhắc theo từng lý do.

5 câu lệnh nằm trong ảnh. Bản chữ để copy mình dán ở comment đầu tiên 👇

⚠️ Trước khi gửi đoạn chat cho AI, xoá tên và số điện thoại khách.

Shop bạn đang nhắc khách bằng cách nào, nhắn tay hay có mẫu sẵn?`,
      comment: `${followPrompts.map(([title, text], i) => `${i + 1}. ${title}\n${text}`).join('\n\n')}

Chỗ trong [ngoặc vuông] thì thay bằng thông tin của shop bạn.`,
    },
    label: 'CÂU LỆNH NHẮC KHÁCH',
    cards: followPrompts,
    comments: [
      `${followPrompts.map(([title, text], i) => `${i + 1}. ${title}\n${text}`).join('\n\n')}

Chỗ trong [ngoặc vuông] thì thay bằng thông tin của shop bạn. Trước khi gửi đoạn chat cho AI, nhớ xoá tên và số điện thoại khách.`,
      `Bạn bán ngành nào thì comment bên dưới, mình viết tin nhắc riêng cho ngành đó 👇

👉 Còn nếu bạn muốn có con bot trả lời khách trên Zalo theo dữ liệu của shop thì mình viết cách làm ở đây: https://nguyentheduc.com/posts/cach-lam-chatbot-zalo-tra-loi-theo-google-sheet/${utm}`,
    ],
  },
  {
    kind: 'news',
    slug: 'zalo-ky-so-neac',
    time: '11:30',
    note: 'Đăng kèm 1 ảnh. Chưa mở được bài gốc (môi trường cloud chặn), tin lấy từ tóm tắt của nhiều báo cùng nêu ngày 4/12/2026. Đức bấm link đọc lại trước khi đăng, nhất là chuyện phí và nhà cung cấp chứng thư số.',
    caption: `📱 Ký hợp đồng với nhà cung cấp mà phải in ra, ký tay, chụp ảnh gửi lại? Zalo vừa thêm cách khác.

Ngày 4/12/2026, Trung tâm Chứng thực điện tử quốc gia (thuộc Bộ Khoa học và Công nghệ) phối hợp với Zalo ra mắt Mini App "NEAC Chữ ký số" với 2 việc:
✍️ Ký số từ xa ngay trên điện thoại
🔎 Kiểm tra một văn bản đã ký có chữ ký số hợp lệ không

Cách vào: mở Zalo, tìm từ khoá NEAC, vào mục Khám phá. Không phải tạo tài khoản mới.

Một điều phải nói trước: muốn ký thì bạn phải CÓ SẴN chứng thư số. Mini App không cấp chữ ký cho bạn. Shop nào đã có chữ ký số để khai thuế, nộp hồ sơ thì dùng được luôn.

Nếu là shop của mình, mình thử ngay 2 việc:
1. Kiểm tra file hợp đồng, hoá đơn đối tác gửi xem chữ ký có hợp lệ không.
2. Ký thử một văn bản nội bộ trước khi đem ký hợp đồng thật.

Bạn đã có chữ ký số chưa, hay vẫn ký tay rồi chụp ảnh? 👇`,
    card: {
      kicker: 'ZALO × NEAC · 4/12/2026',
      title: 'Ký số và kiểm tra chữ ký số ngay trên Zalo',
      rows: [['Ký từ xa', 'TRÊN ZALO', 'cần có sẵn chứng thư số'], ['Kiểm tra', 'CHỮ KÝ SỐ', 'xem văn bản đã ký có hợp lệ']],
      foot: 'Tìm "NEAC" trên Zalo, vào mục Khám phá',
    },
    comments: [
      `📌 Nguồn mình đọc:
- Cổng thông tin Bộ Khoa học và Công nghệ: ${NEAC}
- Tạp chí Công Thương: https://tapchicongthuong.vn/trung-tam-chung-thuc-dien-tu-quoc-gia-phoi-hop-voi-zalo-trien-khai-tien-ich-ky-va-kiem-tra-chu-ky-so-ca-nhan-571591.htm
- Viettimes: https://viettimes.vn/nguoi-dan-co-the-ky-so-kiem-tra-chu-ky-ngay-tren-zalo-post209194.html`,
      `Mình chưa thấy báo nào nêu phí dùng Mini App, và việc xác thực khi ký vẫn đi qua ứng dụng của đơn vị cấp chứng thư số của bạn. Nên chưa có chứng thư thì chưa ký được. Ai đã dùng thử thì kể mình nghe thao tác có gọn không nhé.`,
      `👉 Shop nào đang tự đối soát đơn Shopee, TikTok Shop thì xem Soi Shop mình làm, extension Chrome đồng bộ báo cáo ngay trên máy bạn, dùng thử 3 ngày: https://soishop.vn/vi/${utm}`,
    ],
  },
  {
    kind: 'astra',
    slug: 'astra-63-web-app-mot-cau-lenh',
    time: '15:00',
    note: 'Bài dẫn về oder.vn, link chỉ nằm ở comment cuối. Đăng kèm cả 4 ảnh showcase.',
    caption: `😱 Một câu lệnh, ra nguyên cái trang web. Một câu lệnh khác, ra cả app đặt phòng có màn hình, có chuyển động.

Đó là Astra 6.3, mới ra ngày 11/12. Mình lọc trong kho showcase 4 sản phẩm dạng web và app mà chủ shop, người làm dịch vụ nên xem 👇

1️⃣ App đặt phòng dựng lại trong 46 phút, một lượt duy nhất (theo lời tác giả)
2️⃣ Trang web giải thích sản phẩm từ lệnh dài 5 dòng, kèm 2 video giới thiệu (theo lời tác giả)
3️⃣ Từ ảnh phối cảnh công trình ra luôn trang chủ
4️⃣ Màn hình chào người dùng mới của một app đã ra mắt, làm lại từ một câu (theo lời tác giả)

Số 2 hợp với shop muốn có trang giới thiệu sản phẩm mà chưa có người làm.

Nếu có nó trong tay, bạn dựng trang nào đầu tiên? Câu lệnh để làm thử mình để ở comment 👇`,
    shots: [
      { title: 'App đặt phòng một lượt', text: 'Dựng lại app đặt phòng trên iPhone. Theo tác giả: 46 phút, một lượt.', by: '@Jaytel', cols: 2, frames: [{ mp4: 'https://video.twimg.com/amplify_video/2131793141233487873/vid/avc1/2160x3840/JdN-T7oWrRYCEVQr.mp4', at: 0.2 }, { mp4: 'https://video.twimg.com/amplify_video/2131793141233487873/vid/avc1/2160x3840/JdN-T7oWrRYCEVQr.mp4', at: 0.7 }] },
      { title: 'Trang giải thích từ 5 dòng', text: 'Trang web về thuyền đệm khí, làm từ lệnh 5 dòng, kèm video dọc và ngang.', by: '@amirhossein693', cols: 1, frames: [{ mp4: 'https://video.twimg.com/amplify_video/2131839753582518273/vid/avc1/1280x720/KOEFZuio2K05Eq6t.mp4?tag=14', at: 0.2 }, { mp4: 'https://video.twimg.com/amplify_video/2131839753582518273/vid/avc1/1280x720/KOEFZuio2K05Eq6t.mp4?tag=14', at: 0.7 }] },
      { title: 'Ảnh phối cảnh thành trang chủ', text: 'AI vẽ phối cảnh công trình rồi dựng luôn trang chủ từ đó.', by: '@uncle_render', cols: 1, frames: [{ mp4: 'https://video.twimg.com/amplify_video/2131707580053696513/vid/avc1/1920x1080/D9sxI_s9m7kg94_6.mp4', at: 0.2 }, { mp4: 'https://video.twimg.com/amplify_video/2131707580053696513/vid/avc1/1920x1080/D9sxI_s9m7kg94_6.mp4', at: 0.7 }] },
      { title: 'Màn hình chào làm lại', text: 'Màn hình chào người dùng mới của một app đã ra mắt, làm lại từ một câu.', by: '@turingou', cols: 2, frames: [{ mp4: 'https://video.twimg.com/amplify_video/2131603865284055040/vid/avc1/1320x2868/PdJJ3MS9vZW2gTX3.mp4', at: 0.2 }, { mp4: 'https://video.twimg.com/amplify_video/2131603865284055040/vid/avc1/1320x2868/PdJJ3MS9vZW2gTX3.mp4', at: 0.7 }] },
    ],
    comments: [
      `1️⃣ Thử dựng app đặt lịch
"Tôi có [tiệm nail / phòng tập / homestay]. Dựng mẫu app trên điện thoại cho khách đặt lịch: màn hình danh sách dịch vụ, chọn ngày giờ, xác nhận. Màu và giọng điệu hợp với [phong cách]. Chỗ nào bạn phải đoán thì ghi chú lại cho tôi."

Bản gốc của Jaytel (dựng lại một app đặt phòng đã có): https://x.com/Jaytel/status/2131793906920738907`,
      `2️⃣ Thử làm trang giới thiệu sản phẩm
"Làm một trang web giới thiệu [sản phẩm]: giải thích nó dùng để làm gì và hoạt động ra sao, có hình minh hoạ chuyển động, đọc tốt trên điện thoại. Chỉ dùng thông tin tôi đưa dưới đây, không bịa thông số: [dán thông tin]."

Bản gốc của amirhossein693: https://x.com/amirhossein693/status/2131840301811548196`,
      `3️⃣ Thử làm trang chủ từ ảnh có sẵn
"Tôi gửi vài ảnh [công trình / sản phẩm / không gian]. Dựng trang chủ một trang cho doanh nghiệp [ngành], lấy ảnh làm hình chính, có phần giới thiệu, dự án tiêu biểu và nút liên hệ Zalo."

Bản gốc của uncle_render: https://x.com/uncle_render/status/2131707659145658774`,
      `4️⃣ Thử làm lại màn hình chào khách mới
"Đây là các bước khách mới đang đi khi vào [app / trang đặt hàng] của tôi: [mô tả]. Thiết kế lại màn hình chào 3 bước, mỗi bước một ý, chữ ngắn, bấm là qua bước sau."

Bản gốc của turingou: https://x.com/turingou/status/2131603921563213970`,
      `📌 Nói trước cho công bằng: đây là những bản đẹp được người ta chọn khoe. Làm lần đầu chưa chắc ra như vậy, thường phải sửa vài lượt. Các câu lệnh trên là mình viết lại theo ý tưởng, không phải câu lệnh gốc của tác giả. Mấy ví dụ này cũng chỉ là bản mẫu để xem, chưa phải sản phẩm chạy thật cho khách.

Xem cả kho showcase: https://github.com/flowith-ai/awesome-gpt-6.3-astra`,
      `👉 Bản 6.3 đang mở dần cho các gói trả phí. Ai muốn dùng thử cho công việc thì bên mình có gói theo tháng, xem ở đây: https://oder.vn/?utm_source=facebook&utm_medium=comment&utm_campaign=astra63

Chưa biết gói nào hợp thì nhắn Zalo mình: 0834 869 558`,
    ],
  },
  {
    kind: 'repo',
    slug: 'repo-handy-noi-thay-go',
    time: '18:30',
    note: 'Đăng kèm cả bộ ảnh chụp trang repo. Link để ở comment. Số sao mình chưa kiểm được hôm nay (cloud không gọi được GitHub), lấy từ bài tổng hợp tháng 5/2026 khoảng 22.800 sao, nên viết "hơn 20.000 sao". Đức mở trang repo xem lại. Mình chưa tự cài, và chưa thử độ chính xác tiếng Việt.',
    captures: ['https://github.com/cjpais/Handy'],
    caption: `🎙 Gõ chậm hơn nói. Có phần mềm miễn phí, mã nguồn mở: bấm phím tắt, nói, chữ hiện luôn vào ô bạn đang gõ. Zalo, Word, email, ô chat khách hàng đều được.

Tên nó là Handy, hơn 20.000 sao trên GitHub.

Cái mình thấy hợp với người bán hàng:
🔒 Chạy ngay trên máy bạn, không gửi giọng nói lên mạng. Hợp khi bạn đọc tên khách, địa chỉ, số tiền
💸 Miễn phí, giấy phép MIT
💻 Có cho Windows, macOS, Linux
⌨️ Giữ phím để nói, thả ra là chữ hiện

Nó dùng mô hình nhận dạng giọng nói Whisper chạy trong máy. Lần đầu dùng phải tải mô hình về. Mình chưa thử độ chính xác với tiếng Việt, nên bạn đọc thử vài câu quen rồi hãy tin.

Bạn gõ tin nhắn cho khách mỗi ngày mất bao lâu? Link và lưu ý khi cài mình để ở comment 👇`,
    page: {
      caption: `⌨️ Gõ trả lời khách cả ngày là việc mệt nhất của người bán online. Có một phần mềm miễn phí cho bạn nói thay vì gõ.

Tên nó là Handy. Bấm phím tắt, nói, chữ hiện luôn vào ô đang mở: Zalo, email, Word, ô chat.

🔒 Chạy ngay trên máy bạn, giọng nói không gửi lên mạng
💸 Miễn phí, mã nguồn mở, giấy phép MIT
💻 Windows, macOS, Linux

⚠️ Lần đầu phải tải mô hình nhận dạng giọng nói về máy. Độ chính xác với tiếng Việt thì bạn nên thử vài câu quen trước khi dùng thật.

Link ở comment đầu tiên.

Bạn trả lời khách bằng cách gõ hay hay nhắn thoại?`,
      comment: `🔗 Dự án: https://github.com/cjpais/Handy
Tải bản cài trong mục Releases của trang này.`,
    },
    threads: {
      text: `Gõ trả lời khách cả ngày mỏi tay lắm.

Có phần mềm miễn phí tên Handy: bấm phím tắt, nói, chữ hiện vào ô bạn đang mở. Chạy ngay trên máy, giọng nói không gửi lên mạng, có cho Windows và macOS.

Mình chưa thử độ chính xác với tiếng Việt, nên chưa dám bảo đảm.

Bạn trả lời khách bằng cách gõ hay nhắn thoại?`,
      reply: `Link dự án: https://github.com/cjpais/Handy

Lưu ý: lần đầu phải tải mô hình về máy, và phải cho phần mềm quyền dùng micro. Nên đọc thử vài câu quen để xem độ chính xác trước.`,
    },
    label: 'NÓI THAY VÌ GÕ',
    cards: [
      ['Nói, chữ hiện vào ô đang mở', 'Bấm phím tắt, nói, thả ra là chữ được dán vào Zalo, email hay Word. Không cần mở app riêng để ghi âm.', 'Hơn 20.000 sao GitHub', 'github.com/cjpais/Handy'],
      ['Chạy ngay trên máy bạn', 'Giọng nói được xử lý trong máy, không gửi lên mạng. Hợp khi bạn đọc tên khách, địa chỉ, số tiền.', 'Giấy phép MIT', 'github.com/cjpais/Handy'],
      ['Lần đầu phải tải mô hình', 'Dùng mô hình Whisper (nhiều cỡ, cỡ lớn thì nặng và cần máy mạnh). Tiếng Việt nên thử vài câu quen trước.', 'Windows, macOS, Linux', 'github.com/cjpais/Handy'],
    ],
    comments: [
      `🔗 Link dự án: https://github.com/cjpais/Handy
Bản cài nằm ở mục Releases của trang này.`,
      `⚠️ Đọc trước khi cài:
- Phải cấp quyền micro và quyền trợ năng (accessibility) cho phần mềm, vì nó cần dán chữ vào app khác.
- Lần đầu dùng phải tải mô hình nhận dạng giọng nói về máy.
- Trên Mac, phím tắt có phím fn chỉ hoạt động với bàn phím của Apple. Dùng tai nghe Bluetooth làm micro trên Mac có thể làm âm thanh nghe bị kém đi, nên chọn micro của máy.
- Trên Linux, tính năng dán chữ còn hạn chế với Wayland.
- Mình chưa thử độ chính xác với tiếng Việt, bạn đọc thử vài câu trước khi tin.`,
      `💡 Không biết cài từ GitHub thì dán câu này cho Claude hoặc ChatGPT:
"Tôi không biết code, dùng [Windows 11 / macOS]. Hướng dẫn tôi cài phần mềm ở link này: [dán link]. Ưu tiên bản cài sẵn chính chủ, chỉ từng bước một, đợi tôi báo xong mới sang bước tiếp theo."`,
      `Anh em muốn mình tìm repo cho việc gì tiếp theo? Comment việc đang làm tay, mình đi lục GitHub giúp 👇

👉 Còn đây là những thứ mình tự làm: https://nguyentheduc.com/projects/${utm}`,
    ],
  },
  {
    kind: 'story',
    slug: 'bot-zalo-tra-vat-tu-hai-kho',
    time: '21:00',
    note: 'Đăng kèm 1 ảnh.',
    threads: {
      text: `Một đơn vị có hai kho vật tư. Muốn biết món nào nằm đâu, còn bao nhiêu, nhân viên phải mở file kho, tìm mã, rồi gõ lại cho người hỏi. Hai kho thì mở hai file.

Mình làm con bot đứng ngay trong nhóm Zalo họ đang chat. Nhắn mã vật tư, vài giây sau bot trả vị trí và số lượng.

Số lượng lấy thẳng từ Google Sheet, AI chỉ phân loại kiểu hỏi.

Chỗ bạn, việc nào đang phải mở file chỉ để trả lời một câu?`,
      reply: `Mình viết kỹ cách làm ở đây: https://nguyentheduc.com/posts/bot-zalo-tra-cuu-vat-tu-hai-kho/?utm_source=threads&utm_medium=comment&utm_campaign=daily

Chỗ dễ hỏng là dữ liệu trong Sheet: cùng một mã mà mỗi kho ghi một kiểu thì bot tra không ra.`,
    },
    caption: `Có một câu hỏi tốn thời gian hơn bạn nghĩ: "Món này đang nằm đâu, còn bao nhiêu?"

Một đơn vị có hai kho vật tư nhờ mình xem giúp. Nhân viên muốn hỏi ngay trong nhóm Zalo đang chat với nhau. Trước đó họ phải mở file kho, tìm mã, rồi gõ lại kết quả cho người hỏi. Hai kho thì phải mở hai file.

Mình làm một con bot đứng trong nhóm. Ai cần tra thì nhắn mã vật tư, vài giây sau bot trả vị trí và số lượng.

Lúc đầu mình tưởng chỉ cần bắt đúng một mã rồi tra. Nhưng người ta không nhắn thống nhất: người gõ mã phụ, người gõ mã đơn, người thêm tên kho cho khỏi tra nhầm bên kia. Mình phải chia thành 3 kiểu nhập.

Mình cũng cố ý không để AI tự trả lời. AI chỉ nhận diện xem người hỏi đang nhập kiểu nào. Số lượng tồn kho luôn lấy thẳng từ Google Sheet, vì AI có thể nói rất trơn tru một con số không hề có trong Sheet.

Còn một điều mình hay nhắc: bot chỉ đúng khi Sheet đúng. Cùng một mã mà mỗi kho ghi một kiểu thì bot tra không ra, và nhân viên sẽ nghĩ bot hỏng.

Ở chỗ bạn, có ai đang mở file chỉ để trả lời một câu "cái này nằm đâu" không? Kể mình nghe, mình nói thẳng là làm bot được hay chưa 👇`,
    card: {
      kicker: 'CHUYỆN THẬT TỪ MỘT DỰ ÁN',
      title: 'Tra vật tư hai kho ngay trong nhóm Zalo',
      rows: [['Trước', 'Mở 2 file', 'tìm mã rồi gõ lại cho người hỏi'], ['Sau', 'Nhắn mã', 'bot trả vị trí và số lượng']],
      foot: 'Số lượng lấy thẳng từ Google Sheet, AI chỉ phân loại kiểu hỏi',
    },
    comments: [
      `🔧 Ai tò mò cách làm: tin trong nhóm Zalo đi vào n8n, một bước GPT nhận diện kiểu nhập (mã phụ, mã đơn hay chỉ định kho), n8n tra Google Sheet của một hoặc hai kho, rồi gửi kết quả về nhóm theo một khuôn cố định.`,
      `⚠️ Trước khi cho bot chạy, mình thường kiểm tra 3 việc: cột mã đã dọn sạch chưa, hai kho có ghi mã cùng một cách không, và bot có câu trả lời khi không tìm thấy mã không. Với kho, trả lời sai còn tệ hơn không trả lời.`,
      `👉 Mình viết kỹ dự án này ở đây: https://nguyentheduc.com/posts/bot-zalo-tra-cuu-vat-tu-hai-kho/${utm}

Muốn mình xem giúp việc nào trong công ty bạn tự động được thì nhắn Zalo 0834 869 558, buổi khám đầu miễn phí.`,
    ],
  },
];
