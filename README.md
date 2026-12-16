# Ảnh Thành Code

Chuyển đổi ảnh chụp màn hình, bản thiết kế, mockup, video quay màn hình hoặc mô tả văn bản thành mã nguồn giao diện sạch bằng AI.

> **Ghi chú bản quyền (MIT):** Dự án này được phát triển và Việt hóa từ [abi/screenshot-to-code](https://github.com/abi/screenshot-to-code) theo giấy phép MIT (`Copyright (c) 2023 Abi Raja`). Xem chi tiết tại tệp [`LICENSE`](./LICENSE).

## Công nghệ hỗ trợ

- HTML + Tailwind CSS
- HTML + CSS
- React + Tailwind CSS
- Vue + Tailwind CSS
- Bootstrap
- Ionic + Tailwind CSS

## Tính năng chính

- **Tải ảnh / video:** Kéo thả tối đa 5 ảnh chụp màn hình hoặc 1 video quay màn hình để AI tái tạo giao diện.
- **Chụp từ URL:** Nhập đường dẫn trang web công khai (qua ScreenshotOne API) để chụp và sinh mã.
- **Tạo từ mô tả văn bản:** Mô tả giao diện mong muốn bằng tiếng Việt hoặc tiếng Anh để AI dựng nhanh.
- **Nhập mã có sẵn:** Dán hoặc kéo thả tệp `.html` để xem trước và tiếp tục chỉnh sửa bằng AI.
- **Chọn & chỉnh sửa trực quan:** Nhấp trực tiếp vào từng phần tử trong bản xem trước để yêu cầu AI chỉnh sửa chính xác.
- **Hệ thống thiết kế (Design Systems):** Lưu quy tắc màu sắc, phông chữ và bố cục áp dụng cho mọi lần tạo mã.

## Bắt đầu nhanh

Ứng dụng gồm frontend React/Vite và backend FastAPI. Bạn cần ít nhất một khóa API của nhà cung cấp AI (`OPENAI_API_KEY`, `ANTHROPIC_API_KEY`, hoặc `GEMINI_API_KEY`).

### 1. Chạy Backend

```bash
cd backend
echo "GEMINI_API_KEY=your-key" > .env
# Tùy chọn thêm: OPENAI_API_KEY, ANTHROPIC_API_KEY, REPLICATE_API_KEY
poetry install
poetry run playwright install chromium
poetry run uvicorn main:app --reload --port 7001
```

### 2. Chạy Frontend

```bash
cd frontend
pnpm install
pnpm dev
```

Mở trình duyệt tại `http://localhost:5173`. Bạn cũng có thể cấu hình khóa API trực tiếp trong mục **Cài đặt** (biểu tượng bánh răng ở thanh bên).

### 3. Chạy bằng Docker

```bash
echo "OPENAI_API_KEY=sk-your-key" > .env
docker-compose up -d --build
```

## Giấy phép

Phát hành theo [Giấy phép MIT](./LICENSE). Bản quyền mã nguồn gốc thuộc về `Copyright (c) 2023 Abi Raja`.
