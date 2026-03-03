# Bài Tập Thực Hành - 2 Ứng Dụng

## Bài 1: Trò Chơi Đoán Số (Guess Game)

### Đặc Điểm:
- Hệ thống sinh ra số ngẫu nhiên từ 1-100
- Người chơi có 10 lượt đoán
- Phản hồi: "quá thấp", "quá cao", "đúng rồi"
- Hiển thị danh sách các lần đoán
- Nút "Chơi lại" để bắt đầu vòng mới

### Vị Trí:
- Route: `/guess-game`
- Component: `src/pages/GuessGame/`
- Model: `src/models/guessgame.ts`
- Menu: "GuessGame" (Biểu tượng BorderlessOutlined)

### Cách Sử Dụng:
1. Nhập số từ 1-100 vào input
2. Nhấn "Đoán" hoặc Enter
3. Xem phản hồi và lịch sử đoán
4. Nhấn "Chơi lại" để chơi lại

---

## Bài 2: Ứng Dụng Quản Lý Tiến Độ Học Tập (Learning Tracker)

### Chức Năng:

#### 1. **Quản Lý Danh Mục Môn Học**
   - Thêm môn học mới (Toán, Văn, Anh, ...)
   - Sửa tên môn học
   - Xóa môn học (xóa cả lịch học và mục tiêu liên quan)

#### 2. **Quản Lý Tiến Độ Học Tập**
   - Mỗi môn học ghi lại:
     - Ngày học
     - Giờ học
     - Thời lượng (phút)
     - Nội dung đã học
     - Ghi chú
   - CRUD: Thêm, Sửa, Xóa lịch học

#### 3. **Thiết Lập Mục Tiêu Hàng Tháng**
   - Đặt mục tiêu giờ học cho mỗi môn trong tháng
   - Tự động tính tiến độ hoàn thành
   - Hiển thị Progress bar
   - Tag "Đã hoàn thành" nếu đạt mục tiêu

### Vị Trí:
- Route: `/learning-tracker`
- Component: `src/pages/LearningTracker/`
- Model: `src/models/learningtracker.ts`
- Menu: "LearningTracker" (Biểu tượng BookOutlined)

### Dữ Liệu Lưu Trữ:
- localStorage key: `subjects` - danh mục môn học
- localStorage key: `studySessions` - lịch học
- localStorage key: `monthlyGoals` - mục tiêu hàng tháng

### Cách Sử Dụng:

#### Thêm Môn Học:
1. Nhấn "Thêm Môn Học"
2. Nhập tên môn (VD: Toán, Văn, Anh)
3. Nhấn "Thêm"

#### Thêm Lịch Học:
1. Click vào môn học (mở accordion)
2. Nhấn "Thêm" trong phần "Lịch Học"
3. Điền thông tin:
   - Ngày học
   - Giờ học
   - Thời lượng (phút)
   - Nội dung
   - Ghi chú
4. Nhấn "Thêm"

#### Thiết Lập Mục Tiêu:
1. Nhấn "Thiết Lập Mục Tiêu"
2. Chọn môn học
3. Nhập mục tiêu giờ học (ví dụ: 10 giờ/tháng)
4. Nhấn "Thiết Lập"

#### Xem Tiến Độ:
- Tiến độ được cập nhật tự động
- Hiển thị: Giờ đã học / Mục tiêu
- Progress bar theo phần trăm
- Tag "Đã hoàn thành" khi đạt mục tiêu

---

## Chạy Ứng Dụng

### Cài Đặt:
```bash
npm install --legacy-peer-deps
```

### Chạy Dev Server:
```bash
npm run start:dev
```
hoặc
```bash
NODE_OPTIONS="--openssl-legacy-provider" npm run start:dev
```

### Build Production:
```bash
NODE_OPTIONS="--openssl-legacy-provider" npm run build
```

---

## Cấu Trúc Tệp

### Bài 1:
```
src/
├── models/
│   └── guessgame.ts          # State management
└── pages/
    └── GuessGame/
        ├── index.tsx         # Main component
        └── style.less        # Styling
```

### Bài 2:
```
src/
├── models/
│   └── learningtracker.ts    # State management & logic
└── pages/
    └── LearningTracker/
        ├── index.tsx         # Main component
        ├── SubjectForm.tsx   # Form thêm/sửa môn
        ├── StudySessionForm.tsx  # Form thêm/sửa lịch học
        ├── GoalForm.tsx      # Form thiết lập mục tiêu
        └── style.less        # Styling
```

---

## Lưu Ý:
- Toàn bộ dữ liệu được lưu trong localStorage (không cần backend)
- Tự động lưu khi thêm/sửa/xóa
- Dữ liệu sẽ tồn tại khi reload trang
- Xóa một môn học sẽ xóa tất cả lịch học và mục tiêu liên quan

---

## Ghi Chú Phát Triển:
- Sử dụng Ant Design UI components
- React Hooks (useState) cho state management
- Umi.js `useModel` hook để access model
- LESS cho styling

---

**Ngày hoàn thành**: 03/03/2026
**Status**: ✅ Đã hoàn thành cả 2 bài tập
