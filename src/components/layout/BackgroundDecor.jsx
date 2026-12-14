/** Nền trang trí: lưới mờ + các "blob" gradient chuyển động chậm (thuần CSS). */
export default function BackgroundDecor() {
  return (
    <div className="bg-decor" aria-hidden="true">
      <div className="bg-decor__grid" />
      <div className="bg-decor__blob bg-decor__blob--1" />
      <div className="bg-decor__blob bg-decor__blob--2" />
      <div className="bg-decor__blob bg-decor__blob--3" />
    </div>
  );
}
