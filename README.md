# CSE122-2551271120 — Bài tập Web cơ bản

## Giới thiệu

Repository tổng hợp các bài tập thực hành môn **CSE122 – Web cơ bản**, gồm 30 bài: `ex01`–`ex30`.
Mỗi bài là một trang web hoàn chỉnh viết bằng HTML + CSS (một số bài có thêm JavaScript), rèn luyện các kỹ năng:

- Định dạng văn bản, thơ, danh sách (`ex01`, `ex18`)
- Bảng biểu và bảng giá (`ex06`, `ex12`, `ex24`, `ex29`, `ex30`)
- Hình ảnh, thư viện ảnh với `figure` / `figcaption` (`ex11`, `ex14`, `ex23`)
- Đồng hồ số ghép từ ảnh chữ số (`ex13`)
- Biểu mẫu liên hệ, đăng ký (`ex10`, `ex17`, `ex26`)
- Bố cục trang nhiều vùng (`ex21`)
- Thanh điều hướng (navbar) và bố cục lưới CSS Grid (`ex25`)
- CSS Filter (`ex20`), CSS Variables + JavaScript cho chế độ Sáng / Tối (`ex22`)
- JavaScript thuần: máy tính đơn giản, danh sách việc cần làm, kiểm tra biểu mẫu (`ex15`–`ex17`)
- Trang giới thiệu địa danh, công ty, sản phẩm (`ex02`–`ex05`, `ex07`–`ex09`, `ex19`, `ex27`, `ex28`)

## Cấu trúc

```
CSE-2551271120/
├── README.md
└── ex01/ ... ex30/        # Mỗi thư mục là một bài tập
```

Mỗi thư mục bài tập có dạng:

```
exNN/
├── index.html        # Trang chính của bài
├── css/style.css     # CSS riêng của bài
├── js/script.js      # JavaScript riêng (ex12, ex13, ex15 – ex17, ex20, ex22)
└── images/           # Ảnh dùng trong bài (nếu có)
```

Riêng `ex25` – `ex30` không tách CSS/JS riêng mà dùng Bootstrap 5.3.3 qua CDN, kèm bundle JS để các thành phần tương tác (navbar, modal, pill) hoạt động.

## Cách chạy

Không cần build hay cài đặt gì thêm, chọn một trong ba cách:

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

## Screenshot

Ảnh minh họa nội dung của từng bài (ảnh nằm trong thư mục `images/` của bài đó):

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
| [ex25](ex25/index.html) | Trang du lịch với Navbar & Grid | <img src="ex25/images/1-vinh-ha-long.jpg" width="180"> |
| [ex26](ex26/index.html) |  Form đăng ký với Bootstrap | — |
| [ex27](ex27/index.html) | Trang sản phẩm với Card, Modal & Accordion | <img src="ex27/images/2-son-doong.jpg" width="180"> |
| [ex28](ex28/index.html) | Carousel & Tabs (Bootstrap) | <img src="ex28/images/1-vinh-ha-long.jpg" width="180"> |
| [ex29](ex29/index.html) | Bảng dữ liệu & Phân trang (Bootstrap) | — |
| [ex30](ex30/index.html) | Bảng điều khiển (Bootstrap) | — |
