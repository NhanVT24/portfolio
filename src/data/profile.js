import { asset } from '../utils/asset';

/**
 * Thông tin cá nhân — toàn bộ website đọc dữ liệu từ đây, không hardcode ở component.
 */
export const profile = {
  fullName: 'Võ Thành Nhân',
  shortName: 'Thành Nhân',
  initials: 'TN',
  role: 'Frontend Developer Intern',
  rotatingRoles: ['Frontend Developer Intern', 'React & TypeScript', 'AI Workflow', 'API Testing'],
  tagline:
    'Sinh viên CNTT tại UIT, đã thực tập 5 tháng và tham gia 3 dự án web chạy thực tế. Mình dùng AI để tăng tốc, nhưng luôn tự đọc lại, chạy thử và sửa trước khi dùng.',
  avatar: asset('/images/avatar.webp'),
  availability: 'Sẵn sàng làm full-time onsite từ 12/2026',
  heroChips: ['⚛️ React', '🤖 AI Workflow'],

  personal: {
    // TODO: bổ sung ngày sinh & giới tính (đề bài yêu cầu, CV chưa có)
    birthday: '24/03/2005',
    gender: 'Nam',
    location: 'TP. Thủ Đức, TP. Hồ Chí Minh',
    email: 'vonhan2432005@gmail.com',
    phone: '0354 504 123',
  },

  objective: [
    'Trở thành Frontend Developer xây dựng giao diện React/TypeScript nhanh, rõ ràng và dễ bảo trì.',
    'Ngắn hạn: làm full-time onsite, hoàn thành tốt task được giao, kết nối API và kiểm thử kỹ trước khi bàn giao.',
    'Ứng dụng AI (Claude, Gemini) đúng cách: viết yêu cầu rõ, để AI tạo bản đầu, tự review và chạy thử — không dùng kết quả khi chưa kiểm tra.',
    'Dài hạn: phát triển lên vị trí Middle, có khả năng phát triển và kiểm thử công cụ nội bộ giúp cả nhóm làm việc hiệu quả hơn.',
  ],

  socials: [
    { id: 'github', label: 'GitHub', href: 'https://github.com/NhanVT24', icon: 'github' },
    { id: 'email', label: 'Email', href: 'mailto:vonhan2432005@gmail.com', icon: 'mail' },
  ],

  stats: [
    { id: 'projects', value: 3, label: 'Dự án web chạy thực tế' },
    { id: 'internship', value: 5, label: 'Tháng thực tập' },
    { id: 'gpa', value: 8.37, decimals: 2, suffix: '/10', label: 'GPA tích lũy' },
    { id: 'certs', value: 3, label: 'Chứng chỉ' },
  ],
};
