/** Hiển thị mức độ 1–5 bằng chấm tròn (dùng cho Ngoại ngữ). */
export default function RatingDots({ value, max = 5, label }) {
  return (
    <span className="rating-dots" role="img" aria-label={`${label}: ${value}/${max}`}>
      {Array.from({ length: max }, (_, i) => (
        <span key={i} className={`rating-dots__dot ${i < value ? 'is-on' : ''}`} aria-hidden="true" />
      ))}
    </span>
  );
}
