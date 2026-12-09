import { Box, Typography } from '@mui/material';

import PickupOrders from './PickupOrders';

import type { PublicOrder } from '../../@types';

interface PickupColumnProps {
  done: boolean,
  orders: PublicOrder[],
}

export default function PickupColumn({
  done,
  orders,
}: PickupColumnProps) {
  return (
    <Box flexBasis={done ? '40%' : '60%'}>
      <Typography
        align="center"
        component={done ? 'h1' : 'h2'}
        fontWeight="bold"
        marginBottom={5}
        variant="h3"
      >
        {done ? 'READY FOR PICKUP' : 'IN PROGRESS'}
      </Typography>
      <PickupOrders done={done} orders={orders} />
    </Box>
  );
}
