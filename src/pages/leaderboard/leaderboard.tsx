import { Layout } from "@/components/layout";
import styles from "./leaderboard.module.scss";
import Join from "./components/join";
import Leaders from "./components/leaders";
import { AnimatePresence } from "motion/react";
import { ModalCenter } from "@/components/modal-center";
import { useState } from "react";
import DeletePlayer from "./components/delete-player";
import Table from "./components/table";
import Table2 from "./components/table2";
import Head from "./components/head";

const LeaderBoard = () => {
  const [modal, setModal] = useState<string | null>(null);

  return (
    <>
      <Layout back={false}>
        <div className={styles["layout"]}>
          <div className="auto__container">
            <div className={styles["layout__inner"]}>
              <Head />
              <Leaders />
              <Table />
              <Join />
              <Table2 />
            </div>
          </div>
        </div>
      </Layout>
      <AnimatePresence>
        {modal === "delete" && (
          <ModalCenter setModal={setModal}>
            <DeletePlayer setModal={setModal} />
          </ModalCenter>
        )}
      </AnimatePresence>
    </>
  );
};

export default LeaderBoard;
