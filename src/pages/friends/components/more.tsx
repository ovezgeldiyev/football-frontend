import styles from "../friends.module.scss";
import coin from "@/assets/images/icons/coin.png";
import { useState } from "react";
import { checkMark, chevronRight } from "@/constants/SVG";
import { dailyList, socialList, sportsappList } from "@/constants/modul";
import { IMoreItem } from "@/constants/interface";
const MoreItem = ({ itemData }: { itemData: IMoreItem }) => {
  const [done, setDone] = useState(false);
  return (
    <div className={styles["more"]} onClick={() => setDone(true)}>
      <div className={styles["more__inner"]}>
        <div className={styles["more__icon"]}>
          <img src={itemData.icon} alt="invite icon" />
        </div>
        <div className={styles["more__content"]}>
          <h6>{itemData.title}</h6>
          {itemData.reward ? (
            <p>
              <img src={coin} alt="coin" /> {itemData.reward}
            </p>
          ) : (
            <></>
          )}
        </div>
      </div>
      {done ? (
        <div className={styles["more__chev"]}>{checkMark}</div>
      ) : (
        <div className={styles["more__chev"]}>{chevronRight}</div>
      )}
    </div>
  );
};
const More = () => {
  return (
    <div className={styles["more__outer"]}>
      <h2>Get More Coins</h2>
      <div className={styles["more__list"]}>
        <h5>Sportsapp YouTube</h5>
        {sportsappList.map((item, index) => {
          return <MoreItem itemData={item} key={index} />;
        })}
      </div>{" "}
      <div className={styles["more__list"]}>
        <h5>Daily Task</h5>
        {dailyList.map((item, index) => {
          return <MoreItem itemData={item} key={index} />;
        })}
      </div>{" "}
      <div className={styles["more__list"]}>
        <h5>Social Media Task</h5>
        {socialList.map((item, index) => {
          return <MoreItem itemData={item} key={index} />;
        })}
      </div>
    </div>
  );
};

export default More;
