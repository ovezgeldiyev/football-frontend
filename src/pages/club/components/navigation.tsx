import classNames from "classnames";
import styles from "../club.module.scss";
const Navigation = ({
  setActive,
  active,
}: {
  setActive: (value: string | null) => void;
  active: string | null;
}) => {
  return (
    <div className={styles["nav"]}>
      <div className="auto__container">
        <div className={styles["nav__inner"]}>
          <button
            type="button"
            className={classNames(styles["nav__inner-link"], {
              [styles.active]: active === "team",
            })}
            onClick={() => setActive("team")}
          >
            <span>Team</span>
          </button>{" "}
          <button
            type="button"
            className={classNames(styles["nav__inner-link"], {
              [styles.active]: active === "staff",
            })}
            onClick={() => setActive("staff")}
          >
            <span>Staff</span>
          </button>{" "}
          <button
            type="button"
            className={classNames(styles["nav__inner-link"], {
              [styles.active]: active === "stadium",
            })}
            onClick={() => setActive("stadium")}
          >
            <span>Stadium</span>
          </button>{" "}
          <button
            type="button"
            className={classNames(styles["nav__inner-link"], {
              [styles.active]: active === "media",
            })}
            onClick={() => setActive("media")}
          >
            <span>Media</span>
          </button>{" "}
          <button
            type="button"
            className={classNames(styles["nav__inner-link"], {
              [styles.active]: active === "special",
            })}
            onClick={() => setActive("special")}
          >
            <span>Special</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Navigation;
