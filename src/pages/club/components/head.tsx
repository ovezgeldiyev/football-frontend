import { editIcon } from "@/constants/SVG";
import styles from "../club.module.scss";
import key from "@/assets/images/icons/Key.svg";
import token from "@/assets/images/icons/coin.png";
const Head = () => {
  return (
    <div className={styles["head"]}>
      <div className="auto__container">
        <div className={styles["head__inner"]}>
          <div className={styles["info"]}>
            <div className={styles["info__name"]}>
              <span>Man. United</span> <button type="button">{editIcon}</button>
            </div>
            <div className={styles["info__text"]}>Club</div>
          </div>
          <div className={styles["key"]}>
            <img src={key} alt="key" />
            41
          </div>
        </div>
        <div className={styles["head__profit"]}>
          <div className={styles["head__profit-title"]}>Profit per hour</div>
          <div className={styles["head__profit-tokens"]}>
            <img src={token} alt="token" /> <span>+ 1.5M</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Head;
