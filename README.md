# CSE122-2551271120 — Bài tập Web cơ bản

## Giới thiệu

Repository tổng hợp 30 bài thực hành môn **CSE122 – Web cơ bản**, từ `ex01` đến `ex30`. Mỗi bài có một trang HTML riêng và một tệp CSS riêng; một số bài có thêm JavaScript. Nhóm `ex25`–`ex30` kết hợp CSS riêng với Bootstrap 5.3.3.

- **HTML và CSS (`ex01`–`ex11`):** định dạng bài thơ, trang giới thiệu và quảng cáo, bảng món ăn, hồ sơ cá nhân, biểu mẫu liên hệ và thư viện ảnh.
- **JavaScript thuần (`ex12`–`ex17`):** lịch, đồng hồ số bằng ảnh, chuyên đề kỳ quan thiên nhiên, máy tính, danh sách việc cần làm và kiểm tra biểu mẫu.
- **Bố cục và hiệu ứng (`ex18`–`ex24`):** bài viết và danh sách, trang giới thiệu địa danh, bộ lọc ảnh, bố cục bốn vùng, chế độ sáng/tối, hiệu ứng khi rê chuột và bảng giá.
- **Bootstrap (`ex25`–`ex30`):** thanh điều hướng và lưới Bootstrap, biểu mẫu đăng ký, card/modal/accordion, carousel/tabs, bảng dữ liệu và giao diện phân trang, bảng điều khiển.

## Cấu trúc

```
CSE-2551271120/
├── README.md
└── ex01/ ... ex30/        # Mỗi thư mục là một bài tập
```

Cấu trúc chung của một bài:

```
exNN/
├── index.html        # Trang chính của bài
├── css/style.css     # CSS riêng, có trong cả 30 bài
├── js/script.js      # Có ở một số bài
└── images/           # Ảnh dùng trong bài, nếu có
```

- **JavaScript viết riêng:** `ex12`–`ex17`, `ex20` và `ex22`.
- **Bootstrap (`ex25`–`ex30`):** cả sáu bài đều có `css/style.css` riêng và tải Bootstrap 5.3.3 qua jsDelivr, gồm cả CSS và `bootstrap.bundle.min.js`. Nhóm này không có `js/script.js` riêng.

## Cách chạy

Mỗi bài chạy trực tiếp trong trình duyệt, không cần bước build. Với `ex25`–`ex30`, cần kết nối Internet để trình duyệt tải Bootstrap từ CDN. Chọn một trong ba cách:

1. **Mở trực tiếp:** nhấp đúp `index.html` của bài cần xem (hoặc chuột phải → *Open with* → trình duyệt).
2. **VS Code + Live Server:** mở thư mục bài bằng VS Code rồi bấm *Go Live* để có reload tự động.
3. **Server cục bộ:** chạy tại thư mục gốc của repo

   ```bash
   python -m http.server 8000
   ```

   rồi mở `http://localhost:8000/ex01/` (thay `ex01` bằng bài muốn xem).

## Tác giả

- **Họ và tên:** _Trần Phong Hải Anh_
- **MSSV:** 2551271120
- **Môn học:** CSE122 – Web cơ bản
- **GitHub:** [whoishmm](https://github.com/whoishmm)

## Danh sách bài tập và ảnh minh họa

Mỗi liên kết trỏ đến trang `index.html` của bài tương ứng. Cột **Minh họa** hiển thị ảnh được dùng trong bài, không phải ảnh chụp giao diện; dấu `—` nghĩa là không có ảnh minh họa trong bảng.

| Bài | Nội dung | Minh họa |
| --- | --- | --- |
| [ex01](ex01/index.html) | Trang thơ “Bốn mùa” | — |
| [ex02](ex02/index.html) | Trang quảng cáo tour du lịch | <img src="ex02/images/greatwall.jpg" width="180"> |
| [ex03](ex03/index.html) | Trang giới thiệu Vịnh Hạ Long | <img src="ex03/images/vinh-ha-long.jpg" width="180"> |
| [ex04](ex04/index.html) | Trang giới thiệu thành phố Đà Nẵng | <img src="ex04/images/da-nang.jpg" width="180"> |
| [ex05](ex05/index.html) | Trang công ty hoa tươi | <img src="ex05/images/Rose.gif" width="180"> |
| [ex06](ex06/index.html) | Bảng danh sách món ăn | <img src="ex06/images/Bat.gif" width="180"> |
| [ex07](ex07/index.html) | Khuyến mãi dầu gội Double Rich | <img src="ex07/images/DoubleRich.jpg" width="180"> |
| [ex08](ex08/index.html) | Ai? Cái gì? Ở đâu? ... | <img src="ex08/images/comtrua.jpg" width="180"> |
| [ex09](ex09/index.html) | Hồ sơ cá nhân | — |
| [ex10](ex10/index.html) | Trang liên hệ (biểu mẫu HTML) | — |
| [ex11](ex11/index.html) | Thư viện ảnh (figure / figcaption) | <img src="ex11/images/1-vinh-ha-long.jpg" width="180"> |
| [ex12](ex12/index.html) | In lịch | <img src="ex12/images/Nen.gif" width="180"> |
| [ex13](ex13/index.html) | Đồng hồ số | <img src="ex13/images/00.gif" width="180"> |
| [ex14](ex14/index.html) | 6 kỳ quan thiên nhiên Việt Nam | <img src="ex14/images/1-vinh-ha-long.jpg" width="180"> |
| [ex15](ex15/index.html) | Máy tính đơn giản | — |
| [ex16](ex16/index.html) | Danh sách việc cần làm | — |
| [ex17](ex17/index.html) | Kiểm tra biểu mẫu bằng JavaScript | — |
| [ex18](ex18/index.html) | Trang bài viết kèm danh sách | <img src="ex18/images/Diendien.jpg" width="180"> |
| [ex19](ex19/index.html) | Trang giới thiệu địa danh | <img src="ex19/images/muine.jpg" width="180"> |
| [ex20](ex20/index.html) | Hiệu ứng ảnh với CSS Filter | <img src="ex20/images/hoahong.gif" width="180"> |
| [ex21](ex21/index.html) | Bố cục trang 4 vùng | <img src="ex21/images/Nen_banner.jpg" width="180"> |
| [ex22](ex22/index.html) | Chế độ Sáng / Tối (CSS Variables + JS) | — |
| [ex23](ex23/index.html) | Thư viện ảnh hiệu ứng Hover | <img src="ex23/images/1-vinh-ha-long.jpg" width="180"> |
| [ex24](ex24/index.html) | Bảng giá 3 gói (Pricing) | — |
| [ex25](ex25/index.html) | Trang du lịch với thanh điều hướng và lưới Bootstrap | <img src="ex25/images/1-vinh-ha-long.jpg" width="180"> |
| [ex26](ex26/index.html) | Biểu mẫu đăng ký với Bootstrap | — |
| [ex27](ex27/index.html) | Trang sản phẩm với Card, Modal và Accordion | <img src="ex27/images/2-son-doong.jpg" width="180"> |
| [ex28](ex28/index.html) | Carousel và Tabs với Bootstrap | <img src="ex28/images/1-vinh-ha-long.jpg" width="180"> |
| [ex29](ex29/index.html) | Bảng dữ liệu và giao diện phân trang với Bootstrap | — |
| [ex30](ex30/index.html) | Bảng điều khiển với Bootstrap | — |
