import styles from "../friends.module.scss";
import friends from "@/assets/images/invite-friends.png";

const Head = () => {
  return (
    <div className={styles["head"]}>
      <div className={styles["head__inner"]}>
        <div className={styles["head__icon"]}>
          <img src={friends} alt="friends" />
        </div>
        <h2>Invite friends!</h2>
        <p>You and your friends will receive bonuses</p>
      </div>
    </div>
  );
};

export default Head;
