# 🎯 Project Specification — Author Book Storefront & Landing Pages (WordPress Theme)

## 1. Mục tiêu dự án & Chân dung tác giả
Xây dựng **WordPress Theme** chuyên biệt cho thương hiệu sách của **Doanh nhân - Tác giả Phan Minh Thông** (Nhà sáng lập & Chủ tịch HĐQT Tập đoàn Phúc Sinh, biệt danh *"Vua hồ tiêu Việt Nam"*).
- **Trọng tâm trải nghiệm:** Không biến website thành "siêu thị đại trà", mà định vị như một **Không gian trưng bày & phát hành sách tuyển chọn (Author Storefront)** — đĩnh đạc, trí thức, kết hợp chất kinh doanh thực chiến và gu nghệ thuật.
- **Điểm nhấn cốt lõi:** Mỗi cuốn sách (trong tủ sách 5 tác phẩm + Combo) sở hữu một **Landing Page riêng biệt** thông qua hệ thống Multi-template, nhưng vẫn giữ nguyên sự đồng nhất ở Header, Footer và luồng Đặt hàng nhanh **100% COD**.

### Đối tượng khách hàng mục tiêu (4 nhóm chính)
1. **Chủ doanh nghiệp SME, Startup Founder & Quản lý (30–50 tuổi):** Tìm bài học quản trị thực chiến, vượt khủng hoảng; cần tóm tắt nhanh giá trị sách & đặt COD 15 giây.
2. **Người làm Nông sản, XNK & Chuỗi cung ứng (25–55 tuổi):** Quan tâm hành trình đưa nông sản Việt ra toàn cầu; tin tưởng nhờ bảo chứng Tập đoàn Phúc Sinh & bản tiếng Anh phát hành tại London/Amazon.
3. **Người trẻ khởi nghiệp & Sinh viên kinh tế (20–28 tuổi):** Tìm cảm hứng thật, tư duy sáng tạo; cần tính năng **Đọc thử 1 chương** và ưu đãi Combo/Freeship.
4. **Khách mua Quà tặng Doanh nghiệp / Đối tác (30–55 tuổi):** Cần **Combo Trọn Bộ / Hộp quà** và ô **Ghi chú xin chữ ký tác giả đề tên**.

### Danh mục 5 tác phẩm chính (CPT `book`)
1. *Sáng tạo không giới hạn trong kinh doanh* (2017)
2. *Vượt lên, những con đường kinh doanh* (2021 — có bản tiếng Anh *Overcoming Business Journeys* phát hành tại London & Amazon)
3. *Nông sản Việt Nam & Thế giới: Những câu chuyện kinh doanh* (01/2025)
4. *Tác phẩm thứ 4* (Chuỗi bài học quản trị & thương trường)
5. *Việt Nam & Thế giới: Chuyện kinh doanh & Cuộc sống* (11/2026 — 23 câu chuyện kinh doanh quốc tế & chiêm nghiệm cuộc sống)
6. **Combo Tủ Sách Doanh Nhân:** Gộp trọn bộ các đầu sách (nằm chung CPT `book` với `book_type = 'combo'`).

---

## 2. Tech Stack (Locked)
Tuân thủ tuyệt đối quy chuẩn trong `GEMINI.md`:
- **Platform:** WordPress Custom Theme (PHP Templates + Gutenberg / ACF hoặc Meta Box)
- **Structure:** Semantic HTML5
- **Styling:** 100% TailwindCSS Utility Classes *(tuyệt đối không viết custom BEM classes)*
- **Client Logic:** Vanilla JavaScript *(không dùng jQuery hay framework JS ngoài)*
- **Responsive Strategy:** Mobile-First, lấy mốc **`1024px` (`lg:`)** làm điểm chuyển đổi chính giữa Mobile/Tablet dọc (`< 1024px`) và Tablet ngang/Desktop (`>= 1024px`).

---

## 3. Kiến trúc dữ liệu (CPT & Taxonomies)

| Loại | Slug | Vai trò & Ghi chú |
| :--- | :--- | :--- |
| **CPT: Sách & Combo** | `book` | Lưu trữ cả **Sách lẻ** và **Combo** (phân biệt qua field `book_type`: `single` \| `combo`). Hỗ trợ chọn Page Template riêng cho từng cuốn. |
| **CPT: Tác giả** | `book_author` | Lưu hồ sơ chi tiết tác giả (chân dung, tiểu sử, hành trình, giải thưởng, trích dẫn). Hiện tại phục vụ **1 tác giả chính** (gán mặc định khi tạo sách mới). |
| **Taxonomy: Bộ sưu tập** | `book_collection` | Gắn vào CPT `book`. Dùng phân nhóm theo Series, Chủ đề hoặc Trạng thái (*Mới phát hành*, *Bán chạy*, *Combo tiết kiệm*). Có hỗ trợ ảnh banner & mô tả riêng cho từng term. |
| **Post (Mặc định)** | `post` | Dùng cho chuyên mục **Tin tức / Góc đọc sách** (review, hậu trường viết sách, sự kiện ra mắt & ký tặng). |
| **CPT: Đơn hàng** | `book_order` | *(Hoặc bảng đơn hàng nhẹ)* Lưu đơn từ Quick Order Drawer (Tên, SĐT, Địa chỉ, Sách đã đặt, Phương thức thanh toán, Trạng thái đơn) để tra cứu & bắn thông báo Telegram/Email. |

### Cấu trúc Custom Fields chính cho CPT `book`
- **Thông tin cơ bản:** `book_type` (`single` \| `combo`), Giá bìa (`regular_price`), Giá bán (`sale_price`), Trạng thái kho (`in_stock` \| `pre_order` \| `out_of_stock`).
- **Thông số xuất bản:** Số trang, Kích thước, Năm xuất bản, Nhà xuất bản, Mã ISBN, Liên kết tới `book_author`.
- **Dữ liệu riêng cho Combo** *(chỉ hiện khi `book_type === 'combo'`)*:
  - `combo_items` (Relationship chọn nhiều từ CPT `book` — tự động tính tổng giá lẻ & số tiền tiết kiệm).
  - `combo_gifts` (Quà tặng kèm: bookmark, chữ ký, hộp đựng…).
- **Trang chủ & story data:** featured_on_home đánh dấu duy nhất một cuốn sách đang được giới thiệu trên trang chủ; nếu chưa chọn, ẩn các section phụ thuộc dữ liệu ấn phẩm. featured_stories là trường bắt buộc cho mỗi ấn phẩm mới; gồm tối thiểu 3 chuyện tiêu biểu, mỗi mục có chủ đề, tên, tóm tắt, ảnh, alt và credit.
- **Góc nhìn biên tập:** editorial_quote là trường bắt buộc cho ấn phẩm mới, lưu trích dẫn đã được duyệt từ sách để tạo section 02; không lặp chủ đề hoặc tóm tắt của story section 01.
- **Dữ liệu Landing Page:**
  - `landing_preset` (Màu chủ đạo, màu nền Hero, cặp Font).
  - `preview_chapters` (Nội dung đọc thử hiển thị trong Modal).
  - Các khối nội dung mô-đun: Đối tượng đọc, Mục lục nổi bật, Trích dẫn/Đánh giá, Các phiên bản sách (Bìa mềm / Bìa cứng / Bản chữ ký).

---

## 4. Sitemap & WordPress Template Hierarchy

```text
├── front-page.php                  # Trang chủ tổng hợp (Hero Spotlight + Kệ sách + Tác giả + Tin tức)
├── archive-book.php                # Kho sách đầy đủ + Bộ lọc theo book_collection
├── taxonomy-book_collection.php    # Trang riêng cho từng Bộ sưu tập / Series
├── single-book.php                 # Template mặc định cho chi tiết sách
│   ├── single-book-editorial.php   # Template 1: Cổ điển / Văn học (Serif, tông giấy ấm)
│   ├── single-book-modern.php      # Template 2: Hiện đại / Kinh doanh (Dark/Bold contrast)
│   └── single-book-visual.php      # Template 3: Nghệ thuật / Kể chuyện bằng hình ảnh
├── single-book_author.php          # Trang Hồ sơ Tác giả (liên kết trực tiếp trên Menu chính)
├── home.php / archive.php          # Trang danh sách Tin tức / Góc đọc sách
├── single.php                      # Trang chi tiết bài viết Tin tức
├── page-tra-cuu-don-hang.php       # Trang Tra cứu trạng thái đơn hàng theo SĐT / Mã đơn
├── page.php                        # Giới thiệu, Liên hệ, Chính sách (Đổi trả, Vận chuyển, Bảo mật)
├── search.php                      # Kết quả tìm kiếm (Sách + Tin tức)
└── 404.php                         # Trang báo lỗi thân thiện kèm gợi ý sách nổi bật
```

---

## 5. Luồng đặt hàng (Quick Order Flow — Phương án A)
Do số lượng đầu sách chưa nhiều và mỗi trang sách đóng vai trò Landing Page chuyển đổi trực tiếp, theme áp dụng **Quick Order Slide-over Drawer** (không dùng giỏ hàng đa bước rườm rà):
1. Khách bấm **"Đặt sách"** tại Trang chủ, Kho sách, hoặc Sticky CTA trên Landing Page.
2. **Quick Order Drawer** trượt ra ngay trên màn hình hiện tại (giữ nguyên ngữ cảnh đọc).
3. Khách chọn **Phiên bản / Số lượng**, có thể tích chọn nhanh **mua kèm sách/combo khác** của tác giả để tối ưu phí ship.
4. Nhập thông tin nhận hàng tối giản: `Họ tên`, `Số điện thoại`, `Địa chỉ nhận sách`, `Ghi chú (nếu xin chữ ký)`.
5. Thanh toán **100% COD (Nhận hàng, kiểm tra sách rồi thanh toán)**.
6. Submit -> Hiển thị màn hình xác nhận kèm **Mã đơn hàng** và link **Tra cứu đơn hàng**.

---

## 6. Yêu cầu kỹ thuật & Trải nghiệm cốt lõi
- **Chống trống trải khi ít sách:** Trang chủ dùng Hero Spotlight + Lưới 2–3 cột lớn hoặc bố cục hàng ngang so le (Alternating Showcase) thay vì lưới 4–5 cột nhỏ.
- **Tối ưu hiệu năng & CLS:** Khóa `aspect-[2/3]` cho toàn bộ ảnh bìa sách, dùng `WebP` và `loading="lazy"` cho ảnh dưới màn hình đầu.
- **Accessibility:** Đạt chuẩn WCAG 2.2 AA (độ tương phản chữ >= 4.5:1, hỗ trợ điều hướng bàn phím cho Drawer/Modal, `prefers-reduced-motion`).
- **SEO & Social:** Tích hợp Schema `Book` / `Product` cho CPT `book`, `Person` cho `book_author`, `Article` cho `post`, và OpenGraph chuẩn khi chia sẻ link qua Facebook/Zalo.
