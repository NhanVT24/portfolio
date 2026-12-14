import { describe, expect, it } from 'vitest';
import { validateContactForm, validateField } from './validation';

const valid = {
  name: 'Nguyễn Văn A',
  email: 'a@example.com',
  subject: 'Hợp tác dự án',
  message: 'Xin chào, mình muốn trao đổi về cơ hội thực tập.',
};

describe('validateContactForm', () => {
  it('không có lỗi khi dữ liệu hợp lệ', () => {
    expect(validateContactForm(valid)).toEqual({});
  });

  it('báo lỗi required cho mọi field rỗng', () => {
    const errors = validateContactForm({ name: '', email: '', subject: '', message: '' });
    expect(Object.keys(errors).sort()).toEqual(['email', 'message', 'name', 'subject']);
  });

  it('chỉ có khoảng trắng vẫn tính là rỗng', () => {
    expect(validateField('name', '    ')).toMatch(/Vui lòng/);
  });

  it.each(['abc', 'a@b', 'a@b.c', 'a b@c.com', '@domain.com'])('email sai định dạng: %s', (email) => {
    expect(validateField('email', email)).toMatch(/định dạng/);
  });

  it('message phải tối thiểu 20 ký tự', () => {
    expect(validateField('message', 'quá ngắn')).toMatch(/tối thiểu 20/);
    expect(validateField('message', 'a'.repeat(20))).toBe('');
  });
});
