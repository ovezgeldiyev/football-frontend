import styles from "../leaderboard.module.scss";
import places from "@/assets/images/leaderboard/places.png";
import medal from "@/assets/images/leaderboard/medal.svg";
import avatar from "@/assets/images/leaderboard/avatar.png";
import france from "@/assets/images/leaderboard/flags/france.png";
import portugal from "@/assets/images/leaderboard/flags/portugal.png";
import canada from "@/assets/images/leaderboard/flags/canada.png";

const Leaders = () => {
  return (
    <div className={styles["leaders"]}>
      <div className={styles["leaders__row"]}>
        <div className={styles["leadersItem"]}>
          <div className={styles["leadersItem__avatar"]}>
            <img src={avatar} alt="avatar" />
            <span>
              <img src={france} alt="france" />
            </span>
          </div>
          <div className={styles["leadersItem__name"]}>
            <p>Luccy</p>
            <span>Pro</span>
          </div>
        </div>
        <div className={styles["leadersItem"]}>
          <div className={styles["leadersItem__medal"]}>
            <img src={medal} alt="medal" />
          </div>
          <div className={styles["leadersItem__avatar"]}>
            <img src={avatar} alt="avatar" />
            <span>
              <img src={portugal} alt="portugal" />
            </span>
          </div>
          <div className={styles["leadersItem__name"]}>
            <p>Alex Foot</p>
            <span>Elite</span>
          </div>
        </div>
        <div className={styles["leadersItem"]}>
          <div className={styles["leadersItem__avatar"]}>
            <img src={avatar} alt="avatar" />
            <span>
              <img src={canada} alt="canada" />
            </span>
          </div>
          <div className={styles["leadersItem__name"]}>
            <p>Luccy</p>
            <span>Pro</span>
          </div>
        </div>
      </div>
      <div className={styles["leaders__places"]}>
        <img src={places} alt="places" />
      </div>
    </div>
  );
};

export default Leaders;
