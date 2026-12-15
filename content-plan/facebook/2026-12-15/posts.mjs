// Five Facebook posts for one day. `cards` become 1080x1080 images, `comments` are pasted by the author under the post in order.
const utm = '?utm_source=facebook&utm_medium=comment&utm_campaign=daily';

const excelPrompts = [
  ['Bắt nó đọc file trước', `"Đọc file đơn hàng tôi gửi. CHƯA phân tích. Cho tôi biết: file có bao nhiêu dòng, từng cột nghĩa là gì, cột nào trống nhiều, mã đơn nào bị trùng. Cột nào bạn không chắc nghĩa thì hỏi tôi, không được tự đoán."`],
  ['Tìm đơn lệch tiền', `"Với từng đơn, tính: giá bán trừ giảm giá trừ phí sàn trừ phí ship shop chịu. So với cột tiền thực nhận. Liệt kê các đơn lệch trên [5.000đ], xếp từ lệch nhiều nhất, ghi rõ mã đơn, số lệch và khoản nghi bị trừ sai."`],
  ['Lôi ra món bán lỗ', `"Tôi gửi thêm bảng giá vốn. Ghép theo mã SKU, tính lãi gộp từng sản phẩm sau phí sàn và giảm giá. Lập 2 danh sách: 10 món lãi nhiều nhất và tất cả món đang lỗ. SKU nào không khớp giá vốn thì để riêng, không tự điền."`],
  ['Soi đơn hoàn, đơn huỷ', `"Lọc riêng đơn hoàn và đơn huỷ. Gom theo sản phẩm, lý do và tỉnh thành. Chỉ ra 3 nhóm gây mất tiền nhiều nhất, kèm số đơn và số tiền. Nhóm nào dưới [10] đơn thì ghi chú là dữ liệu còn ít, chưa nên kết luận."`],
  ['Bắt nó tự soát lại', `"Kiểm tra lại mọi con số bạn vừa đưa bằng cách cộng lại từ file gốc. Tổng các nhóm có bằng tổng toàn file không? Chỗ nào là số liệu thật, chỗ nào là bạn suy đoán? Cuối cùng viết 3 việc tôi nên làm ngay trong ngày mai."`],
];

export default [
  {
    kind: 'prompt',
    slug: 'excel-don-hang',
    time: '08:00',
    note: 'Đăng kèm cả bộ ảnh. Câu lệnh có trong comment để người đọc copy được.',
    caption: `😱 Đừng ném file đơn hàng cho Claude rồi gõ "phân tích giúp tôi". Bạn sẽ nhận về 2 trang nhận xét nghe rất hay và không dùng được câu nào.

Đây là 5 CÂU LỆNH để moi ra đơn lệch tiền, đơn trùng và món đang bán lỗ 👇`,
    page: {
      caption: `📊 File đơn hàng của shop bạn đang giấu 3 thứ: đơn bị trừ thiếu tiền, đơn trùng, và món càng bán càng lỗ.

AI tìm ra được, miễn là bạn hỏi đúng thứ tự: cho nó đọc file trước, rồi mới tính từng đơn, cuối cùng bắt nó tự soát lại.

5 câu lệnh nằm trong ảnh. Bản chữ để copy mình dán ở comment đầu tiên 👇

⚠️ Trước khi gửi file, nhớ xoá cột tên, số điện thoại và địa chỉ khách.

Shop bạn đang soát đơn lệch bằng cách nào, Excel hay ngồi dò tay?`,
      comment: `${excelPrompts.map(([title, text], i) => `${i + 1}. ${title}\n${text}`).join('\n\n')}

Chỗ trong [ngoặc vuông] thì thay bằng số của shop bạn.

👉 Ngại tải file mỗi ngày thì xem Soi Shop, extension Chrome mình làm để đồng bộ báo cáo Shopee và TikTok Shop: https://soishop.vn/vi/?utm_source=fanpage&utm_medium=comment&utm_campaign=daily`,
    },
    label: 'CÂU LỆNH CLAUDE',
    cards: excelPrompts,
    outro: `👉 Trước khi gửi file, nhớ xoá cột tên, số điện thoại và địa chỉ khách nhé.

Shop nào ngại tải file mỗi ngày thì xem Soi Shop, extension Chrome mình làm để đồng bộ báo cáo Shopee và TikTok Shop, dùng thử 3 ngày: https://soishop.vn/vi/${utm}`,
  },
  {
    slug: 'phi-tra-hang-tiktok-shop',
    time: '11:30',
    note: 'Đăng kèm 1 ảnh.',
    caption: `🚨 Khách đổi ý trả hàng, giờ SHOP trả tiền ship!

Từ 7/12/2026, TikTok Shop áp dụng cách tính mới cho 3 lý do trả hàng: đổi ý, sản phẩm quá lớn hoặc quá nhỏ, đặt sai kích cỡ.

👉 Shop Mall: trả 50% phí ship trả hàng, sàn trợ giá 50%.
👉 Shop thường: trả 100%.

Nhẩm thử: 100 đơn hoàn kiểu này một tháng, ship chiều về 25.000đ một đơn, shop thường mất 2,5 triệu. Chưa tính tiền công đóng gói lại và món hàng không còn bán được như mới.

Đau nhất là shop quần áo, giày dép. Khách đặt 2 size về thử rồi trả 1, trước giờ chuyện như cơm bữa.

Nếu là shop của mình, mình làm 3 việc ngay tuần này:
1. Sửa bảng size theo cân nặng và chiều cao, đưa lên ảnh thứ 2.
2. Nhắn xác nhận size trước khi gửi với đơn mua 2 size cùng mẫu.
3. Lọc đơn hoàn tháng trước, xem mẫu nào bị trả vì size nhiều nhất.

Theo anh em, sàn làm vậy là công bằng hay ép người bán? 👇`,
    card: {
      kicker: 'TIKTOK SHOP · TỪ 7/12/2026',
      title: 'Khách đổi ý trả hàng, ai trả tiền ship?',
      rows: [['Shop Mall', '50%', 'sàn trợ giá 50% còn lại'], ['Shop thường', '100%', 'shop tự trả hết']],
      foot: 'Áp dụng khi khách đổi ý, sản phẩm quá lớn hoặc quá nhỏ, đặt sai kích cỡ',
    },
    comments: [
      `📌 Mấy điểm dễ hiểu nhầm:
- Chỉ áp dụng với sản phẩm có nhãn đủ điều kiện trả hàng kiểu này.
- Mỗi khách được trả miễn phí tối đa 5 lần một tháng. Quá 5 lần thì khách tự trả ship.
- Lỗi do đơn vị vận chuyển thì bên vận chuyển chịu.

Chính sách gốc của TikTok Shop: https://seller-vn.tiktok.com/university/essay?knowledge_id=6837773789234946&lang=vi-VN`,
      `Con số 2,5 triệu là mình nhẩm với ship 25.000đ một đơn. Anh em thay bằng số đơn hoàn và phí ship thật của shop mình nhé. Shop nào đã bị trừ rồi thì kể xem mỗi đơn mất bao nhiêu?`,
      `👉 Ai muốn theo dõi số liệu shop TikTok và Shopee ngay trên Chrome thì thử Soi Shop mình làm, 3 ngày đầu miễn phí: https://soishop.vn/vi/${utm}`,
    ],
  },
  {
    slug: 'sua-anh-san-pham',
    time: '15:00',
    note: 'KHÔNG cần ảnh. Dán caption rồi chọn nền màu của Facebook, giống bài 9.353 share của Nguyễn Tất Kiểm. Đăng xong dán lần lượt các comment.',
    caption: `🚨 Đừng bảo ChatGPT "làm ảnh sản phẩm đẹp lên". Khách nhận hàng khác ảnh là hoàn ngay! Dùng 6 câu lệnh này 👇`,
    comments: [
      `1️⃣ Khoá sản phẩm trước khi sửa
"Đây là ảnh sản phẩm tôi đang bán. Trong mọi bước sau, giữ nguyên 100% sản phẩm: hình dáng, màu thật, hoạ tiết, logo, chữ trên bao bì, tỷ lệ. Chỉ được sửa nền và ánh sáng. Nếu một yêu cầu làm sản phẩm thay đổi, dừng lại và hỏi tôi."`,
      `2️⃣ Xoá nền bừa bộn
"Thay toàn bộ nền bằng nền trắng trơn. Giữ viền sản phẩm sắc nét, không ăn mất chi tiết nhỏ như dây, quai, tua rua. Thêm bóng đổ nhẹ ngay dưới chân sản phẩm để không bị cảm giác lơ lửng."`,
      `3️⃣ Chữa ảnh chụp đèn vàng
"Ảnh bị ám [vàng / xanh] do đèn trong nhà. Chỉnh cân bằng trắng để màu trắng ra trắng. Màu thật của sản phẩm là [mô tả màu hoặc mã màu], chỉnh sát màu này, không làm rực hơn thực tế."`,
      `4️⃣ Đặt sản phẩm vào bối cảnh thật
"Đặt sản phẩm vào [bàn gỗ cạnh cửa sổ / kệ bếp / phòng ngủ nhỏ ở chung cư Việt Nam]. Kích thước đúng với đời thật: sản phẩm cao [số] cm. Ánh sáng trên sản phẩm cùng hướng với ánh sáng của bối cảnh."`,
      `5️⃣ Làm ảnh bìa có chữ
"Từ ảnh trên, làm ảnh bìa vuông 1:1. Thêm đúng dòng chữ: '[nội dung]'. Viết đúng dấu tiếng Việt, chữ to đọc được trên điện thoại, không che sản phẩm, không tự thêm chữ nào khác."`,
      `6️⃣ Bắt nó so lại với ảnh gốc
"Đặt ảnh gốc và ảnh mới cạnh nhau. Liệt kê mọi điểm khác nhau trên SẢN PHẨM: màu, hình dáng, chi tiết, chữ. Có điểm nào khiến khách thấy hàng nhận được khác ảnh thì sửa lại cho giống ảnh gốc."

👉 Bước này đừng bỏ. AI hay tự sửa chữ trên bao bì mà mình không để ý.`,
      `Anh em bán ngành nào thì comment bên dưới, mình viết câu lệnh bối cảnh riêng cho ngành đó 👇

Còn ai muốn tự làm website, tool cho shop bằng AI dù không biết code thì xem khoá mình đang làm: https://nguyentheduc.com/products/claude-code-opc/${utm}`,
    ],
  },
  {
    kind: 'repo',
    slug: 'repo-thay-app-tra-phi',
    time: '18:30',
    note: 'Đăng kèm cả bộ ảnh. Link để ở comment.',
    caption: `😱 Huỷ bớt app trả phí hàng tháng đi. 6 phần mềm này MIỄN PHÍ, mã nguồn mở, cài về máy là dùng.

Nén PDF, làm nét ảnh mờ, cắt video, dịch và lồng tiếng... có đủ. Số 6 nhiều người làm video còn chưa biết 👇

Lưu lại kẻo trôi.`,
    page: {
      caption: `💸 Thử cộng lại xem mỗi tháng bạn trả bao nhiêu tiền cho mấy app nhỏ: nén PDF, làm nét ảnh, cắt video...

Đây là 6 phần mềm miễn phí, mã nguồn mở làm được mấy việc đó:
📄 Stirling PDF: ghép, tách, nén, ký PDF
🖼 Upscayl: làm nét ảnh mờ
✂️ LosslessCut: cắt video dài rất nhanh, không giảm chất lượng
📸 ShareX: chụp và quay màn hình, chỉ có trên Windows
📲 LocalSend: gửi file giữa điện thoại và máy tính
🎙 pyVideoTrans: dịch phụ đề và lồng tiếng video, cài hơi rườm rà

Link tải đủ 6 món ở comment.

Bạn đang trả tiền tháng cho app nào mà thấy tiếc nhất? 👇`,
      comment: `🔗 Link tải, đều là trang chính chủ:
1. Stirling PDF: https://github.com/Stirling-Tools/Stirling-PDF
2. Upscayl: https://github.com/upscayl/upscayl
3. LosslessCut: https://github.com/mifi/lossless-cut
4. ShareX: https://github.com/ShareX/ShareX
5. LocalSend: https://github.com/localsend/localsend
6. pyVideoTrans: https://github.com/jianchang512/pyvideotrans`,
    },
    threads: {
      text: `Trước khi trả tiền tháng cho một app nhỏ, thử tìm bản mã nguồn mở đã.

Nén PDF có Stirling PDF. Làm nét ảnh mờ có Upscayl. Cắt video có LosslessCut. Gửi file từ iPhone sang Windows có LocalSend.

Cả 4 đều miễn phí.

Bạn đang trả tiền tháng cho app nào mà thấy tiếc nhất?`,
      reply: `Link chính chủ:
Stirling PDF: https://github.com/Stirling-Tools/Stirling-PDF
Upscayl: https://github.com/upscayl/upscayl
LosslessCut: https://github.com/mifi/lossless-cut
LocalSend: https://github.com/localsend/localsend`,
    },
    label: 'PHẦN MỀM MIỄN PHÍ',
    cards: [
      ['Stirling PDF', 'Ghép, tách, nén, ký, chuyển đổi, nhận dạng chữ trong PDF. Hơn 50 công cụ trong một chỗ. Chạy được trên máy của bạn, khỏi tải hợp đồng của khách lên web lạ.', '98.900 sao GitHub', 'github.com/Stirling-Tools/Stirling-PDF'],
      ['Upscayl', 'Phóng to và làm nét ảnh mờ bằng AI. Hợp với ảnh sản phẩm nhà cung cấp gửi qua Zalo bị vỡ. Có bản cho Windows, macOS, Linux.', '54.300 sao GitHub', 'github.com/upscayl/upscayl'],
      ['LosslessCut', 'Cắt và ghép video dài trong vài giây, không phải xuất lại nên giữ nguyên chất lượng. Hợp để lọc đoạn hay từ buổi livestream.', '47.100 sao GitHub', 'github.com/mifi/lossless-cut'],
      ['ShareX', 'Chụp màn hình, quay màn hình, chụp trang cuộn dài, che thông tin nhạy cảm, lấy chữ từ ảnh. Chỉ dành cho Windows, không quảng cáo.', '42.200 sao GitHub', 'github.com/ShareX/ShareX'],
      ['LocalSend', 'Gửi file giữa điện thoại và máy tính qua mạng nội bộ, không cần internet. iPhone sang Windows cũng được, khỏi gửi Zalo rồi bị nén ảnh.', '104.000 sao GitHub', 'github.com/localsend/localsend'],
      ['pyVideoTrans', 'Nhận dạng lời nói, dịch phụ đề, lồng tiếng rồi ghép lại thành video. Cài đặt rườm rà hơn 5 món trên, nên thử với video ngắn trước.', '20.000 sao GitHub', 'github.com/jianchang512/pyvideotrans'],
    ],
    comments: [
      `🔗 Link tải đủ 6 món:
1. Stirling PDF: https://github.com/Stirling-Tools/Stirling-PDF
2. Upscayl: https://github.com/upscayl/upscayl
3. LosslessCut: https://github.com/mifi/lossless-cut
4. ShareX: https://github.com/ShareX/ShareX
5. LocalSend: https://github.com/localsend/localsend
6. pyVideoTrans: https://github.com/jianchang512/pyvideotrans`,
      `💡 Không biết cài từ GitHub thì dán câu này cho Claude hoặc ChatGPT:
"Tôi không biết code, dùng [Windows 11 / macOS]. Hướng dẫn tôi cài phần mềm ở link này: [dán link]. Ưu tiên bản cài sẵn chính chủ, chỉ từng bước một, đợi tôi báo xong mới sang bước tiếp theo."`,
      `Anh em đang phải trả tiền tháng cho app nào? Comment tên app, mình tìm bản miễn phí thay thế cho bài sau 👇`,
      `👉 Mình viết thêm về tự động hoá cho chủ shop ở đây: https://nguyentheduc.com/${utm}`,
    ],
  },
  {
    kind: 'story',
    slug: 'dung-tuyen-nguoi-nhap-don',
    threads: {
      text: `Một khách của mình nhận đơn qua rất nhiều nhóm Zalo. Người gõ chữ, người chụp tờ giấy, người quăng file PDF.

Nhân viên ngồi đọc rồi gõ lại từng đơn. Tin dồn về là sót.

Mình không khuyên tuyển thêm người. Mình cho AI đọc tin, tách thành đơn rồi đẩy vào hệ thống. Người chỉ xem lại đơn nào AI đọc chưa chắc.

Chỗ bạn đang phải chép tay việc gì nhiều nhất?`,
      reply: `Mình viết kỹ cách làm ở đây: https://nguyentheduc.com/posts/xu-ly-don-hang-zalo-bang-gemini/?utm_source=threads&utm_medium=comment&utm_campaign=daily

Chỗ dễ hỏng là ảnh chụp mờ và khách ghi tắt tên hàng, nên luôn phải có danh sách chờ người duyệt.`,
    },
    time: '21:00',
    note: 'Đăng kèm 1 ảnh. Nếu tối 15/12 bạn đã đăng bài này rồi thì bỏ qua.',
    caption: `Khoan tuyển thêm người nhập đơn. Đọc xong bài này đã.

Một khách của mình nhận đơn qua rất nhiều nhóm Zalo. Người thì gõ chữ, người chụp ảnh tờ giấy, người quăng nguyên file PDF. Nhân viên ngồi đọc từng tin rồi nhập lại vào hệ thống. Tin dồn về nhiều là sót đơn.

Tuyển thêm người thì vẫn là đọc rồi gõ lại, chỉ là có thêm một người để sót.

Mình làm khác đi: cho AI đọc luôn tin trong nhóm. Sticker thì bỏ qua, tin của admin cũng bỏ qua. Còn lại, chữ hay ảnh hay PDF, nó tách thành đơn rồi đẩy thẳng vào hệ thống của khách.

Người ngồi đó giờ chỉ cần xem lại những đơn AI đọc chưa chắc, thay vì gõ lại từ đầu.

Mình đã làm hơn 80 dự án tự động hoá, và thấy chỗ tốn tiền nhất của nhiều shop nằm ở đúng chuyện này: trả lương để người ta chép từ chỗ này sang chỗ kia.

Ở chỗ bạn, việc chép tay nào đang tốn thời gian nhất? Kể mình nghe, mình nói thẳng là tự động được hay không 👇`,
    card: {
      kicker: 'CHUYỆN THẬT TỪ MỘT DỰ ÁN',
      title: 'Khoan tuyển thêm người nhập đơn',
      rows: [['Trước', 'Đọc Zalo', 'rồi gõ lại từng đơn'], ['Sau', 'AI đọc', 'chữ, ảnh, PDF thành đơn']],
      foot: 'Đơn nằm rải rác trong nhiều nhóm Zalo, tin dồn về là sót',
    },
    comments: [
      `🔧 Ai tò mò cách làm: tin từ Zalo đi vào n8n, n8n lọc sticker và tin admin, Gemini đọc chữ, ảnh, PDF rồi trả về đơn theo một mẫu cố định, cuối cùng gọi API để lưu vào hệ thống của khách.`,
      `⚠️ Chỗ dễ hỏng: ảnh chụp mờ và khách ghi tắt tên hàng. Nếu tự làm, anh em nhớ cho đơn nào AI đọc không chắc vào một danh sách chờ người duyệt, đừng để nó tự lưu hết.`,
      `👉 Mình viết kỹ dự án này ở đây: https://nguyentheduc.com/posts/xu-ly-don-hang-zalo-bang-gemini/${utm}

Muốn mình xem giúp việc nào trong công ty bạn tự động được thì nhắn Zalo 0834 869 558, buổi khám đầu miễn phí.`,
    ],
  },
];
