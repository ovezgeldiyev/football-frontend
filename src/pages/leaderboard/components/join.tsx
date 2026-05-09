import styles from "../leaderboard.module.scss";
import groupIcon from "@/assets/images/leaderboard/group.png";

const Join = () => {
  return (
    <div className={styles["join"]}>
      <div className={styles["joinMain"]}>
        <div className={styles["joinMain__icon"]}>
          <img src={groupIcon} alt="groupIcon" />
        </div>
        <h4>Group Chat</h4>
        <p>
          Your admin set up a group chat for this leaderboard. Join the convo in
          Telegram now!
        </p>
      </div>
      <div className={styles["join__foot"]}>
        <button type="button">Join</button>
      </div>
    </div>
  );
};

export default Join;
