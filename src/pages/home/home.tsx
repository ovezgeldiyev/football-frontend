import { Layout } from "@/components/layout";
import { useUser } from "@/lib/UserContext";
import { useState } from "react";
import { Navbar } from "@/components/navbar/navbar";
import styles from "./home.module.scss";
import { Head } from "./components/head";
import { BallClicker } from "./components/ball-clicker";

const Home = () => {
  const { user } = useUser();
  const [showKeyModal, setShowKeyModal] = useState(false);
  console.log(user);
  return (
    <Layout back={false}>
      <div className={styles["layout"]}>
        <Head />
        <BallClicker quantity={user?.coin_balance || 0} />
        {/* <div className="flex flex-col overflow-hidden grow">
          <div className="flex flex-row items-center justify-between space-x-4 m-3">
            <Keys onClick={() => setShowKeyModal(true)} />
          </div>
          <div className="flex flex-row items-center justify-between pt-3 space-y-4 m-3">
            <Level />
            <ProfitPerHour />
          </div>
          <div className="grow"></div>
        </div> */}
        <Navbar />
        {/* Info modal for unlocking leagues */}
        {/* <KeyInfoModal
          open={showKeyModal}
          onClose={() => setShowKeyModal(false)}
        /> */}
      </div>
    </Layout>
  );
};

export default Home;
