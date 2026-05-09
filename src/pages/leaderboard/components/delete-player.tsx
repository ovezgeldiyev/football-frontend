import { trashIcon } from "@/constants/SVG";
import styles from "../leaderboard.module.scss";
import { CustomButton } from "@/components/custom-button";
const DeletePlayer = ({
  setModal,
}: {
  setModal: (value: string | null) => void;
}) => {
  return (
    <div className={styles["delete"]}>
      <div className={styles["delete__icon"]}>{trashIcon}</div>
      <h2>Confirm Delete?</h2>
      <p>Are you sure you want to delete this from leaderboard?</p>
      <div className={styles["delete__row"]}>
        <CustomButton
          styleType="cancel"
          title="Cancel"
          onClick={() => setModal(null)}
        />
        <CustomButton
          styleType="delete"
          title="Delete"
          onClick={() => setModal(null)}
        />
      </div>
    </div>
  );
};

export default DeletePlayer;
