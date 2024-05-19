import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

import { PATH_DASH } from "@app/routes/paths";
import { selectAppSection } from "@app/pages/common";
import { AppSections } from "@app/constants";

// ----------------------------------------------------------------------

export function UserGuard({ children }) {
  // const isAuthenticated = useSelector(selectIsAuthenticated);
  const appSection = useSelector(selectAppSection);

  // if (appSection === AppSections.authSection) {
  //   console.log("app Section of dataaa---", appSection);
  //   // return <Navigate to={PATH_AUTH.addMobileNumber} />;
  // }
  // if (appSection === AppSections.profileSetupSection) {
  //   // return <Navigate to={PATH_AUTH.profileSetup} />;
  // }
  if (appSection === AppSections.mainSection) {
    return <Navigate to={PATH_DASH.dashboard} />;
  }
  // if (isAuthenticated) {
  //   return <Navigate to={PATH_DASH.orderReceived} />;
  // }

  return <> {children} </>;
}
