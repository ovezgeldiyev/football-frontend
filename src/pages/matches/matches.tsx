import { Layout } from "@/components/layout";
import { useState } from "react";
import styles from "./matches.module.scss";
import Navigation from "./components/navigation";
import Head from "./components/head";
import Field from "./components/field";
import Table from "./components/table";
import MatchTable from "./components/matchTable";
import Prediction from "./components/prediction";
import Bet from "./components/bet";
import Options from "./components/options";

const Matches = () => {
  const [active, setActive] = useState<string | null>("lineUp");

  return (
    <Layout back={false}>
      <div className={styles["layout"]}>
        <Head />
        <div className="auto__container">
          <div className={styles["layout__inner"]}>
            <Navigation active={active} setActive={setActive} />
            {/* <Field />
            <Table />
            <MatchTable /> */}
            <Options />
            <Bet />
            <Prediction />
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Matches;
