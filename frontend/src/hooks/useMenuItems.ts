import { useGetMenuItemsQuery } from '../api/backend';

export default function useMenuItems() {
  const {
    data: menuItems = [],
    ...rest
  } = useGetMenuItemsQuery(undefined);

  return { menuItems, ...rest };
}
