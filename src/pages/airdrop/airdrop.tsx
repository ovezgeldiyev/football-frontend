import { Layout } from "@/components/layout";
import styles from "./airdrop.module.scss";
import { Navbar } from "@/components/navbar/navbar";
import Head from "./components/head";

const Airdrop = () => {
  return (
    <Layout back={false}>
      <div className={styles["layout"]}>
        <div className="auto__container">
          <div className={styles["layout__inner"]}>
            <Head />
            <Navbar />
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Airdrop;
