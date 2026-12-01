AmLichVN (Âm lịch Việt Nam)
======

Ứng dụng và thư viện **Âm lịch Việt Nam** dựa trên thuật toán tính Âm lịch Việt Nam của tác giả **Hồ Ngọc Đức** (áp dụng các công thức thiên văn từ sách *Astronomical Algorithms* của **Jean Meeus**), hoạt động hoàn toàn offline không phụ thuộc CDN ngoài.

## Tính năng trong `index.html`
* **Lịch tháng & Tờ lịch ngày**: Bố cục 2 cột hiện đại, chọn nhanh Tháng/Năm, điều hướng bàn phím (`← ↑ → ↓`, `T` về hôm nay), đồng bộ URL (`#date=...&tab=...`), hiển thị Can Chi, 24 tiết khí, Giờ hoàng đạo, Phật lịch, đánh dấu Mùng 1 / Rằm / Ngày lễ.
* **Nhắc việc / Ngày giỗ theo Âm & Dương lịch**: Lưu ghi chú cá nhân trong `localStorage`, hỗ trợ lặp lại hằng năm theo Âm lịch hoặc Dương lịch, kèm **Xuất / Nhập file JSON** để sao lưu và đồng bộ giữa các thiết bị.
* **Nhận diện thương hiệu riêng**: Logo SVG độc lập ([logo.svg](assets/logo.svg)) tích hợp làm favicon và biểu tượng ứng dụng.
* **Lịch năm**: Xem toàn bộ 12 tháng, điều hướng hoặc nhập năm bất kỳ, cache render mượt mà.
* **Đổi ngày 2 chiều (Dương ↔ Âm)**: Hỗ trợ cả tháng nhuận.
* **Ngày lễ & Nhắc việc**: Đếm ngược số ngày đến các ngày lễ Việt Nam và các nhắc việc cá nhân.
* **Chế độ Sáng / Tối (Dark Mode)** & giao diện Responsive cho cả desktop và mobile.

## Sử dụng dưới dạng thư viện

### 1. API thuần (`window.AmLich` / CommonJS)

```html
<script src="js/jquery.amlich.min.js"></script>
<script>
  var lunar = AmLich.getLunarDate(17, 2, 2026);   // Dương -> Âm
  var solar = AmLich.getSolarDate(1, 1, 2026, 0); // Âm -> Dương
  var info  = AmLich.buildDayInfo(lunar, 17, 2, 2026);
</script>
```

### 2. jQuery Plugin (tùy chọn, tương thích ngược)

```javascript
$('#amlich-calendar').amLich({
  type: 'calendar', // 'calendar' | 'month' | 'year' | 'text'
  tableWidth: '400px',
  timeZone: 7,
  onSelect: function (info) {}
});
```

## Phiên bản
* **1.0 (2026)** - Gộp thành 1 trang `index.html` duy nhất với UI hiện đại + Dark Mode, logo riêng, nhắc việc Âm/Dương + sao lưu JSON, nâng cấp thuật toán thiên văn (hỗ trợ mọi năm, chuyển đổi 2 chiều Âm ↔ Dương), không cần jQuery CDN / `jquery-migrate`.

## Giấy phép (License)
Dự án áp dụng mô hình **giấy phép kép (Dual License)** — xem chi tiết tại [LICENSE](LICENSE) và [NOTICE](NOTICE):
* **Toàn bộ dự án**: Phát hành theo **PolyForm Noncommercial License 1.0.0** (miễn phí cho cá nhân, học tập và mục đích phi thương mại; cấm sử dụng thương mại nếu chưa được phép; tương thích hoàn toàn với điều khoản phi thương mại của mã nguồn gốc).
* **Phần giao diện web & nhận diện mới** (`index.html`, `css/jquery.amlich.css`, `assets/logo.svg`): Có thể tùy chọn sử dụng theo **GNU AGPL-3.0-or-later** (bắt buộc công khai toàn bộ mã nguồn nếu chỉnh sửa hoặc triển khai lại thành dịch vụ web công khai).
* **Ghi công thuật toán**: Thuật toán Âm lịch Việt Nam dựa trên công trình của TS. Hồ Ngọc Đức, áp dụng các công thức thiên văn từ sách *Astronomical Algorithms* của Jean Meeus.
