import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Provider } from 'react-redux';
import './index.css';
import { StyledEngineProvider, ThemeProvider } from '@mui/material';
import store from './store';
import App from './components/App';
import PublicPickup from './components/PublicPickup';
import { OrganisationTheme } from './@types';
import { themes } from './utils/themes';

const container = document.getElementById('root');
// eslint-disable-next-line @typescript-eslint/no-non-null-assertion
const root = createRoot(container!);

root.render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          {/* Public pages: no login, no header. Safe to embed in an iframe. */}
          <Route
            path="/public/pickup/:orgId"
            element={(
              <StyledEngineProvider injectFirst>
                <ThemeProvider theme={themes[OrganisationTheme.UTN]}>
                  <PublicPickup />
                </ThemeProvider>
              </StyledEngineProvider>
            )}
          />
          {/* Everything else goes through the normal app with login. */}
          <Route path="/*" element={<App />} />
        </Routes>
      </BrowserRouter>
    </Provider>
  </StrictMode>,
);
