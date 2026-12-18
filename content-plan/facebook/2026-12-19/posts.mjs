// Five Facebook posts for 2026-12-19. `cards` become 1080x1080 images, `comments` are pasted by the author under the post in order.
const utm = '?utm_source=facebook&utm_medium=comment&utm_campaign=daily';

const stockPrompts = [
  ['Đọc file tồn kho trước khi tính', `"Đọc file tồn kho tôi gửi. CHƯA kết luận. Cho tôi biết: có bao nhiêu mã hàng, cột nào là số lượng, giá vốn, ngày nhập. Mã nào thiếu ngày nhập hoặc giá vốn thì liệt kê riêng, không tự điền."`],
  ['Tìm hàng nằm kho lâu nhất', `"Với từng mã, tính số ngày nằm kho tính từ ngày nhập tới [ngày hôm nay]. Lập danh sách 15 mã nằm lâu nhất, ghi số lượng và tổng tiền vốn đang chôn. Mã nào bán được trong [60] ngày gần đây thì đánh dấu riêng."`],
  ['Chia hàng theo cách xử lý', `"Chia hàng tồn lâu thành 3 nhóm: nên giảm giá, nên bán kèm với món bán chạy, nên ngưng nhập. Mỗi mã ghi 1 dòng lý do dựa trên số liệu trong file. Mã nào dữ liệu quá ít thì ghi 'chưa đủ căn cứ'."`],
  ['Tính mức giảm không bán lỗ', `"Tôi muốn xả nhóm hàng giảm giá. Với từng mã, tính giá thấp nhất để không lỗ sau phí sàn [x]% và phí ship shop chịu [số]đ. Nêu rõ phép tính và giả định, mã nào đã lỗ sẵn thì báo riêng."`],
  ['Soạn tin xả hàng nghe như người nhắn', `"Viết 3 tin Zalo ngắn báo khách cũ về đợt xả [nhóm hàng], mỗi tin dưới 3 câu, giọng chủ shop nhắn tay. Không dùng 'số lượng có hạn', không hứa điều tôi chưa nói. Chỉ nhắc đúng mức giảm: [mức giảm]."`],
];

const FB_THANHNIEN = 'https://thanhnien.vn/facebook-messenger-dong-loat-loi-tren-toan-cau-185261214115215338.htm';
const FB_VTV = 'https://vtv.vn/meta-khoi-phuc-cac-nen-tang-sau-su-co-dien-rong-100261215062821834.htm';
const FB_CAFEF = 'https://cafef.vn/facebook-gap-su-co-toan-cau-nguoi-dung-khong-the-dang-bai-gui-anh-188261214133541057.chn';

export default [
  {
    kind: 'prompt',
    slug: 'xa-hang-ton-cuoi-nam',
    time: '08:00',
    note: 'Đăng kèm cả bộ ảnh. Câu lệnh đầy đủ nằm ở comment để người đọc copy.',
    caption: `😱 Cuối năm, hàng tồn nằm đó và bạn nhờ AI "gợi ý cách xả kho". Nó dễ gợi ý giảm đồng loạt, kể cả món giảm xong là lỗ.

5 câu lệnh để biết món nào nằm lâu nhất, giảm tối đa bao nhiêu thì chưa lỗ, rồi mới nhắn khách 👇

Lưu lại kẻo trôi.`,
    page: {
      caption: `📦 Cuối năm là lúc nhìn lại kho. Hàng nằm lâu vừa chôn vốn vừa chiếm chỗ, mà xả sai cách thì bán xong còn lỗ hơn để đó.

Cách khác: cho AI đọc file tồn kho trước, tìm món nằm lâu nhất, tính mức giảm tối đa còn không lỗ, rồi mới soạn tin báo khách cũ.

5 câu lệnh nằm trong ảnh. Bản chữ để copy mình dán ở comment đầu tiên 👇

⚠️ Con số AI trả về là để bạn tham khảo, hãy cộng lại vài mã bằng tay trước khi giảm giá thật.

Hàng tồn của shop bạn nằm nhiều nhất ở nhóm nào?`,
      comment: `${stockPrompts.map(([title, text], i) => `${i + 1}. ${title}\n${text}`).join('\n\n')}

Chỗ trong [ngoặc vuông] thì thay bằng số của shop bạn.`,
    },
    label: 'CÂU LỆNH XẢ HÀNG TỒN',
    cards: stockPrompts,
    comments: [
      `${stockPrompts.map(([title, text], i) => `${i + 1}. ${title}\n${text}`).join('\n\n')}

Chỗ trong [ngoặc vuông] thì thay bằng số của shop bạn. Trước khi giảm giá thật, cộng lại vài mã bằng tay để chắc AI tính đúng.`,
      `Bạn bán ngành nào thì comment bên dưới, mình viết lại câu số 3 cho đúng ngành đó 👇

👉 Muốn theo dõi hàng và đơn Shopee, TikTok Shop trên cùng một chỗ thì xem Soi Shop, extension Chrome mình làm: https://soishop.vn/vi/${utm}`,
    ],
  },
  {
    kind: 'news',
    slug: 'facebook-su-co-14-12-nguoi-ban',
    time: '11:30',
    note: 'Đăng kèm 1 ảnh. Đây là tin ngày 14/12 (5 ngày trước). Chưa mở được bài gốc (môi trường cloud chặn báo Việt Nam), tin lấy từ tóm tắt tìm kiếm của nhiều báo. Đức bấm 3 link ở comment đầu đọc lại trước khi đăng, nhất là giờ bắt đầu sự cố và chuyện nguyên nhân chưa được công bố. Phần "việc nên làm" là ý kiến của mình, không phải của báo.',
    caption: `🚨 Facebook sập trưa 14/12, shop nào bán chỉ qua Messenger là đứng hình.

Theo các báo, Facebook, Messenger, Instagram, WhatsApp cùng gặp lỗi trên diện rộng. Nhiều người bán không gửi được ảnh sản phẩm, video giới thiệu, không livestream được để tư vấn khách. Messenger báo "Không thể gửi" với ảnh, trong khi tin nhắn chữ vẫn đi.

Theo VTV, phần lớn dịch vụ chạy lại vào chiều cùng ngày. Meta chưa công bố nguyên nhân.

Mất vài giờ không phải chuyện lớn. Nhưng khách đang hỏi giá giữa trưa mà không nhận được ảnh thì họ sang shop khác ngay.

Nếu là shop của mình, mình làm 3 việc ngay tuần này:
1. Xin số Zalo hoặc số điện thoại của khách quen, đừng để họ chỉ nằm trong hộp thư Messenger.
2. Lưu sẵn ảnh, bảng giá, bảng size trong một thư mục trên điện thoại để gửi qua kênh khác khi cần.
3. Ghim số Zalo của shop ở đầu trang, ngay chỗ khách nhìn thấy.

Bạn bán hàng chủ yếu qua kênh nào, và nếu kênh đó sập một buổi thì có kênh dự phòng chưa? 👇`,
    card: {
      kicker: 'FACEBOOK · SỰ CỐ 14/12/2026',
      title: 'Facebook sập giữa trưa, shop bán qua Messenger kẹt',
      rows: [['Lỗi chính', 'GỬI ẢNH', 'tin nhắn chữ vẫn đi được'], ['Khắc phục', 'CHIỀU 14/12', 'theo VTV, chưa rõ nguyên nhân']],
      foot: 'Nguồn: Thanh Niên, VTV, CafeF',
    },
    comments: [
      `📌 Nguồn mình đọc:
- Thanh Niên: ${FB_THANHNIEN}
- VTV: ${FB_VTV}
- CafeF: ${FB_CAFEF}`,
      `Mình chưa thấy Meta công bố nguyên nhân, nên đừng vội tin những bài đoán lý do. Mỗi báo ghi mốc thời gian lỗi hơi khác nhau, mình chỉ ghi "trưa 14/12". Ai bị ảnh hưởng hôm đó thì kể xem mất khoảng bao lâu nhé.`,
      `👉 Shop nào đang bán trên Shopee và TikTok Shop thì xem Soi Shop mình làm, extension Chrome đồng bộ báo cáo ngay trên máy bạn, dùng thử 3 ngày: https://soishop.vn/vi/${utm}`,
    ],
  },
  {
    kind: 'astra',
    slug: 'astra-63-ai-xem-video',
    time: '15:00',
    note: 'Bài dẫn về oder.vn, link chỉ nằm ở comment cuối. Đăng kèm cả 4 ảnh showcase. Mình không xem được video nên khung hình chọn theo vị trí, Đức xem lại ảnh trước khi đăng, nhất là bài số 2 (video dài 4 phút rưỡi).',
    caption: `😱 Đưa cho AI một đoạn video, nó xem rồi làm ra cả video giải thích có mũi tên, lồng tiếng. Một việc khác, nó xem video người ta đánh đàn rồi dựng thành bài học từng nốt.

Đó là Astra 6.3, mới ra ngày 11/12, và điểm mới là nó xem được video. Mình lọc trong kho showcase 4 sản phẩm cùng kiểu "đưa video vào, ra thứ khác" 👇

1️⃣ Đưa clip một bàn thắng, ra video phân tích 90 giây có mũi tên và lồng tiếng. Theo lời tác giả, xong trong 30 phút. Bio của tác giả có ghi OpenAI
2️⃣ Từ một buổi diễn guitar, ra bài học 4 phút rưỡi có chú thích trên hình. Theo lời tác giả, giống 99% những gì anh ấy cần
3️⃣ Đưa video một trận game đối kháng, ra video bình luận 87 giây
4️⃣ Gửi video một người chơi đàn kèm đúng một câu nhờ, ra bản nhạc tab. Theo lời tác giả

Với người bán hàng, mình thấy hợp nhất là số 1 và số 2: đưa video livestream hoặc video hướng dẫn đóng gói vào, ra bản phân tích và tài liệu cho nhân viên mới.

Nếu AI xem được video quay của shop bạn, bạn bắt nó xem cái gì trước? Câu lệnh để làm thử mình để ở comment 👇`,
    shots: [
      { title: 'Clip bàn thắng thành video', text: 'Từ clip bàn thắng, ra video 90 giây có mũi tên, lồng tiếng. Theo tác giả: 30 phút.', by: '@TheMoustafa_', cols: 1, frames: [{ mp4: 'https://video.twimg.com/amplify_video/2131468514510901248/vid/avc1/2160x1080/LLbJheHKu5Jqv2dP.mp4', at: 0.2 }, { mp4: 'https://video.twimg.com/amplify_video/2131468514510901248/vid/avc1/2160x1080/LLbJheHKu5Jqv2dP.mp4', at: 0.7 }] },
      { title: 'Buổi diễn thành bài học', text: 'Từ một buổi diễn guitar năm 1969, ra bài học 4,6 phút có chú thích trên hình và bản nhạc.', by: '@gakonst', cols: 1, frames: [{ mp4: 'https://video.twimg.com/amplify_video/2131513622597890048/vid/avc1/1920x1080/hXHN6crTBfiZrBbw.mp4', at: 0.2 }, { mp4: 'https://video.twimg.com/amplify_video/2131513622597890048/vid/avc1/1920x1080/hXHN6crTBfiZrBbw.mp4', at: 0.7 }] },
      { title: 'Trận đấu thành video bình luận', text: 'Từ bản ghi một trận game đối kháng, ra video bình luận 87 giây.', by: '@gamemangaanime', cols: 1, frames: [{ mp4: 'https://video.twimg.com/amplify_video/2131524507374694400/vid/avc1/1366x768/ix_ebtEGn65D6UIt.mp4', at: 0.2 }, { mp4: 'https://video.twimg.com/amplify_video/2131524507374694400/vid/avc1/1366x768/ix_ebtEGn65D6UIt.mp4', at: 0.7 }] },
      { title: 'Video đánh đàn thành bản nhạc', text: 'Gửi video chơi đàn kèm một câu nhờ, ra bản nhạc tab. Tác giả chỉ nhờ đúng một câu.', by: '@TacKn79', cols: 1, frames: [{ mp4: 'https://video.twimg.com/amplify_video/2131744611022630912/vid/avc1/1280x720/13mpIs4YgSRxFLP2.mp4', at: 0.2 }, { mp4: 'https://video.twimg.com/amplify_video/2131744611022630912/vid/avc1/1280x720/13mpIs4YgSRxFLP2.mp4', at: 0.7 }] },
    ],
    comments: [
      `1️⃣ Thử bắt AI soi lại video livestream
"Tôi gửi video một buổi livestream bán hàng dài [30] phút. Xem hết rồi chỉ ra: 3 đoạn nói dài dòng, 3 câu chốt đơn nói hay, và 3 chỗ tôi bỏ qua câu hỏi của khách. Mỗi ý ghi mốc thời gian. Chỉ dựa vào video, không đoán số người xem."

Bản gốc của TheMoustafa_ (phân tích một bàn thắng): https://x.com/TheMoustafa_/status/2131471102853722370`,
      `2️⃣ Thử làm tài liệu cho nhân viên mới từ video
"Đây là video tôi quay cách [đóng gói hàng / pha chế / sử dụng máy]. Làm thành bài hướng dẫn cho nhân viên mới: chia từng bước, chú thích ngay trên hình, kèm bản chữ để in. Chỗ nào video quay không rõ thì hỏi tôi, đừng tự bịa."

Bản gốc của gakonst (bài học từ buổi diễn): https://x.com/gakonst/status/2131513729556815971`,
      `3️⃣ Thử làm video giới thiệu có lời bình
"Đây là video tôi quay [sản phẩm / quy trình làm hàng]. Viết lời bình khoảng 60 giây, giọng chủ shop nói chuyện, nhấn vào 3 điểm khách hay hỏi: [điểm 1], [điểm 2], [điểm 3]. Không thêm thông số tôi chưa đưa."

Bản gốc của gamemangaanime (bình luận một trận đấu): https://x.com/gamemangaanime/status/2131524861654876578`,
      `4️⃣ Thử đổi video thành bảng ghi chép
"Đây là video buổi [họp / tập huấn] của đội. Ghi lại thành biên bản có mốc thời gian: các việc đã chốt, ai làm, hạn chót. Câu nào nghe không rõ thì đánh dấu để tôi kiểm lại."

Bản gốc của TacKn79 (video đàn thành bản nhạc): https://x.com/TacKn79/status/2131744659064172714`,
      `📌 Nói trước cho công bằng: đây là những bản được người ta chọn khoe. Làm lần đầu chưa chắc ra như vậy, thường phải sửa vài lượt. Các câu lệnh trên là mình viết lại theo ý tưởng, không phải câu lệnh gốc của tác giả. Mấy ví dụ này là âm nhạc và trận đấu, chưa phải việc bán hàng, nên mình chưa thể nói nó xem video livestream của shop có tốt không.

Xem cả kho showcase: https://github.com/flowith-ai/awesome-gpt-6.3-astra`,
      `👉 Bản 6.3 đang mở dần cho các gói trả phí. Ai muốn dùng thử cho công việc thì bên mình có gói theo tháng, xem ở đây: https://oder.vn/?utm_source=facebook&utm_medium=comment&utm_campaign=astra63

Chưa biết gói nào hợp thì nhắn Zalo mình: 0834 869 558`,
    ],
  },
  {
    kind: 'repo',
    slug: 'repo-paperless-ngx-het-giay-to',
    time: '18:30',
    note: 'Đăng kèm cả bộ ảnh chụp trang repo. Link để ở comment. Số sao mình chưa kiểm được hôm nay (cloud không gọi được GitHub), tìm thấy khoảng 44.100 sao hồi tháng 8/2026, nên viết "hơn 40.000 sao". Đức mở trang repo xem lại. Mình chưa tự cài, và chưa thử OCR với tiếng Việt. Cài bằng Docker nên người không rành kỹ thuật sẽ cần người giúp, mình đã nói rõ trong comment.',
    captures: ['https://github.com/paperless-ngx/paperless-ngx', 'https://demo.paperless-ngx.com'],
    caption: `🗂 Tủ hồ sơ giấy của shop: hợp đồng, hoá đơn, giấy phép, phiếu bảo hành. Cần tìm một tờ là lục cả buổi. Có phần mềm miễn phí, mã nguồn mở: quét giấy tờ vào, gõ vài chữ là ra đúng tờ cần tìm.

Tên nó là Paperless-ngx, hơn 40.000 sao trên GitHub.

Theo trang của dự án:
🔎 Tự nhận dạng chữ trong ảnh quét (OCR, dùng Tesseract, hỗ trợ hơn 100 ngôn ngữ), nên tìm được cả chữ nằm trong ảnh
🏷 Gắn nhãn, phân loại theo người gửi, loại giấy tờ. Có chế độ máy học tự gắn nhãn
🔒 Dữ liệu nằm trên máy chủ của bạn, không gửi đi đâu trừ khi bạn tự chọn
💸 Miễn phí, giấy phép GPL-3.0

Có bản dùng thử trên web để bấm xem trước khi quyết định.

Nói trước: cài bằng Docker, người không rành kỹ thuật sẽ cần nhờ người cài giúp. Mình cũng chưa thử OCR với tiếng Việt, nên bạn thử vài tờ quen trước.

Giấy tờ của shop bạn đang nằm ở đâu, tủ, hộp hay chụp trong điện thoại? Link và lưu ý khi cài mình để ở comment 👇`,
    page: {
      caption: `📄 Cần tìm một tờ hoá đơn hay hợp đồng cũ mà phải lục cả tủ giấy là mất cả buổi.

Có một phần mềm miễn phí, mã nguồn mở tên Paperless-ngx: quét giấy tờ vào, nó tự nhận dạng chữ trong ảnh, bạn gõ vài từ là ra đúng tờ.

🔎 Tìm theo chữ nằm trong ảnh quét
🏷 Gắn nhãn, phân loại theo người gửi, loại giấy tờ
🔒 Dữ liệu nằm trên máy chủ của bạn
💸 Miễn phí, giấy phép GPL-3.0

⚠️ Cài bằng Docker nên cần người rành kỹ thuật hỗ trợ lúc cài.

Có bản dùng thử trên web để xem trước. Link ở comment đầu tiên.

Giấy tờ của shop bạn đang nằm ở đâu?`,
      comment: `🔗 Dự án: https://github.com/paperless-ngx/paperless-ngx
Bản dùng thử: https://demo.paperless-ngx.com (tài khoản demo, dữ liệu bị xoá thường xuyên, đừng tải giấy tờ thật lên).`,
    },
    threads: {
      text: `Tìm một tờ hợp đồng cũ mà phải lục cả tủ giấy thì mất cả buổi.

Có phần mềm miễn phí tên Paperless-ngx: quét giấy tờ vào, nó nhận dạng chữ trong ảnh, bạn gõ vài từ là ra đúng tờ. Dữ liệu nằm trên máy chủ của bạn.

Cài bằng Docker, mình chưa thử OCR với tiếng Việt, nên chưa dám bảo đảm.

Giấy tờ của shop bạn đang nằm ở đâu, tủ hay điện thoại?`,
      reply: `Link dự án: https://github.com/paperless-ngx/paperless-ngx
Bản dùng thử: https://demo.paperless-ngx.com

Lưu ý: cần Docker để cài, người không rành kỹ thuật nên nhờ người hỗ trợ. Đừng tải giấy tờ thật lên bản dùng thử.`,
    },
    label: 'HẾT LỤC TỦ GIẤY TỜ',
    cards: [
      ['Quét vào, gõ chữ là ra tờ cần tìm', 'Tự nhận dạng chữ trong ảnh quét và PDF, nên tìm được cả chữ nằm trong ảnh. Hỗ trợ hơn 100 ngôn ngữ, tiếng Việt nên thử vài tờ trước.', 'Hơn 40.000 sao GitHub', 'github.com/paperless-ngx/paperless-ngx'],
      ['Gắn nhãn, phân loại giấy tờ', 'Phân theo người gửi, loại giấy tờ, thẻ. Có chế độ máy học tự gắn nhãn. Có thể chia quyền xem cho từng người trong đội.', 'Giấy phép GPL-3.0', 'github.com/paperless-ngx/paperless-ngx'],
      ['Dữ liệu nằm trên máy của bạn', 'Giấy tờ lưu trên máy chủ của bạn, không gửi đi nơi khác nếu bạn không chọn. Cài bằng Docker nên cần người rành kỹ thuật.', 'Có bản dùng thử trên web', 'demo.paperless-ngx.com'],
    ],
    comments: [
      `🔗 Dự án: https://github.com/paperless-ngx/paperless-ngx
Bản dùng thử trên web: https://demo.paperless-ngx.com (đăng nhập demo, dữ liệu bị xoá thường xuyên, đừng tải giấy tờ thật lên).`,
      `⚠️ Đọc trước khi cài:
- Trang dự án hướng dẫn cài bằng Docker (docker compose). Người chưa quen dòng lệnh nên nhờ người rành kỹ thuật cài giúp.
- Dữ liệu nằm trên máy chủ của bạn, nghĩa là bạn tự lo sao lưu. Máy hỏng mà chưa sao lưu thì mất hết.
- Có tính năng dùng AI để gợi ý, hỏi đáp về tài liệu. Theo trang dự án, các tính năng này tự chọn bật, mặc định tắt.
- Giấy phép GPL-3.0, dùng nội bộ cho shop thì không vướng gì, ai định đóng gói bán lại thì nên đọc kỹ.
- Mình chưa tự cài và chưa thử OCR với tiếng Việt.`,
      `💡 Không biết cài từ GitHub thì dán câu này cho Claude hoặc ChatGPT:
"Tôi không biết code, dùng [Windows 11 / macOS / Ubuntu]. Hướng dẫn tôi cài phần mềm ở link này: [dán link]. Ưu tiên cách cài chính chủ ghi trên trang dự án, chỉ từng bước một, đợi tôi báo xong mới sang bước tiếp theo."`,
      `Anh em muốn mình tìm repo cho việc gì tiếp theo? Comment việc đang làm tay, mình đi lục GitHub giúp 👇

👉 Còn đây là những thứ mình tự làm: https://nguyentheduc.com/projects/${utm}`,
    ],
  },
  {
    kind: 'story',
    slug: 'lich-dang-nhieu-fanpage-tu-sheet',
    time: '21:00',
    note: 'Đăng kèm 1 ảnh. Bài này lấy từ bài blog mình đăng ngày 16/12.',
    threads: {
      text: `Một khách của mình quản lý nhiều fanpage. Mỗi ngày họ nghĩ nội dung cho từng page, vào từng page đặt lịch, rồi làm lại y vậy với reel. Page càng nhiều càng dễ đăng nhầm bài sang page khác.

Mình gom hết vào một Google Sheet: mỗi dòng một bài, ghi rõ page nào, loại gì, mấy giờ. AI viết nội dung, đến giờ bot đăng đúng page.

Bạn đang quản lý mấy page, và đặt lịch bằng cách nào?`,
      reply: `Mình viết kỹ cách làm ở đây: https://nguyentheduc.com/posts/dang-bai-nhieu-fanpage-tu-google-sheet/?utm_source=threads&utm_medium=comment&utm_campaign=daily

Chỗ dễ hỏng là cột chọn page. Mình cho nó là danh sách chọn sẵn, không cho gõ tay.`,
    },
    caption: `Nhiều page, mỗi page một lịch đăng. Chuyện đăng nhầm bài page này sang page kia nghe buồn cười, cho đến khi nó xảy ra.

Một khách của mình quản lý nhiều fanpage cùng lúc. Việc hằng ngày là nghĩ nội dung cho từng page, vào từng page đặt lịch đăng, rồi làm lại y vậy với reel. Page càng nhiều thì càng phải chuyển qua lại giữa các tab.

Họ nhờ mình một thứ nghe đơn giản: gom hết vào một bảng tính. Mỗi dòng là một bài, ghi rõ đăng ở page nào, loại gì, mấy giờ.

Mình dựng bằng n8n nối Google Sheet, AI và Facebook Page. AI viết nội dung theo chủ đề của từng dòng, bài nằm chờ trong lịch, đến giờ bot đăng đúng page. Giờ đăng nằm trong Sheet, muốn dời bài từ sáng sang tối thì sửa một ô, không cần gọi mình.

Mình cẩn thận nhất ở cột chọn page. Gõ sai tên page thì bài đi nhầm nơi, mà đăng nhầm thì không rút lại dễ như sửa một ô. Nên mình cho cột này là danh sách chọn sẵn, không cho gõ tay.

Mình cũng khuyên khách đọc lướt nội dung AI viết trước giờ đăng, ít nhất tuần đầu. Mình không tin để AI đăng thẳng lên page thật mà chưa ai nhìn.

Bạn đang quản lý mấy page, và đặt lịch bằng cách nào? Kể mình nghe, mình nói thẳng là gom vào một Sheet được hay chưa 👇`,
    card: {
      kicker: 'CHUYỆN THẬT TỪ MỘT DỰ ÁN',
      title: 'Nhiều fanpage, một Google Sheet',
      rows: [['Trước', 'Đặt từng page', 'chuyển qua lại giữa các tab'], ['Sau', 'Một Sheet', 'page, loại bài, giờ đăng']],
      foot: 'AI viết nội dung, đến giờ bot đăng đúng page',
    },
    comments: [
      `🔧 Ai tò mò cách làm: bot đọc dòng mới trong Google Sheet, biết page nào, loại gì, giờ nào. AI viết nội dung theo chủ đề của dòng đó, bài nằm chờ trong lịch, đến giờ n8n đăng post hoặc reel lên đúng Facebook Page.`,
      `⚠️ Trước khi bật tự đăng, mình thường làm 3 việc: cột page là danh sách chọn sẵn, chạy thử trên một page phụ, và đọc lướt nội dung AI viết trong tuần đầu. Nếu bạn chỉ có một page, mỗi tuần đăng vài bài thì công cụ lên lịch có sẵn của Facebook là đủ.`,
      `👉 Mình viết kỹ dự án này ở đây: https://nguyentheduc.com/posts/dang-bai-nhieu-fanpage-tu-google-sheet/${utm}

Muốn mình xem giúp việc nào trong công ty bạn tự động được thì nhắn Zalo 0834 869 558, buổi khám đầu miễn phí.`,
    ],
  },
];
