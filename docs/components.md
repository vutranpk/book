# 🧩 Component Directory (Single Source of Truth)

> **Quy tắc bắt buộc:** Trước khi code giao diện mới, luôn kiểm tra danh sách component dưới đây để tái sử dụng. Chỉ dùng **100% TailwindCSS Utility Classes** và **Vanilla JS (`data-*` attributes)**, tuyệt đối không tạo class CSS theo kiểu BEM.

---

## 1. Navigation & Global Chrome

### `SiteHeader` (`#hero > header`)
- **Mô tả:** Thanh điều hướng nằm trong vùng đầu Hero (`max-w-7xl mx-auto h-20 border-b border-stone-300`).
- **Thành phần:**
  - Trái: Monogram `PMT` (`w-9 h-9 border border-stone-500`) + tên *Tủ sách Phan Minh Thông*.
  - Giữa (`hidden lg:flex`): 4 link gọn (`Tác giả`, `Câu chuyện`, `Tủ sách`, `Báo chí`).
  - Phải: `LanguageSwitcher` (`VI | EN`), link `Đọc trích đoạn ↗`, và nút Hamburger (`lg:hidden`, `min-h-[44px] min-w-[44px]`).
- **JS Hook:** `data-mobile-menu-toggle`, `data-mobile-drawer`, `data-mobile-drawer-close`, `data-language-switcher`.

### `MobileNavigationDrawer` (`#mobile-menu`)
- **Mô tả:** Off-canvas Drawer bên phải (`bg-[#FAF7F2] w-full max-w-xs`) chứa danh sách neo section, link sang `book-detail.html` và nút `Đặt sách ngay (COD)`.

### `SiteFooter` (`footer`)
- **Mô tả:** Nền `bg-neutral-950 text-neutral-400`, chia 3 cột trên Desktop (`lg:grid-cols-12`): Thông tin thương hiệu (5 cột), Đặt hàng & hỗ trợ COD/Đổi trả/Quà tặng DN (3 cột), Form nhận tin sách mới `[data-newsletter-form]` (4 cột).

---

## 2. Homepage Editorial Sections (`prototype/index.html`)

### `HeroEditorialSplit` (`#hero`)
- **Mô tả:** Khối mở đầu trên nền `#F1F1EF` gồm Header + Lưới 12 cột (`lg:col-span-7` chữ Display `Fira Sans Extra Condensed` + `lg:col-span-5` Bento Grid 3 ảnh `grid-cols-2 grid-rows-2` kèm caption nổi trắng) + dải chỉ mục 4 cột ở đáy (`01 — Thương trường`, `02 — Đi và nhìn`, `03 — Con người`, `Phan Minh Thông · Tác giả`).

### `FeaturedStoriesSection` (`#moi-nhat` — `Ba câu chuyện trong sách.`)
- **Mô tả:** Nền `bg-surface`, phần đầu đồng bộ với `#kho-sach` gồm tiêu đề trái và bộ đếm `01 — 03` + chủ đề + cặp nút tròn `← / →` bên phải (`[data-story-prev]`, `[data-story-next]`). Bên dưới là bố cục `6 / 5` thoáng (chừa 1 cột trống ở giữa): ảnh câu chuyện bên trái, tên câu chuyện + 2 đoạn trích đọc thử bên phải, chuyển cảnh mờ mượt qua Vanilla JS.

### `EditorialQuoteSection` (`#noi-dung` — `02 / GÓC NHÌN XUYÊN SUỐT`)
- **Mô tả:** Nền `bg-[#F1F1EF]`, hiển thị câu trích dẫn cỡ lớn bằng font viết tay `Hurricane` (`[data-editorial-quote]`) và chữ ký tác giả bằng font `Mali`.

### `BleedingGalleryShelf` (`#kho-sach` — `03 / TỦ SÁCH`)
- **Mô tả:** Dải trưng bày ngang tràn mép phải màn hình trên nền trắng (`bg-surface`), sắp xếp theo thứ tự **mới nhất đầu tiên (`2026 → 2017`)** để các ấn phẩm trước đó tràn tự nhiên sang mép phải màn hình, có nút điều hướng `← / →` (`[data-shelf-prev]`, `[data-shelf-next]`) trên Desktop.
- **Cấu trúc mỗi cuốn:** Hoàn toàn không đóng khung border; ảnh `aspect-[3/4]` sạch kèm bóng đổ mềm, phía dưới là năm xuất bản, tên sách, và dòng `Giá · Đặt mua` tinh gọn (`[data-order-trigger]`).
- **Combo bên dưới:** Dải chốt mở không đóng hộp (`border-t border-hairline/70`) gồm thông tin Trọn bộ 5 cuốn (-20%), giá `699.000 đ` và nút `Đặt trọn bộ (COD) ↗`.

### `AuthorIntroSection` (`#tac-gia` — `04 / VỀ TÁC GIẢ`)
- **Mô tả:** Nền `bg-canvas border-b border-hairline`, bố cục typography tách đôi đóng khung ảnh (`Split Typography Framing an Image`): `PHAN MINH` ở trên-trái, khung ảnh `aspect-[4/3]` viền trắng ở giữa, `THÔNG.` màu `text-accent` ở dưới-phải cùng tiểu sử ngắn, và dải cột mốc 5 ấn phẩm (`2017`–`2026`) liên kết trực tiếp sang trang chi tiết từng cuốn.

### `PressCoverageSection` (`#truyen-thong` — `05 / BÁO CHÍ`)
- **Mô tả:** Nền `bg-[#F1F1EF]`, bố cục `4 / 8` cột giới thiệu 2 bài viết báo chí tiêu biểu (*Văn hóa Doanh nhân*, *Báo Điện tử Chính Phủ*) kèm đường kẻ trên `border-[#D8CABB]` và link ngoài an toàn (`rel="noopener noreferrer"`).

### `ReaderTestimonialsSection` (`#nhan-xet` — `06 / ĐỘC GIẢ CHIA SẺ`)
- **Mô tả:** Nền `bg-[#F1F1EF] border-b border-[#D8D8D3]`, lưới 2 cột trên Desktop (`lg:grid-cols-2`) gồm 2 thẻ `blockquote` nền trắng (`bg-white border border-[#D8D8D3]`) trích cảm nhận từ doanh nhân/độc giả kèm avatar viết tắt tên và chức danh.

### `ClosingCtaSection` (`#ket-thuc` — `07 / TIẾP TỤC KHÁM PHÁ`)
- **Mô tả:** Nền `bg-stone-950 text-white`, chữ watermark `05` lớn ở góc phải, lời kêu gọi chuyển tiếp sang trang chi tiết ấn phẩm thứ 5 hoặc quay lại tủ sách.

---

## 3. Multi-Template Landing Page Sections (`book-detail.html`)

### `LandingHero` (`[data-landing-hero]`)
- **Mô tả:** Nhận preset (`editorial` | `modern` | `visual`) qua `[data-preset-btn]` để đổi nền, màu chữ và badge tương ứng cho từng cuốn sách.

### `AudienceFitSection`
- **Mô tả:** Khối *"Cuốn sách này mang lại giá trị gì cho bạn?"* chia 3 cột trên Desktop (`Chủ DN & Quản lý`, `Người làm XNK & Khởi nghiệp`, `Quà tặng Đối tác & Nhân sự`).

### `TableOfContentsList`
- **Mô tả:** Danh sách các chương/câu chuyện nổi bật trình bày dạng dòng kẻ mảnh (`divide-y`) kèm mũi tên `→`, đặt cạnh khối trích đoạn mở đầu. Cho phép bấm vào Chương 1 để mở `ChapterPreviewModal`.

### `EditionPricingSelector` & `ComboBreakdown`
- **Mô tả:** Khối chọn phiên bản kiểu Gallery (dải 3 nút phiên bản phía trên, cột ảnh góc chụp sách bên trái, bảng thông số + giá + nút đặt hàng bên phải) và khối Combo 5 cuốn bên dưới.

### `ChapterPreviewModal` (`[data-preview-modal]`)
- **Mô tả:** Modal accessible (`role="dialog"`, `aria-modal="true"`, đóng bằng `ESC` hoặc `[data-preview-close]`) cho phép đọc thử Chương 1 ngay trên trang.

### `FaqAccordion`
- **Mô tả:** Danh sách câu hỏi thường gặp dạng Accordion (`+` / `−`) sử dụng `data-faq-trigger`, `data-faq-panel`, `data-faq-icon`.

### `StickyMobileCtaBar`
- **Mô tả:** Chỉ hiện trên Mobile/Tablet dọc (`lg:hidden`), bám cố định đáy màn hình (`fixed bottom-0 inset-x-0 z-30`), đồng bộ `[data-selected-edition-price]` và `[data-sync-edition-cta]`.

---

## 4. Ordering & Interactive Utilities

### `StoryReadingDrawer` (`[data-reading-drawer]`)
- **Mô tả:** Slide-over Drawer đọc thử 1 phút nền giấy ấm (`bg-surface-alt`, `max-w-xl`), mở từ nút `[data-story-read]` ở Section `01`, hiển thị trích đoạn 3 đoạn văn kèm chữ ký tác giả và nút chuyển thẳng sang đặt mua COD (`[data-order-trigger]`).

### `QuickOrderDrawer` (`[data-order-drawer]`)
- **Mô tả:** Slide-over Drawer từ cạnh phải (`w-full max-w-md bg-white shadow-2xl`).
- **Chức năng:**
  - Hiển thị sách/combo đang chọn + nút tăng/giảm số lượng (`min-h-[44px] min-w-[44px]`).
  - Danh sách tích chọn nhanh *"Mua kèm sách khác của tác giả"* (`[data-order-cross-sell]`).
  - Form thông tin nhận hàng (`Họ tên`, `SĐT`, `Địa chỉ`, `Ghi chú xin chữ ký/quà tặng DN`).
  - Phương thức thanh toán mặc định: **100% COD (Được mở hộp kiểm tra sách trước khi trả tiền)**.
  - Tự động tính ngưỡng Freeship từ `300.000 đ` (`[data-order-shipping-note]`).
  - Trạng thái Validation Error (`[data-order-error]`) và Success (`[data-order-success-view]`) kèm Mã đơn hàng (`[data-order-code]`).
- **JS Hook:** `data-order-trigger`, `data-order-drawer`, `data-order-close`, `data-order-form`.
