import { BrowserRouter } from 'react-router-dom';

// import { useAuth } from '../hooks/data/useAuth';
// import { SnackbarProvider } from '../hooks/useSnackBar';
import { PublicRoutes } from './PublicRoutes';
// import { PrivateRoutes } from "./PrivateRoutes";

export function Router() {
  //   const { isLogged } = useAuth();

  //   const Routes = isLogged ? <PrivateRoutes /> : <PublicRoutes />;
  const Routes = <PublicRoutes />;
  return (
    <>
      {/* <SnackbarProvider /> */}
      <BrowserRouter>{Routes}</BrowserRouter>
    </>
  );
}
