import styles from "../leaderboard.module.scss";
import plusIcon from "@/assets/images/leaderboard/plus.svg";

const Head = () => {
  return (
    <div className={styles["head"]}>
      <div className={styles["head__top"]}>
        <div className={styles["head__tabs"]}>
          <button type="button">
            <span>Leaderboard 1</span>
          </button>
          <button type="button" className={styles["active"]}>
            <span>Leaderboard 2</span>
          </button>
        </div>
        <button type="button" className={styles["head__add"]}>
          <span>
            <img src={plusIcon} alt="plus" />
          </span>
          Add
        </button>
      </div>
    </div>
  );
};

export default Head;
