import { chevronLeft } from "@/constants/SVG";
import { useNavigate } from "react-router-dom";
import styles from "../settings.module.scss";
import { CustomButton } from "@/components/custom-button";
import { FormField } from "@/components/form-field";

const BecomeReferral = () => {
  const navigate = useNavigate();
  return (
    <>
      <h2>
        <span className={styles["back"]} onClick={() => navigate("/settings")}>
          {chevronLeft}
        </span>
        Become a referral
      </h2>
      <div className={styles["layout__text"]}>
        <p>To become your friend's referral, add their referral link.</p>
        <p>
          After that, you will be registered as their referral. It is important
          to note that this action is irreversible and cannot be undone.
        </p>
      </div>
      <div className={styles['layout__input']}>
        <FormField placeholder="https://t.me/footballwinner_dfgjgk_rkjtgnjfd_jdfkgnjf" />
      </div>
      <div className={styles["layout__btn"]}>
        <CustomButton title="Add" styleType="primary" />
      </div>
    </>
  );
};

export default BecomeReferral;
