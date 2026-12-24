// Five Facebook posts for 2026-12-25.
const utm = '?utm_source=facebook&utm_medium=comment&utm_campaign=daily';

const tetPrompts = [
  ['Chốt dữ kiện trước', `"Tôi sắp thông báo lịch nghỉ Tết cho khách. Trước khi viết gì, hãy hỏi tôi từng thứ một: ngày cuối nhận đơn, ngày cuối giao hàng, ngày nghỉ, ngày mở lại, kênh nào vẫn trả lời. Thiếu thông tin nào thì hỏi, không được tự điền ngày."`],
  ['Tin cho khách lẻ', `"Từ các dữ kiện tôi vừa đưa, viết thông báo Tết cho khách lẻ gửi qua Zalo và Messenger, dưới [80] từ. Giọng thân mật. Chỉ dùng đúng các ngày tôi đã xác nhận, không hứa giao trước Tết nếu tôi chưa nói."`],
  ['Tin cho khách sỉ', `"Viết tin cho khách sỉ: hạn chót chốt đơn trước Tết là [ngày], đơn chốt sau ngày này sẽ giao sau [ngày mở lại]. Nhắc họ gửi số lượng và địa chỉ giao sớm. Không đề cập giá, chiết khấu hay công nợ."`],
  ['Tin tự động khi nghỉ', `"Viết tin trả lời tự động cho lúc shop nghỉ Tết, dưới [40] từ. Phải có: ngày shop mở lại, đơn nhắn trong kỳ nghỉ sẽ được xử lý từ ngày đó. Không hứa giờ trả lời cụ thể."`],
  ['Soát lại từng ngày', `"Liệt kê mọi ngày và con số trong 3 bản nháp trên, đặt cạnh dữ kiện tôi đã xác nhận. Chỗ nào lệch hoặc là bạn tự thêm thì đánh dấu. Sửa xong mới đưa bản cuối."`],
];

export default [
  {
    kind: 'prompt',
    slug: 'thong-bao-lich-nghi-tet',
    time: '08:00',
    note: 'Đăng kèm cả bộ ảnh. Câu lệnh có trong comment để người đọc copy được. Mình không nêu ngày Tết cụ thể trong bài, shop tự điền.',
    caption: `📣 Đừng bảo AI "viết thông báo nghỉ Tết cho khách". Nó sẽ tự bịa ngày nghỉ, tự hứa "giao hàng trước Tết", rồi khách chờ hàng đúng ngày bạn đã đóng cửa.

Đây là 5 CÂU LỆNH để ra thông báo đúng ngày, đúng lời hứa, cho khách lẻ, khách sỉ và cả tin trả lời tự động 👇`,
    page: {
      caption: `📣 Thông báo nghỉ Tết do AI viết thường hỏng ở một chỗ: nó tự bịa ngày nghỉ và tự hứa giao hàng trước Tết.

Khách tin vào tin nhắn đó, tới ngày không có hàng là mất uy tín cả năm.

Cách mình làm: bắt AI hỏi dữ kiện trước, viết riêng cho khách lẻ và khách sỉ, cuối cùng bắt nó tự soát lại từng ngày.

5 câu lệnh nằm trong ảnh. Bản chữ để copy mình dán ở comment đầu tiên 👇

Shop bạn thường báo lịch nghỉ Tết cho khách bằng cách nào, Zalo hay đăng bài?`,
      comment: `${tetPrompts.map(([title, text], i) => `${i + 1}. ${title}\n${text}`).join('\n\n')}

Chỗ trong [ngoặc vuông] thì thay bằng thông tin thật của shop bạn.`,
    },
    label: 'CÂU LỆNH THÔNG BÁO TẾT',
    cards: tetPrompts,
    comments: [
      `${tetPrompts.map(([title, text], i) => `${i + 1}. ${title}\n${text}`).join('\n\n')}

Chỗ trong [ngoặc vuông] thì thay bằng thông tin thật của shop bạn.`,
      `💡 Mình thường dặn thêm một câu ở cuối mọi câu lệnh: "Không tự thêm khuyến mãi, quà tặng hay lời hứa giao hàng nào tôi chưa nói." AI rất hay tự thêm cho đẹp tin.`,
      `Shop bạn nghỉ Tết mấy ngày? Comment ngành hàng, mình viết mẫu tin riêng cho ngành đó 👇

👉 Mình viết thêm về tự động hoá cho chủ shop ở đây: https://nguyentheduc.com/${utm}`,
    ],
  },
  {
    kind: 'news',
    slug: 'vat-8-het-han-31-12-2026',
    time: '11:30',
    note: 'Đăng kèm 1 ảnh. Mình chưa mở được bài gốc (mạng chặn thuvienphapluat.vn), và các nguồn tìm được là trang luật, kế toán, chưa có hai tờ báo lớn cùng nêu. Đức mở link ở comment đọc lại, và tìm xem Quốc hội hoặc Chính phủ đã có văn bản gia hạn giảm 8% sang 2027 chưa. Nếu đã có thì ĐỪNG đăng bài này.',
    caption: `🚨 Hết 31/12/2026 là hết giảm thuế GTGT 8%. Hóa đơn xuất từ 1/1/2027 quay về 10% nếu không có văn bản gia hạn.

Theo Nghị quyết 204/2025/QH15, mức giảm xuống 8% chạy từ 1/7/2025 đến hết 31/12/2026. Các bài hướng dẫn mình đọc, tính tới giữa tháng 12, đều chưa thấy văn bản gia hạn.

Nhẩm thử: món bán chưa VAT 1.000.000đ, hóa đơn 8% thu khách 1.080.000đ, sang 10% là 1.100.000đ, chênh 20.000đ. Giả định bạn giữ nguyên giá chưa thuế. Giá niêm yết đã gồm VAT thì phải tính lại, không thì phần chênh đó shop tự chịu.

Nếu là shop của mình, mình làm 3 việc trong tuần này:
1. Đổi thuế suất mặc định trong phần mềm bán hàng và xuất hóa đơn sang 10% cho hóa đơn lập từ 1/1.
2. Đơn lớn chốt sát cuối năm thì hỏi kế toán ngay: nhiều bài hướng dẫn nói thuế suất tính theo thời điểm lập hóa đơn và giao hàng, không tính theo ngày khách chuyển tiền.
3. Rà bảng giá sang năm, món nào đang niêm yết đã gồm VAT 8%.

Shop bạn đã sửa phần mềm xuất hóa đơn sang 10% chưa? 👇`,
    card: {
      kicker: 'THUẾ GTGT · NGHỊ QUYẾT 204/2025/QH15',
      title: 'Hết 31/12/2026 là hết giảm VAT 8%',
      rows: [['Đến hết 31/12/2026', '8%', 'mức đang áp dụng'], ['Từ 1/1/2027', '10%', 'nếu chưa có văn bản gia hạn']],
      foot: 'Không phải hàng nào cũng được giảm. Hỏi kế toán trước khi chốt đơn lớn',
    },
    comments: [
      `📌 Mấy điểm dễ hiểu nhầm:
- Mức giảm 8% không áp cho mọi mặt hàng, có nhóm bị loại ra (ví dụ hàng chịu thuế tiêu thụ đặc biệt).
- Nhiều bài hướng dẫn nói thuế suất đi theo thời điểm lập hóa đơn, riêng dịch vụ thì theo lúc hoàn thành. Từng trường hợp (thu tiền trước, giao hàng sát Tết) cần kế toán xác nhận.
- Tính tới giữa tháng 12 các bài mình đọc chưa thấy văn bản gia hạn. Nếu có văn bản mới thì lấy văn bản đó làm chuẩn.

Nguồn đọc lại:
https://luatvietnam.vn/tin-van-ban-moi/chinh-thuc-giam-thue-gtgt-xuong-8-tu-ngay-01-7-2025-den-het-31-12-2026-186-102680-article.html
https://thuvienphapluat.vn/banan/tin-tuc/huong-dan-15-tinh-huong-xu-ly-hoa-don-khi-thue-vat-8-ve-lai-10-tu-01012027-chi-tiet-the-nao-56565.html`,
      `Con số 20.000đ là mình nhẩm với món giá chưa thuế 1.000.000đ. Anh em thay bằng giá thật và doanh số thật của shop. Shop nào đã sửa phần mềm rồi thì comment mình biết dùng phần mềm nào 👇`,
      `👉 Ai muốn theo dõi số liệu shop TikTok và Shopee ngay trên Chrome thì thử Soi Shop mình làm, 3 ngày đầu miễn phí: https://soishop.vn/vi/${utm}`,
    ],
  },
  {
    kind: 'astra',
    slug: 'astra-63-video-giai-thich-dao-tao',
    time: '15:00',
    note: 'Bài dẫn về oder.vn, link chỉ nằm ở comment cuối. Đăng kèm cả 4 ảnh showcase. Mình không xem được video nên khung hình lấy theo vị trí, Đức xem ảnh trước khi đăng, khung nào xấu thì bỏ.',
    caption: `🎓 Muốn khách hiểu sản phẩm, hay nhân viên mới học nhanh, thường phải quay, dựng, lồng tiếng. Có người nhờ AI làm một đoạn giải thích trong khoảng 10 phút, theo lời tác giả.

Astra 6.3 mới ra ngày 11/12. Trên mạng có kho gần 2.900 sản phẩm người ta làm bằng bản này, hôm nay mình chọn 4 cái cùng chủ đề: video giải thích và dạy học 👇

1️⃣ Video 48 giây giải thích động cơ 4 kỳ, theo tác giả làm trong 10 phút, gồm cả lồng tiếng
2️⃣ Giải thích cách khoan pin hoạt động, ra thành một file HTML duy nhất theo lời tác giả
3️⃣ Video 40 giây dạy đánh guitar
4️⃣ Video 58 giây giải thích AI cho trẻ em, theo tác giả AI viết kịch bản, làm hoạt hình, nhạc và lồng tiếng

Với người bán hàng, mình thấy số 1 và số 2 gần việc thật nhất: giải thích cách một món hàng hoạt động mà không phải quay phim. Kết quả họ khoe thường là bản đẹp nhất sau nhiều lần thử.

Nếu có nó trong tay, bạn muốn làm video giải thích cho món nào của shop trước? Câu lệnh để làm thử mình để ở comment 👇`,
    shots: [
      { title: 'Giải thích động cơ 4 kỳ', text: 'Video 48 giây. Theo tác giả, làm trong 10 phút, gồm cả lồng tiếng, không dùng API bên thứ ba.', by: '@csaba_kissi', cols: 1, frames: [{ mp4: 'https://video.twimg.com/amplify_video/2132127408446648321/vid/avc1/1920x1080/ni5a8RAU3uwD7ouY.mp4', at: 0.25 }, { mp4: 'https://video.twimg.com/amplify_video/2132127408446648321/vid/avc1/1920x1080/ni5a8RAU3uwD7ouY.mp4', at: 0.7 }] },
      { title: 'Cách khoan pin hoạt động', text: 'Một file HTML do AI làm khi được nhờ giải thích chung về khoan pin, video xem thử dài 64 giây.', by: '@ali_nojoumi', cols: 1, frames: [{ mp4: 'https://video.twimg.com/amplify_video/2131745669085827072/vid/avc1/1512x720/p30tiGJveAq94jCI.mp4?tag=14', at: 0.25 }, { mp4: 'https://video.twimg.com/amplify_video/2131745669085827072/vid/avc1/1512x720/p30tiGJveAq94jCI.mp4?tag=14', at: 0.7 }] },
      { title: 'Bài học đánh guitar', text: 'Video 40 giây dạy guitar. Theo tác giả, dùng một bản cover phối nhanh để khỏi dùng tab trên mạng.', by: '@Numbcoder', cols: 1, frames: [{ mp4: 'https://video.twimg.com/amplify_video/2132042809050087424/vid/avc1/1280x720/VJkdytWDyYmCYl6U.mp4?tag=14', at: 0.25 }, { mp4: 'https://video.twimg.com/amplify_video/2132042809050087424/vid/avc1/1280x720/VJkdytWDyYmCYl6U.mp4?tag=14', at: 0.7 }] },
      { title: 'AI giải thích cho trẻ em', text: 'Video 58 giây. Theo tác giả, AI viết kịch bản, làm hoạt hình, nhạc, lồng tiếng và dạy một mô hình nhỏ.', by: '@alexutopia', cols: 1, frames: [{ mp4: 'https://video.twimg.com/amplify_video/2131852312821874688/vid/avc1/1920x1080/xolgiLvCnuCA2NBP.mp4', at: 0.25 }, { mp4: 'https://video.twimg.com/amplify_video/2131852312821874688/vid/avc1/1920x1080/xolgiLvCnuCA2NBP.mp4', at: 0.7 }] },
    ],
    comments: [
      `1️⃣ Thử làm video giải thích một món hàng
"Làm video 45 giây giải thích cách [tên sản phẩm] hoạt động, cho người chưa biết gì. Chia thành [4] bước, mỗi bước một hình minh hoạ đơn giản và một câu lồng tiếng tiếng Việt. Chỉ dùng thông tin tôi đưa, không tự thêm thông số."

Bản gốc của @csaba_kissi: https://x.com/csaba_kissi/status/2132127806020546580
Con số 10 phút gồm lồng tiếng là theo lời tác giả. Câu lệnh mình viết lại, không phải bản gốc.`,
      `2️⃣ Thử làm trang giải thích chạy trên web
"Làm một file HTML duy nhất giải thích cách [tên sản phẩm] hoạt động. Có hình động từng bước, bấm vào từng bộ phận thì hiện chú thích tiếng Việt. Dùng được trên điện thoại."

Bản gốc của @ali_nojoumi: https://x.com/ali_nojoumi/status/2131749091768189081
Tác giả chỉ nói đã nhờ một file HTML, mình không kiểm chứng được phần còn lại.`,
      `3️⃣ Thử làm bài hướng dẫn cho nhân viên
"Làm video 40 giây hướng dẫn nhân viên mới cách [việc cần làm, ví dụ đóng gói đơn hàng]. Từng bước ngắn, có chữ trên hình bằng tiếng Việt có dấu. Chỉ dùng quy trình tôi đưa bên dưới: [dán quy trình]."

Bản gốc của @Numbcoder (bài học guitar): https://x.com/Numbcoder/status/2132043007767781648
Chuyện dùng bản cover phối nhanh là theo lời tác giả.`,
      `4️⃣ Thử làm video giải thích cho khách nhỏ tuổi hoặc người lớn tuổi
"Giải thích [khái niệm, ví dụ cách mua hàng online an toàn] bằng video 1 phút cho người lớn tuổi. Câu ngắn, ví dụ đời thường, mỗi ý một hình. Lồng tiếng tiếng Việt chậm, rõ."

Bản gốc của @alexutopia: https://x.com/alexutopia/status/2131862496021815328
Chuyện AI làm cả kịch bản, nhạc và lồng tiếng là theo lời tác giả.`,
      `⚠️ Mấy điều nên nhớ: câu lệnh ở trên là mình viết lại để làm thử, không phải câu gốc của tác giả. Kết quả họ khoe thường là bản đẹp nhất trong nhiều lần thử. Video giải thích về hàng hoá thì luôn đối chiếu thông số với sản phẩm thật trước khi đăng.`,
      `👉 Muốn dùng Astra 6.3 mà ngại tự đăng ký thì bên mình có gói theo tháng. Đây là dịch vụ của mình, link: https://oder.vn/?utm_source=facebook&utm_medium=comment&utm_campaign=astra63

Hoặc nhắn Zalo 0834 869 558 để hỏi trước.`,
    ],
  },
  {
    kind: 'repo',
    slug: 'repo-invoice-ninja-bao-gia-hoa-don',
    time: '18:30',
    note: 'Đăng kèm ảnh chụp trang repo. Mình không lấy được số sao GitHub hôm nay nên bài không ghi số sao, Đức mở trang repo xem số sao, mục License (Elastic License 2.0, không phải mã nguồn mở đúng nghĩa) trước khi đăng. Mình chưa tự cài Invoice Ninja, chỉ đọc README.',
    captures: ['https://github.com/invoiceninja/invoiceninja', 'https://react.invoicing.co/demo'],
    caption: `🧾 Báo giá gõ tay trong Word, hoá đơn chép trong Excel, nhắc khách thanh toán thì nhớ tới đâu nhắn tới đó. Có phần mềm miễn phí tự cài về làm hết mấy việc đó.

Tên nó là Invoice Ninja. Theo README trên GitHub:
📄 Làm báo giá, hoá đơn, gửi cho khách và theo dõi khách đã trả chưa
💳 Có cổng thanh toán, có app cho iPhone, Android, Windows, macOS, Linux
🖥 Có bản dùng thử trên web, chưa cần cài gì
🔓 Tự cài thì có đủ tính năng bản Pro và Enterprise, theo lời tác giả trong README

Mình khoái nhất là chỗ xem được toàn bộ mã nguồn, tự cài trên máy chủ của mình thì dữ liệu khách nằm trong tay mình.

⚠️ Một điều phải nói trước: đây không phải phần mềm xuất hoá đơn điện tử theo chuẩn thuế Việt Nam. README không nhắc chuyện đó. Mình sẽ dùng cho báo giá, phiếu thu, theo dõi công nợ.

Hiện shop bạn làm báo giá bằng gì, Word, Excel hay nhắn thẳng trong Zalo? 👇

Link và lưu ý khi cài mình để ở comment.`,
    page: {
      caption: `🧾 Báo giá gõ tay trong Word, nhắc khách trả tiền thì nhớ tới đâu nhắn tới đó. Cuối tháng không nhớ khách nào còn nợ.

Có một phần mềm trên GitHub tên Invoice Ninja làm báo giá và hoá đơn, gửi cho khách và theo dõi khách trả chưa. Theo README có app cho iPhone, Android, Windows, macOS, Linux và có bản dùng thử trên web.

⚠️ Trước khi dùng: đây không phải phần mềm xuất hoá đơn điện tử theo chuẩn thuế Việt Nam. Giấy phép là Elastic License 2.0, xem được mã nguồn nhưng không phải mã nguồn mở đúng nghĩa. Link mình để ở comment.

Bạn đang theo dõi khách nợ tiền bằng cách nào? 👇`,
      comment: `🔗 Link dự án: https://github.com/invoiceninja/invoiceninja
Dùng thử trên web, chưa cần cài: https://react.invoicing.co/demo`,
    },
    threads: {
      text: `Báo giá gõ tay trong Word, nhắc khách trả tiền thì nhớ tới đâu nhắn tới đó.

Có phần mềm tên Invoice Ninja làm báo giá, hoá đơn và theo dõi khách đã trả chưa. Có app điện thoại, có bản dùng thử trên web.

Nhưng nó không phải phần mềm hoá đơn điện tử theo chuẩn thuế Việt Nam, nên mình chỉ dùng cho báo giá và theo dõi công nợ.

Bạn đang nhắc khách trả tiền bằng cách nào?`,
      reply: `Link dự án: https://github.com/invoiceninja/invoiceninja
Dùng thử trên web: https://react.invoicing.co/demo

Lưu ý: giấy phép là Elastic License 2.0, xem được mã nguồn nhưng không phải mã nguồn mở đúng nghĩa. Tự cài thì cần máy chủ.`,
    },
    comments: [
      `🔗 Link dự án: https://github.com/invoiceninja/invoiceninja
Dùng thử trên web, chưa cần cài: https://react.invoicing.co/demo
Hướng dẫn cài chính chủ: https://invoiceninja.github.io/en/self-host-installation/`,
      `⚠️ Đọc trước khi dùng:
- Giấy phép là Elastic License 2.0 (README ghi "source-available"). Xem và dùng được mã nguồn nhưng có giới hạn, ví dụ không được bán lại thành dịch vụ. Đọc file LICENSE trước khi dùng cho việc kinh doanh.
- Không phải phần mềm xuất hoá đơn điện tử theo chuẩn thuế Việt Nam. Hoá đơn hợp lệ vẫn phải xuất bằng phần mềm đã đăng ký với cơ quan thuế.
- Tự cài cần máy chủ và biết cài (README hướng dẫn qua Docker hoặc cài tay). Không biết cài thì dùng bản dùng thử, hoặc nhờ người quen kỹ thuật. README có ghi mất khoá APP_KEY là mất khả năng đọc dữ liệu đã mã hoá, nhớ sao lưu.
- Bản dùng thử và bản trả phí do chính tác giả bán, README có nhắc giấy phép 40 đô một năm để bỏ thương hiệu khỏi trang khách xem.
- Mình chưa tự cài, chỉ đọc README.`,
      `💡 Không biết cài từ GitHub thì dán câu này cho Claude hoặc ChatGPT:
"Tôi không biết code, dùng [Windows 11 / macOS]. Hướng dẫn tôi cài phần mềm ở link này: [dán link]. Chỉ từng bước một, đợi tôi báo xong mới sang bước tiếp theo."`,
      `Anh em muốn mình tìm repo cho việc gì tiếp theo? Comment việc đang làm tay, mình đi lục GitHub giúp 👇

👉 Còn đây là những thứ mình tự làm: https://nguyentheduc.com/projects/${utm}`,
    ],
    label: 'BÁO GIÁ & HOÁ ĐƠN',
    cards: [
      ['Báo giá, hoá đơn', 'Soạn báo giá và hoá đơn, gửi cho khách, theo dõi khách đã trả chưa. Không còn gõ tay trong Word.', 'Elastic License 2.0', 'github.com/invoiceninja/invoiceninja'],
      ['Dùng trên mọi máy', 'Có app cho iPhone, Android, Windows, macOS và Linux. Chạy thử trên web, chưa cần cài gì.', 'Có bản dùng thử', 'react.invoicing.co/demo'],
      ['Tự cài, dữ liệu của mình', 'Cài trên máy chủ riêng, dữ liệu khách nằm trong tay bạn. Cài bằng Docker, cần chút kỹ thuật.', 'Tự cài cần máy chủ', 'invoiceninja.github.io'],
      ['Nhớ điều này', 'Không phải phần mềm hoá đơn điện tử theo chuẩn thuế Việt Nam. Dùng cho báo giá và theo dõi công nợ.', 'Không thay hoá đơn thuế', 'Đọc LICENSE trước khi dùng'],
    ],
  },
  {
    kind: 'story',
    slug: 'web-xuat-tem-nhan-hang-nhap-khau',
    threads: {
      text: `Một doanh nghiệp nhập khẩu soạn tem nhãn tay cho từng lô hàng. Nghị định 43 yêu cầu nhiều trường bắt buộc, sót một trường là tem phải làm lại.

Mình làm một trang web: chọn ngành hàng, nhập tên, mã, xuất xứ, hạn sử dụng. Nó kiểm tra còn thiếu trường nào rồi mới cho xuất tem PDF.

Chỗ bạn có việc nào hay sót một ô là phải làm lại cả tờ không?`,
      reply: `Mình viết các dự án như thế này ở đây: https://nguyentheduc.com/projects/?utm_source=threads&utm_medium=comment&utm_campaign=daily

Chỗ cần người kiểm: bản dịch nhãn phụ tiếng Việt vẫn phải có người đọc lại trước khi in.`,
    },
    time: '21:00',
    note: 'Đăng kèm 1 ảnh. Chỉ dùng dữ kiện trong src/data/projects.json, không có số liệu kết quả nên bài không nêu con số nào.',
    caption: `Soạn tem nhãn hàng nhập khẩu bằng tay, thiếu đúng một trường bắt buộc là cả lô tem phải làm lại.

Một doanh nghiệp xuất nhập khẩu nhờ mình làm đúng chuyện này. Họ soạn tem nhãn thủ công, và Nghị định 43 về nhãn hàng hoá có nhiều trường bắt buộc. Sót một trường là rất dễ xảy ra.

Mình làm một trang web, đi theo thứ tự người soạn tem vẫn làm:
1. Chọn ngành hàng, vì mỗi ngành cần trường khác nhau
2. Nhập tên, mã, xuất xứ, hạn sử dụng
3. Web kiểm tra còn thiếu trường bắt buộc nào, thiếu thì báo ngay
4. Dịch nhãn gốc sang nhãn phụ tiếng Việt
5. Xuất tem gốc và tem phụ ra PDF, khổ từ A7 đến A4, lưu thẳng lên Google Drive

Bản đầu chỉ ra PDF, sau đó khách xin thêm Word nên mình thêm vào.

Mình đã làm hơn 80 dự án tự động hoá. Nhiều chỗ tốn thời gian nhất không nằm ở việc khó, mà nằm ở việc phải nhớ đủ mọi thứ mỗi lần làm.

Ở chỗ bạn, việc nào hay sót một ô là phải làm lại cả tờ? Kể mình nghe 👇`,
    card: {
      kicker: 'CHUYỆN THẬT TỪ MỘT DỰ ÁN',
      title: 'Thiếu một trường là làm lại cả tem',
      rows: [['Trước', 'Soạn tay', 'dễ thiếu trường bắt buộc'], ['Sau', 'Web kiểm tra', 'đủ trường mới xuất PDF']],
      foot: 'Tem nhãn hàng nhập khẩu theo Nghị định 43, xuất khổ A7 đến A4',
    },
    comments: [
      `🔧 Ai tò mò cách làm: web cho chọn ngành, nhập thông tin sản phẩm, kiểm tra trường bắt buộc, gọi GPT để dịch nhãn sang tiếng Việt, n8n lo phần xuất PDF và lưu lên Google Drive.`,
      `⚠️ Chỗ cần người kiểm: bản dịch nhãn phụ vẫn phải có người đọc lại trước khi in. Web chỉ kiểm được trường có đủ hay thiếu, không thay được người hiểu quy định.`,
      `👉 Các dự án khác mình đã làm: https://nguyentheduc.com/projects/${utm}

Muốn mình xem giúp việc nào trong công ty bạn tự động được thì nhắn Zalo 0834 869 558, buổi khám đầu miễn phí.`,
    ],
  },
];
