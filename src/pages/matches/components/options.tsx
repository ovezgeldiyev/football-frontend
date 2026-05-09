import styles from "../matches.module.scss";
import optionsBg from "@/assets/images/matches/optionsBg.png";
import france from "@/assets/images/matches/flags/france.png";
import padlock from "@/assets/images/matches/padlock.svg";
import infoIcon from "@/assets/images/matches/info.svg";

import { classNames } from "@/css/classnames";

const Options = () => {
  return (
    <div className={styles["options"]}>
      <div className={styles["options__bg"]}>
        <img src={optionsBg} alt="options" />
      </div>
      <div className={styles["options__league"]}>
        <img src={france} alt="france" />
      </div>
      <div className={styles["options__main"]}>
        <h6>Man. United</h6>
        <span>VS</span>
        <h6>Newcastle</h6>
      </div>
      <div className={styles["optionsInfo"]}>
        <div className={styles["optionsInfo__col"]}>
          <p>Home Win</p>
          <p>
            <span>x1</span> <span>1.56</span>
          </p>
        </div>
        <hr />
        <div
          className={classNames(styles["optionsInfo__col"], styles["active"])}
        >
          <p>Draw</p>
          <p>
            <span>x</span> <span>1.96</span>
          </p>
        </div>
        <hr />
        <div className={styles["optionsInfo__col"]}>
          <p>Away Win</p>
          <p>
            <span>2x</span> <span>2.80</span>
          </p>
        </div>
      </div>
      <div className={styles["optionsScore"]}>
        <p>2 : 1</p>
        <div
          className={classNames(
            styles["optionsScore__overlay"],
            styles["activ"]
          )}
        >
          <span>
            <img src={padlock} alt="padlock" />
          </span>
        </div>
      </div>
      <div className={styles["options__foot"]}>
        <p>Predict exact score</p>
        <div className={styles["options__tip"]}>
          <img src={infoIcon} alt="info" />
          {/* <span>
            This is locked for level 0 users
            <br />
            You need to invite 1 friend to bet on exact scores
          </span> */}
        </div>
      </div>
    </div>
  );
};

export default Options;
