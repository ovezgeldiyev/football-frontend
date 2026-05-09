// Include Telegram UI styles first to allow our code override the package CSS.

import { App } from "@/components/App.tsx";
import { SplashScreen } from "@/components/SplashScreen.tsx";
import { UserProvider } from "@/lib/UserContext";
import ReactDOM from "react-dom/client";
import "@/assets/css/main.scss";

import "./index.css";

const root = ReactDOM.createRoot(document.getElementById("root")!);
root.render(
  <UserProvider>
    <SplashScreen>
      <App />
    </SplashScreen>
  </UserProvider>
);
