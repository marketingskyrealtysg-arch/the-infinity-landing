# Landing page The Infinity – Meyhomes Capital Phú Quốc

Trang tĩnh (HTML/CSS/JS), không cần build. Form gửi lead vào Google Sheets qua Apps Script.

## 1. Nối form với Google Sheets
1. Tạo Google Sheet mới, đặt tên "Leads The Infinity".
2. Extensions > Apps Script, dán nội dung `apps-script/Code.gs`, Save.
3. Deploy > New deployment > loại **Web app**: Execute as **Me**, Who has access **Anyone**. Copy URL `.../exec`.
4. Dán URL vào `FORM_ENDPOINT` trong `config.js`, commit và push. Vercel tự deploy lại.

## 2. Nội dung cần chủ dự án xác nhận trước khi chạy quảng cáo
- Giá 5,2 tỷ (PA 70%) và mức giữ chỗ 50 triệu có hoàn: còn hiệu lực không.
- Chưa có số căn còn lại và hạn chót ưu đãi, nên trang không dùng "sắp hết".
- "Đi bộ tới ga số 4" chưa xác nhận, trang chỉ ghi "cạnh ga LRT số 4".
- Thêm `HOTLINE` trong `config.js` nếu muốn hiện số liên hệ.

## 3. Deploy
Import repo trên vercel.com/new, Framework Preset: **Other**, không cần build command.
