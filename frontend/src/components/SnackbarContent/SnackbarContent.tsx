import React from 'react';
import { Alert, IconButton, Typography } from '@mui/material';
import {
  CloseRounded as CloseIcon,
  WarningAmberRounded as WarningIcon,
  ErrorOutlineRounded as ErrorIcon,
  CheckCircleOutlineRounded as SuccessIcon,
  InfoOutlined as InfoIcon,
} from '@mui/icons-material';

import type { AlertColor } from '@mui/material';
import { CustomContentProps, useSnackbar } from 'notistack';

const ICON_SX = { fontSize: '2rem' };

const ICON_MAPPING: Record<AlertColor, React.ReactNode> = Object.freeze({
  error: <ErrorIcon sx={ICON_SX} />,
  info: <InfoIcon sx={ICON_SX} />,
  success: <SuccessIcon sx={ICON_SX} />,
  warning: <WarningIcon sx={ICON_SX} />,
});

const SnackbarContent = React.forwardRef<HTMLDivElement, CustomContentProps>(({
  action,
  message,
  variant,
  id,
}, ref) => {
  const { closeSnackbar } = useSnackbar();
  const actionNode = typeof action === 'function' ? action(id) : action;
  const severity = variant as AlertColor;
  return (
    <Alert
      ref={ref}
      action={actionNode || (
        <IconButton
          aria-label="Close"
          color="inherit"
          onClick={() => closeSnackbar(id)}
        >
          <CloseIcon />
        </IconButton>
      )}
      iconMapping={ICON_MAPPING}
      severity={severity}
      variant="filled"
      sx={{
        color: (theme) => theme.palette[severity].contrastText,
        minWidth: 300,
        boxShadow: 24,
      }}
    >
      <Typography fontSize="1.5rem" lineHeight="1.25">
        {message}
      </Typography>
    </Alert>
  );
});

export default SnackbarContent;
