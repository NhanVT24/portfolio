import { asset } from '../utils/asset';

/**
 * Danh sách dự án — render bằng .map() ở trang Projects.
 * github: null → nút disabled kèm tooltip (githubNote).
 * demo: chỉ hiển thị nút Live demo khi có link (xem SHOW_MISSING_DEMO trong constants/config.js).
 */
export const projects = [
  {
    id: 'supermarket',
    slug: 'website-sieu-thi',
    title: 'Website bán hàng siêu thị',
    summary: 'Website thương mại điện tử triển khai thực tế: đủ luồng mua hàng, thanh toán VNPAY và trang quản trị.',
    description:
      'Dự án triển khai thực tế trên AWS. Mình xây dựng đủ luồng mua hàng, tích hợp thanh toán VNPAY và trang quản trị. Dùng AI hỗ trợ viết code, sau đó tự review và kiểm thử lại từng phần trước khi đưa lên môi trường thật.',
    thumbnail: asset('/images/projects/supermarket.svg'),
    tags: ['Next.js', 'NestJS', 'AWS Lambda', 'DynamoDB', 'AWS CDK'],
    category: 'Fullstack',
    role: 'Fullstack Developer',
    year: 2026,
    featured: true,
    github: null,
    githubNote: 'Mã nguồn riêng tư',
    demo: null,
    features: [
      'Luồng mua hàng hoàn chỉnh',
      'Thanh toán VNPAY',
      'Trang quản trị',
      'Lưu lịch sử thay đổi dữ liệu',
      'Hạ tầng serverless bằng AWS CDK',
    ],
    challenges:
      'Đảm bảo không mất dữ liệu khi ghi lịch sử thay đổi: mình làm hệ thống ghi log thay đổi có cơ chế thử lại (retry) khi lỗi.',
  },
  {
    id: 'uifive',
    slug: 'uifive',
    title: 'UIFIVE — Học trực tuyến ứng dụng AI',
    summary: 'Nền tảng học trực tuyến ứng dụng AI; mình làm giao diện và kết nối API với backend.',
    description:
      'Dự án nhóm xây dựng nền tảng học trực tuyến có ứng dụng AI. Mình phụ trách giao diện React + TypeScript, kết nối API, tham gia kiểm thử tích hợp và triển khai cùng nhóm backend (Spring Boot, PostgreSQL).',
    thumbnail: asset('/images/projects/uifive.svg'),
    tags: ['React', 'TypeScript', 'Spring Boot', 'PostgreSQL'],
    category: 'Web App',
    role: 'Frontend (dự án nhóm)',
    year: 2025,
    featured: true,
    github: null,
    githubNote: 'Đang cập nhật link',
    demo: null,
    features: ['Giao diện React + TypeScript', 'Kết nối REST API', 'Kiểm thử tích hợp', 'Triển khai cùng backend'],
    challenges: 'Phối hợp với nhóm backend để thống nhất API contract và kiểm thử tích hợp trước khi triển khai.',
  },
  {
    id: 'eventfund',
    slug: 'eventfund',
    title: 'EventFund — Gây quỹ & bán vé sự kiện',
    summary: 'Nền tảng gây quỹ và bán vé sự kiện với giao diện responsive.',
    description:
      'Dự án nhóm cho phép tạo chiến dịch gây quỹ và bán vé sự kiện. Mình làm giao diện responsive bằng React, review code chéo và cùng nhóm debug qua GitHub.',
    thumbnail: asset('/images/projects/eventfund.svg'),
    tags: ['React', 'Node.js', 'MongoDB'],
    category: 'Web App',
    role: 'Frontend (dự án nhóm)',
    year: 2024,
    featured: true,
    github: null,
    githubNote: 'Đang cập nhật link',
    demo: null,
    features: ['Giao diện responsive', 'Review code chéo', 'Debug nhóm qua GitHub'],
    challenges: 'Giữ giao diện hiển thị tốt trên nhiều kích thước màn hình và thống nhất code style khi nhiều người cùng làm.',
  },
  {
    id: 'portfolio',
    slug: 'portfolio',
    title: 'Portfolio cá nhân (website này)',
    summary: 'Website CV cá nhân với route transitions, filter dự án, form liên hệ có validate và dark mode.',
    description:
      'Chính website bạn đang xem: React + Vite, React Router, Framer Motion. Có 6 hiệu ứng chuyển trang, tìm kiếm/lọc dự án đồng bộ URL, form liên hệ có validate và lưu nháp, command palette (Ctrl+K), dark mode và hỗ trợ accessibility.',
    thumbnail: asset('/images/projects/portfolio.svg'),
    tags: ['React', 'Vite', 'React Router', 'Framer Motion'],
    category: 'Landing Page',
    role: 'Cá nhân',
    year: 2026,
    featured: false,
    github: 'https://github.com/NhanVT24',
    demo: null,
    features: ['6 route transitions', 'Search + filter + sort', 'Form validate & UX states', 'Dark mode', 'Accessibility'],
    challenges: 'Phối hợp animation chuyển trang với cuộn lên đầu trang mà không bị giật — giải quyết bằng onExitComplete của AnimatePresence.',
  },
];
