import { IUserProfile } from "@/constants/interface";
import styles from "./profile.module.scss";
import { editIcon } from "@/constants/SVG";
import { useNavigate } from "react-router-dom";
const Profile = ({ profile }: { profile: IUserProfile }) => {
  const navigate = useNavigate();
  return (
    <div className={styles["profile"]}>
      <div className={styles["profile__avatar"]}>
        <img src={profile?.avatar} alt="avatar" />
        <span>
          <img src={profile.from} alt="from" />
        </span>
      </div>
      <div className={styles["profile__name"]}>
        <span>{profile?.username}</span>
        <button type="button" onClick={() => navigate("/settings/navigation")}>
          {editIcon}
        </button>
      </div>
    </div>
  );
};
export { Profile };
