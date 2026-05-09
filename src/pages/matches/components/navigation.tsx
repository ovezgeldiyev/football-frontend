import classNames from "classnames";
import styles from "../matches.module.scss";
const Navigation = ({
  setActive,
  active,
}: {
  setActive: (value: string | null) => void;
  active: string | null;
}) => {
  return (
    <div className={styles["nav"]}>
      <div className={styles["nav__inner"]}>
        <button
          type="button"
          className={classNames(styles["nav__inner-link"], {
            [styles.active]: active === "timeline",
          })}
          onClick={() => setActive("timeline")}
        >
          <span>Timeline</span>
        </button>{" "}
        <button
          type="button"
          className={classNames(styles["nav__inner-link"], {
            [styles.active]: active === "lineUp",
          })}
          onClick={() => setActive("lineUp")}
        >
          <span>Line up</span>
        </button>{" "}
        <button
          type="button"
          className={classNames(styles["nav__inner-link"], {
            [styles.active]: active === "statistics",
          })}
          onClick={() => setActive("statistics")}
        >
          <span>Statistics</span>
        </button>{" "}
      </div>
    </div>
  );
};

export default Navigation;
