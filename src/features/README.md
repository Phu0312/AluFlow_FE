# features

Mỗi thư mục con là một tính năng của app (ví dụ `auth/`, `workflow/`). Chỉ tạo thư mục khi bắt đầu làm tính năng đó.

```
features/<ten-feature>/
  api/          # gọi HTTP (Axios); component không gọi trực tiếp
  components/   # component riêng của feature
  hooks/        # hook riêng của feature (gồm hook TanStack Query)
  pages/        # page của feature, được router trong src/app/ trỏ tới
  store/        # state client (Zustand), mỗi file một store
  utils/        # hàm thuần riêng của feature
  schema.js     # schema Zod cho form và validate
```

Chỉ tạo thư mục, file nào thực sự cần.

## Quy tắc

- Feature **không import feature khác**. Thứ nào hai feature trở lên cùng dùng thì chuyển sang `src/shared/`.
- Phụ thuộc một chiều: `app → features → shared → utils`.
- `src/app/` chỉ chứa entry, router, provider; route trỏ tới page trong `features/<x>/pages/`.
- Không dùng file barrel `index.js`; import thẳng từ file, ví dụ `@/features/auth/api/login`.
