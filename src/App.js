/* eslint-disable no-unused-vars */

// import "react-lazy-load-image-component/src/effects/blur.css";
import { BrowserRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
// import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
// import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";

// import { BootstrapGate } from "@app/pages/bootstrap";
// import { SnackbarProvider } from "@app/components";
import { store, persistor } from "@app/redux";
import { Router } from "@app/routes";
import ThemeProvider from "@app/theme";

import { AuthToken } from "./global";
import { SetAuthToken } from "./api";

export default function App() {
  const bootstapApp = () => {
    const authToken = store.getState().common.authToken;
    AuthToken.set(authToken);
    // eslint-disable-next-line new-cap
    SetAuthToken(authToken);
  };
  return (
    <HelmetProvider>
      <Provider store={store}>
        <PersistGate persistor={persistor} onBeforeLift={bootstapApp}>
          {/* <BootstrapGate> */}
          <BrowserRouter>
            <ThemeProvider>
              {/* <SnackbarProvider> */}
              {/* <LocalizationProvider dateAdapter={AdapterDayjs}> */}

              <Router />
              {/* </LocalizationProvider> */}
              {/* </SnackbarProvider> */}
            </ThemeProvider>
          </BrowserRouter>
          {/* </BootstrapGate> */}
        </PersistGate>
      </Provider>
    </HelmetProvider>
  );
}