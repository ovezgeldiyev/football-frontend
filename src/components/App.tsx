import { useMemo } from "react";
import { Navigate, Route, Routes, HashRouter } from "react-router-dom";
import { retrieveLaunchParams } from "@telegram-apps/sdk-react";
import { AppRoot } from "@telegram-apps/telegram-ui";

import { routes } from "@/navigation/routes.tsx";

export function App() {
  return (
    <HashRouter>
      <Routes>
        {routes.map((route) => (
          <Route key={route.path} {...route} />
        ))}
        {/* <Route path="*" element={<Navigate to="/" />} /> */}
      </Routes>
    </HashRouter>
  );
}
