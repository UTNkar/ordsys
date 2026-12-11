import { useMemo } from 'react';

import useMenuItems from './useMenuItems';

export default function useActiveMenuItems() {
  const { menuItems, ...rest } = useMenuItems();

  const activeMenuItems = useMemo(
    () => menuItems.filter((item) => item.active),
    [menuItems],
  );

  return { activeMenuItems, ...rest };
}
