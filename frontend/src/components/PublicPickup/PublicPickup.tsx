import { Divider, Stack, Typography } from '@mui/material';
import { useParams } from 'react-router-dom';

import { useGetPublicOrdersQuery } from '../../api/backend';
import { PickupColumn } from '../Pickup';
import { OrderStatus } from '../../@types';

const POLLING_INTERVAL_MS = 5000;

function PublicPickup() {
  const { orgId = '' } = useParams();
  const { data: orders = [], isError } = useGetPublicOrdersQuery(orgId, {
    pollingInterval: POLLING_INTERVAL_MS,
    skip: !/^\d+$/.test(orgId),
  });

  if (isError) {
    return (
      <Typography align="center" padding={4}>
        Could not load orders right now. Retrying…
      </Typography>
    );
  }

  const doneOrders = orders.filter((o) => o.status === OrderStatus.DONE);
  const inProgress = orders.filter((o) => o.status !== OrderStatus.DONE);

  return (
    <Stack direction="row" height="100vh" padding={4} spacing={4} overflow="hidden">
      <PickupColumn done={false} orders={inProgress} />
      <Divider orientation="vertical" />
      <PickupColumn done orders={doneOrders} />
    </Stack>
  );
}

export default PublicPickup;
