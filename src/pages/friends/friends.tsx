import { Layout } from "@/components/layout";
import styles from "./friends.module.scss";
import { Navbar } from "@/components/navbar/navbar";
import Head from "./components/head";
import { CustomButton } from "@/components/custom-button";
import { copyIcon } from "@/constants/SVG";
import inviteIcon from "@/assets/images/icons/inviteIcon.png";
import coin from "@/assets/images/icons/coin.png";
import Table from "./components/table";
import More from "./components/more";
const Friends = () => {
  return (
    <Layout back={false}>
      <div className={styles["layout"]}>
        <div className="auto__container">
          <div className={styles["layout__inner"]}>
            <Head />
            <div className={styles["item"]}>
              <div className={styles["item__icon"]}>
                <img src={inviteIcon} alt="invite icon" />
              </div>
              <div className={styles["item__content"]}>
                <h5>Invite a friend</h5>
                <p>
                  <span>
                    <img src={coin} alt="coin" /> +5,000
                  </span>
                  for you and your friend
                </p>
              </div>
            </div>
            <div className={styles["layout__btns"]}>
              <CustomButton title="Invite a friend" styleType="primary" />
              <CustomButton icon={copyIcon} styleType="primary" />
            </div>
            <Table />
            <More />
            <Navbar />
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Friends;
