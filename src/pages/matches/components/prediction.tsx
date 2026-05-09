import styles from "../matches.module.scss";

const Prediction = () => {
  const firstTeamPercent = "60%";
  const drawPercent = "15%";
  const secondTeamPercent = "25%";

  return (
    <div className={styles["prediction"]}>
      <div className={styles["prediction__title"]}>
        <h5>Community Prediction</h5>
      </div>
      <div className={styles["prediction__bar"]}>
        <span
          className={styles["prediction__first"]}
          style={{ width: firstTeamPercent }}
        ></span>
        <span
          className={styles["prediction__draw"]}
          style={{ width: drawPercent }}
        ></span>
        <span
          className={styles["prediction__second"]}
          style={{ width: secondTeamPercent }}
        ></span>
      </div>
      <div className={styles["prediction__row"]}>
        <div
          className={styles["prediction__col"]}
          style={{ width: firstTeamPercent }}
        >
          <h5>{firstTeamPercent}</h5>
          <p>Man. United</p>
        </div>
        <div
          className={styles["prediction__col"]}
          style={{ width: drawPercent }}
        >
          <h5>{drawPercent}</h5>
          <p>Draw</p>
        </div>
        <div
          className={styles["prediction__col"]}
          style={{ width: secondTeamPercent }}
        >
          <h5>{secondTeamPercent}</h5>
          <p>Newcastle</p>
        </div>
      </div>
    </div>
  );
};

export default Prediction;
