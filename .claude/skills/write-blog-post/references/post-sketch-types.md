# Hình minh hoạ tay vẽ trong bài blog

Hình được vẽ bằng code (rough.js, `src/scripts/rough-post-sketches.ts`), cùng phong cách sơ đồ ở trang /projects. Bài chỉ cần chèn một thẻ `<figure>` chứa JSON mô tả hình:

```html
<figure class="post-sketch" data-sketch='{"type":"flow", ...}'><figcaption>Chú thích ngắn.</figcaption></figure>
```

## Quy tắc

- Mỗi bài 3–5 hình: bài dưới 900 chữ thì 3 hình, dài hơn thì 4–5. Hình đặt ngay sau đoạn văn mà nó minh hoạ. Không đặt 2 hình liền nhau.
- Viết thẻ `<figure>` trên MỘT dòng, có dòng trống phía trên và phía dưới.
- JSON nằm trong dấu nháy đơn `'...'`, nên trong JSON KHÔNG được có dấu nháy đơn `'`. Dùng dấu ngoặc kép kiểu JSON `"` cho chuỗi. Không có dấu `&`, `<`, `>` trong chữ.
- Mỗi hình phải có `<figcaption>`.
- Số liệu trong hình phải lấy từ nguồn (projects.json, brief). Hình có nội dung giả định (tin nhắn mẫu, dòng bảng mẫu) thì tiêu đề hoặc chú thích ghi rõ "minh hoạ". Không dùng tên thật của khách.
- Chữ trong hình ngắn: tiêu đề bước ≤ 16 ký tự, mô tả bước ≤ 22 ký tự, ô bảng ≤ 22 ký tự, 3–4 cột tối đa.
- Mỗi bài dùng ít nhất 2 kiểu hình khác nhau. Bài `case` thường có `flow` lấy từ `flow` của dự án trong projects.json (giữ nguyên steps/labels/loop).

## Các kiểu hình

`flow`: sơ đồ các bước, dùng y nguyên trường `flow` trong projects.json.
```json
{"type":"flow","steps":[{"t":"Nhóm Zalo","s":"tin nhắn lệnh"},{"t":"Google Sheet","s":"ghi đơn"}],"labels":["lệnh hợp lệ"],"loop":null}
```

`chat`: đoạn chat (Zalo, Messenger). `me: true` là tin bên phải (bot hoặc người trong shop).
```json
{"type":"chat","title":"Nhóm Zalo (minh hoạ)","messages":[{"from":"CTV","text":"chốt 1 đơn"},{"from":"Bot","text":"Đã ghi đơn vào Sheet","me":true}]}
```

`table`: bảng kiểu Google Sheet. `highlight` (tuỳ chọn) là chỉ số dòng được tô vàng, tính từ 0.
```json
{"type":"table","title":"Sheet đơn hàng (minh hoạ)","columns":["Ngày","Sản phẩm","Trạng thái"],"rows":[["10/12","Gói tháng","Đã ghi"]],"highlight":0}
```

`bars`: biểu đồ cột ngang cho số liệu thật.
```json
{"type":"bars","title":"Dự án theo loại việc","items":[{"label":"Cào dữ liệu","value":14},{"label":"Chatbot","value":11}],"unit":"dự án"}
```

`compare`: hai cột so sánh. Thêm `"arrow":true` khi là trước → sau.
```json
{"type":"compare","left":{"title":"Trước","items":["Chép tay mỗi tối"]},"right":{"title":"Sau","items":["Bot tự ghi vào Sheet"]},"arrow":true}
```

`list`: danh sách có dấu. `mark` là `check` (tích xanh), `cross` (gạch đỏ) hoặc `number` (đánh số).
```json
{"type":"list","title":"Nên làm khi","items":["Đơn nhiều mỗi ngày","Dữ liệu đã nằm trong Sheet"],"mark":"check"}
```
