# Letters Social Mini

Ứng dụng bảng tin mẫu được xây dựng với React và Vite để thực hành component,
props, state, callback, render lại và vòng đời component.

## Chạy ứng dụng

```bash
npm install
npm run dev
```

## Cấu trúc

- `src/data/posts.js`: năm bài viết mẫu và số lượt thích ban đầu.
- `src/components/`: Header, NewsFeed, PostCard và Footer.
- `src/App.jsx`: state bảng tin, callback Thích, ẩn/hiện feed và cập nhật tiêu đề.
- Nút Thích bật/tắt trạng thái; thích rồi bỏ thích sẽ tăng rồi giảm lại đúng một lượt.

Ứng dụng chỉ dùng dữ liệu mẫu phía trình duyệt; chưa có form đăng bài, API hay
database theo yêu cầu của bài thực hành.

## Trang web

- GitHub Pages: https://huynhnhunhu2007-sudo.github.io/letters-social/
- Vercel: https://letters-social.vercel.app/
