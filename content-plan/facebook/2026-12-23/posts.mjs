// Five Facebook posts for 2026-12-23. `cards` become 1080x1080 images, `comments` are pasted by the author under the post in order.
const utm = '?utm_source=facebook&utm_medium=comment&utm_campaign=daily';

const quotePrompts = [
  ['Gom giá và điều kiện thật', `"Tôi sắp báo giá cho khách mua sỉ [sản phẩm]. Đây là thông tin thật: giá lẻ [giá], bảng giá theo số lượng [liệt kê], phí ship [phí], thời gian giao [ngày], cách thanh toán [cách]. CHỈ dùng thông tin này. Thiếu gì thì hỏi tôi."`],
  ['Hỏi lại khách trước khi báo', `"Khách nhắn: [dán tin]. Chưa báo giá vội. Liệt kê tối đa 4 điều tôi cần hỏi thêm (số lượng, địa chỉ giao, thời hạn, có xuất hoá đơn không) và viết thành 1 tin nhắn ngắn, giọng thân thiện."`],
  ['Soạn tin báo giá', `"Viết tin báo giá cho khách này dưới 120 chữ. Có: tên hàng, số lượng, đơn giá, tổng tiền, phí ship, ngày giao. Trình bày dạng dòng ngắn để đọc trên điện thoại. Không hứa giảm thêm."`],
  ['Soạn câu trả lời khi khách ép giá', `"Khách nói: 'bên khác rẻ hơn'. Viết 3 cách trả lời khác nhau: giữ giá và nêu điều shop làm tốt hơn, tặng thêm trong phạm vi [quà tôi cho phép], hoặc mời khách mua số lượng lớn hơn. Không chê đối thủ."`],
  ['Bắt nó soi lại con số', `"Đọc lại tin báo giá. Tính lại từng con số từ dữ kiện tôi đưa, chỉ ra chỗ nào lệch hoặc câu nào có thể bị hiểu thành lời hứa. Sửa rồi cho tôi bản cuối."`],
];

export default [
  {
    kind: 'prompt',
    slug: 'bao-gia-khach-mua-si',
    time: '08:00',
    note: 'Đăng kèm cả bộ ảnh. Câu lệnh đầy đủ có trong comment để người đọc copy được.',
    caption: `💸 Nhờ AI "viết báo giá cho khách sỉ" thì nó tự điền giá, tự thêm chiết khấu, tự hứa ngày giao. Gửi đi rồi mới thấy lệch thì mất tiền thật.

Đây là 5 CÂU LỆNH để có tin báo giá đúng số, từ hỏi lại khách đến bắt AI tính lại từng con số 👇`,
    page: {
      caption: `💸 Báo giá do AI viết thường hỏng ở chỗ nó tự bịa: bịa giá, bịa chiết khấu, bịa ngày giao.

Cách đỡ rủi ro: đưa cho nó giá và điều kiện thật trước, bắt nó hỏi lại khách khi thiếu thông tin, rồi cuối cùng bắt nó tính lại từng con số.

5 câu lệnh nằm trong ảnh. Bản chữ để copy mình dán ở comment đầu tiên 👇

⚠️ Con số cuối cùng bạn tự kiểm lại bằng máy tính, vì AI vẫn có thể tính sai.

Khách sỉ của bạn hay hỏi thêm điều gì nhất?`,
      comment: `${quotePrompts.map(([title, text], i) => `${i + 1}. ${title}\n${text}`).join('\n\n')}

Chỗ trong [ngoặc vuông] thì thay bằng thông tin của shop bạn.

👉 Shop bán trên Shopee và TikTok Shop thì xem Soi Shop, extension Chrome mình làm để đồng bộ báo cáo: https://soishop.vn/vi/?utm_source=fanpage&utm_medium=comment&utm_campaign=daily`,
    },
    label: 'CÂU LỆNH BÁO GIÁ KHÁCH SỈ',
    cards: quotePrompts,
    comments: [
      quotePrompts.map(([title, text], i) => `${i + 1}. ${title}\n${text}`).join('\n\n') + '\n\nChỗ trong [ngoặc vuông] thì thay bằng thông tin của shop bạn.',
      `👉 Nhớ tự bấm lại máy tính cho con số cuối trước khi gửi khách. Đừng dán tên, số điện thoại, địa chỉ khách vào AI.

Shop bán trên Shopee và TikTok Shop thì xem Soi Shop, extension Chrome mình làm để đồng bộ báo cáo, dùng thử 3 ngày: https://soishop.vn/vi/${utm}`,
    ],
  },
  {
    kind: 'news',
    slug: 'hoa-don-ho-kinh-doanh-ban-tren-san',
    time: '11:30',
    note: 'Đăng kèm 1 ảnh. Đây là tin ngày 3/12 (20 ngày trước), không có tin nào đủ chắc trong 7 ngày gần đây. Mình không mở được bài gốc (báo Việt Nam bị chặn trong môi trường này), nên dựa vào kết quả tìm kiếm của Công Thương, Thư Viện Pháp Luật, VOV, VnEconomy. Đức bấm link đọc lại trước khi đăng. Số hiệu văn bản: các nguồn ghi Nghị định 254/2026/NĐ-CP và Thông tư 91/2026/TT-BTC, nhưng có nguồn dẫn số khác, Đức đối chiếu trước khi đăng. Phần Bộ Tài chính sửa đổi mới chỉ là đề xuất.',
    caption: `🚨 Bán trên sàn, sàn đã nộp thuế thay rồi mà bạn VẪN phải lo chuyện hóa đơn. Nhiều chủ shop đang hiểu ngược chỗ này.

Theo các báo và trang pháp luật (bài của Công Thương ngày 3/12/2026):
👉 Hộ kinh doanh doanh thu trên 1 tỷ đồng một năm phải dùng hóa đơn điện tử từ 1/7/2026 (Nghị định 254/2026/NĐ-CP).
👉 Sàn khấu trừ, nộp thuế thay không có nghĩa là hết nghĩa vụ hóa đơn. Hộ vừa được sàn nộp thuế thay, vừa phải tự xuất hóa đơn.
👉 Khi xét ngưỡng 1 tỷ, doanh thu của mọi kênh được cộng lại, kể cả phần sàn đã khấu trừ.
👉 Có hai cách: tự xuất, hoặc ủy nhiệm cho sàn lập hóa đơn thay. Sàn đã xuất theo ủy nhiệm thì không phải lập thêm.
👉 Bản chính thức bỏ cho phép xuất gộp. Dự thảo từng cho, bản chính thức thì không.

Có kiến nghị dùng dữ liệu sàn thay hóa đơn cho đỡ tốn. Bộ Tài chính nói sẽ nghiên cứu, nhưng đó mới là đề xuất, chưa thành quy định.

Nếu là shop của mình, tuần này mình làm 2 việc:
1. Cộng doanh thu mọi kênh trong năm để xem đã gần 1 tỷ chưa.
2. Hỏi kế toán hoặc xem trong Seller Center xem sàn đang xuất hóa đơn thay mình hay chưa.

Shop bạn đang tự xuất hóa đơn hay để sàn xuất? 👇`,
    card: {
      kicker: 'NGHỊ ĐỊNH 254/2026/NĐ-CP',
      title: 'Sàn nộp thuế thay, hóa đơn vẫn là việc của hộ',
      rows: [['Bắt buộc dùng hóa đơn điện tử', '1 TỶ/NĂM', 'doanh thu cộng gộp mọi kênh, từ 1/7/2026'], ['Sàn đã nộp thuế thay', 'VẪN XUẤT', 'tự xuất hoặc ủy nhiệm cho sàn']],
      foot: 'Theo Công Thương và các báo, tháng 12/2026',
    },
    comments: [
      `📌 Nguồn mình đọc (qua kết quả tìm kiếm, chưa mở được toàn bộ bài):
- Công Thương, bài "Gỡ vướng hóa đơn để giảm gánh nặng cho hộ kinh doanh trên sàn thương mại điện tử": https://congthuong.vn/go-vuong-hoa-don-de-giam-ganh-nang-cho-ho-kinh-doanh-tren-san-thuong-mai-dien-tu-483720.html
- Thư Viện Pháp Luật, về việc không được xuất gộp hóa đơn: https://thuvienphapluat.vn/phap-luat-doanh-nghiep/bai-viet/chinh-thuc-ban-hang-tren-san-tmdt-khong-duoc-xuat-gop-hoa-don-theo-nghi-dinh-254-2026-nd-cp-22203.html
- VOV: http://vov.vn/kinh-te/ban-hang-online-san-tmdt-da-nop-thue-thay-nguoi-ban-co-can-xuat-hoa-don-post1317044.vov
- VnEconomy, về cách cộng doanh thu xét ngưỡng: https://vneconomy.vn/san-da-co-du-lieu-nguoi-ban-van-loay-hoay-voi-hoa-don.htm`,
      `⚠️ Mấy điểm dễ hiểu nhầm:
- Mình chưa đọc được văn bản gốc. Số hiệu nghị định và thông tư mình ghi theo các báo, có nguồn dẫn số khác, nên đối chiếu với văn bản chính thức.
- Kiến nghị dùng dữ liệu sàn thay hóa đơn mới là đề xuất, chưa có quy định nào sửa.
- Shop bạn thuộc diện nào, xuất hóa đơn thế nào là chuyện của kế toán hoặc cơ quan thuế quản lý. 2 việc mình nêu chỉ là cách chuẩn bị của mình.`,
      `👉 Shop nào đang tự đối soát đơn Shopee, TikTok Shop thì xem Soi Shop mình làm, extension Chrome đồng bộ báo cáo ngay trên máy bạn, dùng thử 3 ngày: https://soishop.vn/vi/${utm}`,
    ],
  },
  {
    kind: 'astra',
    slug: 'astra-63-ban-ve-ra-nha-3d',
    time: '15:00',
    note: 'Bài dẫn về oder.vn, link chỉ nằm ở comment cuối. Đăng kèm cả 4 ảnh showcase. Mình không xem được video nên khung hình lấy theo vị trí, Đức xem ảnh trước khi đăng, khung nào xấu thì bỏ.',
    caption: `🏠 Đưa 5 tấm bản vẽ nhà gỗ hai tầng cho AI, một câu lệnh, không sửa lần nào, ra luôn căn nhà 3D. Theo lời tác giả, mất 28 phút 51 giây.

Astra 6.3 mới ra ngày 11/12. Trên mạng có kho gần 2.900 sản phẩm người ta làm bằng bản này, hôm nay mình chọn 4 cái cùng một chủ đề: từ bản vẽ và ảnh ra hình 3D 🏗

1️⃣ Nhà gỗ hai tầng dựng từ 5 bản vẽ, theo lời tác giả không sửa lần nào
2️⃣ Đưa địa chỉ, bản quét LiDAR căn phòng và 7 tấm ảnh để tính rèm cần kéo xuống bao nhiêu
3️⃣ Các toà nhà ở Madrid chưa từng xây, dựng từ bản vẽ lịch sử
4️⃣ Nội thất một công trình nổi tiếng, dựng lại từ ảnh và mặt bằng cũ, theo tác giả chỉ dùng hai câu lệnh

Với người làm nhà, bán rèm, bán nội thất, mình thấy số 1 và số 2 gần việc thật nhất. Các bản này chỉ để xem trước, không thay bản vẽ thi công.

Nếu có nó trong tay, bạn muốn xem trước căn nhà hay căn phòng nào đầu tiên? Câu lệnh để làm thử mình để ở comment 👇`,
    shots: [
      { title: 'Nhà gỗ từ 5 bản vẽ', text: 'Đưa 5 bản vẽ nhà gỗ hai tầng. Theo lời tác giả, một lệnh, không sửa, 28 phút 51 giây.', by: '@akionionio', cols: 1, frames: [{ mp4: 'https://video.twimg.com/ext_tw_video/2131694715997409280/pu/vid/avc1/1280x720/Z731hoaxrhN4Tsb5.mp4?tag=12', at: 0.3 }, { mp4: 'https://video.twimg.com/ext_tw_video/2131694715997409280/pu/vid/avc1/1280x720/Z731hoaxrhN4Tsb5.mp4?tag=12', at: 0.75 }] },
      { title: 'Rèm kéo xuống bao nhiêu', text: 'Đưa địa chỉ, bản quét LiDAR căn phòng và 7 tấm ảnh để tính rèm cần hạ bao nhiêu.', by: '@_hansonw', cols: 2, frames: [{ mp4: 'https://video.twimg.com/amplify_video/2131931866307670016/vid/avc1/1200x1200/pRcEIjuuLBteFH7L.mp4', at: 0.25 }, { mp4: 'https://video.twimg.com/amplify_video/2131931866307670016/vid/avc1/1200x1200/pRcEIjuuLBteFH7L.mp4', at: 0.7 }] },
      { title: 'Toà nhà chưa xây ở Madrid', text: 'Phim hai phút dựng các toà nhà chưa từng xây, theo bản vẽ lịch sử, tác giả viết cả nhạc nền.', by: '@Dav_AriC', cols: 1, frames: [{ mp4: 'https://video.twimg.com/amplify_video/2131760584286740480/vid/avc1/1920x1080/mFOWybgTfsrV0lpr.mp4', at: 0.3 }, { mp4: 'https://video.twimg.com/amplify_video/2131760584286740480/vid/avc1/1920x1080/mFOWybgTfsrV0lpr.mp4', at: 0.75 }] },
      { title: 'Nội thất dựng từ ảnh cũ', text: 'Dựng lại nội thất một công trình từ ảnh và mặt bằng lịch sử. Theo tác giả, chỉ hai câu lệnh.', by: '@Kaushalapexa', cols: 1, frames: [{ mp4: 'https://video.twimg.com/amplify_video/2131626569504362496/vid/avc1/1280x720/5jrP772mSvDdkNwz.mp4', at: 0.25 }, { mp4: 'https://video.twimg.com/amplify_video/2131626569504362496/vid/avc1/1280x720/5jrP772mSvDdkNwz.mp4', at: 0.7 }] },
    ],
    comments: [
      `1️⃣ Thử dựng nhà từ nhiều bản vẽ
"Đây là các bản vẽ ngôi nhà [mặt bằng tầng 1, tầng 2, mặt đứng, mặt cắt]. Dựng mô hình 3D xem trước trên trình duyệt, ghi rõ chỗ nào bản vẽ thiếu hoặc mâu thuẫn nhau. Chỗ nào không chắc thì hỏi tôi, không tự đoán."

Bản gốc của @akionionio (tiếng Nhật, câu lệnh trên là mình viết lại): https://x.com/akionionio/status/2131694775640392026
Thời gian và chuyện không sửa lần nào là theo lời tác giả, mình không kiểm chứng được.`,
      `2️⃣ Thử tính rèm, đồ nội thất cho vừa phòng
"Đây là số đo và ảnh căn phòng của tôi: [số đo, ảnh]. Tính giúp rèm cần dài bao nhiêu để kéo xuống đúng chỗ, và nói rõ giả định đã dùng."

Bản gốc của @_hansonw: https://x.com/_hansonw/status/2131932917278654816
Tác giả đưa cả bản quét LiDAR. Người không có thì dùng số đo tay, kết quả sẽ kém chính xác hơn.`,
      `3️⃣ Thử dựng công trình từ bản vẽ cũ
"Đây là bản vẽ của công trình [tên]: [ảnh]. Dựng mô hình 3D và một đoạn phim ngắn đi quanh công trình. Chỉ dùng kích thước có trên bản vẽ."

Bản gốc của @Dav_AriC (tiếng Tây Ban Nha): https://x.com/Dav_AriC/status/2131760690121588854
Tác giả cho biết dựng bằng Blender từ bản vẽ lịch sử và nhạc nền cũng là bản gốc, đó là lời của họ.`,
      `4️⃣ Thử dựng nội thất từ ảnh
"Đây là ảnh và mặt bằng của [phòng / cửa hàng] tôi: [ảnh]. Dựng lại nội thất thành đoạn phim đi dạo trong phòng. Chỗ nào ảnh không thấy thì ghi 'chưa rõ', đừng tự bịa."

Bản gốc của @Kaushalapexa: https://x.com/Kaushalapexa/status/2131626694653911166
Tác giả nói chỉ dùng hai câu lệnh, mình không kiểm chứng được.`,
      `⚠️ Mấy điều nên nhớ: câu lệnh ở trên là mình viết lại để làm thử, không phải câu gốc của tác giả. Kết quả họ khoe thường là bản đẹp nhất trong nhiều lần thử. Hình 3D chỉ để xem trước, kích thước thật vẫn phải đo bằng thước, và bản vẽ thi công phải do người có chuyên môn làm.`,
      `👉 Muốn dùng Astra 6.3 mà ngại tự đăng ký thì bên mình có gói theo tháng. Đây là dịch vụ của mình, link: https://oder.vn/?utm_source=facebook&utm_medium=comment&utm_campaign=astra63

Hoặc nhắn Zalo 0834 869 558 để hỏi trước.`,
    ],
  },
  {
    kind: 'repo',
    slug: 'repo-uptime-kuma-bao-khi-web-sap',
    time: '18:30',
    note: 'Đăng kèm cả bộ ảnh. Link để ở comment. Số sao "hơn 85.000" là số mình tìm được từ Star History tháng 4/2026, không mở được GitHub trực tiếp, Đức nhìn lại số sao trên trang repo trước khi đăng. Mình chưa tự cài. Bản dựng cần Docker hoặc Node.js và một máy chạy liên tục, nói rõ trong comment.',
    captures: ['https://github.com/louislam/uptime-kuma'],
    caption: `🚨 Web bán hàng sập từ sáng, tới trưa khách nhắn mới biết. Nhiều chủ shop biết web sập theo kiểu đó.

Có một phần mềm miễn phí, mã nguồn mở tên Uptime Kuma: cứ vài chục giây nó vào web của bạn kiểm tra một lần, sập là báo ngay vào Telegram, Slack hay email. Trên GitHub hơn 85.000 sao.

Theo README chính chủ:
🌐 Theo dõi web, cổng, ping, DNS, cả máy chạy Docker
🔔 Báo qua Telegram, Slack, email và hơn 90 kênh khác
⏱ Kiểm tra nhanh nhất mỗi 20 giây
📊 Có trang trạng thái để khách xem web đang chạy hay không
🔐 Hết hạn chứng chỉ SSL cũng xem được

Phần mình khoái nhất: có bản demo dùng thử ngay trên web, không cần cài. Nhưng để chạy thật thì cần một máy bật liên tục (README hướng dẫn cài bằng Docker), và mình chưa tự cài.

Web hoặc shop của bạn có lần nào sập mà biết trễ không? 👇

Link và lưu ý mình để ở comment.`,
    page: {
      caption: `🚨 Web bán hàng sập từ sáng mà tới trưa mới biết, thường là khách nhắn mới hay.

Uptime Kuma là phần mềm miễn phí, mã nguồn mở, cứ vài chục giây vào web của bạn kiểm tra một lần, sập là báo vào Telegram, Slack hay email. Theo trang chính chủ:
🌐 Theo dõi web, cổng, ping, DNS
🔔 Báo qua Telegram, Slack, email và hơn 90 kênh khác
📊 Có trang trạng thái để khách xem

⚠️ Đọc trước khi cài: cần một máy bật liên tục và cài bằng Docker hoặc Node.js, hỏi người rành máy nếu bạn không rành. Bản demo trên web dùng thử được mà không cần cài.

Web hoặc shop của bạn có lần nào sập mà biết trễ không? 👇`,
      comment: `🔗 Link dự án: https://github.com/louislam/uptime-kuma
Dùng thử bản demo trên web, dữ liệu xoá sau 10 phút: https://demo.kuma.pet/start-demo`,
    },
    threads: {
      text: `Web bán hàng sập từ sáng, tới trưa khách nhắn mới biết. Bạn đã gặp chưa?

Có một phần mềm miễn phí tên Uptime Kuma: cứ vài chục giây nó vào web kiểm tra một lần, sập là báo ngay vào Telegram hoặc email. Có bản demo dùng thử trên web.

Web hay shop của bạn có lần nào sập mà biết trễ không?`,
      reply: `Link dự án: https://github.com/louislam/uptime-kuma

Lưu ý: muốn chạy thật cần một máy bật liên tục, cài bằng Docker hoặc Node.js. Mình chưa tự cài.`,
    },
    label: 'PHẦN MỀM MIỄN PHÍ',
    cards: [
      ['Uptime Kuma', 'Phần mềm mã nguồn mở, cứ vài chục giây vào web của bạn kiểm tra một lần, sập là báo ngay.', 'Hơn 85.000 sao GitHub', 'github.com/louislam/uptime-kuma'],
      ['Báo vào đâu?', 'Báo qua Telegram, Slack, email và hơn 90 kênh khác. Có trang trạng thái để khách xem web đang chạy hay không.', 'Kiểm tra nhanh nhất mỗi 20 giây', 'github.com/louislam/uptime-kuma'],
      ['Cài thế nào?', 'Có bản demo dùng thử trên web. Chạy thật thì cần một máy bật liên tục, README hướng dẫn cài bằng Docker hoặc Node.js.', 'Hỏi người rành máy nếu cần', 'demo.kuma.pet/start-demo'],
    ],
    comments: [
      `🔗 Link dự án: https://github.com/louislam/uptime-kuma
Dùng thử bản demo trên web, dữ liệu xoá sau 10 phút: https://demo.kuma.pet/start-demo`,
      `⚠️ Đọc trước khi cài:
- Mình chưa tự cài, mọi điều trong bài là từ README chính chủ.
- Muốn báo đúng lúc thì phải chạy trên một máy bật liên tục (máy chủ, VPS, hoặc máy tính để bàn không tắt). Máy tắt thì nó cũng không báo được gì.
- README cảnh báo: kết quả đầu trên Google là uptimekuma.co không phải trang chính thức. Chỉ làm theo hướng dẫn trên trang GitHub ở trên.
- Nếu đưa ra mạng ngoài thì nhớ đặt mật khẩu mạnh và bật 2FA (README nói có hỗ trợ 2FA).`,
      `💡 Không biết cài thì dán câu này cho một chatbot AI:
"Tôi không biết code, dùng [Windows 11 / macOS / VPS Ubuntu]. Hướng dẫn tôi cài Uptime Kuma theo README ở github.com/louislam/uptime-kuma, chỉ từng bước một, đợi tôi báo xong mới sang bước tiếp theo."`,
      `Anh em muốn mình tìm repo cho việc gì tiếp theo? Comment việc đang làm tay, mình đi lục GitHub giúp 👇

👉 Còn đây là những thứ mình tự làm: https://nguyentheduc.com/projects/${utm}`,
    ],
  },
  {
    kind: 'story',
    slug: 'tao-van-don-kiotviet-tu-sheet',
    time: '21:00',
    note: 'Đăng kèm 1 ảnh. Chỉ dựa vào mô tả trong projects.json (dự án ghi trạng thái đang làm tiếp), mình không thêm số liệu hay kết quả. Nếu muốn kể thêm chi tiết thì Đức tự bổ sung.',
    caption: `Một dòng đơn trong Google Sheet bị sót, hoặc mã vận đơn gõ nhầm một số. Khách chờ hàng, shop đi tìm lỗi.

Một chỗ bán hàng nhờ mình xử lý đúng chuyện đó. Nhân viên đang tự kiểm đơn, tự tạo vận đơn, tự tạo đơn bán từ Sheet, làm tay từng dòng.

Mình làm cho hệ thống đọc đơn từ Sheet, kiểm 5 điều kiện hợp lệ rồi mới tạo vận đơn qua hãng vận chuyển, ghi mã về lại Sheet. Đơn có IMEI hợp lệ thì tạo đơn nháp trên KiotViet.

Mình cố ý để là đơn NHÁP: người vẫn là người bấm duyệt cuối. Việc đơn điệu thì máy làm, quyết định cuối vẫn là người.

Ở chỗ bạn, việc nào đang làm tay mà dễ nhầm nhất? Kể mình nghe, mình nói thẳng là tự động được hay không 👇`,
    card: {
      kicker: 'CHUYỆN THẬT TỪ MỘT DỰ ÁN',
      title: 'Từ Sheet ra vận đơn và đơn nháp KiotViet',
      rows: [['Trước', 'Làm tay', 'từng dòng, dễ sót và nhầm mã'], ['Sau', '5 điều kiện', 'kiểm xong mới tạo vận đơn']],
      foot: 'Google Sheet, KiotViet, API hãng vận chuyển',
    },
    threads: {
      text: `Một dòng đơn trong Google Sheet bị sót, hoặc mã vận đơn gõ nhầm một số. Khách chờ hàng, shop đi tìm lỗi.

Mình làm cho một chỗ bán hàng hệ thống đọc đơn từ Sheet, kiểm 5 điều kiện rồi mới tạo vận đơn, ghi mã về Sheet. Đơn có IMEI hợp lệ thì tạo đơn nháp trên KiotViet, người vẫn duyệt cuối.

Việc nào ở chỗ bạn đang làm tay mà dễ nhầm nhất?`,
      reply: `Mình viết thêm về những dự án tự động hoá mình đã làm ở đây: https://nguyentheduc.com/projects/?utm_source=threads&utm_medium=comment&utm_campaign=daily

Dự án này mình ghi là đang làm tiếp. Tự động chỉ chạy tốt khi Sheet nhập đều và đúng.`,
    },
    comments: [
      `🔧 Ai tò mò cách làm: nhân viên nhập đơn vào Google Sheet, hệ thống kiểm 5 điều kiện hợp lệ, tạo vận đơn qua API hãng vận chuyển, ghi mã và trạng thái về Sheet. Đơn có IMEI khớp thì tạo đơn nháp trên KiotViet bằng API.`,
      `⚠️ Chỗ dễ hỏng: Sheet nhập thiếu hoặc sai thì kết quả cũng sai, và hãng vận chuyển hay KiotViet đổi API thì phải sửa theo. Nên mình để đơn nháp cho người duyệt, và cho lỗi ghi ngược về Sheet để nhân viên thấy ngay.`,
      `👉 Muốn mình xem giúp việc nào ở chỗ bạn tự động được thì nhắn Zalo 0834 869 558, buổi khám đầu miễn phí. Các dự án mình đã làm: https://nguyentheduc.com/projects/${utm}`,
    ],
  },
];
