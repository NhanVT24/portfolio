/** Cuộn về đầu trang ngay lập tức (không smooth để không "trượt" sau route transition). */
export const scrollToTop = () => window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
