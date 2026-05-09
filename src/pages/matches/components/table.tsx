import { IPlayerItem } from "@/constants/interface";
import styles from "../matches.module.scss";
import { playerList } from "@/constants/modul";
const TableItem = ({ itemData }: { itemData: IPlayerItem }) => {
  return (
    <div className={styles["tableItem"]}>
      <div className={styles["tableItem__profile"]}>
        <div className={styles["tableItem__number"]}>{itemData.number}</div>
        <div className={styles["tableItem__avatar"]}>
          <img src={itemData.avatar} alt="avatar" />
        </div>
        <div className={styles["tableItem__name"]}>
          <h6>{itemData.name}</h6>
          <p>{itemData.club}</p>
        </div>
      </div>
      <div className={styles["tableItem__goals"]}>{itemData.goals}</div>
    </div>
  );
};

const Table = () => {
  return (
    <div className={styles["table"]}>
      <div className={styles["table__head"]}>
        <button type="button" className={styles["active"]}>
          Goal
        </button>
        <button type="button">Help</button>
        <button type="button">Yellow Card</button>
        <button type="button">Red Card</button>
      </div>
      <div className={styles["table__top"]}>
        <p>Player</p>
        <p>Goals</p>
      </div>
      <div className={styles["table__body"]}>
        {playerList.map((item, index) => {
          return <TableItem itemData={item} key={index} />;
        })}
      </div>
    </div>
  );
};

export default Table;
