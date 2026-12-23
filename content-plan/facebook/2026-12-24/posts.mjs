// Five Facebook posts for one day. `cards` become 1080x1080 images, `comments` are pasted by the author under the post in order.
const utm = '?utm_source=facebook&utm_medium=comment&utm_campaign=daily';

const descPrompts = [
  ['Gom dữ kiện thật trước', `"Đây là thông tin sản phẩm: [dán thông số, chất liệu, giá, đổi trả]. CHƯA viết mô tả. Liệt kê cái đã chắc chắn, và cái còn thiếu hoặc mâu thuẫn. Thiếu thì hỏi tôi, không tự điền."`],
  ['Viết mô tả chỉ từ dữ kiện đó', `"Viết mô tả cho [Shopee / TikTok Shop] chỉ từ dữ kiện đã xác nhận. Không thêm công dụng, chứng nhận, hay chữ 'chính hãng', 'cam kết', 'số 1' khi tôi chưa đưa bằng chứng. Khoảng [150] chữ, câu ngắn."`],
  ['Đổi sang lợi ích khách quan tâm', `"Khách của tôi là [mô tả khách: tuổi, nghề, nhu cầu]. Từ bản mô tả trên, chọn 3 điều khách này quan tâm nhất và đưa lên đầu. Mỗi điều phải có dữ kiện đi kèm, không nói chung chung kiểu 'chất lượng tuyệt vời'."`],
  ['Viết sẵn câu trả lời cho câu hỏi hay gặp', `"Đoán 8 câu khách thường hỏi trước khi mua món này (size, màu thật, giao bao lâu, đổi trả). Với mỗi câu, soạn câu trả lời chỉ từ dữ kiện đã có. Câu nào tôi chưa có dữ kiện thì đánh dấu [CẦN HỎI] và để trống."`],
  ['Bắt nó soát lỗi trước khi đăng', `"Đọc lại toàn bộ mô tả như một người khó tính. Liệt kê mọi câu có thể khiến khách nhận hàng thấy khác mô tả, và mọi chỗ hứa điều tôi chưa cho phép. Sửa từng chỗ, rồi cho tôi bản cuối cùng kèm danh sách những gì tôi cần tự kiểm tra lại."`],
];

export default [
  {
    kind: 'prompt',
    slug: 'mo-ta-san-pham-khong-bia',
    time: '08:00',
    note: 'Đăng kèm cả bộ ảnh. Câu lệnh có trong comment để người đọc copy được.',
    caption: `😱 Đừng bảo AI "viết mô tả sản phẩm cho tôi". Nó sẽ tự thêm "chính hãng", "bảo hành 12 tháng", "chất liệu cao cấp" mà bạn chưa hề nói. Khách mua về thấy khác là hoàn đơn, còn sàn thì có thể xử lý shop bạn vì mô tả sai.

Đây là 5 CÂU LỆNH để AI chỉ viết từ những gì bạn đã có 👇`,
    page: {
      caption: `📝 Mô tả sản phẩm do AI viết thường hỏng ở một chỗ: nó tự thêm điều shop chưa từng nói. "Chính hãng", "bảo hành", "chất liệu cao cấp" xuất hiện từ đâu không ai biết.

Khách nhận hàng thấy khác mô tả là hoàn đơn. Cách chữa là bắt AI đi theo thứ tự: gom dữ kiện thật trước, viết sau, rồi tự soát lỗi.

5 câu lệnh nằm trong ảnh. Bản chữ để copy mình dán ở comment đầu tiên 👇

Bạn hay gặp lỗi nào nhất ở mô tả AI viết: bịa thông số, bịa lời hứa, hay văn nghe sáo?`,
      comment: `${descPrompts.map(([title, text], i) => `${i + 1}. ${title}\n${text}`).join('\n\n')}

Chỗ trong [ngoặc vuông] thì thay bằng thông tin của shop bạn.

👉 Shop bán trên Shopee và TikTok Shop muốn gom báo cáo về một chỗ thì xem Soi Shop, extension Chrome mình làm: https://soishop.vn/vi/?utm_source=fanpage&utm_medium=comment&utm_campaign=daily`,
    },
    label: 'CÂU LỆNH CLAUDE',
    cards: descPrompts,
    comments: [
      `${descPrompts.map(([title, text], i) => `${i + 1}️⃣ ${title}\n${text}`).join('\n\n')}`,
      `Chỗ trong [ngoặc vuông] thì thay bằng thông tin của shop bạn. Bước 1 và bước 5 đừng bỏ: một bước giữ AI không bịa, một bước bắt nó tự tìm chỗ bịa còn sót.`,
      `Anh em bán mặt hàng gì thì comment bên dưới, mình viết bộ câu hỏi khách hay hỏi riêng cho ngành đó 👇

👉 Còn ai muốn tự làm website, tool cho shop bằng AI dù không biết code thì xem khoá mình đang làm: https://nguyentheduc.com/products/claude-code-opc/${utm}`,
    ],
  },
  {
    kind: 'news',
    slug: 'zalo-pc-dich-ai-chep-chu-tu-anh',
    time: '11:30',
    note: 'Đăng kèm 1 ảnh. LƯU Ý: mình không mở được bài gốc trên CafeF và chỉ tìm thấy CafeF nói về phần Dịch AI trên Zalo PC (bài đăng khoảng 16/12, ngày suy ra từ đường dẫn). Đức bấm link đọc lại và tự thử trên Zalo PC của mình trước khi đăng. Nếu máy bạn chưa thấy mục Dịch thì sửa caption thành "đang triển khai dần".',
    caption: `💻 Khách gửi ảnh chụp địa chỉ, số tài khoản, hoá đơn... và bạn ngồi gõ lại từng chữ trên máy tính? Zalo PC đang có sẵn cách đỡ mất công hơn.

Theo CafeF, tháng 12 này Zalo bổ sung thêm tiện ích cho bản máy tính:
👉 Dịch AI: rê chuột vào tin nhắn, bấm chuột phải, chọn Dịch. Khỏi chép sang chỗ khác để dịch.
👉 Sao chép chữ từ ảnh: lấy thẳng phần chữ trong ảnh khách gửi, khỏi gõ lại. Bản này trên điện thoại ra từ trước, nay có trên máy tính.

Nếu là shop của mình, mình thử 2 việc ngay hôm nay:
1. Cập nhật Zalo PC lên bản mới nhất.
2. Thử với một tấm ảnh địa chỉ hoặc hoá đơn có chữ rõ. Ảnh mờ hay chữ viết tay thì đừng tin 100%, đọc lại số tiền và số tài khoản bằng mắt trước khi chuyển hay ghi đơn.

Shop bạn đang gõ lại chữ từ ảnh khách gửi nhiều nhất ở khâu nào? 👇`,
    card: {
      kicker: 'ZALO PC · THÁNG 12/2026',
      title: 'Zalo PC: dịch tin nhắn, chép chữ từ ảnh',
      rows: [['Dịch AI', 'CHUỘT PHẢI', 'rê vào tin nhắn rồi chọn Dịch'], ['Chữ từ ảnh', 'TRÊN PC', 'sao chép khỏi gõ lại']],
      foot: 'Theo CafeF. Nên tự thử trên máy mình trước khi dùng cho việc quan trọng',
    },
    comments: [
      `📌 Nguồn mình dựa vào: bài "Zalo gửi thông báo mới đến tất cả người dùng" trên CafeF: https://cafef.vn/zalo-gui-thong-bao-moi-den-tat-ca-nguoi-dung-18826121614435575.chn

Bài đó cũng nhắc tới ký và kiểm tra chữ ký số ngay trên Zalo, anh em tự đọc thêm.`,
      `Bản chép chữ từ ảnh trên điện thoại ra từ khoảng tháng 4/2026, có báo như Thương Gia Online đưa tin: https://thuonggiaonline.vn/zalo-ra-mat-tinh-nang-ai-giup-sao-chep-chu-tu-anh-tich-hop-openclaw-post569546.html

Mình chưa tự thử bản trên máy tính, nên anh em máy nào chưa thấy tuỳ chọn thì có thể là chưa được cập nhật tới.`,
      `⚠️ Tin nhắn chứa số tài khoản, tiền, địa chỉ thì luôn đối chiếu lại bằng mắt. AI đọc nhầm một số là chuyển nhầm tiền.

👉 Anh em tự động hoá việc chép đơn từ Zalo sang Sheet thì xem cách mình làm: https://nguyentheduc.com/posts/xu-ly-don-hang-zalo-bang-gemini/${utm}`,
    ],
  },
  {
    kind: 'astra',
    slug: 'astra-63-video-va-trang-san-pham',
    time: '15:00',
    note: 'Bài dẫn về oder.vn, link chỉ nằm ở comment cuối. Đăng kèm cả 4 ảnh showcase. Mình không xem được video nên khung hình lấy theo vị trí, Đức xem ảnh trước khi đăng, khung nào xấu thì bỏ.',
    caption: `🎬 Một đoạn video giới thiệu công cụ, theo lời tác giả mất đúng 2 phút. Một video dọc giới thiệu biệt thự, tác giả nói là lần thử đầu tiên.

Astra 6.3 mới ra ngày 11/12. Trên mạng có kho gần 2.900 sản phẩm người ta làm bằng bản này, hôm nay mình chọn 4 cái cùng một chủ đề: làm video và trang giới thiệu để bán hàng 🎥

1️⃣ Một bộ kỹ năng làm video, theo lời tác giả tốn chưa tới 2 đô
2️⃣ Video 22 giây giới thiệu biệt thự, làm dọc cho điện thoại, tác giả nói đây là lần thử đầu
3️⃣ Video 20 giây giới thiệu một công cụ làm poster, theo lời tác giả mất 2 phút
4️⃣ Đoạn giới thiệu dựng từ bản thiết kế lại trang chủ, theo tác giả ra ngay lần đầu

Với người bán hàng, mình thấy số 2 và số 3 gần việc thật nhất. Kết quả họ khoe thường là bản đẹp nhất sau nhiều lần thử.

Nếu có nó trong tay, bạn muốn làm video hay trang sản phẩm cho món nào trước? Câu lệnh để làm thử mình để ở comment 👇`,
    shots: [
      { title: 'Bộ kỹ năng làm video', text: 'Video 85 giây giới thiệu bộ kỹ năng làm video. Theo tác giả, tốn chưa tới 2 đô và cho tặng miễn phí.', by: '@caesarscales', cols: 1, frames: [{ mp4: 'https://video.twimg.com/amplify_video/2131510173697196032/vid/avc1/1920x1080/SdP7u7if0x8UmUpx.mp4', at: 0.25 }, { mp4: 'https://video.twimg.com/amplify_video/2131510173697196032/vid/avc1/1920x1080/SdP7u7if0x8UmUpx.mp4', at: 0.7 }] },
      { title: 'Video giới thiệu biệt thự', text: 'Video 22 giây làm dọc cho điện thoại. Theo tác giả, lần thử đầu tiên, tự chọn màu và dặn chi tiết.', by: '@Eman_graphic', cols: 2, frames: [{ mp4: 'https://video.twimg.com/amplify_video/2131837520824438784/vid/avc1/1080x1920/ZtZ8T5gifSls3oqh.mp4', at: 0.25 }, { mp4: 'https://video.twimg.com/amplify_video/2131837520824438784/vid/avc1/1080x1920/ZtZ8T5gifSls3oqh.mp4', at: 0.7 }] },
      { title: 'Video giới thiệu công cụ', text: 'Video 20 giây giới thiệu công cụ biến chữ thành poster. Theo tác giả, mất 2 phút.', by: '@vista8', cols: 1, frames: [{ mp4: 'https://video.twimg.com/amplify_video/2131543343398264832/vid/avc1/1920x1080/ALiPBSvzyIVh37zr.mp4', at: 0.25 }, { mp4: 'https://video.twimg.com/amplify_video/2131543343398264832/vid/avc1/1920x1080/ALiPBSvzyIVh37zr.mp4', at: 0.7 }] },
      { title: 'Giới thiệu từ trang chủ mới', text: 'Nhờ AI dựng đoạn giới thiệu từ bản thiết kế lại trang chủ. Theo tác giả, một lần là xong.', by: '@quintanilha', cols: 1, frames: [{ mp4: 'https://video.twimg.com/amplify_video/2131524561954799616/vid/avc1/1920x1080/FMOufsdvZ1AfzzPk.mp4', at: 0.25 }, { mp4: 'https://video.twimg.com/amplify_video/2131524561954799616/vid/avc1/1920x1080/FMOufsdvZ1AfzzPk.mp4', at: 0.7 }] },
    ],
    comments: [
      `1️⃣ Thử nhờ AI làm video quảng bá
"Làm video 30 giây giới thiệu [tên sản phẩm]. Nội dung: [3 ý chính]. Dùng ảnh và logo tôi đưa, không tự thêm giá hay lời hứa. Trước khi làm, liệt kê các bước và chi phí ước tính để tôi duyệt."

Bản gốc của @caesarscales: https://x.com/caesarscales/status/2131510726233935972
Tác giả ghép Astra với một công cụ video khác. Chi phí dưới 2 đô và chuyện cho tặng miễn phí là lời họ, mình không kiểm chứng được.`,
      `2️⃣ Thử làm video dọc giới thiệu sản phẩm
"Làm video dọc 9:16 dài khoảng [20] giây giới thiệu [tên sản phẩm / căn nhà]. Dùng logo và màu [mã màu] của tôi. Nội dung: [3 ý chính]. Chỉ dùng chữ tôi đưa, không tự thêm giá hay lời hứa."

Bản gốc của @Eman_graphic (tiếng Ả Rập): https://x.com/Eman_graphic/status/2131837626034360676
Tác giả nói đây là lần thử đầu và mình không kiểm chứng được phần còn lại.`,
      `3️⃣ Thử làm video giới thiệu công cụ, app
"Làm video 20 giây giới thiệu [tên công cụ]. Mở bằng vấn đề người dùng hay gặp, rồi cho thấy cách công cụ giải quyết. Kết bằng tên và cách dùng thử. Chữ trên hình viết bằng tiếng Việt có dấu."

Bản gốc của @vista8 (tiếng Trung): https://x.com/vista8/status/2131543626572501395
Con số 2 phút là theo lời tác giả. Câu lệnh mình viết lại, không phải bản gốc.`,
      `4️⃣ Thử dựng đoạn giới thiệu từ trang chủ
"Đây là bản thiết kế trang chủ mới của shop: [ảnh hoặc link]. Làm đoạn video 20 giây giới thiệu trang này theo thứ tự cuộn từ trên xuống. Dùng đúng chữ trên trang, không thêm nội dung."

Bản gốc của @quintanilha (tiếng Bồ Đào Nha): https://x.com/quintanilha/status/2131524827253293117
Tác giả nói ra ngay lần đầu, mình không kiểm chứng được.`,
      `⚠️ Mấy điều nên nhớ: câu lệnh ở trên là mình viết lại để làm thử, không phải câu gốc của tác giả. Kết quả họ khoe thường là bản đẹp nhất trong nhiều lần thử. Làm cho shop thì luôn đối chiếu lại giá, màu, chữ trên bao bì với sản phẩm thật trước khi đăng.`,
      `👉 Muốn dùng Astra 6.3 mà ngại tự đăng ký thì bên mình có gói theo tháng. Đây là dịch vụ của mình, link: https://oder.vn/?utm_source=facebook&utm_medium=comment&utm_campaign=astra63

Hoặc nhắn Zalo 0834 869 558 để hỏi trước.`,
    ],
  },
  {
    kind: 'repo',
    slug: 'repo-cap-quay-man-hinh-huong-dan',
    time: '18:30',
    note: 'Đăng kèm ảnh chụp trang repo. Số sao lấy từ trang chủ cap.so (khoảng 26.100), mình không mở được API GitHub hôm nay nên Đức mở trang repo xem lại số sao và mục License trước khi đăng. Mình chưa tự cài Cap.',
    captures: ['https://github.com/CapSoftware/Cap'],
    caption: `🎥 Muốn quay màn hình hướng dẫn khách cách đặt hàng, cách dùng sản phẩm, mà ngại trả tiền hàng tháng cho app quay? Có phần mềm miễn phí, mã nguồn mở, trang chủ ghi hơn 26.000 sao trên GitHub.

Tên nó là Cap, người làm giới thiệu là bản mã nguồn mở thay cho Loom. Mình đọc README thì thấy:
🎬 Quay màn hình, kèm camera và micro
⚡ Chế độ Instant: quay xong có luôn đường link để gửi khách
✂️ Chế độ Studio: quay về máy, cắt, thêm nền, phóng to chỗ cần chỉ, thêm phụ đề
💻 Có bản cho macOS, Windows, Linux
🔒 Muốn thì tự cài lên máy chủ riêng, video không phải nằm ở chỗ người khác

Hợp với chủ shop làm video hướng dẫn dùng sản phẩm, hướng dẫn nhân viên mới, hay quay lỗi gửi cho người làm kỹ thuật.

Mình chưa tự cài, nên mấy điểm trên là theo README. Link và lưu ý khi dùng mình để ở comment.

Bạn đang quay hướng dẫn cho khách bằng cách nào, điện thoại hay quay màn hình máy tính? 👇`,
    page: {
      caption: `🎥 Khách hỏi đi hỏi lại cùng một câu: đặt hàng ở đâu, bấm chỗ nào, dùng thế nào. Quay một đoạn video màn hình rồi gửi link sẽ nhanh hơn gõ giải thích.

Có một phần mềm miễn phí, mã nguồn mở tên Cap làm đúng việc đó, người làm giới thiệu là bản thay cho Loom:
🎬 Quay màn hình kèm camera và micro
⚡ Quay xong có ngay đường link gửi cho khách
✂️ Hoặc quay về máy rồi cắt, thêm nền, phụ đề trước khi gửi
💻 Có cho macOS, Windows, Linux

Muốn giữ video ở máy chủ riêng thì tự cài được, nhưng phần này cần biết kỹ thuật.

Link dự án mình để ở comment.

Bạn đang hướng dẫn khách bằng cách nào, nhắn chữ hay gửi video? 👇`,
      comment: `🔗 Link dự án: https://github.com/CapSoftware/Cap
Tải app và xem hướng dẫn: https://cap.so`,
    },
    threads: {
      text: `Khách hỏi đi hỏi lại cùng một câu thì đừng gõ giải thích nữa, quay một đoạn màn hình rồi gửi link.

Có phần mềm miễn phí, mã nguồn mở tên Cap, quay xong là có link gửi ngay. Hoặc quay về máy, cắt và thêm phụ đề rồi mới gửi.

Chạy trên Windows, macOS và Linux.

Bạn đang hướng dẫn khách bằng chữ hay bằng video?`,
      reply: `Link dự án: https://github.com/CapSoftware/Cap

Lưu ý: muốn tự cài máy chủ riêng thì cần biết Docker. Dùng bản có sẵn thì xem điều khoản và gói miễn phí trên trang chủ cap.so.`,
    },
    label: 'PHẦN MỀM MIỄN PHÍ',
    cards: [
      ['Quay màn hình, có link ngay', 'Quay màn hình kèm camera và micro, quay xong có luôn link gửi khách. Hợp để hướng dẫn cách đặt hàng hay cách dùng sản phẩm.', 'Hơn 26.000 sao GitHub', 'github.com/CapSoftware/Cap'],
      ['Quay về máy rồi chỉnh', 'Chế độ Studio quay lưu trên máy, cắt đoạn thừa, thêm nền, phóng to chỗ cần chỉ, thêm phụ đề trước khi gửi.', 'Miễn phí, mã nguồn mở', 'github.com/CapSoftware/Cap'],
      ['Windows, macOS, Linux', 'Có bản cài cho cả 3 hệ điều hành. Ai muốn giữ video ở máy chủ riêng thì tự cài được, cần biết Docker.', 'Theo README của dự án', 'github.com/CapSoftware/Cap'],
    ],
    comments: [
      `🔗 Link dự án: https://github.com/CapSoftware/Cap
Tải app và xem hướng dẫn: https://cap.so`,
      `⚠️ Đọc trước khi dùng:
- Mình chưa tự cài, mấy điểm trong bài là theo README của dự án.
- Có hai cách dùng: dùng bản có sẵn của họ (xem gói miễn phí và giá trên trang chủ), hoặc tự cài lên máy chủ riêng bằng Docker. Cách thứ hai cần người biết kỹ thuật.
- Giấy phép mã nguồn mở có điều kiện riêng, ai định dùng cho công ty thì đọc mục License trên trang GitHub.
- Quay màn hình thì nhớ tắt thông báo và đóng tab có thông tin khách trước khi bấm quay.`,
      `Anh em muốn mình tìm repo cho việc gì tiếp theo? Comment việc đang làm tay, mình đi lục GitHub giúp 👇

👉 Còn đây là những thứ mình tự làm: https://nguyentheduc.com/projects/${utm}`,
    ],
  },
  {
    kind: 'story',
    slug: 'chup-hoa-don-ai-doc-vao-sheet',
    time: '21:00',
    note: 'Đăng kèm 1 ảnh.',
    caption: `Nhân viên mở từng tấm ảnh hoá đơn ra, nhìn rồi gõ lại từng dòng vào Google Sheet. Hôm nào nhiều ảnh thì cả buổi chỉ làm đúng việc đó.

Một khách nhờ mình xem giúp chuyện này. Mình hỏi vì sao không mua phần mềm đọc hoá đơn có sẵn. Dữ liệu của họ nằm sẵn trên Sapo, và phần thiếu trong ảnh phải bù từ đó. Công cụ chỉ đọc ảnh rồi dừng thì mới giải quyết được nửa việc.

Mình dựng một luồng chạy: nhân viên bỏ ảnh vào một thư mục Google Drive, AI đọc ảnh rồi ghi các trường vào Sheet. Ảnh nào thiếu trường thì lấy mã đơn đọc được, hỏi Sapo, điền nốt vào cùng dòng.

Bản đầu mình làm hỏng: cho chạy cả đống ảnh một lượt thì nó chậm rồi dừng giữa chừng, mình phải đi tìm xem ảnh nào đã vào Sheet, ảnh nào chưa. Mình sửa thành xử lý từng ảnh một, ảnh nào lỗi thì chỉ ảnh đó dừng.

Mình cũng không tin AI đọc đúng hoàn toàn. Nhân viên vẫn liếc qua Sheet và sửa những dòng nghi ngờ, thay vì để dữ liệu đi thẳng sang bước sau.

Shop bạn mỗi tuần có bao nhiêu ảnh hoá đơn phải gõ tay? Kể mình nghe, mình nói thẳng là tự động được hay không 👇`,
    threads: {
      text: `Một khách của mình có nhân viên mở từng ảnh hoá đơn rồi gõ lại vào Google Sheet.

Mình dựng luồng cho AI đọc ảnh, ghi vào Sheet, ảnh thiếu trường thì tra nốt từ Sapo. Nhưng bản đầu cho chạy cả đống ảnh một lượt thì nó chạy chậm rồi dừng giữa chừng. Mình sửa thành xử lý từng ảnh một.

Nhân viên vẫn liếc lại Sheet, vì AI đọc không đúng hoàn toàn.

Mỗi tuần bạn phải gõ tay bao nhiêu ảnh hoá đơn?`,
      reply: `Mình viết kỹ cách làm ở đây: https://nguyentheduc.com/posts/doc-anh-hoa-don-len-sheet/?utm_source=threads&utm_medium=comment&utm_campaign=daily

Nếu mỗi tuần chỉ vài ảnh thì cứ gõ tay, dựng luồng cho vài ảnh là tốn công hơn lợi.`,
    },
    card: {
      kicker: 'CHUYỆN THẬT TỪ MỘT DỰ ÁN',
      title: 'Nhân viên gõ tay từng ảnh hoá đơn',
      rows: [['Trước', 'Gõ tay', 'mở từng ảnh, gõ vào Sheet'], ['Sau', 'AI đọc', 'ảnh vào Sheet, thiếu thì tra Sapo']],
      foot: 'Vẫn có người liếc lại những dòng nghi ngờ',
    },
    comments: [
      `🔧 Ai tò mò cách làm: ảnh nằm trong một thư mục Google Drive, n8n lấy từng ảnh một, AI đọc ảnh rồi ghi vào Google Sheet. Trường nào thiếu thì n8n lấy mã đơn, gọi API Sapo để điền nốt.`,
      `⚠️ Chỗ dễ hỏng: xử lý cả đống ảnh một lượt thì dễ chạm giới hạn thời gian chạy. Cắt nhỏ ra, mỗi lượt một ảnh. Và đừng để dữ liệu đi thẳng sang bước sau khi chưa ai nhìn lại.`,
      `👉 Mình viết kỹ dự án này ở đây: https://nguyentheduc.com/posts/doc-anh-hoa-don-len-sheet/${utm}

Muốn mình xem giúp việc nào trong công ty bạn tự động được thì nhắn Zalo 0834 869 558, buổi khám đầu miễn phí.`,
    ],
  },
];
