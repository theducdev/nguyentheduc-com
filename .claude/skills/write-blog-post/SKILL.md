---
name: write-blog-post
description: Viết và đăng một bài blog tiếng Việt cho nguyentheduc.com theo hàng đợi content-plan/topic-queue.md, đúng giọng văn của Đức, không có dấu hiệu văn AI. Dùng khi được yêu cầu "viết bài blog hôm nay", "đăng bài tiếp theo", hoặc chạy theo lịch hằng ngày.
---

# Viết bài blog hằng ngày

Mỗi lần chạy: viết đúng MỘT bài kèm bản ngắn cho Facebook/Zalo, build thử, commit, push lên `main` (Cloudflare Pages tự deploy).

## 1. Chọn chủ đề

- Mở `content-plan/topic-queue.md`, lấy dòng `- [ ]` đầu tiên. Bỏ qua dòng `- [skip]`.
- Nếu slug bài đã tồn tại trong `src/content/blog/`, đánh dấu dòng đó `- [x]` kèm ngày, rồi lấy dòng kế tiếp.
- Hết dòng `- [ ]`: không viết bài. Dừng và báo "hàng đợi trống".

## 2. Thu thập dữ kiện (chỉ từ repo)

- `case`/`howto`/`opinion`: đọc các mục trong `src/data/projects.json` theo slug nguồn (problem, solution, stack, flow, period).
- `soishop`: đọc `content-plan/soi-shop-brief.md`.
- `ai`: đọc file sản phẩm trong `src/content/products/`.
- Đọc 2 bài gần nhất trong `src/content/blog/` để không lặp ý và để gắn link nội bộ.
- Mọi con số, tên công cụ, thời điểm phải có trong nguồn. Thiếu thì viết định tính, không bịa. Không nêu tên khách hàng.

## 3. Viết bài

Đọc kỹ `references/voice-guide-vi.md` trước khi viết.

Độ dài 700–1.200 chữ. Dữ kiện mỏng thì viết ngắn và chắc, không độn chữ.

Khung bài `case` (các loại khác linh hoạt, giữ tinh thần):
1. Mở bằng tình huống cụ thể của khách: họ đang làm tay việc gì, mất công ở đâu.
2. Vì sao cách cũ không ổn, và vì sao không chỉ đơn giản là "mua phần mềm có sẵn" (nếu nguồn cho thấy điều đó).
3. Mình đã làm gì: luồng xử lý theo `flow.steps`, công cụ theo `stack`. Giải thích bằng lời người không biết code hiểu được.
4. Chỗ khó hoặc chỗ dễ làm sai khi tự làm (suy ra hợp lý từ stack, nói rõ là kinh nghiệm chung).
5. Ai nên làm kiểu này, ai chưa cần.
6. Một đoạn cuối mời liên hệ, viết tự nhiên, ví dụ: "Shop bạn cũng đang chép đơn bằng tay thì nhắn Zalo mình (0834 869 558), mình xem giúp có tự động được không." Bài `soishop` thì mời cài thử Soi Shop qua https://soishop.vn/vi/huong-dan/. Bài `ai` thì dẫn tới trang sản phẩm `/products/<slug>`.

Gắn 1–2 link nội bộ tới bài cũ liên quan (`/posts/<slug>`) hoặc `/projects`.

Frontmatter (khớp `src/content/config.ts`):

```yaml
---
title: "<tiêu đề cụ thể, ≤ 65 ký tự, có từ khoá người ta sẽ tìm>"
description: "<1–2 câu, ≤ 155 ký tự, nói đúng bài giải quyết gì>"
pubDatetime: <thời điểm chạy, ISO UTC, vd 2026-12-11T01:00:00Z>
readingTime: <N> phút đọc
tags: [<2–4 tag viết thường, không dấu, dùng lại tag đã có nếu hợp>]
---
```

Lưu ở `src/content/blog/<slug>.md`.

### Hình minh hoạ (bắt buộc)

Mỗi bài có 3–5 hình tay vẽ (bài dưới 900 chữ: 3 hình, dài hơn: 4–5). Đọc `references/post-sketch-types.md` để biết cú pháp và các kiểu hình (flow, chat, table, bars, compare, list). Không dùng ảnh ngoài, không dùng ảnh AI.

## 4. Rà văn AI

Chạy skill `humanizer` ở chế độ file trên bài vừa viết. Giọng văn trong `references/voice-guide-vi.md` là mẫu chuẩn và được ưu tiên hơn. Sau đó tự kiểm tra lại danh sách "Dấu hiệu văn AI tiếng Việt" trong voice guide. Còn dấu hiệu nào thì sửa tiếp.

Kiểm tra cuối:
- Không có số liệu hay chi tiết nào ngoài nguồn.
- Không có câu mở "Trong thời đại...", "Bạn đã bao giờ...", không có câu kết "Tóm lại", "Chúc bạn thành công".
- In đậm không quá 2 chỗ (trừ tên nút/menu).
- Đa số đoạn văn có câu lấy "mình" làm chủ ngữ (mình làm, mình thấy, mình chọn).
- Hình minh hoạ hợp lệ:

```bash
node scripts/check-post-sketches.mjs src/content/blog/<slug>.md
```

## 5. Bản ngắn cho Facebook và Zalo

Viết file `content-plan/social/<slug>.md` theo `references/social-post-guide.md`: một bản cho Facebook (Fanpage/trang cá nhân) và một bản cho nhóm Zalo, cùng giọng "mình" như bài blog. Link trong mỗi bản có gắn UTM để GA4 biết người đọc đến từ đâu.

## 6. Build, commit, push

```bash
npm ci   # nếu chưa có node_modules
npm run build
```

Build lỗi thì sửa bài cho tới khi build qua. Không sửa code site.

Đánh dấu chủ đề trong `content-plan/topic-queue.md` thành `- [x] YYYY-MM-DD`.

```bash
git add src/content/blog/<slug>.md content-plan/social/<slug>.md content-plan/topic-queue.md
git commit -m "Add post: <tiêu đề>"
git push origin HEAD:main
```

Chỉ commit 3 file trên. Không thêm dòng ghi chú tác giả AI vào commit.

## 7. Gửi bản ngắn qua Telegram

Nếu môi trường có `TELEGRAM_BOT_TOKEN` và `TELEGRAM_CHAT_ID` (do lịch chạy cung cấp, không bao giờ ghi vào repo), sau khi push thành công:

```bash
node scripts/send-telegram-share.mjs content-plan/social/<slug>.md
```

Nếu lần chạy thất bại ở bất kỳ bước nào (hết chủ đề, build lỗi, push bị chặn), gửi một tin báo lỗi ngắn:

```bash
node scripts/send-telegram-share.mjs --text "Blog hôm nay chưa đăng được: <lý do ngắn>"
```
