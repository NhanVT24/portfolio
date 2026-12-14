/**
 * Kỹ năng. level: 0–100 (tự đánh giá, dùng cho progress bar).
 * Nhãn mức độ được tính tự động trong utils/skillLevel.js.
 */
export const skillCategories = [
  {
    id: 'language',
    name: 'Ngôn ngữ',
    icon: 'code',
    skills: [
      { name: 'JavaScript', level: 80 },
      { name: 'TypeScript', level: 75 },
      { name: 'HTML / CSS', level: 80 },
      { name: 'SQL', level: 65 },
    ],
  },
  {
    id: 'framework',
    name: 'Framework / Library',
    icon: 'layers',
    skills: [
      { name: 'React', level: 80 },
      { name: 'Next.js', level: 70 },
      { name: 'Node.js', level: 75 },
      { name: 'NestJS', level: 75 },
    ],
  },
  {
    id: 'tools',
    name: 'Công cụ & Kiểm thử',
    icon: 'tool',
    skills: [
      { name: 'Git / GitHub', level: 85 },
      { name: 'Postman (API testing)', level: 85 },
      { name: 'Terminal / npm', level: 80 },
      { name: 'Jira', level: 70 },
      { name: 'Docker (cơ bản)', level: 50 },
    ],
  },
  {
    id: 'cloud-ai',
    name: 'Cloud & AI',
    icon: 'server',
    skills: [
      { name: 'Claude / Gemini (AI workflow)', level: 85 },
      { name: 'AWS Lambda / DynamoDB', level: 65 },
      { name: 'AWS CDK / CloudWatch', level: 60 },
      { name: 'REST API', level: 80 },
    ],
  },
];

export const softSkills = [
  { id: 'careful', name: 'Cẩn thận, tỉ mỉ', icon: 'search', description: 'Kiểm tra kỹ kết quả, chạy thử từng phần trước khi bàn giao.' },
  { id: 'honest', name: 'Báo cáo lỗi rõ ràng', icon: 'message', description: 'Ghi lại bước tái hiện lỗi, kết quả mong đợi và kết quả thực tế một cách trung thực.' },
  { id: 'self-learning', name: 'Chủ động học hỏi', icon: 'book', description: 'Tự tìm hiểu qua tài liệu chính thức (AWS, NestJS, React docs), dùng thêm công cụ dịch khi cần.' },
  { id: 'teamwork', name: 'Làm việc nhóm', icon: 'users', description: 'Review code chéo, xử lý conflict, làm việc qua pull request và Jira.' },
  { id: 'security', name: 'Tôn trọng bảo mật', icon: 'alert', description: 'Giữ bí mật thông tin nội bộ, cẩn trọng khi dùng công cụ AI với dữ liệu công ty.' },
];

/** rating: 1–5 */
export const languages = [
  {
    id: 'en',
    name: 'Tiếng Anh',
    summary: 'Trình độ sơ cấp — đọc được tài liệu kỹ thuật cơ bản, kết hợp công cụ dịch khi cần. Đang tiếp tục cải thiện.',
    abilities: [
      { name: 'Đọc hiểu', rating: 2 },
      { name: 'Viết', rating: 1 },
      { name: 'Nghe', rating: 1 },
      { name: 'Nói', rating: 1 },
    ],
  },
];

/** Để mảng rỗng nếu không muốn hiển thị mục "Đang tìm hiểu". */
export const currentlyLearning = [];
