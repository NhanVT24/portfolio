import { describe, expect, it } from 'vitest';
import { filterProjects, getAllTags, normalizeText } from './projects';

const data = [
  { title: 'Web bán sách', summary: 'Thương mại', tags: ['React', 'Node.js'], year: 2025 },
  { title: 'Thời tiết', summary: 'Dự báo', tags: ['React', 'API'], year: 2026 },
  { title: 'Coffee', summary: 'Landing', tags: ['HTML'], year: 2024 },
];

describe('normalizeText', () => {
  it('bỏ dấu tiếng Việt', () => {
    expect(normalizeText('Đường Thời Tiết')).toBe('duong thoi tiet');
  });
});

describe('filterProjects', () => {
  it('tìm kiếm không dấu', () => {
    expect(filterProjects(data, { query: 'thoi tiet' }).map((p) => p.title)).toEqual(['Thời tiết']);
  });

  it('lọc theo nhiều tag (AND)', () => {
    expect(filterProjects(data, { tags: ['React', 'API'] })).toHaveLength(1);
  });

  it('sắp xếp mới nhất mặc định và không làm thay đổi mảng gốc', () => {
    const result = filterProjects(data);
    expect(result.map((p) => p.year)).toEqual([2026, 2025, 2024]);
    expect(data[0].year).toBe(2025);
  });
});

describe('getAllTags', () => {
  it('đếm và sắp xếp tag theo tần suất', () => {
    expect(getAllTags(data)[0]).toEqual({ tag: 'React', count: 2 });
  });
});
