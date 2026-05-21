# Mini CRM — Hệ thống quản lý khách hàng

Web app full-stack quản lý khách hàng cho doanh nghiệp nhỏ, xây dựng theo MERN stack.

## 🚀 Tech stack

- **Frontend**: React 18 + Vite + Bootstrap 5 + Chart.js + React Router
- **Backend**: Node.js + Express + Mongoose + JWT + Multer + ExcelJS
- **Database**: MongoDB

## ✨ Tính năng

- ✅ Đăng nhập / đăng xuất với JWT
- ✅ Phân quyền **admin** / **staff**
- ✅ CRUD khách hàng (auto-gen mã KH0001…)
- ✅ Tìm kiếm, lọc theo loại / giới tính / trạng thái, sắp xếp, phân trang server-side
- ✅ Upload avatar khách hàng (multer)
- ✅ Lịch sử chăm sóc khách hàng (call/email/meeting/chat) — timeline
- ✅ Dashboard thống kê + biểu đồ (cột + tròn)
- ✅ Import / Export Excel có file mẫu, báo cáo dòng lỗi
- ✅ Soft delete + thùng rác + khôi phục + xóa vĩnh viễn (admin)
- ✅ Quản lý user (admin)
- ✅ Responsive (sidebar collapse trên mobile)

## 📁 Cấu trúc thư mục

```
mini-crm/
├── backend/
│   ├── src/
│   │   ├── config/db.js
│   │   ├── controllers/   (auth, user, customer, interaction, dashboard, excel)
│   │   ├── middleware/    (auth, errorHandler, upload, uploadExcel)
│   │   ├── models/        (User, Customer, Interaction)
│   │   ├── routes/
│   │   ├── utils/seed.js
│   │   ├── uploads/       (avatar lưu ở đây)
│   │   ├── app.js
│   │   └── server.js
│   ├── .env.example
│   └── package.json
└── frontend/
    ├── src/
    │   ├── api/           (client.js + services.js)
    │   ├── components/    (Sidebar, ProtectedRoute)
    │   ├── context/       (AuthContext)
    │   ├── layouts/       (MainLayout)
    │   ├── pages/         (Login, Dashboard, CustomerList, CustomerForm,
    │   │                   CustomerDetail, Trash, Excel, Users)
    │   ├── utils/helpers.js
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── styles.css
    ├── .env.example
    └── package.json
```

## 🛠 Cài đặt

### Yêu cầu
- Node.js >= 18
- MongoDB chạy local (`mongodb://127.0.0.1:27017`) hoặc MongoDB Atlas

### Bước 1 — Backend

```bash
cd backend
cp .env.example .env       # chỉnh sửa nếu cần
npm install
npm run seed               # tạo tài khoản + dữ liệu mẫu
npm run dev                # chạy ở http://localhost:5000
```

### Bước 2 — Frontend

Mở terminal mới:

```bash
cd frontend
cp .env.example .env
npm install
npm run dev                # chạy ở http://localhost:5173
```

Mở trình duyệt: **http://localhost:5173**

## 🔑 Tài khoản demo (sau khi `npm run seed`)

| Vai trò | Username  | Mật khẩu  |
|---------|-----------|-----------|
| Admin   | `admin`   | `admin123` |
| Staff   | `staff`   | `staff123` |
| Staff   | `staff2`  | `staff123` |

Seed đã tạo sẵn 10 khách hàng mẫu + 18 lịch sử chăm sóc để bạn test ngay.

## 📡 API endpoints

### Auth
- `POST /api/auth/login`
- `GET  /api/auth/me`

### Users (admin)
- `GET    /api/users`
- `POST   /api/users`
- `PUT    /api/users/:id`
- `DELETE /api/users/:id`

### Customers
- `GET    /api/customers?search=&gender=&customerType=&status=&page=&limit=&sortField=&sortOrder=`
- `GET    /api/customers/trash` (admin)
- `GET    /api/customers/:id`
- `POST   /api/customers` (multipart, field `avatar`)
- `PUT    /api/customers/:id`
- `DELETE /api/customers/:id` — soft delete
- `PATCH  /api/customers/:id/restore` (admin)
- `DELETE /api/customers/:id/permanent` (admin) — hard delete
- `GET    /api/customers/export-excel` (admin)
- `GET    /api/customers/template-excel`
- `POST   /api/customers/import-excel` (admin, multipart `file`)

### Interactions
- `GET    /api/interactions/customer/:customerId`
- `POST   /api/interactions`
- `PUT    /api/interactions/:id`
- `DELETE /api/interactions/:id`

### Dashboard
- `GET /api/dashboard/stats`

## 🎯 Phân quyền

| Chức năng                     | Admin | Staff |
|-------------------------------|:-----:|:-----:|
| Đăng nhập, xem dashboard      |  ✅   |  ✅   |
| Xem danh sách khách hàng      |  ✅   |  ✅   |
| Thêm / sửa khách hàng         |  ✅   |  ✅   |
| Soft delete khách hàng        |  ✅   |  ✅   |
| Khôi phục từ thùng rác        |  ✅   |  ❌   |
| Xóa vĩnh viễn                  |  ✅   |  ❌   |
| Import / Export Excel         |  ✅   |  ❌   |
| Quản lý user                   |  ✅   |  ❌   |
| Thêm/sửa lịch sử CSKH         |  ✅   |  ✅   |

## 📝 Ghi chú

- File avatar được lưu tại `backend/src/uploads/` và phục vụ qua `/uploads/...`
- Mã khách hàng tự sinh dạng `KH0001`, `KH0002`...
- Vite proxy `/api` và `/uploads` qua `localhost:5000` (xem `vite.config.js`)
- Đổi `JWT_SECRET` trong `.env` trước khi deploy thật
