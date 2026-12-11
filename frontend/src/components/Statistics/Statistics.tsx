import { useState } from 'react';
import type { ComponentType } from 'react';
import {
  Container, Stack, TextField, Typography,
} from '@mui/material';
import {
  MobileDateTimePicker as DatePicker,
  LocalizationProvider,
} from '@mui/x-date-pickers';
import { LoadingButton } from '@mui/lab';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { subDays } from 'date-fns';
import sv from 'date-fns/locale/sv';

import { useSnackbar } from 'notistack';
import { CanvasJSChart } from '../../libs/canvasjs.react';
import { useOrderHistory } from '../../hooks';

// This page configures the pickers with v5-style props (mask, renderInput, ...).
// The installed v6 types do not describe them, so they are passed through as-is.
const MobileDateTimePicker = DatePicker as unknown as ComponentType<{
  [prop: string]: unknown,
}>;

function Statistics() {
  const [endDate, setEndDate] = useState(new Date());
  const [startDate, setStartDate] = useState(subDays(endDate, 1));
  const { enqueueSnackbar } = useSnackbar();
  const { getOrderHistory, orderHistory, isFetching } = useOrderHistory();

  const onDateSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    getOrderHistory(startDate, endDate)
      .then(({ data, isError, isSuccess }) => {
        if (isSuccess && (!data || data.length === 0)) {
          enqueueSnackbar('No orders found for the selected interval.', {
            variant: 'info',
          });
        } else if (isError) {
          enqueueSnackbar('Something went wrong when fetching the orders.', {
            variant: 'error',
          });
        }
      })
      .catch(() => {
        /* the error is reported through isError */
      });
  };

  return (
    <Container maxWidth="lg" sx={{ paddingY: 4 }}>
      <Typography
        align="center"
        component="h1"
        fontWeight="bold"
        marginBottom={4}
        variant="h3"
      >
        Order statistics
      </Typography>
      <Stack
        alignItems="center"
        marginBottom={4}
        component="form"
        noValidate
        autoComplete="off"
        onSubmit={onDateSubmit}
      >
        <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={sv}>
          <Stack
            spacing={4}
            direction={{ xs: 'column', sm: 'row' }}
            marginBottom={2}
          >
            <MobileDateTimePicker
              disableFuture
              minutesStep={5}
              value={startDate}
              onChange={(newStartDate: Date | null) => {
                if (newStartDate) {
                  setStartDate(newStartDate);
                }
              }}
              disabled={isFetching}
              maxDateTime={endDate}
              label="Start date"
              renderInput={(params: any) => (
                <TextField
                  // The picker passes state and handlers as an opaque props bag
                  // eslint-disable-next-line react/jsx-props-no-spreading
                  {...params}
                  helperText="The date and time to filter from"
                  variant="outlined"
                />
              )}
            />
            <MobileDateTimePicker
              disableFuture
              minutesStep={5}
              value={endDate}
              onChange={(newEndDate: Date | null) => {
                if (newEndDate) {
                  setEndDate(newEndDate);
                }
              }}
              disabled={isFetching}
              label="End date"
              renderInput={(params: any) => (
                <TextField
                  // The picker passes state and handlers as an opaque props bag
                  // eslint-disable-next-line react/jsx-props-no-spreading
                  {...params}
                  helperText="The date and time to filter to"
                  variant="outlined"
                />
              )}
            />
          </Stack>
        </LocalizationProvider>
        <LoadingButton
          loading={isFetching}
          size="large"
          type="submit"
          variant="contained"
        >
          Load interval
        </LoadingButton>
      </Stack>
      <CanvasJSChart options={orderHistory} />
    </Container>
  );
}
export default Statistics;
