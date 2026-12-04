# 🎨 Design System — Swiss Condensed Editorial

## 1. Creative Direction
Phong cách chủ đạo là **Swiss Condensed Editorial** (Tạp chí Kinh doanh & Xuất bản Đương đại), kết hợp sự sắc nét của lưới kiến trúc với chất cá nhân của tác giả:
- **Hình khối tương phản rõ ràng:** Toàn bộ khung ảnh, thẻ sách (`aspect-[4/5]`) và nút hành động chính dùng **góc vuông sắc cạnh (`rounded-none`)**; chỉ giữ bo tròn (`rounded-full`) cho các control phụ trợ (*Language Switcher `VI | EN`*, *Badge `Ảnh minh họa`*, *Form Newsletter*, *Drawer CTA*).
- **Nhịp điệu nền xen kẽ:** Luân phiên giữa nền xám ấm `#F1F1EF` (`bg-[#F1F1EF]`), trắng tinh khiết `#FFFFFF` (`bg-white`), và đen sâu `#080808` / `bg-stone-950` (kèm chữ watermark cỡ đại `text-white/[0.055]` – `text-white/[0.06]`).
- **Hệ thống Multi-Template Landing Page:** Thân trang chi tiết sách (`<main>`) có thể đổi Preset màu & font theo từng cuốn, nhưng **Header, Footer và Quick Order Drawer** luôn giữ đồng nhất toàn site.

---

## 2. Color Palette (Semantic Tokens & Tailwind Mapping)

### A. Global Site Tokens (Đồng bộ tập trung qua `prototype/assets/js/tailwind.config.js` & `prototype/design-system.html`)
| Vai trò | Hex / Token | Tailwind Semantic Class | Ghi chú |
| :--- | :--- | :--- | :--- |
| **Background Primary (Botanical Alabaster)** | `#F4F6F5` | `bg-canvas` | Nền sáng thanh khiết lấy cảm hứng từ nhận diện K COFFEE |
| **Surface White** | `#FFFFFF` | `bg-surface` | Nền trắng cho Section, Card, Drawer |
| **Surface Alt (Botanical Mist)** | `#EDF2EC` | `bg-surface-alt` | Nền Off-canvas Navigation Drawer |
| **Surface Dark Showcase** | `#0A1E45` | `bg-surface-dark` | Nền Deep Navy tối trích từ logo K COFFEE (cho Boxset & Footer) |
| **Surface Dark Deep (Gradient Top)** | `#051129` | `from-surface-dark-deep` | Điểm tối sâu nhất khi đổ gradient `bg-gradient-to-b from-surface-dark-deep to-surface-dark` |
| **Text Primary (K COFFEE Navy)** | `#0A2454` | `text-ink` | Màu xanh Navy nguyên bản từ logo (tương phản > 13.5:1 trên nền sáng) |
| **Text Secondary (Slate Navy)** | `#3B4D6B` | `text-ink-secondary` | Mô tả ngắn, body copy (~7.5:1 trên `canvas`) |
| **Text Muted** | `#586A85` | `text-ink-muted` | Nhãn phụ, chỉ mục, metadata (WCAG AA ~5.1:1) |
| **Border Hairline** | `#DCE3DF` | `border-hairline` | Đường kẻ mảnh `1px` đồng nhất toàn site |
| **Brand Accent (K Leaf Green Dark)** | `#2F7D28` | `text-accent` / `bg-accent` | Biến thể đậm của xanh lá logo trên nền sáng & nút chính (WCAG AA ~4.8–5.1:1) |
| **Brand Accent Hover** | `#23601D` | `hover:bg-accent-hover` | Trạng thái hover cho nút `bg-accent` |
| **Dark-Surface Accent (K Leaf Green)** | `#5BBC4A` | `text-accent-soft` | Màu xanh lá tươi nguyên bản của chữ K trên nền tối `#0A1E45` (WCAG AA ~6.3:1) |
| **Status Success** | `#047857` | `text-emerald-700` / `bg-emerald-50` | Thông báo xác nhận đơn hàng & ngưỡng Freeship |
| **Status Error** | `#B91C1C` | `text-red-700` / `bg-red-50` | Thông báo lỗi validation form đặt hàng |

### B. Book Landing Page Presets (Dành cho `single-book`)
Mỗi cuốn sách chọn 1 trong 3 preset trên `<main>`:
1. **Editorial (Mặc định):** Nền `#FAF7F2` / `#F1F1EF`, chữ `#1C1917`, nhấn `#9A3412`.
2. **Modern Dark:** Nền Hero `#18181B` (`bg-zinc-900`), chữ `#F4F4F5`, nhấn `#D97706`.
3. **Visual Calm:** Nền `#F8FAFC` (`bg-slate-50`), chữ `#0F172A`, nhấn `#0F766E`.

---

## 3. Typography & Visual Standards (Đồng bộ từ Trang chủ)
Sử dụng bộ font Google Fonts hỗ trợ đầy đủ tiếng Việt (khai báo trong `tailwind.config`):
- **Display (`font-display`):** `Barlow` — Sans-serif hình học hiện đại, sắc nét và hỗ trợ đầy đủ tiếng Việt. **Toàn bộ tiêu đề (`h1`–`h4`) viết đứng thẳng (KHÔNG dùng `italic`) và đồng màu nguyên khối** (`text-ink` trên nền sáng, `text-white` trên nền tối).
- **UI / Body (`font-sans`):** `Inter` — Dùng cho Menu, Body copy, Metadata, Form, Button.
- **Signature (`font-script`):** `Hurricane` — Chỉ dùng riêng cho chữ ký `Phan Minh Thông` dưới lời trích dẫn ở `#noi-dung`.
- **Tên tác giả `Phan Minh Thông`:** Luôn hiển thị đứng thẳng, đồng màu, không in nghiêng.

### Chuẩn Iconography, Nút bấm & Interactive Controls (Đã thống nhất)
- **Nút bấm chữ (CTA / Tab) & Text-link CTA có mũi tên:** Bo góc tối đa **`16px`** (chuẩn dùng **`rounded-xl` = `12px`** cho nút đóng khung), chữ viết hoa đầu dòng (Sentence case, **không `uppercase`**, không giãn chữ rộng), cỡ `text-sm font-medium` (`14px`, weight `500`), tuyệt đối không dùng `rounded-full` kiểu viên thuốc. Áp dụng đồng bộ cho cả nút đóng khung lẫn các text-link hành động (`Tìm mua sách ↗`, `Về tác giả →`, `Xem chi tiết →`, `Đọc bài viết ↗`, `Mở biểu mẫu tư vấn →`).
- **Độ tương phản nút:** Nút chính `bg-accent text-white` (~5.1:1), nút viền `border-ink text-ink` (~13.5:1), nút sáng trên nền tối `#0A1E45` dùng `bg-white text-ink hover:bg-accent hover:text-white` (~13.5:1 → ~5.1:1).
- **Glow nền:** Nền tối `#0A1E45` dùng `bg-white/[0.05] blur-3xl` (ánh sáng trung tính sạch, tránh ám bùn trên nền Navy); nền sáng `#F4F6F5` dùng `bg-accent-soft/15 blur-3xl`.
- **Nút chỉ có Icon (Icon-only Controls):** Không background, không border, kích thước chạm tối thiểu `44×44px`, icon lớn rõ nét với **`stroke-width="1.4"` và `vector-effect="non-scaling-stroke"`** trên từng `<path>`.
- **Nút Go-to-Top (`[data-back-to-top]`):** Nền tối `bg-ink/90`, không border, icon mũi tên lên `w-5 h-5`.
- **Sách 3D Showcase:** Bìa cứng có rãnh gáy, thớ trang giấy, bóng 2 lớp, nghiêng tương tác 3D trên Desktop và mép bìa sau ló nhẹ **`1px` (`right-[1px]`)**.

### Type Scale Chuẩn Hóa (Mobile `< 1024px` -> Desktop `lg: >= 1024px`)
Cấm viết `text-[...px]` tùy tiện ngoài bảng thang đo dưới đây (ngoại trừ watermark trang trí `aria-hidden` và eyebrow `text-[11px]`):

| Vai trò | Mobile (`< 1024px`) | Desktop (`lg: >= 1024px`) | Styling chuẩn |
| :--- | :--- | :--- | :--- |
| **Hero Title (`h1`)** | `text-6xl` (`60px`) | `lg:text-8xl xl:text-9xl` (`96px–128px`) | `font-display font-bold leading-[1.2] tracking-[-0.025em]` |
| **Hero Story Title (`h2`)** | `text-4xl` (`36px`) | `lg:text-7xl` (`72px`) | `font-display font-bold leading-[1.2]` |
| **Section Heading (`h2`)** | `text-3xl` (`30px`) | `lg:text-5xl` (`48px`) | `font-display font-semibold leading-[2.45rem] lg:leading-[3.85rem]` |
| **Featured Card / Article (`h3`)** | `text-lg` (`18px`) | `lg:text-2xl` (`24px`) | `font-display font-semibold leading-snug` |
| **Compact Book Title (`h3`)** | `text-sm` (`14px`) | `lg:text-lg` (`18px`) | `font-display font-semibold leading-snug` |
| **Editorial Quote** | `text-xl` (`20px`) | `lg:text-4xl` (`36px`) | `font-display font-normal leading-[1.6] lg:leading-[1.45]` |
| **Body Copy** | `text-sm` (`14px`) | `lg:text-base` (`16px`) | `font-sans leading-relaxed text-ink-secondary` |
| **Button / Text-link CTA** | `text-sm font-medium` (`14px`) | `text-sm font-medium` (`14px`) | Sentence case, không `uppercase` |
| **Display Numbers & Years** | `font-bold` (`700`) | `font-bold` (`700`) | Áp dụng cho toàn bộ số liệu (`20+`, `80+`, `05`, `23`), số chương (`01`–`03`) và mốc năm (`2026`, `2017 — 2026`) dùng `font-display tabular-nums` |
| **Eyebrow / Nav / Metadata** | `text-[11px]` – `text-xs` | `text-xs` (`12px`) | `font-sans font-semibold uppercase tracking-[0.16em]` |

---

## 4. Layout, Spacing & Responsive Rules
- **Container chuẩn:** `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`
- **Quote Container:** `max-w-5xl mx-auto px-4 sm:px-6 lg:px-8`
- **Section Spacing:** `py-16 lg:py-24`
- **Masonry Tủ sách:** `grid grid-cols-1 sm:grid-cols-2 auto-rows-[8px] gap-x-5 sm:gap-x-6 gap-y-5 sm:gap-y-6` (tính `grid-row-end` bằng JS `[data-book-masonry]`).
- **Breakpoint Strategy (`1024px` / `lg:`):**
  - **Group 1 (`< 1024px`):** Bố cục xếp dọc (stack), Drawer menu (Hamburger `lg:hidden`), mọi nút chạm đạt tối thiểu `min-h-[44px] min-w-[44px]`.
  - **Group 2 (`>= 1024px`):** Kích hoạt bằng `lg:`. Hiện Navigation ngang đầy đủ, ẩn nút Hamburger (`lg:hidden`), chuyển sang Grid 12 cột (`lg:grid-cols-12`) và kích hoạt hiệu ứng hover (`group-hover:scale-[1.03]`, `group-hover:-translate-y-1`).

---

## 5. Imagery, Focus & Accessibility
- **Book Card Visuals:** Tỷ lệ `aspect-[4/5]` góc vuông (`rounded-none`), ảnh phủ lớp gradient tối (`from-stone-950/85 via-stone-950/20 to-stone-950/10`) để chữ trắng đạt độ tương phản cao, kèm badge `Ảnh minh họa` ở góc trên phải.
- **Focus Visible:** Tất cả link, nút bấm và input dùng `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-800` (hoặc `ring-orange-300` trên nền tối).
- **Iconography:** Bộ **Lucide Icons** (SVG line-icon đồng nhất `stroke-width="1.5"`, `stroke-linecap="round"`, `stroke-linejoin="round"` — không dùng ký tự mũi tên Unicode thô).
