import { ILeaderItem } from "@/constants/interface";
import styles from "../leaderboard.module.scss";
import { leaderList } from "@/constants/modul";
import infoIcon from "@/assets/images/matches/info.svg";

const TableItem = ({ itemData }: { itemData: ILeaderItem }) => {
  return (
    <tr>
      <td>
        <div className={styles["table__number"]}>
          <b>{itemData.id}</b>
          <span>
            <img src={itemData.rank} alt="rank" />
          </span>
        </div>
      </td>
      <td>
        <div className={styles["table__profile"]}>
          <span>
            <img src={itemData.avatar} alt="avatar" />
            {itemData.status ? <b>{itemData.status}</b> : ""}
          </span>
          <p>{itemData.name}</p>
        </div>
      </td>
      <td>{itemData.points}</td>
      <td>{itemData.cp}</td>
    </tr>
  );
};

const Table = () => {
  return (
    <>
      <div className={styles["table__wrapper"]}>
        <div className={styles["table"]}>
          <div className={styles["table__head"]}>
            <h6>Total Players (210)</h6>
            <div className={styles["table__tip"]}>
              <img src={infoIcon} alt="info" />
              {/* <span>
                This is locked for level 0 users
                <br />
                You need to invite 1 friend to bet on exact scores
              </span> */}
            </div>
          </div>
          <table className={styles["table__inner"]}>
            <thead>
              <tr>
                <th>Rank</th>
                <th>Player</th>
                <th>Points</th>
                <th>CP</th>
              </tr>
            </thead>
            <tbody>
              {leaderList.map((item, index) => {
                return <TableItem itemData={item} key={index} />;
              })}
            </tbody>
          </table>
        </div>
      </div>
      <div className={styles["friends"]}>
        <div className={styles["friends__buttons"]}>
          <button type="button">Add more friends</button>
        </div>
      </div>
    </>
  );
};

export default Table;
