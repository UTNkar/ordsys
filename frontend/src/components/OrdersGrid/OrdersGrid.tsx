import { memo } from 'react';
import { Grid } from '@mui/material';

import type { Breakpoint } from '@mui/material';
import OrderTicket from '../OrderTicket';

import type { MenuItem, Order } from '../../@types';

// Optional props are defaulted in the destructuring of the component's
// parameters, which react/require-default-props does not detect for TS props.
/* eslint-disable react/require-default-props */

interface OrdersGridProps {
  columns?: { [key in Breakpoint]?: number },
  menuItems: MenuItem[],
  orders: Order[],
  onClick?: (order: Order) => void,
}

const DEFAULT_COLUMNS: OrdersGridProps['columns'] = Object.freeze({
  xs: 1,
  sm: 2,
});

const OrdersGrid = memo(({
  columns = DEFAULT_COLUMNS,
  menuItems,
  orders,
  onClick,
}: OrdersGridProps) => (
  <Grid
    container
    columns={columns}
    paddingX={1}
    paddingBottom={1}
    spacing={2}
    overflow="auto"
  >
    {orders.map((order) => (
      <Grid
        key={order.id}
        item
        xs={columns.xs && 1}
        sm={columns.sm && 1}
        md={columns.md && 1}
        lg={columns.lg && 1}
        xl={columns.xl && 1}
      >
        <OrderTicket
          menuItems={menuItems}
          order={order}
          onClick={onClick && (() => onClick(order))}
        />
      </Grid>
    ))}
  </Grid>
));

export default OrdersGrid;
