// Page and Threads copy only: the personal profile already had its plan for this day, so these posts carry no profile caption.
// `kind` picks the publishing slot: story 09:03 Threads, prompt 12:03 Page, repo 20:03 Page and 21:33 Threads.
const photoPrompts = [
  ['Khoá sản phẩm trước khi sửa', `"Đây là ảnh sản phẩm tôi đang bán. Trong mọi bước sau, giữ nguyên 100% sản phẩm: hình dáng, màu thật, hoạ tiết, logo, chữ trên bao bì, tỷ lệ. Chỉ được sửa nền và ánh sáng. Nếu một yêu cầu làm sản phẩm thay đổi, dừng lại và hỏi tôi."`],
  ['Xoá nền bừa bộn', `"Thay toàn bộ nền bằng nền trắng trơn. Giữ viền sản phẩm sắc nét, không ăn mất chi tiết nhỏ như dây, quai, tua rua. Thêm bóng đổ nhẹ ngay dưới chân sản phẩm để không bị cảm giác lơ lửng."`],
  ['Chữa ảnh chụp đèn vàng', `"Ảnh bị ám [vàng / xanh] do đèn trong nhà. Chỉnh cân bằng trắng để màu trắng ra trắng. Màu thật của sản phẩm là [mô tả màu hoặc mã màu], chỉnh sát màu này, không làm rực hơn thực tế."`],
  ['Đặt sản phẩm vào bối cảnh thật', `"Đặt sản phẩm vào [bàn gỗ cạnh cửa sổ / kệ bếp / phòng ngủ nhỏ ở chung cư Việt Nam]. Kích thước đúng với đời thật: sản phẩm cao [số] cm. Ánh sáng trên sản phẩm cùng hướng với ánh sáng của bối cảnh."`],
  ['Làm ảnh bìa có chữ', `"Từ ảnh trên, làm ảnh bìa vuông 1:1. Thêm đúng dòng chữ: '[nội dung]'. Viết đúng dấu tiếng Việt, chữ to đọc được trên điện thoại, không che sản phẩm, không tự thêm chữ nào khác."`],
  ['Bắt nó so lại với ảnh gốc', `"Đặt ảnh gốc và ảnh mới cạnh nhau. Liệt kê mọi điểm khác nhau trên SẢN PHẨM: màu, hình dáng, chi tiết, chữ. Có điểm nào khiến khách thấy hàng nhận được khác ảnh thì sửa lại cho giống ảnh gốc."`],
];

export default [
  {
    kind: 'story',
    slug: 'sua-anh-giu-nguyen-san-pham',
    threads: {
      text: `Nhờ AI sửa ảnh sản phẩm thì câu đầu tiên đừng là "làm cho đẹp lên".

Nói thế nó sửa luôn cả sản phẩm: màu rực hơn, chữ trên bao bì sai đi. Khách nhận hàng khác ảnh là hoàn.

Câu đầu tiên nên là bắt nó giữ nguyên sản phẩm, chỉ sửa nền và ánh sáng.

Bạn từng bị hoàn hàng vì ảnh khác hàng thật chưa?`,
      reply: `Câu lệnh để copy:

"Đây là ảnh sản phẩm tôi đang bán. Giữ nguyên sản phẩm: hình dáng, màu thật, hoạ tiết, logo, chữ trên bao bì, tỷ lệ. Chỉ được sửa nền và ánh sáng. Nếu yêu cầu nào làm sản phẩm thay đổi, dừng lại và hỏi tôi."`,
    },
  },
  {
    kind: 'prompt',
    slug: 'sua-anh-san-pham',
    label: 'CÂU LỆNH SỬA ẢNH',
    cards: photoPrompts,
    page: {
      caption: `📸 Ảnh AI đẹp quá cũng có thể làm bạn mất tiền: khách nhận hàng thấy khác ảnh là hoàn.

Cách tránh là khoá sản phẩm lại trước, chỉ cho AI sửa nền và ánh sáng, xong bắt nó tự so với ảnh gốc.

6 câu lệnh theo đúng thứ tự nằm trong ảnh. Bản chữ để copy ở comment 👇

Nhớ soi kỹ chữ trên bao bì, AI hay tự sửa mà mình không để ý.

Bạn đang bán ngành nào? Comment để mình viết câu lệnh bối cảnh riêng cho ngành đó.`,
      comment: `${photoPrompts.map(([title, text], i) => `${i + 1}. ${title}\n${text}`).join('\n\n')}

Chỗ trong [ngoặc vuông] thì thay bằng thông tin sản phẩm của bạn.`,
    },
  },
  {
    kind: 'repo',
    slug: 'dung-tuyen-nguoi-nhap-don',
    card: {
      kicker: 'CHUYỆN THẬT TỪ MỘT DỰ ÁN',
      title: 'Khoan tuyển thêm người nhập đơn',
      rows: [['Trước', 'Đọc Zalo', 'rồi gõ lại từng đơn'], ['Sau', 'AI đọc', 'chữ, ảnh, PDF thành đơn']],
      foot: 'Đơn nằm rải rác trong nhiều nhóm Zalo, tin dồn về là sót',
    },
    page: {
      caption: `Đơn hàng nằm rải rác trong rất nhiều nhóm Zalo: chữ có, ảnh chụp tờ giấy có, file PDF cũng có. Có người ngồi đọc từng tin rồi gõ lại vào hệ thống.

Đó là chuyện ở một khách của mình. Tin dồn về nhiều là sót đơn, và tuyển thêm người thì vẫn là đọc rồi gõ lại.

Nên mình cho AI đọc luôn tin trong nhóm. Sticker và tin của admin thì bỏ qua. Còn lại, chữ hay ảnh hay PDF, nó tách thành đơn rồi đẩy thẳng vào hệ thống.

Người ngồi đó giờ chỉ xem lại những đơn AI đọc chưa chắc.

Ở chỗ bạn, việc chép tay nào đang tốn thời gian nhất? 👇`,
      comment: `👉 Mình viết kỹ cách làm dự án này ở đây: https://nguyentheduc.com/posts/xu-ly-don-hang-zalo-bang-gemini/?utm_source=fanpage&utm_medium=comment&utm_campaign=daily

Muốn mình xem giúp việc nào trong công ty bạn tự động được thì nhắn Zalo 0834 869 558, buổi khám đầu miễn phí.`,
    },
    threads: {
      text: `Đừng ném file đơn hàng cho AI rồi bảo "phân tích giúp tôi".

Bạn sẽ nhận về 2 trang nhận xét nghe hay mà không dùng được câu nào.

Hỏi cụ thể hơn: đơn nào thực nhận lệch với số phải nhận, lệch bao nhiêu, nghi bị trừ sai khoản nào.

Nhớ xoá tên và số điện thoại khách trước khi gửi.

Shop bạn đang soát đơn lệch kiểu gì?`,
      reply: `Câu lệnh để copy:

"Với từng đơn, tính: giá bán trừ giảm giá trừ phí sàn trừ phí ship shop chịu. So với cột tiền thực nhận. Liệt kê các đơn lệch trên [5.000đ], xếp từ lệch nhiều nhất, ghi rõ mã đơn, số lệch và khoản nghi bị trừ sai."`,
    },
  },
];
