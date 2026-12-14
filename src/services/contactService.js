import { MOCK_SUBMIT_DELAY_MS } from '../constants/config';

/**
 * Giả lập gửi form liên hệ tới server (không có backend thật).
 * - Thành công sau MOCK_SUBMIT_DELAY_MS.
 * - Thất bại nếu trình duyệt đang offline, để demo trạng thái lỗi.
 */
export const sendContactMessage = (payload) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (typeof navigator !== 'undefined' && navigator.onLine === false) {
        reject(new Error('Không có kết nối mạng. Vui lòng thử lại.'));
        return;
      }
      resolve({ id: Date.now(), receivedAt: new Date().toISOString(), ...payload });
    }, MOCK_SUBMIT_DELAY_MS);
  });
