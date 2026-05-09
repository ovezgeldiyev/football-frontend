import { Profile } from "@/components/profile/profile";
import styles from "../home.module.scss";
import avatar from "@/assets/images/avatars/user.png";
import flag from "@/assets/images//flags/france.png";
import lines from "@/assets/images/shapes/lines.png";
const profile = {
  avatar: avatar,
  from: flag,
  username: "Jess Carolien",
};
const Head = () => {
  return (
    <div className={styles["head"]}>
      <div className="auto__container">
        <div className={styles["head__inner"]}>
          <div className={styles["head__inner-profile"]}>
            <Profile profile={profile} />
          </div>
          <div className={styles["level"]}>
            <div className={styles["level__text"]}>
              <span>Level 1</span>
              <h6>Amateur</h6>
            </div>
            <div className={styles["level__progress"]}>
              <span style={{ width: `${50}%` }}>
                <div className={styles["level__progress-shape"]}>
                  <img src={lines} alt="lines" />
                </div>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export { Head };
