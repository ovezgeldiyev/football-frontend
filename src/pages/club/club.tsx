import { Layout } from "@/components/layout";
import styles from "./club.module.scss";
import Head from "./components/head";
import { Navbar } from "@/components/navbar/navbar";
import coin from "@/assets/images/icons/coin.png";
import Navigation from "./components/navigation";
import { useState } from "react";
import Team from "./components/team";
const Club = () => {
  const [active, setActive] = useState<string | null>("team");
  return (
    <Layout back={false}>
      <div className={styles["layout"]}>
        <Head />
        <div className={styles["layout__inner"]}>
          <div className={styles["layout__left"]}></div>
          <div className={styles["layout__right"]}></div>
          <div className={styles["layout__inner-tokens"]}>
            <img src={coin} alt="Coin Icon" />
            <span>
              1,232, 507, 981
              {/* {formatQuantity(
              (user?.coin_balance || 0) + Math.floor(accumulatedPassiveIncome)
            )} */}
            </span>
          </div>
          <Navigation active={active} setActive={setActive} />
          <Team />
        </div>

        <Navbar />
      </div>
    </Layout>
  );
};

export default Club;
