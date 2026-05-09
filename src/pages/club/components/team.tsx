import { ITeamItem } from "@/constants/interface";
import styles from "../club.module.scss";
import coin from "@/assets/images/icons/coin.png";
import { teamList } from "@/constants/modul";
import { lockedIcon } from "@/constants/SVG";
const TeamItem = ({ itemData }: { itemData: ITeamItem }) => {
  return (
    <div className={styles["item"]}>
      <div className={styles["item__level"]}> LVL {itemData.level} </div>
      <div className={styles["item__image"]}>
        <img src={itemData.image} alt="image" />
        <h5>
          <span>{itemData.title}</span>
        </h5>
      </div>
      <div className={styles["item__content"]}>
        <div className={styles["item__content-title"]}>Profit per hour</div>
        <div className={styles["item__content-profit"]}>
          <span>
            <img src={coin} alt="coin" />
            {itemData.profit_hour}
          </span>
          <span>
            <img src={coin} alt="coin" />
            {itemData.profit_total}
          </span>
        </div>
      </div>
      {itemData.locked && (
        <div className={styles["item__locked"]}>{lockedIcon}</div>
      )}
    </div>
  );
};
const Team = () => {
  return (
    <div className={styles["team"]}>

      <div className="auto__container">
        <div className={styles["team__inner"]}>
          {teamList.map((item, index) => {
            return <TeamItem itemData={item} key={index} />;
          })}
        </div>
      </div>
    </div>
  );
};

export default Team;
