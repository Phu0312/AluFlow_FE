# AluFlow FE

Giao diện web của AluFlow.

## Tính năng

Đang phát triển. Danh sách tính năng sẽ được cập nhật khi từng feature hoàn thành.

## Công nghệ

**Frontend**
- React 19, Vite, JavaScript (JSX)
- Tailwind CSS v4, shadcn/ui (Radix), lucide-react
- react-router, TanStack Query, Zustand, Axios
- React Hook Form, Zod
- Recharts, Framer Motion
- ESLint, Vitest + Testing Library

**Backend**
- Chưa cập nhật.

## Hướng dẫn sử dụng

Yêu cầu: Node.js 22.13 trở lên (Vitest và ESLint không hỗ trợ Node 20).

```bash
npm install
cp .env.example .env   # rồi điền giá trị cho các key trong .env
npm run dev
```

| Lệnh | Việc |
|---|---|
| `npm run dev` | Chạy dev server |
| `npm run build` | Build production |
| `npm run preview` | Xem thử bản build |
| `npm run lint` | Kiểm tra ESLint |
| `npm test` | Chạy test |

## Cấu trúc thư mục

Tổ chức theo feature: `src/app` (entry, router), `src/features/<feature>`, `src/shared`, `src/utils`. Chi tiết xem `src/features/README.md`.
