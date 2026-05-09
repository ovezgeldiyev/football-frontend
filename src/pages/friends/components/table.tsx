import { IFriendItem } from "@/constants/interface";
import styles from "../friends.module.scss";
import { infoIcon, refreshIcon } from "@/constants/SVG";
import coin from "@/assets/images/icons/coin.png";
import { friendsList } from "@/constants/modul";
import { CustomButton } from "@/components/custom-button";
const TableItem = ({ itemData }: { itemData: IFriendItem }) => {
  return (
    <div className={styles["table__item"]}>
      <div className={styles["table__item-inner"]}>
        <div className={styles["table__item-avatar"]}>
          <img src={itemData.avatar} alt="avatar" />
        </div>
        <div className={styles["table__item-content"]}>
          <h5>{itemData.name}</h5>
          <div className={styles["table__item-content-text"]}>
            {itemData.level}
            <i></i>
            <span>
              <img src={coin} alt="coin" />
              {itemData.balance}
            </span>
            {itemData.history_balance}
          </div>
        </div>
      </div>

      <div className={styles["table__item-earn"]}>
        <img src={coin} alt="coin" />

        {itemData.earn}
      </div>
    </div>
  );
};

const Table = () => {
  return (
    <div className={styles["table"]}>
      <div className={styles["table__head"]}>
        <h5>
          List of your friends (10)
          <button type="button">{infoIcon}</button>
        </h5>
        <button type="button">{refreshIcon}</button>
      </div>
      <div className={styles["table__body"]}>
        {friendsList.map((item, index) => {
          return <TableItem itemData={item} key={index} />;
        })}
      </div>
      <div className={styles["table__foot"]}>
        <CustomButton styleType="primary" title="Collect all Coins" />
        <p>
          You get 10% of all the coins your friends generate! You can collect
          these coins once per hour/day.
        </p>
      </div>
    </div>
  );
};

export default Table;
