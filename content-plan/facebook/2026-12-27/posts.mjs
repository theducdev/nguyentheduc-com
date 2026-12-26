// Five Facebook posts for 2026-12-27. `cards` become 1080x1080 images, `comments` are pasted by the author under the post in order.
const utm = '?utm_source=facebook&utm_medium=comment&utm_campaign=daily';

const complaintPrompts = [
  ['Bắt nó hỏi sự việc trước', `"Khách nhắn: '[dán nguyên tin nhắn khách]'. Chưa viết trả lời. Hỏi tôi tối đa 5 câu để nắm sự việc: mã đơn, ngày giao, lỗi nằm ở shop hay đơn vị vận chuyển, khách đã nhắn mấy lần, tôi sẵn sàng bồi thường tới mức nào."`],
  ['Tách cảm xúc và yêu cầu', `"Đọc tin nhắn của khách và tách ra 2 phần: khách đang bực về điều gì, khách thực sự muốn gì (đổi, hoàn tiền, xin lỗi, hay chỉ cần được nghe). Nếu khách chưa nói rõ thì ghi 'chưa rõ', không tự đoán."`],
  ['Viết 3 bản trả lời', `"Viết 3 bản trả lời khác nhau, mỗi bản tối đa [5] câu: một bản xin lỗi và đổi hàng, một bản hoàn tiền, một bản giải thích rồi đề nghị giảm cho đơn sau. Không đổ lỗi cho khách, không hứa điều tôi chưa đồng ý."`],
  ['Soát lời hứa trong bản nháp', `"Gạch ra mọi câu trong 3 bản trên có hứa thời gian, tiền hoặc chính sách. Với mỗi câu, ghi tôi có làm được không và cần chuẩn bị gì. Câu nào tôi chưa chắc thì viết lại mềm hơn."`],
  ['Rút kinh nghiệm cho cả shop', `"Dựa trên [10] tin khiếu nại tôi dán dưới đây, gom thành các nhóm lỗi: giao chậm, sai hàng, hàng lỗi, thiếu hàng, thái độ. Nhóm nào nhiều nhất? Đề xuất 3 việc để giảm nhóm đó, kèm cách đo xem có giảm thật không."`],
];

export default [
  {
    kind: 'prompt',
    slug: 'tra-loi-khach-khieu-nai',
    time: '08:00',
    note: 'Đăng kèm cả bộ ảnh. Câu lệnh có trong comment để người đọc copy được.',
    caption: `😤 Khách nhắn "hàng lỗi, tôi muốn kiện", bạn gõ vội một câu xin lỗi rồi mất luôn khách. Câu trả lời đầu tiên mới là chỗ quyết định.

Đây là 5 CÂU LỆNH để AI giúp bạn trả lời khách khiếu nại bình tĩnh, đúng việc, không hứa quá tay 👇`,
    page: {
      caption: `📩 Tin nhắn khiếu nại đến lúc 10 giờ đêm, và câu bạn gõ lúc đang bực thường là câu làm khách bực thêm.

Nhờ AI soạn giúp thì được, miễn là bạn bắt nó hỏi sự việc trước, tách cảm xúc khỏi yêu cầu của khách, rồi mới viết, và cuối cùng soát lại những lời hứa.

5 câu lệnh nằm trong ảnh. Bản chữ để copy mình dán ở comment đầu tiên 👇

⚠️ Dán tin nhắn khách vào AI thì nhớ xoá tên, số điện thoại, địa chỉ.

Khiếu nại nào khiến bạn khó trả lời nhất, giao chậm hay hàng lỗi?`,
      comment: `${complaintPrompts.map(([title, text], i) => `${i + 1}. ${title}\n${text}`).join('\n\n')}

Chỗ trong [ngoặc vuông] thì thay bằng thông tin của shop bạn.

👉 Cần bot trả lời khách trên Zalo và fanpage thì xem cách mình làm: https://nguyentheduc.com/posts/chatbot-ban-rem-tham-zalo-fanpage/?utm_source=fanpage&utm_medium=comment&utm_campaign=daily`,
    },
    label: 'CÂU LỆNH CLAUDE',
    cards: complaintPrompts,
    comments: [
      `${complaintPrompts.map(([title, text], i) => `${i + 1}. ${title}\n${text}`).join('\n\n')}

Chỗ trong [ngoặc vuông] thì thay bằng thông tin của shop bạn. Nhớ xoá tên, số điện thoại, địa chỉ khách trước khi dán.`,
      `💡 Mình làm đúng thứ tự này: hỏi sự việc trước, viết sau. Bỏ bước 1 thì AI viết một lá thư xin lỗi chung chung, khách đọc là biết thư mẫu.`,
      `👉 Anh em hay bị khiếu nại kiểu nào, comment đi, mình viết câu lệnh riêng cho kiểu đó 👇

Còn muốn có bot trả lời khách giúp trên Zalo và fanpage thì xem cách mình làm: https://nguyentheduc.com/posts/chatbot-ban-rem-tham-zalo-fanpage/${utm}`,
    ],
  },
  {
    kind: 'news',
    slug: 'canh-bao-gia-danh-cong-an-goi-video-zalo',
    time: '11:30',
    note: 'Đăng kèm 1 ảnh. Đây là tin các báo đăng từ 8 đến 12/12 (quá 7 ngày nhưng còn trong 30 ngày), caption đã ghi rõ. Chưa mở được bài gốc (môi trường cloud chặn báo Việt Nam), tin lấy từ tóm tắt tìm kiếm của CafeF, SoHa, PLD. Đức bấm link ở comment đọc lại trước khi đăng, nhất là chi tiết VNeID và các địa phương. Câu nối với đợt xác thực VNeID của sàn là nhận định của mình, không phải của báo, caption đã ghi như vậy.',
    caption: `🚨 Người lạ gọi xưng "công an", bảo kết bạn Zalo rồi gọi video. Chỉ vài phút sau là có người mất sạch tiền tiết kiệm!

Các báo đăng từ 8 đến 12/12 trích cảnh báo của công an nhiều địa phương về một kịch bản lặp đi lặp lại:
👉 Có người gọi, xưng công an, viện kiểm sát hoặc toà án, nói bạn dính vào một vụ án.
👉 Họ bảo kết bạn Zalo rồi gọi video, có người mặc sắc phục ngồi sẵn.
👉 Họ đòi ảnh căn cước, mã QR VNeID, hoặc cài một bản "VNeID mới" qua link. Cuối cùng là chuyển tiền để "chứng minh trong sạch".

Theo các bài báo, cách phòng đơn giản nhất là không bắt máy và không kết bạn Zalo với cuộc gọi như vậy.

Mình nhớ thêm một chuyện của người bán hàng: từ 1/1/2027 sàn bắt đầu xác thực danh tính người bán. Đây là nhận định của mình, không phải của báo: đợt này ai cũng sẽ nhận tin nhắn đòi "cập nhật định danh", nên dễ bị lẫn với tin giả.

Nếu là shop của mình, mình làm 3 việc:
1. Chỉ xác thực trong app hoặc Seller Center của sàn, không bấm link ai gửi qua Zalo.
2. Nhắn nhân viên và người nhà: công an không làm việc qua Zalo video.
3. Không bao giờ chụp mã QR VNeID gửi cho người lạ.

Bạn hay nhận cuộc gọi lạ nhất qua Zalo hay qua số điện thoại thường? 👇`,
    card: {
      kicker: 'CẢNH BÁO CỦA CÔNG AN · THÁNG 12/2026',
      title: 'Giả công an gọi video Zalo đòi gì?',
      rows: [['Bước 1', 'KẾT BẠN', 'xưng công an, bảo kết bạn Zalo'], ['Bước 2', 'GỌI VIDEO', 'đòi ảnh căn cước, QR VNeID, tiền']],
      foot: 'Theo các báo CafeF, SoHa, PLD đăng từ 8 đến 12/12. Không bắt máy, không kết bạn',
    },
    comments: [
      `Nguồn đọc thêm:
CafeF 12/12: https://cafef.vn/nguoi-dan-thuong-xuyen-goi-video-zalo-chu-y-thong-bao-moi-nhat-tu-cong-an-18826121208190748.chn
CafeF 8/12: https://cafef.vn/nguoi-hay-goi-video-zalo-chu-y-thong-bao-moi-nhat-tu-cong-an-188261208213850606.chn
SoHa: https://soha.vn/nguoi-hay-goi-video-zalo-chu-y-thong-bao-moi-nhat-tu-cong-an-198261209100122775.htm
Mình đọc qua tóm tắt tìm kiếm, chưa mở được bài gốc. Chi tiết từng địa phương khác nhau theo từng báo nên mình không kể ở bài này.`,
      `📌 Chỗ dễ hiểu nhầm: bài này nói về cuộc gọi giả danh, không phải chuyện Zalo bị lỗi hay bị hack. Đã lỡ gửi ảnh căn cước hoặc mã QR VNeID cho người lạ thì báo ngay công an địa phương hoặc ngân hàng, đừng đợi.`,
      `Nhà bạn có người lớn tuổi hay nghe điện thoại lạ thì gửi bài này cho họ nhé. Ai từng nhận cuộc gọi kiểu này thì kể xem họ mở đầu bằng câu gì, để anh em nhận ra sớm hơn.

👉 Mình viết về tự động hoá cho chủ shop ở đây: https://nguyentheduc.com/${utm}`,
    ],
  },
  {
    kind: 'astra',
    slug: 'astra-63-day-hoc-giai-thich',
    time: '15:00',
    note: 'Bài dẫn về oder.vn, link chỉ nằm ở comment cuối. Đăng kèm cả 4 ảnh showcase. Mình không xem được video nên khung hình lấy theo vị trí, Đức xem ảnh trước khi đăng, khung nào xấu thì bỏ. Số 1 và số 4 bài đăng gốc nói rất ít, caption chỉ nêu đúng phần bài đăng nói. Số 3: bên thứ ba (hình ảnh, giọng đọc) là theo lời tác giả.',
    caption: `📚 Thầy cô, trung tâm, người làm đào tạo: một bài giảng 4 phút có hình động, theo bài đăng chỉ cần MỘT câu yêu cầu.

Astra 6.3 mới ra ngày 11/12. Trên mạng có kho gần 2.900 sản phẩm người ta làm bằng bản này. Hôm nay mình chọn 4 cái cùng chủ đề dạy học 🎓

1️⃣ Video 4 phút giải thích cơ chế attention trong các mô hình AI, theo bài đăng làm từ một câu yêu cầu
2️⃣ Video 108 giây giải thích bài nghiên cứu của chính tác giả. Theo lời tác giả chỉ đưa link bài, rồi sửa nhẹ câu chữ
3️⃣ Sách tranh song ngữ cho trẻ học tiếng Anh, có minh hoạ nhiều lớp, giọng đọc và trang web tương tác. Theo lời tác giả, Astra viết truyện và soát lại, hình và giọng đọc do công cụ khác làm
4️⃣ Một quả tim đập, phát 4 loại tiếng thổi tim khớp với nhịp tim, để người học tim mạch dễ hình dung

Với người đi dạy, mình thấy số 3 gần việc thật nhất: một cuốn truyện ngắn cho đúng trình độ của lớp thay vì đi tìm sách. Cái nào cũng là bản được chọn khoe, bạn thử sẽ cần sửa nhiều lần.

Nếu có nó trong tay, bạn sẽ làm bài giảng nào trước? Câu lệnh để làm thử mình để ở comment 👇`,
    shots: [
      { title: 'Bài giảng 4 phút từ một câu', text: 'Video giải thích cơ chế attention, có hình động. Theo bài đăng làm từ một câu yêu cầu.', by: '@omarsar0', cols: 1, frames: [{ mp4: 'https://video.twimg.com/amplify_video/2131836043175264258/vid/avc1/1920x1080/IKDyAdO_tscwNIhd.mp4', at: 0.25 }, { mp4: 'https://video.twimg.com/amplify_video/2131836043175264258/vid/avc1/1920x1080/IKDyAdO_tscwNIhd.mp4', at: 0.7 }] },
      { title: 'Từ link bài báo ra video', text: 'Video 108 giây giải thích bài nghiên cứu. Theo tác giả chỉ đưa link, rồi sửa nhẹ câu chữ.', by: '@daigakuyounoaka', cols: 1, frames: [{ mp4: 'https://video.twimg.com/amplify_video/2131787013456347136/vid/avc1/1280x720/OoY1zaggFSNyd5oM.mp4', at: 0.25 }, { mp4: 'https://video.twimg.com/amplify_video/2131787013456347136/vid/avc1/1280x720/OoY1zaggFSNyd5oM.mp4', at: 0.7 }] },
      { title: 'Sách tranh học tiếng Anh', text: 'Sách tranh song ngữ cho trẻ, có giọng đọc và trang tương tác. Hình, giọng do công cụ khác.', by: '@LanzhiAI', cols: 1, frames: [{ mp4: 'https://video.twimg.com/amplify_video/2132018169074032640/vid/avc1/1920x1080/zHt2o0DCT55Eekuw.mp4', at: 0.25 }, { mp4: 'https://video.twimg.com/amplify_video/2132018169074032640/vid/avc1/1920x1080/zHt2o0DCT55Eekuw.mp4', at: 0.7 }] },
      { title: 'Quả tim đập, 4 tiếng thổi', text: 'Quả tim đập phát 4 loại tiếng thổi tim khớp nhịp tim, giúp người học tim mạch dễ hình dung.', by: '@Chiragrx07', cols: 1, frames: [{ mp4: 'https://video.twimg.com/amplify_video/2132119964358443008/vid/avc1/1600x1040/K0hIaQhTIQbUfLh6.mp4', at: 0.25 }, { mp4: 'https://video.twimg.com/amplify_video/2132119964358443008/vid/avc1/1600x1040/K0hIaQhTIQbUfLh6.mp4', at: 0.7 }] },
    ],
    comments: [
      `1️⃣ Thử bài giảng có hình động từ một câu
"Làm video 3 phút giải thích [chủ đề] cho [học viên là ai, trình độ gì], có hình động minh hoạ từng bước. Mỗi ý một cảnh, chữ tiếng Việt có dấu, to đọc được trên điện thoại. Chỗ nào bạn không chắc về kiến thức thì ghi rõ, đừng bịa."

Bản gốc của @omarsar0: https://x.com/omarsar0/status/2131836634903801925
Bài đăng chỉ nói làm từ một câu yêu cầu, không nói thử bao nhiêu lần.`,
      `2️⃣ Thử biến một tài liệu thành video giải thích
"Đọc tài liệu này: [dán link hoặc nội dung]. Làm video 90 giây giải thích cho người không chuyên: vấn đề là gì, cách làm ra sao, kết quả chính. Không thêm số liệu không có trong tài liệu."

Bản gốc của @daigakuyounoaka: https://x.com/daigakuyounoaka/status/2131787646703948251
Chuyện chỉ đưa link rồi sửa nhẹ là lời tác giả, mình không kiểm chứng được.`,
      `3️⃣ Thử làm truyện ngắn cho lớp học
"Viết truyện 12 cảnh cho trẻ [tuổi] học tiếng Anh, dùng các từ [danh sách từ]. Mỗi cảnh có câu tiếng Anh ngắn, nghĩa tiếng Việt và mô tả hình minh hoạ. Cuối truyện có 5 câu hỏi kiểm tra."

Bản gốc của @LanzhiAI: https://x.com/LanzhiAI/status/2132019442691277103
Theo tác giả, hình minh hoạ và giọng đọc do công cụ khác làm, không phải Astra. Phần Astra là viết truyện, giảng và soát lại.`,
      `4️⃣ Thử mô phỏng cho bài giảng khó hình dung
"Làm một trang web tương tác minh hoạ [hiện tượng cần dạy], có nút bật tắt từng phần và âm thanh khớp với hình. Chú thích tiếng Việt cho từng phần."

Bản gốc của @Chiragrx07: https://x.com/Chiragrx07/status/2132120221356020110
Bài đăng nói rất ít về cách làm. Nội dung y khoa thì phải có người đúng chuyên môn kiểm tra trước khi dạy.`,
      `⚠️ Mấy điều nên nhớ: câu lệnh ở trên là mình viết lại để làm thử, không phải câu gốc của tác giả. Thứ họ khoe thường là bản đẹp nhất sau nhiều lần thử. Làm bài giảng thật thì tự kiểm tra kiến thức trước khi cho học viên xem, AI giải thích rất tự tin ngay cả khi sai.`,
      `👉 Muốn dùng Astra 6.3 mà ngại tự đăng ký thì bên mình có gói theo tháng. Đây là dịch vụ của mình, link: https://oder.vn/?utm_source=facebook&utm_medium=comment&utm_campaign=astra63

Hoặc nhắn Zalo 0834 869 558 để hỏi trước.`,
    ],
  },
  {
    kind: 'repo',
    slug: 'repo-nocodb-bang-tinh-thanh-ung-dung',
    time: '18:30',
    note: 'Đăng kèm cả bộ ảnh chụp trang repo. Mình chưa tự cài. Số sao lấy từ chính README ("65k stars"), Đức kiểm tra lại trên GitHub, caption để "hơn 60.000". Mình chưa xác nhận được giấy phép (file LICENSE đọc không được), nên caption và comment không nêu, Đức xem trang repo trước khi đăng.',
    captures: ['https://github.com/nocodb/nocodb'],
    caption: `📊 Cả shop đang quản lý đơn, khách, kho bằng một file Google Sheet ngày càng nặng, ai sửa nhầm cũng không biết? Có phần mềm mã nguồn mở biến bảng tính thành ứng dụng nội bộ.

Tên nó là NocoDB, hơn 60.000 sao trên GitHub. Theo README, cùng một bảng dữ liệu bạn xem được nhiều kiểu:
🗂 Dạng bảng như Excel
📋 Bảng kéo thả kiểu kanban cho đơn đang xử lý
📅 Lịch cho ngày giao hàng, hạn thanh toán
📝 Biểu mẫu để nhân viên nhập đơn, không đụng vào dữ liệu gốc
📈 Dashboard có biểu đồ lấy trực tiếp từ dữ liệu

README còn nói nó nối được vào cơ sở dữ liệu PostgreSQL, MySQL bạn đang có và có phân quyền người xem, người sửa. Có bản chạy thử trên đám mây của họ, hoặc cài lên server riêng.

Mình thấy hợp với shop đã có vài nhân viên cùng sửa một file và bắt đầu sợ sai số. Shop một mình thì Google Sheet vẫn đủ.

Bạn đang quản lý đơn bằng gì, Sheet, Excel hay phần mềm? 👇`,
    page: {
      caption: `🧮 Có một dấu hiệu cho thấy file Google Sheet của shop đã quá tải: bạn không dám cho nhân viên mới sửa vì sợ họ xoá nhầm một công thức.

NocoDB là phần mềm mã nguồn mở xử lý đúng chỗ đó. Cùng một bảng dữ liệu, bạn xem được dạng bảng, kanban, lịch, biểu mẫu và dashboard, mỗi người một quyền xem hoặc sửa.

Có bản dùng thử trên đám mây của họ, hoặc cài lên server riêng nếu bạn có người lo kỹ thuật. Link và lưu ý cài đặt ở comment đầu tiên 👇

Shop bạn hiện có mấy người cùng sửa một file?`,
      comment: `🔗 Trang chính chủ: https://github.com/nocodb/nocodb
Dùng thử không cần cài: https://www.nocodb.com

⚠️ Lưu ý: cài lên server riêng cần biết dùng Docker và phải tự lo sao lưu. Chưa có người kỹ thuật thì dùng bản đám mây trước. Đọc kỹ giấy phép và điều khoản trước khi dùng cho dữ liệu của khách.`,
    },
    threads: {
      text: `Google Sheet cứu shop lúc đầu, rồi thành cái gì cũng nhét vào đó: đơn, khách, kho, công nợ. Đến khi 3 người cùng sửa một file thì bắt đầu sợ.

Có một phần mềm mã nguồn mở tên NocoDB, biến bảng dữ liệu thành bảng, kanban, lịch, biểu mẫu và dashboard, có phân quyền ai xem ai sửa. Mình chưa tự cài, chỉ đọc README.

Shop bạn có mấy người cùng sửa một file?`,
      reply: `Trang chính chủ: https://github.com/nocodb/nocodb?utm_source=threads
Lưu ý: tự cài lên server cần biết Docker và tự sao lưu. Chưa có người kỹ thuật thì thử bản đám mây trước, và đọc giấy phép trước khi dùng cho dữ liệu khách.`,
    },
    label: 'PHẦN MỀM MIỄN PHÍ',
    cards: [
      ['NocoDB', 'Biến bảng dữ liệu thành ứng dụng nội bộ: một bảng, xem được dạng lưới, kanban, lịch, biểu mẫu, dashboard.', 'Hơn 60.000 sao GitHub', 'github.com/nocodb/nocodb'],
    ],
    comments: [
      `🔗 Trang chính chủ: https://github.com/nocodb/nocodb
Dùng thử không cần cài: https://www.nocodb.com`,
      `⚠️ Lưu ý khi cài:
- Cài lên server riêng cần biết Docker, README có một lệnh cài cho máy Linux. Chưa có người kỹ thuật thì dùng bản đám mây của họ trước.
- Tự cài thì tự lo sao lưu dữ liệu.
- Mình chưa tự cài, chỉ đọc README. Đọc kỹ giấy phép và điều khoản trước khi dùng cho dữ liệu của khách.`,
      `💡 Không biết cài từ GitHub thì dán câu này cho Claude hoặc ChatGPT:
"Tôi không biết code, dùng [Windows 11 / macOS / một VPS Linux]. Hướng dẫn tôi cài NocoDB theo link này: [dán link]. Chỉ từng bước một, đợi tôi báo xong mới sang bước tiếp theo, và nhắc tôi sao lưu dữ liệu."`,
      `Anh em đang quản lý đơn hàng bằng gì? Comment, mình xem file của bạn nên giữ ở Sheet hay chuyển sang công cụ khác 👇

👉 Mình viết thêm về tự động hoá cho chủ shop ở đây: https://nguyentheduc.com/${utm}`,
    ],
  },
  {
    kind: 'story',
    slug: 'bang-theo-doi-san-pham-moi-doi-thu',
    time: '21:00',
    note: 'Đăng kèm 1 ảnh. Chỉ dùng dữ kiện trong projects.json và bài blog "theo-doi-doi-thu-tiktok-shop". Không có số liệu kết quả vì nguồn không nêu.',
    threads: {
      text: `Một khách bán trên TikTok Shop mỗi sáng cho người mở khoảng 10 shop đối thủ ra xem hôm qua họ lên món gì. Mất công, lại hay sót vì ai cũng đăng lúc khác nhau.

Mình làm lại: gọi API lấy sản phẩm của từng shop, chỉ giữ món mới rồi ghi vào Google Sheet, có tên, giá, lượt bán, link video.

Chỗ mình thấy khó nhất là định nghĩa "mới". Bạn đang theo dõi đối thủ bằng cách nào?`,
      reply: `Mình viết kỹ cách làm và chỗ dễ vướng ở đây: https://nguyentheduc.com/posts/theo-doi-doi-thu-tiktok-shop/?utm_source=threads&utm_medium=comment&utm_campaign=daily

Nguồn dữ liệu có thể đổi cấu trúc, nên bảng kiểu này cần bảo trì.`,
    },
    caption: `Mỗi sáng cho một người ngồi mở 10 shop đối thủ ra xem hôm qua họ lên món gì? Mình làm lại việc đó trong một file Google Sheet.

Một khách của mình bán trên TikTok Shop. Mỗi sáng có người trong team mở khoảng 10 shop đối thủ, cuộn danh sách sản phẩm tìm món mới. Xem tay vừa mất công vừa sót, vì shop nào cũng đăng một giờ khác. Lúc bận thì việc này bị bỏ đầu tiên, vì không ai giục.

Tháng 3/2026 mình làm lại. Mình giữ danh sách 10 shop trong một sheet, gọi API cào dữ liệu lấy sản phẩm của từng shop, rồi chỉ giữ món mới theo thời gian tạo. Mỗi món ghi vào Google Sheet: tên, giá, lượt bán, link video.

Khách mở Sheet là thấy ngay danh sách đáng xem, không phải lội qua hàng trăm món cũ.

Cái khó nhất không phải là cào. Là chữ "mới": phải ghi lại lần chạy trước, không thì món sẽ bị ghi trùng hoặc bị bỏ sót. Mình cũng nói với khách từ đầu rằng bên kia đổi cấu trúc là luồng có thể lỗi.

Mình đã làm hơn 80 dự án tự động hoá, và thấy nhiều việc "xem đối thủ" đều chết vì không ai nhớ hôm qua họ có gì.

Bạn đang theo dõi đối thủ bằng cách nào, xem tay hay có công cụ? Kể mình nghe 👇`,
    card: {
      kicker: 'CHUYỆN THẬT TỪ MỘT DỰ ÁN',
      title: 'Xem 10 shop đối thủ mỗi sáng',
      rows: [['Trước', 'Xem tay', 'mở từng shop, cuộn tìm món mới'], ['Sau', 'Google Sheet', 'chỉ còn món mới, có giá, lượt bán']],
      foot: 'TikTok Shop · khoảng 10 shop đối thủ · làm từ tháng 3/2026',
    },
    comments: [
      `🔧 Ai tò mò cách làm: danh sách shop nằm trong một sheet, mỗi shop gọi một API cào dữ liệu, mình lọc theo thời gian tạo để chỉ giữ món mới, rồi ghi tên, giá, lượt bán, link video vào Google Sheet.`,
      `⚠️ Chỗ dễ hỏng: "mới" phải có mốc rõ, nên mình luôn kiểm tra món đã có trong Sheet chưa trước khi thêm dòng. Lượt bán đổi theo ngày, ghi một lần chỉ biết lúc khởi đầu. Nguồn dữ liệu đổi cấu trúc thì luồng có thể lỗi, mình coi đó là chi phí bảo trì thật.`,
      `👉 Mình viết kỹ dự án này ở đây: https://nguyentheduc.com/posts/theo-doi-doi-thu-tiktok-shop/${utm}

Muốn mình xem giúp việc nào trong công ty bạn tự động được thì nhắn Zalo 0834 869 558, buổi khám đầu miễn phí.`,
    ],
  },
];
