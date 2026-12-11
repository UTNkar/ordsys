import { useCallback, useState } from 'react';

import type { Breakpoint } from '@mui/material';
import OrderDetail from '../OrderDetail';
import OrdersGrid from '../OrdersGrid';

import type { MenuItem, Order } from '../../@types';

// Optional props are defaulted in the destructuring of the component's
// parameters, which react/require-default-props does not detect for TS props.
/* eslint-disable react/require-default-props */
interface OrdersGridWithDetailProps {
  columns?: { [key in Breakpoint]?: number },
  disableClaim?: boolean,
  disableDelete?: boolean,
  disableDeliver?: boolean,
  menuItems: MenuItem[],
  orders: Order[],
  onEditOrderClick?: (order: Order) => void
}

export default function OrdersGridWithDetail({
  columns,
  menuItems,
  orders,
  disableClaim = false,
  disableDelete = false,
  disableDeliver = false,
  onEditOrderClick,
}: OrdersGridWithDetailProps) {
  const [clickedOrder, setClickedOrder] = useState<Order | null>(null);
  const [isOrderDetailOpen, setIsOrderDetailOpen] = useState(false);

  const onOrderClick = useCallback((order: Order) => {
    setClickedOrder(order);
    setIsOrderDetailOpen(true);
  }, []);

  const onOrderDetailClose = useCallback(() => {
    setIsOrderDetailOpen(false);
  }, []);

  return (
    <>
      <OrdersGrid
        columns={columns}
        menuItems={menuItems}
        orders={orders}
        onClick={onOrderClick}
      />
      <OrderDetail
        open={isOrderDetailOpen}
        onClose={onOrderDetailClose}
        order={clickedOrder}
        onEditOrderClick={onEditOrderClick}
        disableClaim={disableClaim}
        disableDelete={disableDelete}
        disableDeliver={disableDeliver}
      />
    </>
  );
}
