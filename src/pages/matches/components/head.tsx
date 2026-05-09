import styles from "../matches.module.scss";
import stadium from "@/assets/images/matches/stadium.png";

const Head = () => {
  return (
    <div className={styles["head"]}>
      <div className={styles["banner"]}>
        <div className={styles["banner__inner"]}>
          <img src={stadium} alt="stadium" />
        </div>
      </div>
      <div className="auto__container">
        <div className={styles["head__inner"]}>
          <div className={styles["head__title"]}>
            <h6>Real Madrid vs Celta Vigo</h6>
            <p>Premier League Gameweek 4 - Sep 11</p>
          </div>
          <div className={styles["head__name"]}>
            <p>Old Trafford Stadium</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Head;
