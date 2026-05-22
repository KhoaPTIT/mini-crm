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


I. Kiến trúc tổng quan để hiểu trước
Trước khi đi vào 4 chức năng, em xin trình bày ngắn gọn cách web hoạt động để thầy dễ theo dõi luồng sau:
•	Frontend (React + Vite): chạy ở http://localhost:5173, là phần giao diện người dùng nhìn thấy (nút bấm, bảng, form…).
•	Backend (Node.js + Express): chạy ở http://localhost:5000, nhận yêu cầu từ frontend, xử lý logic rồi đọc/ghi dữ liệu vào MongoDB.
•	Database (MongoDB): lưu thông tin khách hàng (collection customers).
Khi người dùng bấm 1 nút trên web, luồng đi theo 4 bước chuẩn:
1.	Người dùng tương tác trên giao diện React (ví dụ: bấm nút bút chì để sửa).
2.	React gọi hàm API trong file frontend/src/api/services.js.
3.	File services.js dùng axios (trong client.js) gửi HTTP request đến backend.
4.	Backend chạy theo thứ tự: Route → Middleware → Controller → Model → MongoDB, rồi trả kết quả về cho frontend hiển thị.
Ghi nhớ quan trọng: 1 chức năng nào cũng đi đủ chuỗi này. Em sẽ chỉ rõ từng file ở mỗi chức năng bên dưới.
II. Chức năng SỬA khách hàng (ví dụ trọng tâm – icon bút chì)
Em xin trình bày chức năng SỬA đầu tiên vì thầy yêu cầu chỉ rõ vị trí icon bút chì trong code.
1. Icon bút chì nằm ở đâu trong code?
Icon bút chì nằm ở file frontend/src/pages/CustomerList.jsx — đây là trang Danh sách khách hàng. Cụ thể ở dòng 179 – 181:
<button
  className="btn btn-outline-primary"
  onClick={() => navigate(`/customers/${c._id}/edit`)}
  title="Sửa"
>
  <i className="bi bi-pencil"></i>   {/* ← đây chính là icon bút chì */}
</button>
Giải thích: Class bi bi-pencil là tên icon bút chì trong thư viện Bootstrap Icons. Khi người dùng click vào nút này, hàm onClick sẽ gọi navigate(...) để chuyển trang sang URL /customers/<id-khách-hàng>/edit.
2. Luồng hoạt động chi tiết khi bấm nút bút chì
Bước 1: Bấm icon bút chì → React Router chuyển trang
Khi bấm nút, dòng navigate(`/customers/${c._id}/edit`) đổi URL trên trình duyệt. Trong file frontend/src/App.jsx (dòng 27) đã khai báo:
<Route path="customers/:id/edit" element={<CustomerForm />} />
Nghĩa là URL đó sẽ render component CustomerForm (file frontend/src/pages/CustomerForm.jsx). Component này dùng chung cho cả Thêm và Sửa.
Bước 2: CustomerForm tự nhận biết là "đang sửa" và tải dữ liệu cũ
Trong CustomerForm.jsx (dòng 9–10):
const { id } = useParams();         // lấy id từ URL
const isEdit = Boolean(id);         // nếu có id → đang ở chế độ Sửa
Tiếp đó useEffect (dòng 24–46) sẽ chạy: nếu isEdit = true thì gọi API lấy thông tin khách hàng cũ và đổ vào form:
if (isEdit) {
  customerApi.detail(id).then((res) => {
    const c = res.data.data;
    setForm({ fullName: c.fullName, phone: c.phone, ... });
  });
}
Bước 3: Người dùng chỉnh sửa và bấm "Cập nhật"
Khi bấm nút submit, hàm onSubmit (dòng 56–83) chạy. Vì isEdit = true nên gọi API update:
if (isEdit) {
  await customerApi.update(id, data);
  toast.success('Đã cập nhật khách hàng');
} else {
  await customerApi.create(data);
}
navigate('/customers');
Bước 4: Hàm update gửi HTTP request lên backend
File frontend/src/api/services.js (dòng 16–19):
update: (id, formData) =>
  client.put(`/customers/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
Dùng method PUT để gửi đến URL http://localhost:5000/api/customers/<id>. Header multipart/form-data để có thể gửi kèm file ảnh avatar nếu cần.
Bước 5: Backend nhận request — đi qua Route, Middleware, Controller
File backend/src/routes/customerRoutes.js (dòng 15):
router.put('/:id', upload.single('avatar'), c.update);
Dòng này nói: khi có PUT đến /customers/:id thì:
•	Trước đó (dòng 6) đã router.use(protect) — kiểm tra JWT token có hợp lệ không (xác thực người dùng đã đăng nhập).
•	upload.single('avatar') — middleware multer xử lý file ảnh nếu người dùng đổi avatar.
•	c.update — gọi hàm update trong customerController.
Bước 6: Controller cập nhật DB
File backend/src/controllers/customerController.js (dòng 99–118):
exports.update = async (req, res, next) => {
  const customer = await Customer.findById(req.params.id);
  if (!customer) return res.status(404).json({ message: 'Không tìm thấy' });
 
  const fields = ['fullName', 'phone', 'email', 'gender', ...];
  fields.forEach((f) => {
    if (req.body[f] !== undefined) customer[f] = req.body[f];
  });
  if (req.file) customer.avatar = `/uploads/${req.file.filename}`;
 
  await customer.save();   // ← LƯU vào MongoDB
  res.json({ data: customer });
};
Tóm gọn: tìm khách hàng theo id → gán các trường mới từ form → save → trả kết quả về.
Bước 7: Frontend nhận phản hồi và quay về danh sách
•	Hiện thông báo toast.success('Đã cập nhật khách hàng').
•	Gọi navigate('/customers') đưa người dùng quay lại trang danh sách, dữ liệu đã được cập nhật.

Tóm tắt 1 dòng cho thầy: Bấm bút chì (CustomerList.jsx dòng 179) → chuyển sang CustomerForm → tải dữ liệu cũ qua GET /customers/:id → sửa xong → PUT /customers/:id → controller update → MongoDB save → quay về danh sách.
III. Chức năng THÊM khách hàng
1. Nút "Thêm khách hàng" nằm ở đâu?
Ở file frontend/src/pages/CustomerList.jsx dòng 55–57, phía trên cùng của trang Danh sách:
<Link to="/customers/new" className="btn btn-primary">
  <i className="bi bi-plus-lg me-1"></i> Thêm khách hàng
</Link>
Icon bi bi-plus-lg là dấu cộng. Bấm vào sẽ chuyển sang URL /customers/new.
2. Luồng hoạt động
Bước 1: Chuyển sang form trống
Trong App.jsx dòng 25:
<Route path="customers/new" element={<CustomerForm />} />
Cùng component CustomerForm với chức năng Sửa, nhưng lần này URL không có id → isEdit = false → form hiện rỗng với giá trị mặc định:
const [form, setForm] = useState({
  fullName: '', phone: '', email: '', gender: 'other',
  customerType: 'new', status: 'active', ...
});
Bước 2: Người dùng nhập thông tin và bấm "Thêm mới"
Hàm onSubmit kiểm tra bắt buộc họ tên + SĐT (dòng 58–61):
if (!form.fullName || !form.phone) {
  toast.error('Họ tên và SĐT là bắt buộc');
  return;
}
Sau đó đóng gói dữ liệu thành FormData (vì có thể có file ảnh) rồi gọi API:
const data = new FormData();
Object.entries(form).forEach(([k, v]) => {
  if (v !== '' && v !== null) data.append(k, v);
});
if (avatar) data.append('avatar', avatar);
 
await customerApi.create(data);
Bước 3: Gửi POST request lên backend
File services.js (dòng 12–15):
create: (formData) =>
  client.post('/customers', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
Method POST đến http://localhost:5000/api/customers.
Bước 4: Backend xử lý
Route (customerRoutes.js dòng 14):
router.post('/', upload.single('avatar'), c.create);
Controller create (customerController.js dòng 84–96):
exports.create = async (req, res, next) => {
  const data = { ...req.body, createdBy: req.user._id };
  if (req.file) data.avatar = `/uploads/${req.file.filename}`;
  if (!data.fullName || !data.phone) {
    return res.status(400).json({ message: 'Họ tên và SĐT là bắt buộc' });
  }
  const customer = await Customer.create(data);   // ← TẠO mới
  res.status(201).json({ data: customer });
};
Bước 5: Đặc biệt – tự sinh mã KH0001, KH0002…
Trong model backend/src/models/Customer.js (dòng 42–48) có hook pre('save') chạy trước khi lưu:
customerSchema.pre('save', async function (next) {
  if (this.customerCode) return next();
  const count = await Counter.countDocuments({});
  this.customerCode = 'KH' + String(count + 1).padStart(4, '0');
  next();
});
Nó đếm số khách hàng hiện có rồi tự tạo mã KH0001, KH0002… nên người dùng không cần nhập mã.
Bước 6: Phản hồi về frontend
•	Backend trả status 201 + dữ liệu khách hàng mới.
•	Frontend hiện toast "Đã thêm khách hàng" rồi navigate('/customers') về danh sách.

Tóm tắt: Bấm "+ Thêm" → CustomerForm (rỗng) → nhập dữ liệu → POST /customers → controller create → model tự sinh mã KH → save vào DB → quay về danh sách.
IV. Chức năng XÓA khách hàng (Soft Delete)
Lưu ý quan trọng: Web này dùng soft delete (xóa mềm) — không xóa thật khỏi DB mà chỉ đánh dấu isDeleted = true để chuyển vào thùng rác. Admin mới có thể xóa vĩnh viễn.
1. Icon thùng rác nằm ở đâu?
Vẫn ở CustomerList.jsx dòng 182–184, ngay cạnh nút bút chì:
<button
  className="btn btn-outline-danger"
  onClick={() => setConfirm(c)}
  title="Xóa"
>
  <i className="bi bi-trash"></i>   {/* ← icon thùng rác */}
</button>
2. Luồng hoạt động
Bước 1: Bấm icon thùng rác → mở modal xác nhận
Hàm onClick={() => setConfirm(c)} đặt state confirm bằng đối tượng khách hàng đó. Vì biến confirm khác null nên React render modal xác nhận (dòng 219–237):
{confirm && (
  <div className="modal d-block" ...>
    <div className="modal-content">
      <h5>Xác nhận xóa</h5>
      <div>Bạn có chắc muốn chuyển {confirm.fullName} vào thùng rác?</div>
      <button onClick={() => setConfirm(null)}>Hủy</button>
      <button onClick={handleDelete}>Xóa</button>
    </div>
  </div>
)}
Bước này để tránh xóa nhầm — luôn hỏi lại trước khi xóa.
Bước 2: Bấm "Xóa" trong modal → gọi handleDelete
Hàm handleDelete (dòng 40–49):
const handleDelete = async () => {
  await customerApi.softDelete(confirm._id);
  toast.success('Đã chuyển vào thùng rác');
  setConfirm(null);             // đóng modal
  load(pagination.page);        // tải lại danh sách
};
Bước 3: Gọi API softDelete
File services.js dòng 20:
softDelete: (id) => client.delete(`/customers/${id}`),
Gửi method DELETE đến /api/customers/<id>.
Bước 4: Backend xử lý — không xóa thật, chỉ đánh dấu
Route (customerRoutes.js dòng 16):
router.delete('/:id', c.softDelete);
Controller softDelete (customerController.js dòng 121–132):
exports.softDelete = async (req, res, next) => {
  const customer = await Customer.findById(req.params.id);
  if (!customer) return res.status(404).json({ message: 'Không tìm thấy' });
  customer.isDeleted = true;       // ← chỉ đánh dấu
  customer.deletedAt = new Date(); // ← ghi thời điểm xóa
  await customer.save();
  res.json({ message: 'Đã chuyển vào thùng rác' });
};
Khách hàng vẫn còn trong MongoDB, chỉ có cờ isDeleted = true.
Bước 5: Tại sao danh sách không hiển thị khách hàng đã xóa?
Trong hàm list (controller dòng 23–46) gọi buildQuery(req.query, false). Hàm buildQuery (dòng 5–20) luôn thêm điều kiện isDeleted: false vào filter, nên khách hàng đã xóa sẽ không lên danh sách chính. Họ chỉ xuất hiện trong trang Thùng rác (gọi với isDeleted: true).
Bước 6: Khôi phục và xóa vĩnh viễn (chỉ admin)
•	PATCH /customers/:id/restore → đảo isDeleted về false, khách hàng quay lại danh sách.
•	DELETE /customers/:id/permanent → dùng findByIdAndDelete để xóa thật khỏi DB, đồng thời Interaction.deleteMany xóa luôn lịch sử chăm sóc liên quan.

Tóm tắt: Bấm thùng rác → modal xác nhận → DELETE /customers/:id → controller chỉ set isDeleted = true → tải lại danh sách (đã ẩn record đó).
V. Chức năng TÌM KIẾM khách hàng
Tìm kiếm trong web này thực ra là tìm kiếm + lọc + sắp xếp + phân trang, tất cả xử lý ở server.
1. Ô tìm kiếm và bộ lọc nằm ở đâu?
Vẫn trong CustomerList.jsx, form lọc ở dòng 60–115. Ô tìm kiếm dòng 62–66:
<input
  className="form-control"
  placeholder="Tìm theo tên / SĐT / email / mã KH"
  value={filters.search}
  onChange={(e) => setFilters({ ...filters, search: e.target.value })}
/>
Có thêm 3 dropdown lọc theo giới tính, loại KH, trạng thái, và 1 dropdown sắp xếp.
2. Luồng hoạt động
Bước 1: Người dùng gõ từ khóa và bấm "Lọc"
Mỗi lần gõ, onChange cập nhật state filters. Khi bấm nút "Lọc" (submit form), hàm handleSearch chạy (dòng 38):
const handleSearch = (e) => {
  e.preventDefault();
  load(1);    // tải lại danh sách từ trang 1
};
Bước 2: Hàm load gửi tham số lên backend
Dòng 23–34:
const load = async (page = 1) => {
  const res = await customerApi.list({
    ...filters,         // search, gender, customerType, status, sortField, sortOrder
    page,
    limit: pagination.limit,
  });
  setItems(res.data.data);
  setPagination(res.data.pagination);
};
Bước 3: Service đóng gói tham số vào URL
File services.js dòng 9:
list: (params) => client.get('/customers', { params }),
Axios tự chuyển params thành query string. Ví dụ tìm "Nguyễn" với loại VIP, axios sẽ gửi:
GET /api/customers?search=Nguyễn&customerType=vip&page=1&limit=10&sortField=createdAt&sortOrder=desc
Bước 4: Backend nhận và xây dựng truy vấn MongoDB
Hàm buildQuery (customerController.js dòng 5–20) là trái tim của tìm kiếm:
const buildQuery = (q, isDeleted = false) => {
  const filter = { isDeleted };
  if (q.search) {
    const re = new RegExp(q.search, 'i');   // 'i' = không phân biệt hoa/thường
    filter.$or = [
      { fullName: re },
      { phone: re },
      { email: re },
      { customerCode: re },
    ];
  }
  if (q.gender) filter.gender = q.gender;
  if (q.customerType) filter.customerType = q.customerType;
  if (q.status) filter.status = q.status;
  return filter;
};
Giải thích chỗ này (quan trọng): 
•	RegExp(q.search, 'i') tạo biểu thức tìm kiếm "chứa từ khóa", không phân biệt hoa/thường. Ví dụ gõ "nguyen" sẽ ra "Nguyễn", "NGUYEN".
•	$or của MongoDB nghĩa là tìm trong 4 trường: họ tên HOẶC SĐT HOẶC email HOẶC mã KH. Miễn 1 trong 4 trường khớp là khách hàng đó được trả về.
•	3 if cuối cộng thêm điều kiện lọc chính xác theo giới tính, loại KH, trạng thái nếu người dùng có chọn.
Bước 5: Thực thi truy vấn MongoDB
Hàm list (dòng 23–46):
exports.list = async (req, res, next) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const sortField = req.query.sortField || 'createdAt';
  const sortOrder = req.query.sortOrder === 'asc' ? 1 : -1;
 
  const filter = buildQuery(req.query, false);
  const total = await Customer.countDocuments(filter);   // đếm tổng
  const items = await Customer.find(filter)              // tìm theo filter
    .populate('assignedTo', 'fullName username')
    .sort({ [sortField]: sortOrder })                    // sắp xếp
    .skip((page - 1) * limit)                            // bỏ qua N record
    .limit(limit);                                       // lấy tối đa N
 
  res.json({
    data: items,
    pagination: { total, page, limit, totalPages: Math.ceil(total / limit) },
  });
};
Đây là phân trang server-side: server chỉ trả về 10 khách hàng cho 1 trang, không trả toàn bộ DB → tiết kiệm băng thông và nhanh hơn nhiều.
Bước 6: Frontend nhận kết quả và render lại bảng
•	setItems(res.data.data) cập nhật state danh sách khách hàng → React tự render lại bảng.
•	setPagination(...) cập nhật tổng số, số trang để vẽ lại thanh phân trang ở cuối bảng.

Tóm tắt: Gõ từ khóa → bấm Lọc → handleSearch → load → GET /customers?search=...&gender=... → buildQuery tạo filter với RegExp + $or → Customer.find().sort().skip().limit() → trả về 10 record + tổng → React render lại bảng và phân trang.
VI. Bảng tổng kết để thầy dễ theo dõi
Frontend: mọi nút bấm cho 4 chức năng đều nằm ở frontend/src/pages/CustomerList.jsx và CustomerForm.jsx.
Backend: logic xử lý đều nằm trong backend/src/controllers/customerController.js.
Tóm tắt 4 chức năng theo cùng 1 luồng
THÊM
•	Giao diện: Nút "+ Thêm khách hàng" (dòng 55, icon bi-plus-lg)
•	API gọi: POST /api/customers
•	Xử lý backend: create() → Customer.create() → hook pre-save tự sinh mã KH0001
SỬA
•	Giao diện: Icon bút chì (dòng 179, icon bi-pencil)
•	API gọi: GET /:id rồi PUT /api/customers/:id
•	Xử lý backend: detail() lấy data → update() gán field mới → save()
XÓA
•	Giao diện: Icon thùng rác (dòng 182, icon bi-trash)
•	API gọi: DELETE /api/customers/:id
•	Xử lý backend: softDelete() chỉ set isDeleted=true (không xóa thật)
TÌM
•	Giao diện: Ô input + 3 dropdown lọc (dòng 62–113)
•	API gọi: GET /api/customers?search=...&gender=...
•	Xử lý backend: buildQuery() tạo filter với RegExp + $or, find().sort().skip().limit()

Câu kết thúc khi trình bày: Cả 4 chức năng đều đi theo cùng 1 chuỗi: Giao diện React → service axios → route Express → middleware xác thực → controller xử lý → MongoDB → trả kết quả về frontend render lại. Khác nhau chỉ ở method HTTP (POST/PUT/DELETE/GET) và logic trong controller.
