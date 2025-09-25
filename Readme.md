# 🌤 Weather PWA

Ứng dụng thời tiết đơn giản sử dụng **OpenWeatherMap API**, xây dựng theo dạng **Progressive Web App (PWA)**.  
Người dùng có thể tra cứu thời tiết theo tên thành phố, xem thông tin cơ bản như nhiệt độ, mô tả thời tiết, biểu tượng minh họa.  
Ứng dụng có thể **cài đặt trên điện thoại/desktop** và **hoạt động offline** nhờ cơ chế cache bằng Service Worker.

---

## 🚀 Tính năng
- 🔎 Tra cứu thời tiết theo tên thành phố (hỗ trợ tiếng Việt).
- 🌡 Hiển thị:
  - Nhiệt độ hiện tại (°C).
  - Mô tả ngắn gọn tình trạng thời tiết.
  - Quốc gia của thành phố.
- 🖼 Hiển thị icon minh họa từ OpenWeatherMap.
- 📱 Thiết kế dạng **PWA**:
  - Có thể **cài đặt như ứng dụng mobile/desktop**.
  - Hoạt động **offline cơ bản** với cache tĩnh.
- 🎨 Giao diện hiện đại với **glassmorphism** và **gradient background**.

---

## 🛠 Công nghệ sử dụng
- **Frontend**: HTML, CSS, JavaScript
- **API**: [OpenWeatherMap API](https://openweathermap.org/api)
- **PWA**:
  - `manifest.json` (cấu hình tên app, icon, màu sắc).
  - `service-worker.js` (cache tài nguyên để offline).
- **Fetch API** để lấy dữ liệu thời tiết.

---
## 🖼 Giao diện ứng dụng
![Weather App Demo](demo.png)
