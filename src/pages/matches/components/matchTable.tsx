import { IMatchItem } from "@/constants/interface";
import styles from "../matches.module.scss";
import { matchList } from "@/constants/modul";
const TableItem = ({ itemData }: { itemData: IMatchItem }) => {
  return (
    <div className={styles["tableRow"]}>
      <div className={styles["tableRow__name"]}>
        <div className={styles["tableRow__number"]}>{itemData.number}</div>
        <h6>{itemData.club}</h6>
      </div>
      <div
        className={`${styles["tableRow__result"]} ${
          itemData.goals > itemData.misses
            ? styles["goal"]
            : itemData.goals < itemData.misses
            ? styles["miss"]
            : ""
        }`}
      >
        {itemData.goals} - {itemData.misses}
      </div>
      <div className={styles["tableRow__info"]}>
        <p>{itemData.pl}</p>
        <p>{itemData.gd}</p>
        <p>{itemData.pts}</p>
      </div>
    </div>
  );
};

const MatchTable = () => {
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
        <p>Match</p>
        <div className={styles["table__top-row"]}>
          <p>PL</p>
          <p>GD</p>
          <p>PTS</p>
        </div>
      </div>
      <div className={styles["table__body"]}>
        {matchList.map((item, index) => {
          return <TableItem itemData={item} key={index} />;
        })}
      </div>
    </div>
  );
};

export default MatchTable;
