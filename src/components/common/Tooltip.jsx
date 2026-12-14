import { useId } from 'react';
import './Tooltip.css';

/**
 * Tooltip thuần CSS, hiện khi hover hoặc focus (keyboard).
 * Bọc phần tử disabled trong span có tabIndex để vẫn nhận được focus/hover.
 */
export default function Tooltip({ content, children, focusable = false }) {
  const id = useId();
  return (
    <span className="tooltip" tabIndex={focusable ? 0 : undefined} aria-describedby={id}>
      {children}
      <span role="tooltip" id={id} className="tooltip__bubble">
        {content}
      </span>
    </span>
  );
}
