// Five Facebook posts for 2026-12-17. `cards` become 1080x1080 images, `comments` are pasted by the author under the post in order.
const utm = '?utm_source=facebook&utm_medium=comment&utm_campaign=daily';

const reviewPrompts = [
  ['Cho nó đọc lời chê trước', `"Đây là đánh giá 1 sao của khách: [dán nguyên văn]. CHƯA viết trả lời. Tóm tắt khách giận vì điều gì, điều nào đúng sự thật và điều nào có thể là hiểu nhầm. Chỗ nào bạn không chắc thì hỏi tôi."`],
  ['Khoá sự thật của shop', `"Sự thật về đơn này: [gửi ngày nào, hãng ship nào, shop đã làm gì]. Chính sách đổi trả của shop: [dán]. Trong mọi câu trả lời sau, chỉ được dùng những dữ kiện này. Không hứa hoàn tiền hay tặng quà nếu tôi chưa cho phép."`],
  ['Viết trả lời công khai', `"Viết trả lời công khai dưới 80 chữ. Mở bằng việc khách đã gặp chuyện gì, nhận phần lỗi thật của shop nếu có, nói rõ shop sẽ làm gì và khi nào. Không cãi, không đổ lỗi cho khách, không dùng câu khuôn mẫu kiểu 'chân thành xin lỗi quý khách'."`],
  ['Viết tin nhắn riêng', `"Viết tin nhắn riêng cho khách này, giọng [thân thiện / lịch sự], xưng [em / mình]. Hỏi đúng 2 điều cần biết để xử lý, đề nghị 1 cách giải quyết rõ ràng. Khách đọc trên điện thoại nên chia đoạn ngắn."`],
  ['Bắt nó soi lại như khách giận', `"Đọc lại hai bản vừa viết như một người khách đang giận. Có câu nào nghe như đổ lỗi, hứa quá tay hoặc sai với dữ kiện tôi đưa không? Chỉ ra câu đó và sửa. Cuối cùng cho tôi 3 việc để lỗi này không lặp lại."`],
];

export default [
  {
    kind: 'prompt',
    slug: 'tra-loi-danh-gia-1-sao',
    time: '08:00',
    note: 'Đăng kèm cả bộ ảnh. Câu lệnh có trong comment để người đọc copy được.',
    caption: `😱 Khách chấm 1 sao, bạn nhờ AI "viết giúp câu trả lời cho khéo". Nó sẽ xin lỗi rất dài, hứa hoàn tiền thay bạn, và nghe y như mọi shop khác.

Đây là 5 CÂU LỆNH để trả lời lời chê mà vẫn đúng sự thật và giữ được khách 👇`,
    page: {
      caption: `⭐ Một đánh giá 1 sao nằm đó, khách sau nào vào xem shop cũng đọc thấy.

Nhờ AI viết trả lời thì nó hay xin lỗi quá tay, hứa thay bạn những thứ bạn chưa định cho. Cách đỡ rủi ro: cho nó đọc lời chê trước, đưa sự thật của đơn, rồi mới viết, và cuối cùng bắt nó soi lại như một người khách đang giận.

5 câu lệnh nằm trong ảnh. Bản chữ để copy mình dán ở comment đầu tiên 👇

⚠️ Nhớ xoá tên, số điện thoại, địa chỉ khách trước khi dán vào AI.

Lời chê khó trả lời nhất mà shop bạn từng gặp là gì?`,
      comment: `${reviewPrompts.map(([title, text], i) => `${i + 1}. ${title}\n${text}`).join('\n\n')}

Chỗ trong [ngoặc vuông] thì thay bằng thông tin của đơn và của shop bạn.`,
    },
    label: 'CÂU LỆNH TRẢ LỜI KHÁCH CHÊ',
    cards: reviewPrompts,
    comments: [
      `${reviewPrompts.map(([title, text], i) => `${i + 1}. ${title}\n${text}`).join('\n\n')}

Chỗ trong [ngoặc vuông] thì thay bằng thông tin của đơn và của shop bạn.`,
      `⚠️ Trước khi dán lời chê vào AI, xoá tên, số điện thoại và địa chỉ khách. Bản trả lời công khai đăng lên thì chính bạn đọc lại một lượt, vì AI không biết trong đơn này shop đã làm gì thật.`,
      `Anh em kể thử một lời chê khó trả lời nhất, mình viết câu trả lời mẫu cho ngành đó 👇

👉 Ai muốn theo dõi số liệu shop Shopee và TikTok Shop ngay trên Chrome thì thử Soi Shop mình làm, dùng thử 3 ngày: https://soishop.vn/vi/${utm}`,
    ],
  },
  {
    kind: 'news',
    slug: 'xac-thuc-danh-tinh-100-nguoi-ban',
    time: '11:30',
    note: 'Đăng kèm 1 ảnh. Đây là tin ngày 3/12 (14 ngày trước), không có tin nào đủ chắc trong 7 ngày gần đây. Chưa mở được bài gốc và văn bản quyết định, Đức bấm link đọc lại trước khi đăng. Bài viết chỉ nói về MỤC TIÊU của đề án, đừng sửa thành hạn chót với từng shop.',
    caption: `🚨 Bán hàng online ẩn danh sắp hết đường: Thủ tướng đặt mục tiêu 100% người bán trên nền tảng số phải được xác thực điện tử danh tính.

Ngày 3/12/2026, Thủ tướng phê duyệt Đề án phòng, chống hàng giả, bảo vệ người tiêu dùng trên nền tảng số giai đoạn 2027-2030 (Quyết định 2368/QĐ-TTg).

Mấy điều báo đưa:
👉 Mục tiêu xác thực điện tử danh tính 100% người bán, theo báo là trong giai đoạn 2027-2028.
👉 Mỗi năm 2027-2028, số vụ kiểm tra hoặc xử lý vi phạm hàng giả trên nền tảng số phải tăng ít nhất 20% so với 2026.
👉 Bộ Công Thương chủ trì triển khai.

Đây là mục tiêu của đề án, chưa phải hạn chót áp cho từng shop. Nhưng từ 1/7/2026, người livestream bán hàng và người tiếp thị liên kết đã phải xác thực danh tính rồi.

Nếu là shop của mình, tuần này mình làm 3 việc:
1. Kiểm tra gian hàng đang đứng tên đúng người thật điều hành, không mượn tên người khác.
2. Cài sẵn VNeID và để giấy tờ tuỳ thân của chủ shop gọn một chỗ.
3. Gom hoá đơn nhập hàng và giấy tờ nguồn gốc, nhất là món dễ bị nghi hàng giả.

Shop bạn đang đứng tên ai, và có gian hàng nào đang chạy bằng tên người khác không? 👇`,
    card: {
      kicker: 'QUYẾT ĐỊNH 2368/QĐ-TTG · 3/12/2026',
      title: 'Người bán online sắp phải xác thực danh tính',
      rows: [['Mục tiêu đề án', '100%', 'người bán xác thực điện tử'], ['Xử lý vi phạm', '+20%', 'mỗi năm 2027-2028, so với 2026']],
      foot: 'Đề án chống hàng giả trên nền tảng số 2027-2030, Bộ Công Thương chủ trì',
    },
    comments: [
      `📌 Nguồn, mình đọc từ các báo:
- VietnamPlus: https://www.vietnamplus.vn/chong-hang-gia-tren-nen-tang-so-muc-tieu-xac-thuc-danh-tinh-100-nguoi-ban-post1152274.vnp
- Báo CAND: https://cand.vn/phe-duyet-de-an-chong-hang-gia-tren-nen-tang-so-giai-doan-2027-2030-post829475.html
- Tạp chí Công Thương: https://tapchicongthuong.vn/chinh-phu-phe-duyet-de-an-phong--chong-hang-gia--bao-ve-nguoi-tieu-dung-tren-nen-tang-so-giai-doan-2027-2030-571281.htm`,
      `⚠️ Mấy điểm dễ hiểu nhầm:
- Đây là mục tiêu của đề án, các báo ghi mốc 2027-2028 cho việc xác thực. Mình chưa đọc được văn bản gốc của quyết định nên chưa biết cách làm cụ thể cho từng shop.
- Người livestream bán hàng và tiếp thị liên kết phải xác thực danh tính từ 1/7/2026 theo Luật Thương mại điện tử (Tuổi Trẻ đưa tin).
- 3 việc mình nêu là cách chuẩn bị của mình, không phải yêu cầu bắt buộc của đề án.`,
      `👉 Shop nào đang tự đối soát đơn Shopee, TikTok Shop thì xem Soi Shop mình làm, extension Chrome đồng bộ báo cáo ngay trên máy bạn, dùng thử 3 ngày: https://soishop.vn/vi/${utm}`,
    ],
  },
  {
    kind: 'astra',
    slug: 'astra-63-video-gioi-thieu',
    time: '15:00',
    note: 'Bài dẫn về oder.vn, link chỉ nằm ở comment cuối. Đăng kèm cả 3 ảnh showcase. Mình không xem được video nên khung hình lấy theo vị trí, Đức xem ảnh trước khi đăng nếu thấy khung nào xấu thì bỏ.',
    caption: `😱 Đưa cho AI một cái link tin đăng nhà, nó trả về video đi xem nhà có tiếng. Theo lời tác giả, giữa chừng nó còn tự soi ra lỗi trong bản dựng 3D rồi sửa lại nhiều lần.

Đó là Astra 6.3. Trên mạng có kho gần 2.900 sản phẩm người ta làm bằng bản này, mình chọn 3 cái dân bán hàng nên xem, cùng một chủ đề: video giới thiệu 👇

1️⃣ Link tin đăng thành video xem nhà có tiếng
2️⃣ Phim quảng bá cả một thành phố dài 110 giây, theo lời tác giả chỉ từ một câu lệnh
3️⃣ Video 21 giây giới thiệu một phần mềm do chính tác giả làm

Cái số 1 hợp với ai bán nhà, cho thuê phòng, homestay. Cái số 3 hợp với ai bán phần mềm, khoá học.

Nếu có nó trong tay, anh em làm video giới thiệu cho cái gì đầu tiên? Câu lệnh để làm thử mình để ở comment 👇`,
    shots: [
      { title: 'Tin đăng thành video xem nhà', text: 'Đưa một link tin đăng, ra video đi xem nhà có tiếng. Theo tác giả, AI tự soi lỗi rồi dựng lại.', by: '@venturetwins', cols: 2, frames: [{ mp4: 'https://video.twimg.com/amplify_video/2131605771993718784/vid/avc1/540x960/6uqmavrdQiMeJyVl.mp4', at: 0.2 }, { mp4: 'https://video.twimg.com/amplify_video/2131605771993718784/vid/avc1/540x960/6uqmavrdQiMeJyVl.mp4', at: 0.7 }] },
      { title: 'Phim quảng bá thành phố', text: 'Phim giới thiệu Hàng Châu dài 110 giây, theo lời tác giả ra thẳng từ một câu lệnh.', by: '@leonyann777', cols: 1, frames: [{ mp4: 'https://video.twimg.com/amplify_video/2131635122382536704/vid/avc1/1280x720/RNZ_lAv6Xr_dGE-R.mp4', at: 0.15 }, { mp4: 'https://video.twimg.com/amplify_video/2131635122382536704/vid/avc1/1280x720/RNZ_lAv6Xr_dGE-R.mp4', at: 0.6 }] },
      { title: 'Video giới thiệu phần mềm', text: 'Video 21 giây giới thiệu công cụ quay màn hình của chính tác giả, do AI làm.', by: '@shenfanlaogou', cols: 1, frames: [{ mp4: 'https://video.twimg.com/amplify_video/2131588255841914880/vid/avc1/3840x2160/Cs-SI3A7FRZaNG3n.mp4', at: 0.25 }, { mp4: 'https://video.twimg.com/amplify_video/2131588255841914880/vid/avc1/3840x2160/Cs-SI3A7FRZaNG3n.mp4', at: 0.75 }] },
    ],
    comments: [
      `1️⃣ Thử làm video xem nhà từ tin đăng
"Đây là link tin đăng [nhà / phòng trọ / homestay]: [dán link]. Làm video giới thiệu 60 giây có giọng đọc tiếng Việt, đi lần lượt qua các điểm bán chính trong tin. Chỉ dùng thông tin có trong tin đăng, chỗ nào thiếu thì hỏi tôi. Làm xong tự xem lại, thấy lỗi thì sửa."

Bản gốc của @venturetwins (tác giả đưa link Zillow, Mỹ): https://x.com/venturetwins/status/2131605814012154240`,
      `2️⃣ Thử làm phim giới thiệu một nơi
"Làm phim giới thiệu [khu phố / quán / homestay của tôi] dài [90] giây, cảm giác cao cấp và đẹp mắt, có nhạc nền. Trước khi dựng, cho tôi xem kịch bản từng cảnh để tôi duyệt."

Câu gốc của tác giả bằng tiếng Trung, ý là "làm một phim quảng bá Hàng Châu sang và đẹp". Bản trên là mình viết lại. Bản gốc: https://x.com/leonyann777/status/2131636809595850906`,
      `3️⃣ Thử làm video giới thiệu sản phẩm
"Đây là mô tả sản phẩm của tôi: [dán]. Làm video 20 giây giới thiệu, có chữ tiếng Việt, tỷ lệ [dọc 9:16 / ngang 16:9]. Chỉ nói những tính năng có trong mô tả, không thêm điều tôi chưa viết."

Bài gốc không nói tác giả làm bằng câu lệnh nào. Câu trên mình tự viết. Bản gốc: https://x.com/shenfanlaogou/status/2131588515662274771`,
      `📌 Nói trước cho công bằng: đây là những video đẹp được người ta chọn khoe. Làm lần đầu chưa chắc ra như vậy, thường phải sửa vài lượt. Câu lệnh ở trên là mình viết lại theo ý tưởng, không phải câu lệnh gốc của tác giả.

Xem cả kho showcase: https://github.com/flowith-ai/awesome-gpt-6.3-astra`,
      `👉 Bản 6.3 đang mở dần cho các gói trả phí. Ai muốn dùng thử cho công việc thì bên mình có gói theo tháng, xem ở đây: https://oder.vn/?utm_source=facebook&utm_medium=comment&utm_campaign=astra63

Chưa biết gói nào hợp thì nhắn Zalo mình: 0834 869 558`,
    ],
  },
  {
    kind: 'repo',
    slug: 'repo-hyperframes-dung-video',
    time: '18:30',
    note: 'Đăng kèm ảnh chụp thật trang repo. Link để ở comment. Mình chưa cài và chưa dùng thử, caption chỉ nói theo README. Đức vào trang repo xem lại số sao và gói miễn phí trước khi đăng.',
    captures: ['https://github.com/heygen-com/hyperframes'],
    caption: `🔥 Làm video quảng cáo cho shop mà không biết dựng phim? Có một trình dựng video AI mã nguồn mở, hơn 108.000 sao trên GitHub, mở ngay trên trình duyệt.

Tên là HyperFrames, do HeyGen làm. Theo README, bạn mô tả cái video mình muốn, hoặc ném vào video quay sẵn, rồi gõ yêu cầu để sửa:
🎬 Làm video giới thiệu từ chính trang web của bạn
💬 Thêm phụ đề chạy chữ cho video đang có
✂️ Sửa video quay bằng điện thoại thành video đăng mạng xã hội
🔁 Dựng lại một video bạn thích thành bản chỉnh sửa được

Cái mình thấy hay: bạn bảo "chữ tiêu đề to hơn" hay "cắt nhanh hơn" là nó chỉ sửa đúng chỗ đó, không làm lại từ đầu.

Có bản chạy trên trình duyệt, có app cho Windows, macOS, Linux. Phần lõi theo giấy phép Apache 2.0. Gói miễn phí có sẵn, nhưng phần model video xịn thì tính tiền.

Shop bạn cần video cho việc gì nhất: quảng cáo, giới thiệu sản phẩm hay video hướng dẫn? 👇

Link và lưu ý khi dùng mình để ở comment.`,
    page: {
      caption: `🎬 Làm video giới thiệu sản phẩm thường vướng ở khâu dựng. Có một trình dựng video AI mã nguồn mở tên HyperFrames, do HeyGen làm, hơn 108.000 sao trên GitHub.

Theo README, bạn mô tả video muốn làm hoặc đưa video quay sẵn vào, rồi gõ yêu cầu để sửa:
🎬 Làm video giới thiệu từ trang web của bạn
💬 Thêm phụ đề chạy chữ
✂️ Sửa video quay bằng điện thoại thành video đăng mạng xã hội

Bảo "chữ to hơn" hay "cắt nhanh hơn" thì nó chỉ sửa đúng chỗ đó.

Có bản chạy trên trình duyệt và app cho Windows, macOS, Linux. Gói miễn phí có sẵn, nhưng model video xịn thì tính tiền.

Shop bạn cần video cho việc gì nhất: quảng cáo, giới thiệu sản phẩm hay hướng dẫn? 👇`,
      comment: `🔗 Dự án trên GitHub: https://github.com/heygen-com/hyperframes
Dùng thử ngay trên trình duyệt, chưa cần cài: https://hyperframes.studio`,
    },
    threads: {
      text: `Video giới thiệu sản phẩm thường vướng ở khâu dựng.

Có một trình dựng video AI mã nguồn mở tên HyperFrames, hơn 108.000 sao trên GitHub. Bạn mô tả video muốn làm hoặc đưa video quay sẵn vào, rồi gõ yêu cầu sửa: thêm phụ đề, đổi chữ tiêu đề, cắt nhanh hơn. Chạy được trên trình duyệt.

Shop bạn đang cần video cho việc gì nhất?`,
      reply: `Link dự án: https://github.com/heygen-com/hyperframes

Lưu ý: gói miễn phí có sẵn, nhưng model video, giọng đọc và nhạc xịn thì tính tiền. Mình chưa tự dùng thử, thông tin lấy từ README.`,
    },
    comments: [
      `🔗 Link dự án: https://github.com/heygen-com/hyperframes
Dùng thử ngay trên trình duyệt, chưa cần cài: https://hyperframes.studio
Hướng dẫn bắt đầu: https://hyperframes.heygen.com/quickstart`,
      `⚠️ Đọc trước khi dùng:
- HyperFrames là sản phẩm của công ty HeyGen. Phần lõi mã nguồn mở theo Apache 2.0, nhưng bản Studio có gói trả phí: theo README, gói Pro 25 đô một tháng, thêm các model video, hình, giọng và nhạc xịn. Gói miễn phí tài khoản web mới được tối đa 20.000 credit một lần.
- Chạy bằng dòng lệnh thì cần Node.js 22.19 trở lên và FFmpeg. Người không biết code nên dùng bản trên trình duyệt hoặc app.
- Mình chưa tự cài, những gì nêu trên là theo README. Video đưa lên dịch vụ của bên thứ ba thì đừng đưa cảnh có thông tin khách hàng.`,
      `Anh em muốn mình tìm repo cho việc gì tiếp theo? Comment việc đang làm tay, mình đi lục GitHub giúp 👇

👉 Còn đây là những thứ mình tự làm: https://nguyentheduc.com/projects/${utm}`,
    ],
  },
  {
    kind: 'story',
    slug: 'so-cai-don-hang-hai-san',
    time: '21:00',
    note: 'Đăng kèm 1 ảnh. Nếu đã đăng chuyện dự án khác trong tuần này thì vẫn dùng được, bài không trùng chủ đề.',
    caption: `Kế toán của một doanh nghiệp bán trên cả Shopee và TikTok Shop mỗi tháng phải vào từng sàn, tải từng loại báo cáo về rồi ngồi ghép bằng tay.

Doanh nghiệp này bán nhiều nhãn hàng. Kế toán cần dữ liệu đơn hàng, income và ví của hai sàn nằm liền mạch theo ngày, tách riêng từng nhãn để đối soát.

Cái mệt nhất không phải khâu tải về. Là khâu ghép: cùng một đơn, dòng đơn hàng ở một file, dòng tiền ở file khác, mỗi sàn trình bày một kiểu. Nhiều nhãn nhân với hai sàn thì ghép tay dễ sai, mà sai rồi thì không biết sai từ đâu.

Mình cho hệ thống tự tải báo cáo mỗi ngày, lưu file gốc lên Google Drive trước, rồi chuẩn hoá hai sàn về cùng một kiểu và nối thêm vào sổ cái trong Google Sheet. Mình chọn nối thêm thay vì dán đè, để còn lịch sử và còn file gốc đối chiếu.

Có một chỗ mình luôn dặn khách: khi sàn đổi định dạng file, bước chuẩn hoá hỏng đầu tiên, nên hệ thống kiểu này cần có người xem lại.

Ở chỗ bạn, việc ghép số liệu giữa các sàn đang làm bằng tay hay đã có cách nào gọn hơn? 👇`,
    card: {
      kicker: 'CHUYỆN THẬT TỪ MỘT DỰ ÁN',
      title: 'Kế toán ghép báo cáo hai sàn bằng tay',
      rows: [['Trước', 'Tải tay', 'từng báo cáo, ghép từng đơn'], ['Sau', 'Sổ cái', 'tự tải mỗi ngày, nối vào Sheet']],
      foot: 'Shopee và TikTok Shop, nhiều nhãn hàng, đối soát theo ngày',
    },
    threads: {
      text: `Kế toán của một doanh nghiệp bán trên Shopee và TikTok Shop mỗi tháng phải tải từng báo cáo về rồi ghép bằng tay: đơn hàng một file, tiền một file, mỗi sàn một kiểu.

Mình cho hệ thống tự tải mỗi ngày, lưu file gốc lại, rồi nối vào một sổ cái trong Google Sheet. Mình nối thêm chứ không dán đè, để còn lịch sử mà đối chiếu.

Bạn đang ghép số liệu giữa các sàn bằng cách nào?`,
      reply: `Mình viết kỹ cách làm ở đây: https://nguyentheduc.com/posts/so-cai-don-hang-shopee-tiktok-shop/?utm_source=threads&utm_medium=comment&utm_campaign=daily

Chỗ dễ hỏng là khi sàn đổi định dạng file, nên hệ thống này luôn cần người xem lại.`,
    },
    comments: [
      `🔧 Ai tò mò cách làm: hệ thống tự tải 3 loại báo cáo (đơn hàng, income, ví) từ hai sàn mỗi ngày, lưu file gốc lên Google Drive, chuẩn hoá cột của hai sàn về một kiểu, gộp theo nhãn hàng rồi nối bản ghi mới vào sổ cái trong Google Sheet.`,
      `⚠️ Ba chỗ dễ vấp nếu tự làm: dán đè lên Sheet làm mất lịch sử, một đơn xuất hiện lại ở báo cáo của hai ngày liền nhau nên phải kiểm tra trùng, và sàn đổi định dạng file thì bước chuẩn hoá hỏng đầu tiên.`,
      `👉 Mình viết kỹ dự án này ở đây: https://nguyentheduc.com/posts/so-cai-don-hang-shopee-tiktok-shop/${utm}

Shop nhỏ chỉ cần tự xem số liệu thì thử Soi Shop, extension Chrome mình làm: https://soishop.vn/vi/${utm}

Muốn mình xem giúp việc nào trong công ty bạn tự động được thì nhắn Zalo 0834 869 558, buổi khám đầu miễn phí.`,
    ],
  },
];
