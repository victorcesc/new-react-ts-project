import { Navigate, Route, Routes } from 'react-router-dom';

// import { PAGES } from "./Pages";
import { LoginPage } from '../pages/login/LoginPage';

export function PublicRoutes() {
  return (
    <Routes>
      {/* {Object.values(PAGES)
        .filter((page) => !page.isPrivate)
        .map((page) => (
          <Route
            key={page.path}
            exact
            path={page.path}
            element={page.element}
          />
        ))} */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  );
}
