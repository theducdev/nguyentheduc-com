// Five Facebook posts for 2026-12-22. `cards` become 1080x1080 images, `comments` are pasted by the author under the post in order.
const utm = '?utm_source=facebook&utm_medium=comment&utm_campaign=daily';

const livePrompts = [
  ['Gom hết thông tin thật trước', `"Tôi sắp livestream bán [sản phẩm]. Đây là thông tin thật: giá [giá], chất liệu [chất liệu], các size/màu [liệt kê], chính sách đổi trả [chính sách], quà tặng [quà]. CHỈ dùng thông tin này. Chỗ nào còn thiếu thì hỏi tôi, không được tự điền."`],
  ['Chia khung 60 phút', `"Chia buổi live [60] phút thành các đoạn: chào và giữ người xem, giới thiệu từng món, chốt giá, trả lời bình luận, nhắc lại ưu đãi. Mỗi đoạn ghi số phút và 2 câu mở đầu để tôi nói được ngay."`],
  ['Soạn câu trả lời bình luận', `"Viết sẵn câu trả lời ngắn cho 10 câu khách hay hỏi khi live: còn size không, ship bao lâu, có đổi trả không, giá có giảm thêm không, hàng có giống hình không. Chỉ dựa vào thông tin tôi đã đưa. Giọng thân thiện, mỗi câu dưới 25 chữ."`],
  ['Bắt nó soi lời hứa quá đà', `"Đọc lại toàn bộ kịch bản. Gạch ra mọi câu có thể bị hiểu là hứa quá: 'chắc chắn khỏi', 'rẻ nhất thị trường', 'chính hãng 100%'... Với mỗi câu, viết bản nói an toàn hơn mà vẫn bán được."`],
  ['Tổng kết sau buổi live', `"Đây là bình luận và câu hỏi khách để lại sau buổi live: [dán nội dung, đã xoá tên và số điện thoại]. Gom thành 5 câu hỏi lặp lại nhiều nhất, kèm câu trả lời gợi ý, và 3 điều tôi nên nói sớm hơn ở buổi live sau."`],
];

export default [
  {
    kind: 'prompt',
    slug: 'kich-ban-livestream-ban-hang',
    time: '08:00',
    note: 'Đăng kèm cả bộ ảnh. Câu lệnh đầy đủ có trong comment để người đọc copy được.',
    caption: `🎥 Đừng bảo AI "viết kịch bản livestream cho tôi". Nó sẽ hứa giảm giá, hứa chính hãng, hứa mấy thứ bạn chưa từng định hứa. Lên sóng nói theo là khổ.

Đây là 5 CÂU LỆNH để có kịch bản live dùng được, từ chia khung 60 phút đến soi câu hứa quá đà 👇`,
    page: {
      caption: `🎥 Kịch bản livestream do AI viết thường hỏng ở một chỗ: nó tự bịa giá, quà tặng và chính sách đổi trả.

Cách tránh: đưa cho nó thông tin thật trước, bắt nó hỏi lại khi thiếu, rồi mới chia khung giờ. Cuối cùng nhờ nó soi những câu hứa quá đà.

5 câu lệnh nằm trong ảnh. Bản chữ để copy mình dán ở comment đầu tiên 👇

⚠️ Khi dán bình luận của khách để phân tích, nhớ xoá tên và số điện thoại.

Buổi live gần nhất của bạn, đoạn nào nói vấp nhất?`,
      comment: `${livePrompts.map(([title, text], i) => `${i + 1}. ${title}\n${text}`).join('\n\n')}

Chỗ trong [ngoặc vuông] thì thay bằng thông tin của shop bạn.

👉 Shop bán trên Shopee và TikTok Shop thì xem Soi Shop, extension Chrome mình làm để đồng bộ báo cáo: https://soishop.vn/vi/?utm_source=fanpage&utm_medium=comment&utm_campaign=daily`,
    },
    label: 'CÂU LỆNH LIVESTREAM',
    cards: livePrompts,
    comments: [
      livePrompts.map(([title, text], i) => `${i + 1}. ${title}\n${text}`).join('\n\n') + '\n\nChỗ trong [ngoặc vuông] thì thay bằng thông tin của shop bạn.',
      `👉 Trước khi dán bình luận của khách vào AI, nhớ xoá tên và số điện thoại.

Shop bán trên Shopee và TikTok Shop thì xem Soi Shop, extension Chrome mình làm để đồng bộ báo cáo, dùng thử 3 ngày: https://soishop.vn/vi/${utm}`,
    ],
  },
  {
    kind: 'news',
    slug: 'xac-thuc-danh-tinh-tu-1-1-2027',
    time: '11:30',
    note: 'Đăng kèm 1 ảnh. Chưa mở được bài gốc (báo Việt Nam chặn), mình dựa vào các tờ báo và trang pháp luật qua tìm kiếm, Đức bấm link đọc lại trước khi đăng, nhất là ngày 1/1/2027 và 30/6/2027. Bài ngày 17/12 nói về mục tiêu của đề án, bài này nói về mốc trong Nghị định 248, đừng nhầm hai chuyện. Không rõ ngày đăng của từng bài báo, nên mình ghi "tháng 12".',
    caption: `🚨 Còn khoảng 10 ngày nữa là sang 1/1/2027, mốc sàn phải xác thực điện tử danh tính người bán và người livestream.

Mấy điều các báo và trang pháp luật đưa trong tháng 12:
👉 Từ 1/1/2027, đơn vị chủ quản nền tảng phải xác thực điện tử danh tính người bán và người livestream bán hàng (Luật Thương mại điện tử 2025, Nghị định 248/2026/NĐ-CP).
👉 Người bán phải cung cấp thông tin để sàn xác thực, có VNeID hỗ trợ.
👉 Nền tảng đang chạy theo quy định cũ có thời gian chuyển tiếp đến 30/6/2027.
👉 Trước khi lên sóng, người bán phải đưa người livestream giấy tờ chứng minh chất lượng hàng hoá.

Đừng hiểu nhầm: mốc 30/6/2027 là thời gian chuyển tiếp cho NỀN TẢNG, không phải cho bạn thoải mái đến hè. Sàn có thể hỏi giấy tờ sớm hơn.

Nếu là shop của mình, tuần này mình làm 3 việc:
1. Kiểm tra gian hàng đang đứng tên đúng người thật điều hành.
2. Cài sẵn VNeID, để giấy tờ chủ shop gọn một chỗ.
3. Với shop có người livestream thuê ngoài: gom sẵn giấy tờ chất lượng của từng mặt hàng.

Gian hàng của bạn đang đứng tên ai? 👇`,
    card: {
      kicker: 'NGHỊ ĐỊNH 248/2026/NĐ-CP',
      title: 'Sàn phải xác thực danh tính người bán',
      rows: [['Bắt đầu từ', '1/1/2027', 'sàn xác thực người bán, người livestream'], ['Chuyển tiếp đến', '30/6/2027', 'cho nền tảng đang chạy theo quy định cũ']],
      foot: 'Theo các báo và trang pháp luật, tháng 12/2026',
    },
    comments: [
      `📌 Nguồn mình đọc (qua kết quả tìm kiếm, chưa mở được toàn bộ bài):
- VTV: https://vtv.vn/ban-hang-da-kenh-gan-voi-nghia-vu-thue-100261208152102306.htm
- Thư Viện Pháp Luật: https://thuvienphapluat.vn/phap-luat/ho-tro-phap-luat/tu-01012027-san-thuong-mai-dien-tu-phai-xac-thuc-danh-tinh-nguoi-ban-nguoi-livestream-ban-hang-dung-278534.html
- Làng nghề Việt: https://langngheviet.com.vn/tu-112027-nguoi-ban-hang-truc-tuyen-phai-dinh-danh-qua-vneid-38625.html
- An ninh Thủ đô: https://anninhthudo.vn/tu-nam-2027-thuc-hien-xac-thuc-dien-tu-danh-tinh-nguoi-ban-nguoi-livestream-ban-hang-post676462.antd`,
      `⚠️ Mấy điểm dễ hiểu nhầm:
- Đây là nghĩa vụ của nền tảng phải xác thực. Mình chưa đọc được văn bản gốc nên chưa biết sàn nào yêu cầu giấy tờ gì, lúc nào.
- Quy định dùng tài khoản chính chủ để kinh doanh online đã có từ 1/7/2026 theo các báo.
- 3 việc mình nêu là cách chuẩn bị của mình, không phải danh sách bắt buộc.`,
      `👉 Shop nào đang tự đối soát đơn Shopee, TikTok Shop thì xem Soi Shop mình làm, extension Chrome đồng bộ báo cáo ngay trên máy bạn, dùng thử 3 ngày: https://soishop.vn/vi/${utm}`,
    ],
  },
  {
    kind: 'astra',
    slug: 'astra-63-trang-ban-hang-va-slide',
    time: '15:00',
    note: 'Bài dẫn về oder.vn, link chỉ nằm ở comment cuối. Đăng kèm cả 4 ảnh showcase. Mình không xem được video nên khung hình lấy theo vị trí, Đức xem ảnh trước khi đăng, khung nào xấu thì bỏ.',
    caption: `😱 Một câu lệnh cho AI, ra luôn trang bán hàng cho tiệm hoa. Hai bên cùng một câu lệnh, một bên là Astra 6.3, một bên là Claude Fable 5.2, đặt cạnh nhau cho bạn tự so.

Astra 6.3 mới ra ngày 11/12. Trên mạng có kho gần 2.900 sản phẩm người ta làm bằng bản này, hôm nay mình chọn 4 cái cho dân bán hàng và dân văn phòng, cùng một chủ đề: trang bán hàng và slide thuyết trình 👇

1️⃣ Trang bán hàng cho tiệm hoa, so với Fable 5.2
2️⃣ Trang bán sản phẩm làm lại cho đẹp hơn, theo tác giả khách khen đẹp hơn trước
3️⃣ Dán một đoạn chữ về mô hình kinh doanh, ra bộ slide HTML
4️⃣ Bộ slide mô hình kinh doanh dựng từ hình vẽ của PowerPoint, chỉnh màu được

Số 4 mình thấy hợp nhất với dân văn phòng: slide không phải ảnh nên sửa được.

Nếu có nó trong tay, anh em làm trang hay slide nào đầu tiên? Câu lệnh để làm thử mình để ở comment 👇`,
    shots: [
      { title: 'Trang bán hàng cho tiệm hoa', text: 'Cùng một câu lệnh, Astra và Fable 5.2 mỗi bên dựng một trang. Đặt cạnh nhau để so.', by: '@halukik_0520', cols: 2, frames: [{ mp4: 'https://video.twimg.com/ext_tw_video/2131628071568707584/pu/vid/avc1/720x822/gDmjK3O3lgvgCg2z.mp4?tag=12', at: 0.2 }, { mp4: 'https://video.twimg.com/ext_tw_video/2131628071568707584/pu/vid/avc1/720x822/gDmjK3O3lgvgCg2z.mp4?tag=12', at: 0.7 }] },
      { title: 'Trang bán hàng làm lại cho đẹp', text: 'Video 76 giây về trang bán sản phẩm làm lại. Theo tác giả, khách khen đẹp hơn trước.', by: '@duange6099', cols: 1, frames: [{ mp4: 'https://video.twimg.com/amplify_video/2131934047987535872/vid/avc1/1920x1080/Y5I2wwTGiWhVXZRc.mp4', at: 0.25 }, { mp4: 'https://video.twimg.com/amplify_video/2131934047987535872/vid/avc1/1920x1080/Y5I2wwTGiWhVXZRc.mp4', at: 0.75 }] },
      { title: 'Đoạn chữ thành slide HTML', text: 'Dán một đoạn chữ về mô hình kinh doanh, ra slide HTML có biểu tượng và hình minh hoạ.', by: '@yamachan_ai_log', cols: 1, frames: [{ mp4: 'https://video.twimg.com/amplify_video/2131730627049435136/vid/avc1/3020x1698/OUdhZJt_PLlIInum.mp4', at: 0.25 }, { mp4: 'https://video.twimg.com/amplify_video/2131730627049435136/vid/avc1/3020x1698/OUdhZJt_PLlIInum.mp4', at: 0.75 }] },
      { title: 'Slide PowerPoint sửa được', text: 'Hình và biểu tượng dựng bằng hình vẽ gốc của PowerPoint, không phải ảnh, nên chỉnh màu được.', by: '@yamachan_ai_log', cols: 1, frames: [{ mp4: 'https://video.twimg.com/amplify_video/2131920822751432704/vid/avc1/3020x1754/Rc_MakNhZfWjzIbh.mp4', at: 0.25 }, { mp4: 'https://video.twimg.com/amplify_video/2131920822751432704/vid/avc1/3020x1754/Rc_MakNhZfWjzIbh.mp4', at: 0.75 }] },
    ],
    comments: [
      `1️⃣ Thử làm trang bán hàng cho shop của bạn
"Làm một trang bán hàng một trang dài cho [tiệm hoa / shop của tôi] ở [thành phố]. Có: ảnh bìa, 3 sản phẩm bán chạy kèm giá [giá], vài lời khách khen, cách đặt hàng qua Zalo [số Zalo], chính sách giao hàng. Chỉ dùng thông tin tôi đưa, chỗ nào thiếu thì hỏi tôi. Phải xem đẹp trên điện thoại."

Bản gốc của @halukik_0520 (tác giả viết bằng tiếng Nhật, câu lệnh trên là mình viết lại): https://x.com/halukik_0520/status/2131628132365148615`,
      `2️⃣ Thử làm lại trang bán hàng đang có
"Đây là trang bán hàng của tôi: [dán link hoặc ảnh chụp]. Làm lại cho gọn và đẹp hơn trên điện thoại. Giữ nguyên giá, tên sản phẩm và chính sách. Cho tôi xem bản mới cạnh bản cũ, nói rõ đã đổi những gì."

Bản gốc của @duange6099: https://x.com/duange6099/status/2131934507024695421
Lời khen của khách là theo lời tác giả, mình không kiểm chứng được.`,
      `3️⃣ Thử biến một đoạn chữ thành slide
"Đây là đoạn mô tả cách shop tôi kiếm tiền: [dán nội dung]. Làm bộ slide HTML 8 trang giải thích cho người mới. Mỗi trang một ý, có biểu tượng đơn giản. Chỉ dùng số liệu có trong đoạn chữ, không tự thêm."

Bản gốc của @yamachan_ai_log (tiếng Nhật): https://x.com/yamachan_ai_log/status/2131730963973783556`,
      `4️⃣ Thử làm slide PowerPoint sửa được
"Từ nội dung này [dán nội dung], làm bộ slide PowerPoint 8 trang. Hình minh hoạ và biểu tượng dựng bằng hình vẽ có sẵn của PowerPoint chứ không chèn ảnh, để tôi chỉnh màu và chữ được."

Bản gốc của @yamachan_ai_log: https://x.com/yamachan_ai_log/status/2131921918324592919
Tác giả nói việc chỉnh tiếp họ giao cho Copilot, đó là lời của họ.`,
      `⚠️ Mấy điều nên nhớ: câu lệnh ở trên là mình viết lại để làm thử, không phải câu gốc của tác giả. Kết quả họ khoe thường là bản đẹp nhất trong nhiều lần thử. Làm thử xong, đọc lại giá, tên sản phẩm và chính sách từng chữ trước khi đăng ra ngoài.`,
      `👉 Muốn dùng Astra 6.3 mà ngại tự đăng ký thì bên mình có gói theo tháng. Đây là dịch vụ của mình, link: https://oder.vn/?utm_source=facebook&utm_medium=comment&utm_campaign=astra63

Hoặc nhắn Zalo 0834 869 558 để hỏi trước.`,
    ],
  },
  {
    kind: 'repo',
    slug: 'repo-actual-budget-tach-tien-shop',
    time: '18:30',
    note: 'Đăng kèm cả bộ ảnh. Link để ở comment. Số sao "gần 30.000" là mình lấy từ vài trang thống kê (Star History, OpenAlternative), không mở được GitHub trực tiếp, Đức nhìn lại số sao trên trang repo trước khi đăng. Mình chưa tự cài, chưa kiểm tra tiếng Việt và đồng VND.',
    captures: ['https://github.com/actualbudget/actual', 'https://actualbudget.org'],
    caption: `💸 Chủ shop nhỏ hay dính chung một bệnh: tiền shop, tiền nhà và tiền tiêu vặt nằm lẫn trong một tài khoản. Cuối tháng không biết lãi hay lỗ.

Có một phần mềm miễn phí, mã nguồn mở tên Actual Budget, lập ngân sách theo kiểu "phong bì": chia tiền vào từng phong bì trước khi tiêu. Trên GitHub gần 30.000 sao.

Theo trang chính chủ:
✅ 100% miễn phí, mã nguồn mở
💻 Có bản tải về cho Windows, Mac, Linux, chạy ngay trên máy
🔄 Thay đổi đồng bộ được giữa các thiết bị
☁️ Muốn chạy trên mạng thì thuê hosting từ khoảng 2 đô một tháng, hoặc tự dựng bằng Docker

Cái mình thấy hay: dữ liệu nằm trên máy mình trước, không phải gửi lên app lạ. Nhưng mình chưa tự cài, chưa kiểm tra tiếng Việt hay đồng VND ra sao, nên thử với vài khoản trước.

Bạn đang tách tiền shop và tiền nhà bằng cách nào? 👇

Link và lưu ý mình để ở comment.`,
    page: {
      caption: `💸 Tiền shop, tiền nhà, tiền tiêu vặt nằm chung một tài khoản thì cuối tháng rất khó biết mình lãi hay lỗ.

Actual Budget là phần mềm lập ngân sách miễn phí, mã nguồn mở, làm theo kiểu "phong bì": chia tiền vào từng khoản trước khi tiêu.
💻 Có bản cài cho Windows, Mac, Linux
🔄 Đồng bộ giữa các thiết bị
☁️ Chạy trên mạng thì thuê hosting từ khoảng 2 đô một tháng, hoặc tự dựng bằng Docker

⚠️ Đọc trước khi cài: hỏi người rành máy nếu muốn tự dựng bằng Docker, và thử với vài khoản trước vì tiếng Việt và đồng VND chưa được kiểm tra.

Bạn đang tách tiền shop và tiền nhà thế nào? 👇`,
      comment: `🔗 Link dự án: https://github.com/actualbudget/actual
Trang chính, có hướng dẫn và bản tải: https://actualbudget.org
Hướng dẫn cho người mới bắt đầu: https://actualbudget.org/docs/getting-started/starting-fresh`,
    },
    threads: {
      text: `Tiền shop với tiền nhà nằm chung một tài khoản thì cuối tháng khó biết mình lãi hay lỗ.

Có một phần mềm miễn phí, mã nguồn mở tên Actual Budget: chia tiền vào từng "phong bì" trước khi tiêu. Có bản cài cho Windows, Mac, Linux.

Bạn đang tách tiền shop và tiền nhà bằng cách nào?`,
      reply: `Link dự án: https://github.com/actualbudget/actual

Lưu ý: thuê hosting từ khoảng 2 đô một tháng hoặc tự dựng bằng Docker nếu muốn dùng trên mạng. Tiếng Việt và đồng VND mình chưa kiểm tra, nên thử với vài khoản trước.`,
    },
    label: 'PHẦN MỀM MIỄN PHÍ',
    cards: [
      ['Actual Budget', 'Phần mềm lập ngân sách cá nhân và hộ kinh doanh nhỏ, miễn phí, mã nguồn mở. Dữ liệu ưu tiên lưu trên máy bạn.', 'Gần 30.000 sao GitHub', 'github.com/actualbudget/actual'],
      ['Chia tiền kiểu phong bì', 'Chia tiền vào từng khoản như tiền hàng, tiền ship, tiền nhà trước khi tiêu. Hết phong bì nào thì thấy ngay.', 'Có hướng dẫn cho người mới', 'actualbudget.org/docs'],
      ['Cài thế nào, tốn gì?', 'Tải bản Windows, Mac, Linux về máy. Chạy trên mạng thì thuê hosting từ khoảng 2 đô một tháng, hoặc tự dựng bằng Docker.', 'Giấy phép MIT', 'actualbudget.org/download'],
    ],
    comments: [
      `🔗 Link dự án: https://github.com/actualbudget/actual
Trang chính, có bản tải về: https://actualbudget.org
Hướng dẫn bắt đầu: https://actualbudget.org/docs/getting-started/starting-fresh`,
      `⚠️ Đọc trước khi cài:
- Mình chưa tự cài, mọi điều trong bài là từ README và trang chính chủ.
- Mình chưa kiểm tra tiếng Việt hay đồng VND, thử với vài khoản trước.
- Bản chạy trên mạng (hosting hoặc Docker) cần người rành máy hơn. Người không rành thì dùng bản tải về chạy trên máy.
- Dữ liệu tiền bạc thì nhớ sao lưu thường xuyên.`,
      `💡 Không biết cài thì dán câu này cho Claude hoặc ChatGPT:
"Tôi không biết code, dùng [Windows 11 / macOS]. Hướng dẫn tôi cài bản tải về của Actual Budget từ trang actualbudget.org, chỉ từng bước một, đợi tôi báo xong mới sang bước tiếp theo."`,
      `Anh em muốn mình tìm repo cho việc gì tiếp theo? Comment việc đang làm tay, mình đi lục GitHub giúp 👇

👉 Còn đây là những thứ mình tự làm: https://nguyentheduc.com/projects/${utm}`,
    ],
  },
  {
    kind: 'story',
    slug: 'bao-diem-danh-hoc-phi-phu-huynh',
    time: '21:00',
    note: 'Đăng kèm 1 ảnh. Chỉ dựa vào mô tả trong projects.json, mình không thêm số liệu hay kết quả. Nếu muốn kể thêm chi tiết thì Đức tự bổ sung.',
    caption: `Cuối tháng, cô giáo ngồi nhắn từng phụ huynh: con đi học mấy buổi, còn thiếu học phí không. Lớp 30 em là 30 tin.

Một lớp học nhờ mình làm khác đi. Điểm danh và học phí đã nằm sẵn trong Google Sheet. Mình cài lại một workflow có sẵn: nó đọc dữ liệu lớp từ Sheet, lọc theo từng học viên, soạn tin rồi gửi cho phụ huynh.

Phần mình thấy đáng làm nhất không phải con bot, mà là hướng dẫn ngắn mình viết kèm, để cô giáo tự vận hành. Làm xong mà khách vẫn phải gọi mình mỗi lần lỗi thì chưa gọi là xong.

Ở chỗ bạn, việc nhắn tin lặp đi lặp lại nào đang ngốn nhiều thời gian nhất? Kể mình nghe, mình nói thẳng là tự động được hay không 👇`,
    card: {
      kicker: 'CHUYỆN THẬT TỪ MỘT DỰ ÁN',
      title: 'Báo điểm danh, nhắc học phí cho phụ huynh',
      rows: [['Trước', 'Nhắn tay', 'từng phụ huynh một'], ['Sau', 'Từ Sheet', 'tự lọc và gửi tin báo']],
      foot: 'Một lớp học, dữ liệu điểm danh và học phí nằm trong Google Sheet',
    },
    threads: {
      text: `Cuối tháng, cô giáo ngồi nhắn từng phụ huynh: con đi học mấy buổi, còn thiếu học phí không.

Mình cài cho một lớp học một workflow đọc điểm danh và học phí từ Google Sheet, lọc theo từng học viên rồi gửi tin báo cho phụ huynh.

Phần mình coi trọng nhất là hướng dẫn để cô tự vận hành.

Việc nhắn lặp đi lặp lại nào đang ngốn thời gian của bạn?`,
      reply: `Mình viết thêm về những dự án tự động hoá mình đã làm ở đây: https://nguyentheduc.com/projects/?utm_source=threads&utm_medium=comment&utm_campaign=daily

Tự động hoá chỉ chạy tốt khi dữ liệu trong Sheet nhập đều và đúng, nên mình luôn dặn khách giữ Sheet gọn.`,
    },
    comments: [
      `🔧 Ai tò mò cách làm: dữ liệu điểm danh và học phí nằm trong Google Sheet, n8n đọc rồi lọc theo từng học viên, soạn nội dung tin báo, rồi gửi cho phụ huynh.`,
      `⚠️ Chỗ dễ hỏng: Sheet nhập thiếu hoặc sai thì tin gửi đi cũng sai. Nếu tự làm, anh em nên cho một người xem lại Sheet trước khi bot chạy mỗi kỳ.`,
      `👉 Muốn mình xem giúp việc nào trong lớp học hay công ty bạn tự động được thì nhắn Zalo 0834 869 558, buổi khám đầu miễn phí. Các dự án mình đã làm: https://nguyentheduc.com/projects/${utm}`,
    ],
  },
];
