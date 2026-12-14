<div align="center">

# Võ Thành Nhân — Personal Portfolio

**Website CV cá nhân dạng web, thực hiện cho Bài test Vòng 2 – Thực tập sinh Frontend.**

React · Vite · React Router · Framer Motion · CSS thuần

[🌐 Live demo](https://nhanvt24.github.io/portfolio/) · [📂 Source code](https://github.com/NhanVT24/portfolio) · [✉️ Liên hệ](mailto:vonhan2432005@gmail.com)

![Trang chủ](docs/screenshots/home.webp)

</div>

---

## Mục lục

1. [Tổng quan](#1-tổng-quan)
2. [Tech stack](#2-tech-stack)
3. [Cách chạy dự án](#3-cách-chạy-dự-án)
4. [Danh sách tính năng](#4-danh-sách-tính-năng)
5. [Đối chiếu yêu cầu đề bài](#5-đối-chiếu-yêu-cầu-đề-bài)
6. [Screenshots](#6-screenshots)
7. [Cấu trúc thư mục](#7-cấu-trúc-thư-mục)
8. [Kiến trúc & quyết định kỹ thuật](#8-kiến-trúc--quyết-định-kỹ-thuật)
9. [Chất lượng code](#9-chất-lượng-code)
10. [Deploy](#10-deploy)
11. [Tùy chỉnh nội dung](#11-tùy-chỉnh-nội-dung)

---

## 1. Tổng quan

Website gồm 5 trang chính (Trang chủ, Hồ sơ, Kỹ năng, Dự án, Liên hệ), cộng với trang chi tiết từng dự án và trang 404.

| Hạng mục | Kết quả |
| --- | --- |
| Routes | 7 (`/`, `/resume`, `/skills`, `/projects`, `/projects/:slug`, `/contact`, `*`) |
| Route transitions | 6 hiệu ứng khác nhau |
| Responsive | Mobile `< 768px`, Tablet `768–1024px`, Desktop `> 1024px` |
| Theme | Dark / Light, theo cài đặt hệ thống, lưu lựa chọn |
| Kiểm thử | 14 unit test (Vitest), ESLint không lỗi |
| CI/CD | GitHub Actions: lint, test, build, rồi deploy GitHub Pages |

## 2. Tech stack

| Hạng mục | Công nghệ | Lý do chọn |
| --- | --- | --- |
| UI library | **React 19** | Đề bài ưu tiên React. Component hóa và tái sử dụng tốt |
| Build tool | **Vite 8** | Khởi động nhanh, HMR tức thì, đề bài khuyến nghị |
| Routing | **React Router 7** (API v6+) | `NavLink` active state, `useSearchParams`, nested routes |
| Animation | **Framer Motion** | `AnimatePresence` cho route transition, `layout` animation, spring |
| Styling | **CSS thuần + CSS Variables** | Tự xây design system (tokens), không phụ thuộc UI library |
| Icons | SVG nội tuyến tự viết | Không thêm thư viện icon, bundle nhẹ |
| Lint | **ESLint 10** + `react-hooks` + `react-refresh` | Bắt lỗi hooks, giữ code gọn |
| Test | **Vitest** | Unit test logic validate và filter |
| Deploy | **GitHub Pages** (Actions), dùng được cả Vercel / Netlify | Miễn phí, tự động deploy mỗi lần push |

## 3. Cách chạy dự án

**Yêu cầu:** Node.js ≥ 20 và npm ≥ 10.

```bash
# 1. Clone repo
git clone https://github.com/NhanVT24/portfolio.git
cd portfolio

# 2. Cài dependencies
npm install

# 3. Chạy môi trường dev → http://localhost:5173
npm run dev
```

| Lệnh | Mô tả |
| --- | --- |
| `npm run dev` | Chạy dev server có hot reload |
| `npm run build` | Build production vào thư mục `dist/` |
| `npm run preview` | Chạy thử bản build ở http://localhost:4173 |
| `npm run lint` | Kiểm tra code bằng ESLint |
| `npm test` | Chạy unit test bằng Vitest |

## 4. Danh sách tính năng

### 🧭 Routing (React Router)
- **7 routes**, trong đó có route động `/projects/:slug` cho trang chi tiết dự án.
- **Navbar active state** theo route hiện tại, có hiệu ứng nền trượt theo mục đang chọn (`layoutId`). Mục "Dự án" vẫn sáng khi đang ở trang chi tiết dự án.
- **Trang 404** có hiệu ứng glitch, nút "Quay lại" và gợi ý các trang. Slug dự án không tồn tại cũng hiện 404.
- **ScrollToTop**: cuộn lên đầu sau khi hiệu ứng rời trang cũ chạy xong (`onExitComplete`) để không bị giật. Nút Back/Forward và chế độ giảm chuyển động được xử lý riêng ([ScrollToTop.jsx](src/components/common/ScrollToTop.jsx)).
- **Code splitting** theo route (`React.lazy` + `Suspense`). Trang được **tải trước** khi hover hoặc focus vào link, và khi trình duyệt rảnh (`requestIdleCallback`).
- **Trạng thái lưu trên URL**: bộ lọc dự án (`?q=&tags=&sort=`) và tab hồ sơ (`?tab=`), nên có thể chia sẻ link kết quả.
- **Breadcrumb** và link dự án trước/sau ở trang chi tiết.

### 🎬 Route transitions (6 hiệu ứng)
Cấu hình tập trung ở [src/constants/transitions.js](src/constants/transitions.js):

| Trang | Hiệu ứng | Mô tả |
| --- | --- | --- |
| Trang chủ | `fadeUp` | Mờ dần, trượt lên, blur |
| Hồ sơ, Dự án | `slide` | Trượt ngang, **đổi chiều theo hướng điều hướng** (đi tới thì sang trái, quay lại thì sang phải) |
| Kỹ năng | `zoom` | Phóng to từ giữa |
| Liên hệ | `flip` | Lật 3D theo trục X |
| Chi tiết dự án | `reveal` | Mở dần bằng `clip-path` |
| 404 | `glitch` | Rung kiểu glitch |

Hiệu ứng áp dụng khi chuyển trang bằng **navbar, menu mobile, nút CTA, command palette và mọi link trong trang**.

### 🗂️ Projects (data-driven)
- Dữ liệu ở [src/data/projects.js](src/data/projects.js), render bằng `.map()`.
- **Tìm kiếm** theo tên, mô tả và công nghệ, có debounce 300ms. **Không phân biệt dấu**: gõ "sieu thi" vẫn tìm được "Siêu thị". Từ khóa được **tô sáng** trong tiêu đề.
- **Lọc nhiều tag** (dự án phải có tất cả tag đã chọn), mỗi tag hiện số dự án tương ứng.
- **Sắp xếp**: mới nhất, cũ nhất, A→Z.
- Đếm kết quả (`aria-live`), **empty state** khi không có kết quả, nút xóa bộ lọc, animation sắp xếp lại khi lọc.
- Repo riêng tư thì nút GitHub **disabled + tooltip** (focus được bằng bàn phím).
- Nút Live demo chỉ hiện khi có link. Bật `SHOW_MISSING_DEMO` trong [config.js](src/constants/config.js) để hiện nút demo mờ kèm tooltip **"Chưa triển khai"**.

### ✉️ Contact form (validate + UX states)
Logic nằm trong custom hook [useContactForm.js](src/hooks/useContactForm.js), quy tắc validate ở [validation.js](src/utils/validation.js).

| Quy tắc | Chi tiết |
| --- | --- |
| Required | Tất cả field `name`, `email`, `subject`, `message`. Chỉ nhập khoảng trắng vẫn tính là rỗng |
| Email | Đúng định dạng `ten@domain.tld` |
| Message | Tối thiểu **20**, tối đa 1000 ký tự, có đếm ký tự trực tiếp |

| Trạng thái | Hành vi |
| --- | --- |
| Lỗi theo field | Hiện khi rời ô (blur), validate lại ngay khi gõ, gắn với ô qua `aria-invalid` và `aria-describedby` |
| Submit lỗi | Tự **focus vào ô lỗi đầu tiên** |
| Hợp lệ | Viền xanh và icon ✓ |
| Đang gửi | Nút **loading + disabled**, các ô bị khóa |
| Thành công | Màn hình cảm ơn có animation (mock `setTimeout` 1.5s) |
| Lỗi mạng | Banner lỗi khi offline |
| Bản nháp | **Tự lưu vào localStorage**, có nút "Xóa nháp" |

Không dùng `alert()`.

### ✨ Tương tác (JavaScript)
- **Menu mobile** dạng drawer: giữ focus bên trong, đóng bằng `Esc` hoặc click nền, khóa cuộn trang, trả focus về nút mở. Mở bằng `Enter`/`Space`.
- **Command palette** (`Ctrl/⌘ + K`): tìm và nhảy tới trang hoặc dự án, đổi theme, copy email, in CV. Điều khiển hoàn toàn bằng bàn phím.
- **Tabs** Học vấn / Kinh nghiệm / Chứng chỉ theo chuẩn WAI-ARIA: `←` `→` `Home` `End`.
- **Back to top** có vòng tròn hiển thị % đã cuộn, cộng **thanh tiến trình đọc** ở đầu trang.
- **Banner "đồng cỏ 3D"**: cỏ SVG sinh từ seed cố định nên render ổn định, đung đưa theo gió và mạnh hơn khi hover. Có đom đóm, hoa, trăng hoặc mặt trời theo theme. Khung **nghiêng 3D theo con trỏ** kết hợp parallax nhiều lớp.
- Scroll reveal, số liệu đếm tăng, skill bar chạy khi cuộn tới, typewriter, dải công nghệ chạy ngang.
- **Copy** email/SĐT vào clipboard kèm toast thông báo.
- **Tải CV**: mở hộp thoại In / Lưu PDF với stylesheet in riêng ([print.css](src/styles/print.css)), in đủ nội dung mọi tab.
- Trang Kỹ năng: lọc theo nhóm, chuyển giữa 2 kiểu hiển thị (thanh % hoặc sao).

### 🎨 UI / Responsive
- **Design tokens** ([tokens.css](src/styles/tokens.css)): thang spacing 4px, typography fluid (`clamp`), radius, shadow, z-index, màu theo theme.
- **Dark / Light mode**: mặc định theo hệ thống, lưu lựa chọn, có script chạy trước khi render để không bị nháy màu.
- Responsive 3 breakpoint, đã kiểm tra tự động là **không tràn ngang** ở 390px, 820px và 1366px.

### ♿ Accessibility
- Semantic HTML: `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, `address`, `dl/dt/dd`, `time`, `fieldset/legend`.
- **Skip link** "Bỏ qua tới nội dung chính", **focus outline rõ** (`:focus-visible`).
- Ảnh đều có `alt`, icon trang trí có `aria-hidden`.
- Form có `label htmlFor`, `aria-required`, `aria-invalid`, thông báo lỗi dùng `role="alert"`.
- Skill bar có `role="progressbar"` và `aria-valuenow`, rating có `aria-label`.
- Tôn trọng **`prefers-reduced-motion`** (`MotionConfig reducedMotion="user"` + CSS).
- `<title>` thay đổi theo từng trang.

### ⚡ Performance
- Tách chunk theo route và vendor (`react`, `router`, `motion`). Mỗi trang chỉ từ 3 đến 10KB.
- Ảnh đại diện WebP 9KB, thumbnail dự án SVG khoảng 1.5KB, ảnh dùng `loading="lazy"` và có `width`/`height` để tránh layout shift.
- Font Google có `preconnect` + `display=swap`. Không dùng thư viện icon hay UI kit.

## 5. Đối chiếu yêu cầu đề bài

| Yêu cầu | Trạng thái | Vị trí trong code |
| --- | :---: | --- |
| **A.1** Hero, ảnh, tên, chức danh, giới thiệu, CTA | ✅ | [Hero.jsx](src/components/home/Hero.jsx) |
| **A.2** Thông tin cá nhân, mục tiêu, học vấn, kinh nghiệm | ✅ | [Resume.jsx](src/pages/Resume.jsx), [data/resume.js](src/data/resume.js) |
| **A.3** Technical skills phân loại + mức độ, soft skills, ngoại ngữ | ✅ | [Skills.jsx](src/pages/Skills.jsx), [SkillBar.jsx](src/components/skills/SkillBar.jsx) |
| **A.4** ≥ 3 dự án: thumbnail, tên, mô tả, công nghệ, link | ✅ (4 dự án) | [ProjectCard.jsx](src/components/projects/ProjectCard.jsx) |
| **A.5** Form liên hệ + các kênh liên lạc khác | ✅ (cả hai) | [ContactForm.jsx](src/components/contact/ContactForm.jsx) |
| **B.2** Semantic HTML5 | ✅ | Toàn bộ component |
| **B.3** Spacing/typography nhất quán | ✅ | [tokens.css](src/styles/tokens.css) |
| **B.4** Responsive 3 breakpoint | ✅ | Media query `767px` / `1024px` |
| **B.5** ≥ 1 tương tác JS | ✅ (10+) | Mục 4 ở trên |
| **C.1** Vite + cấu trúc `pages/components/data/hooks` | ✅ | Mục 7 |
| **C.2** React Router v6+, 5 routes, active, 404, ScrollToTop | ✅ | [AnimatedRoutes.jsx](src/routes/AnimatedRoutes.jsx) |
| **C.3** ≥ 2 route transitions qua navbar và CTA | ✅ (6) | [transitions.js](src/constants/transitions.js) |
| **C.4** Projects data-driven + filter/search | ✅ (cả hai + sort) | [Projects.jsx](src/pages/Projects.jsx), [utils/projects.js](src/utils/projects.js) |
| **C.5** Validate + loading + success, không `alert()` | ✅ | [useContactForm.js](src/hooks/useContactForm.js) |
| **C.6** ESLint, naming, tách constants, ít inline style | ✅ | [eslint.config.js](eslint.config.js), [constants/](src/constants) |
| **C.7** Accessibility tối thiểu | ✅ | Mục 4 ở trên |
| **D** Dark mode, lazy load, micro-interactions, deploy | ✅ | |

## 6. Screenshots

| Trang chủ (dark) | Trang chủ (light) |
| --- | --- |
| ![Home dark](docs/screenshots/home.webp) | ![Home light](docs/screenshots/home-light.webp) |

| Hồ sơ | Kỹ năng |
| --- | --- |
| ![Resume](docs/screenshots/resume.webp) | ![Skills](docs/screenshots/skills.webp) |

| Dự án (tìm kiếm "react") | Form liên hệ (validate) |
| --- | --- |
| ![Projects](docs/screenshots/projects.webp) | ![Contact](docs/screenshots/contact-validate.webp) |

| Command palette (`Ctrl + K`) | Trang 404 |
| --- | --- |
| ![Palette](docs/screenshots/palette.webp) | ![404](docs/screenshots/404.webp) |

**Banner đồng cỏ 3D**

![Meadow](docs/screenshots/meadow.webp)

**Mobile**

| Trang chủ | Menu | Dự án |
| --- | --- | --- |
| <img src="docs/screenshots/mobile-home.webp" width="240" alt="Mobile home"> | <img src="docs/screenshots/mobile-menu.webp" width="240" alt="Mobile menu"> | <img src="docs/screenshots/mobile-projects.webp" width="240" alt="Mobile projects"> |

## 7. Cấu trúc thư mục

```
├── .github/workflows/deploy.yml   # CI: lint, test, build, deploy GitHub Pages
├── docs/screenshots/              # Ảnh cho README
├── public/                        # favicon, ảnh, _redirects (Netlify), robots.txt
├── src/
│   ├── components/
│   │   ├── common/     # Button, Icon, Tabs, Tooltip, Tag, Reveal, PageTransition,
│   │   │               # CommandPalette, BackToTop, ScrollToTop, CountUp, Typewriter…
│   │   ├── layout/     # Layout, Header, MobileMenu, Footer, BackgroundDecor
│   │   ├── home/       # Hero, StatsStrip, SkillsMarquee, FeaturedProjects, ContactBanner (đồng cỏ 3D)
│   │   ├── resume/     # PersonalInfo, Timeline
│   │   ├── skills/     # SkillBar, SkillCategoryCard, RatingDots
│   │   ├── projects/   # ProjectCard, ProjectFilters, ProjectLinks
│   │   └── contact/    # ContactForm, FormField, ContactChannels
│   ├── pages/          # Home, Resume, Skills, Projects, ProjectDetail, Contact, NotFound
│   ├── routes/         # AnimatedRoutes (AnimatePresence), lazyPages (code splitting + prefetch)
│   ├── data/           # profile, resume, skills, projects, navigation ← NỘI DUNG
│   ├── hooks/          # useContactForm, useDebounce, useFocusTrap, useLocalStorage,
│   │                   # useRouteDirection, useScrollThreshold, useHotkey…
│   ├── context/        # ThemeProvider, ToastProvider
│   ├── constants/      # routes, transitions, config
│   ├── services/       # contactService (mock API)
│   ├── utils/          # validation, projects (filter/search), random, asset + unit test
│   └── styles/         # tokens, global, print
├── vercel.json         # SPA rewrite cho Vercel
└── vite.config.js
```

## 8. Kiến trúc & quyết định kỹ thuật

- **Tách dữ liệu khỏi giao diện**: mọi nội dung nằm trong `src/data/`, component không hardcode nội dung. Muốn đổi CV chỉ cần sửa dữ liệu.
- **Route transition + scroll**: `AnimatePresence mode="wait"` bọc `<Routes key={pathname}>`. Mỗi trang tự khai báo hiệu ứng qua `<PageTransition variant="...">`. Hướng trượt được tính bằng [useRouteDirection](src/hooks/useRouteDirection.js), so sánh vị trí route trong menu.
- **Logic tách khỏi UI**: form dùng hook `useContactForm` và hàm validate thuần. Filter dự án là hàm thuần `filterProjects()`, nên **unit test được** mà không cần render.
- **Component dùng chung**: `Button` (render `Link` / `a` / `button` tùy props), `Timeline` (dùng chung cho học vấn, kinh nghiệm, ngoại khóa), `Tabs`, `Tag`, `Reveal`, `SectionHeading`.
- **Context nhỏ, đúng chỗ**: chỉ có Theme, Toast và Command palette. Không cần Redux cho quy mô này.
- **Base path linh hoạt**: `BrowserRouter basename` và helper [asset()](src/utils/asset.js) dùng `import.meta.env.BASE_URL`, nên chạy được ở cả `/` (Vercel) lẫn `/portfolio/` (GitHub Pages).
- **Inline style** chỉ dùng cho giá trị sinh động bắt buộc: biến CSS cho từng ngọn cỏ/đom đóm, và motion value của Framer Motion.

## 9. Chất lượng code

```bash
npm run lint   # ESLint: 0 lỗi, 0 cảnh báo
npm test       # Vitest: 14/14 test pass
```

Unit test bao phủ:
- `validation.test.js`: required, khoảng trắng, 5 dạng email sai, độ dài message.
- `projects.test.js`: bỏ dấu tiếng Việt, tìm không dấu, lọc nhiều tag, sắp xếp, không làm thay đổi mảng gốc, đếm tag.

GitHub Actions chạy lint và test ở **mọi lần push và pull request**. Nếu lỗi thì không deploy.

## 10. Deploy

### GitHub Pages (đang dùng)
Workflow [.github/workflows/deploy.yml](.github/workflows/deploy.yml) chạy mỗi lần push lên `main`:
1. `npm ci`, sau đó `npm run lint` và `npm test`.
2. `npm run build` với `BASE_PATH=/<tên-repo>/`.
3. Copy `index.html` thành `404.html`, để F5 ở `/resume` hay `/projects/...` không bị lỗi 404.
4. Upload và deploy lên GitHub Pages.

### Vercel / Netlify (phương án khác)
- **Vercel**: import repo, Vercel tự nhận Vite (build `npm run build`, output `dist`). Rewrite SPA đã có trong `vercel.json`.
- **Netlify**: build `npm run build`, publish `dist`. Rewrite SPA đã có trong `public/_redirects`.

## 11. Tùy chỉnh nội dung

| File | Nội dung |
| --- | --- |
| [src/data/profile.js](src/data/profile.js) | Tên, chức danh, giới thiệu, thông tin cá nhân, mục tiêu, mạng xã hội, số liệu |
| [src/data/resume.js](src/data/resume.js) | Học vấn, kinh nghiệm, hoạt động (mảng rỗng thì tab tự ẩn), chứng chỉ |
| [src/data/skills.js](src/data/skills.js) | Kỹ năng chuyên môn (0–100%), kỹ năng mềm, ngoại ngữ (1–5) |
| [src/data/projects.js](src/data/projects.js) | Dự án. `github: null` thì nút mờ, `demo` chỉ hiện khi có link |
| [src/constants/config.js](src/constants/config.js) | Debounce, thời gian mock submit, độ dài message, `SHOW_MISSING_DEMO` |

---

<div align="center">

**Võ Thành Nhân** · Frontend Developer Intern · [vonhan2432005@gmail.com](mailto:vonhan2432005@gmail.com) · [github.com/NhanVT24](https://github.com/NhanVT24)

</div>
