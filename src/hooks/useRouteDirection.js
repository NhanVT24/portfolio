import { useState } from 'react';
import { navItems } from '../data/navigation';

const indexOfPath = (pathname) => {
  const index = navItems.findIndex((item) =>
    item.path === '/' ? pathname === '/' : pathname.startsWith(item.path),
  );
  return index === -1 ? navItems.length : index;
};

/**
 * So sánh vị trí route mới với route trước trong menu để biết hướng chuyển trang.
 * @returns 1 nếu đi tới (sang phải), -1 nếu quay lại.
 */
export function useRouteDirection(pathname) {
  const [state, setState] = useState({ pathname, direction: 1 });

  if (state.pathname !== pathname) {
    const direction = indexOfPath(pathname) >= indexOfPath(state.pathname) ? 1 : -1;
    setState({ pathname, direction });
    return direction;
  }

  return state.direction;
}
