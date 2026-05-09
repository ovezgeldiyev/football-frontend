import { Navigate, Route, Routes } from "react-router-dom";
import Navigation from "./components/navigation";
import styles from "./settings.module.scss";
import { Layout } from "@/components/layout";
import TimeZone from "./components/time-zone";
import BecomeReferral from "./components/become-referral";
const Settings = () => {
  return (
    <Layout back={true}>
      <div className="auto__container">
        <div className={styles["layout"]}>
          <Routes>
            <Route path="navigation" element={<Navigation />} />
            <Route path="time-zone" element={<TimeZone />} />
            <Route path="become-referral" element={<BecomeReferral />} />
            <Route
              path="*"
              element={<Navigate to="navigation" replace={true} />}
            />
          </Routes>
        </div>
      </div>
    </Layout>
  );
};

export default Settings;
