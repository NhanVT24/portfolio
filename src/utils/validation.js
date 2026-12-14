import { MESSAGE_MAX_LENGTH, MESSAGE_MIN_LENGTH } from '../constants/config';

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Mỗi rule trả về chuỗi lỗi hoặc '' nếu hợp lệ. */
const rules = {
  name: (value) => {
    const v = value.trim();
    if (!v) return 'Vui lòng nhập họ tên.';
    if (v.length < 2) return 'Họ tên phải có ít nhất 2 ký tự.';
    return '';
  },
  email: (value) => {
    const v = value.trim();
    if (!v) return 'Vui lòng nhập email.';
    if (!EMAIL_REGEX.test(v)) return 'Email không đúng định dạng (vd: ten@domain.com).';
    return '';
  },
  subject: (value) => {
    const v = value.trim();
    if (!v) return 'Vui lòng nhập tiêu đề.';
    if (v.length < 3) return 'Tiêu đề phải có ít nhất 3 ký tự.';
    return '';
  },
  message: (value) => {
    const v = value.trim();
    if (!v) return 'Vui lòng nhập nội dung.';
    if (v.length < MESSAGE_MIN_LENGTH) {
      return `Nội dung tối thiểu ${MESSAGE_MIN_LENGTH} ký tự (còn thiếu ${MESSAGE_MIN_LENGTH - v.length}).`;
    }
    if (v.length > MESSAGE_MAX_LENGTH) return `Nội dung tối đa ${MESSAGE_MAX_LENGTH} ký tự.`;
    return '';
  },
};

export const validateField = (name, value) => (rules[name] ? rules[name](value ?? '') : '');

/** Trả về object lỗi chỉ chứa các field không hợp lệ. */
export const validateContactForm = (values) =>
  Object.keys(rules).reduce((errors, field) => {
    const message = validateField(field, values[field]);
    return message ? { ...errors, [field]: message } : errors;
  }, {});
