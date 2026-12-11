import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AppBar,
  Box,
  IconButton,
  Toolbar,
  Tooltip,
  Typography,
  useMediaQuery,
} from '@mui/material';
import {
  HelpOutline as HelpIcon,
  Home as HomeIcon,
  Logout as LogoutIcon,
} from '@mui/icons-material';
import type { Theme } from '@mui/material';
import HeaderDialog from './HeaderDialog';
import { useSignOutMutation } from '../../api/backend';

import UtnLogo from '../../assets/images/utn.png';
import UtnarmLogo from '../../assets/images/utnarm.png';
import TdLogo from '../../assets/images/td.png';
import KlubbverketLogo from '../../assets/images/klubbverket.png';
import ForsranningenLogo from '../../assets/images/forsranningen.png';
import RebusrallytLogo from '../../assets/images/rebusrallyt.png';
import MiljogruppenLogo from '../../assets/images/miljogruppen.png';

import { OrganisationTheme } from '../../@types';

const THEME_TO_IMAGE = Object.freeze({
  [OrganisationTheme.UTN]: UtnLogo,
  [OrganisationTheme.UTNARM]: UtnarmLogo,
  [OrganisationTheme.TEKNOLOG_DATAVETARMOTTAGNINGEN]: TdLogo,
  [OrganisationTheme.KLUBBVERKET]: KlubbverketLogo,
  [OrganisationTheme.FORSRANNINGEN]: ForsranningenLogo,
  [OrganisationTheme.REBUSRALLYT]: RebusrallytLogo,
  [OrganisationTheme.MILJOGRUPPEN]: MiljogruppenLogo,
});

interface HeaderProps {
  organisation: OrganisationTheme
  isAuthenticated: boolean
}

const BUTTON_SX = {
  color: 'primary.contrastText',
  mx: '0.5rem',
  '&:hover': {
    bgcolor: 'primary.light',
  },
};

function Header({ organisation, isAuthenticated }: HeaderProps) {
  const [date, setDate] = useState(new Date().toLocaleString('sv-SE'));
  const [openLogoutModal, setOpenLogoutModal] = useState(false);
  const [openHelpModal, setOpenHelpModal] = useState(false);
  const dateIntervalId = useRef<number | undefined>(undefined);
  const [signOut] = useSignOutMutation();

  // No point in showing date and time on mobile devices
  // as they already have a clock in the top right corner
  const showDateAndTime = useMediaQuery<Theme>((theme) => theme.breakpoints.up('lg'));

  useEffect(() => {
    if (showDateAndTime) {
      setDate(new Date().toLocaleString('sv-SE'));
      dateIntervalId.current = window.setInterval(() => setDate(new Date().toLocaleString('sv-SE')), 1000);
    } else {
      window.clearInterval(dateIntervalId.current);
    }
  }, [showDateAndTime]);

  return (
    <AppBar position="static">
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        <Tooltip followCursor title="Return to home screen">
          <Link to="/">
            <Box sx={{ alignItems: 'center', display: 'flex' }}>
              <Box
                height={{ xs: '2rem', md: '2.5rem' }}
                component="img"
                src={THEME_TO_IMAGE[organisation]}
                alt="Organisation logo"
              />
              {isAuthenticated
                ? (
                  <IconButton size="small" sx={BUTTON_SX}>
                    <HomeIcon fontSize="large" />
                  </IconButton>
                ) : null}
            </Box>
          </Link>
        </Tooltip>

        <Box
          sx={{ alignItems: 'center', display: 'flex' }}
          id="rightDiv"
        >
          <Tooltip title="Open documentation">
            <IconButton
              size="small"
              sx={BUTTON_SX}
              onClick={() => setOpenHelpModal(true)}
            >
              <HelpIcon fontSize="large" />
            </IconButton>
          </Tooltip>
          {showDateAndTime && (
            <Typography variant="h4" component="p">
              {date}
            </Typography>
          )}
          {isAuthenticated
            ? (
              <Tooltip title="Log out">
                <IconButton
                  size="small"
                  sx={BUTTON_SX}
                  onClick={() => setOpenLogoutModal(true)}
                >
                  <LogoutIcon fontSize="large" />
                </IconButton>
              </Tooltip>
            ) : null}
        </Box>
      </Toolbar>
      <HeaderDialog
        openLogoutModal={openLogoutModal}
        setOpenLogoutModal={setOpenLogoutModal}
        callback={() => {
          signOut({}).catch(() => {
            /* the sign out failure is not surfaced to the user */
          });
        }}
        dialogTitle="Log out?"
        dialogContent=""
      />
      <HeaderDialog
        openLogoutModal={openHelpModal}
        setOpenLogoutModal={setOpenHelpModal}
        callback={() => window.open('https://docs.utn.se/ordsys/frontend', '_blank')}
        dialogTitle="Read documentation?"
        dialogContent="This will open the OrdSys documentation in a new tab."
      />
    </AppBar>
  );
}

export default Header;
