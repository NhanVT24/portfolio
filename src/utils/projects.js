/** Chuẩn hóa chuỗi để tìm kiếm không phân biệt hoa thường & dấu tiếng Việt. */
export const normalizeText = (text = '') =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/đ/g, 'd')
    .trim();

/** Danh sách tag duy nhất, sắp xếp theo số lần xuất hiện giảm dần. */
export const getAllTags = (projects) => {
  const counts = new Map();
  projects.forEach((p) => p.tags.forEach((t) => counts.set(t, (counts.get(t) || 0) + 1)));
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([tag, count]) => ({ tag, count }));
};

export const SORT_OPTIONS = [
  { value: 'newest', label: 'Mới nhất' },
  { value: 'oldest', label: 'Cũ nhất' },
  { value: 'az', label: 'Tên A → Z' },
];

const sorters = {
  newest: (a, b) => b.year - a.year,
  oldest: (a, b) => a.year - b.year,
  az: (a, b) => a.title.localeCompare(b.title, 'vi'),
};

/**
 * Lọc dự án theo từ khóa (tên, mô tả, tag) + các tag được chọn (phải chứa TẤT CẢ tag) + sắp xếp.
 */
export const filterProjects = (projects, { query = '', tags = [], sort = 'newest' } = {}) => {
  const q = normalizeText(query);
  const result = projects.filter((p) => {
    const matchesTags = tags.every((t) => p.tags.includes(t));
    if (!matchesTags) return false;
    if (!q) return true;
    const haystack = normalizeText([p.title, p.summary, ...p.tags].join(' '));
    return haystack.includes(q);
  });
  return result.sort(sorters[sort] || sorters.newest);
};
