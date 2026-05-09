import { trashIcon } from "@/constants/SVG";
import styles from "../settings.module.scss";
import { CustomButton } from "@/components/custom-button";
const DeleteAccount = ({
  setModal,
}: {
  setModal: (value: string | null) => void;
}) => {
  return (
    <div className={styles["delete"]}>
      <div className={styles["delete__icon"]}>{trashIcon}</div>
      <h2>Are you sure?</h2>
      <p>Are you sure you want to delete this Account?</p>
      <CustomButton
        styleType="delete"
        title="Delete Account"
        onClick={() => setModal(null)}
      />
    </div>
  );
};

export default DeleteAccount;
