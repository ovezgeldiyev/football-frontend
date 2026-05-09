import { chevronLeft, chevronRight } from "@/constants/SVG";
import styles from "../settings.module.scss";
import flag from "@/assets/images/flags/france.png";
import { useNavigate } from "react-router-dom";
import { ModalCenter } from "@/components/modal-center";
import DeleteAccount from "./delete-account";
import { useState } from "react";
import { AnimatePresence } from "framer-motion";
const Navigation = () => {
  const navigate = useNavigate();
  const [modal, setModal] = useState<string | null>(null);
  return (
    <>
      <h2>
        <span className={styles["back"]} onClick={() => navigate("/")}>
          {chevronLeft}
        </span>
        Settings
      </h2>
      <div className={styles["nav"]}>
        <div
          className={styles["nav__item"]}
          onClick={() => navigate("/settings/select-language")}
        >
          <div className={styles["nav__item-text"]}>
            <h5>Select Language</h5>
            <p>English</p>
          </div>
          <div className={styles["nav__item-chev"]}>{chevronRight}</div>
        </div>
        <div
          className={styles["nav__item"]}
          onClick={() => navigate("/settings/time-zone")}
        >
          <div className={styles["nav__item-text"]}>
            <h5>Choose Time Zone</h5>
            <p>UK Time</p>
          </div>
          <div className={styles["nav__item-chev"]}>{chevronRight}</div>
        </div>
        <div
          className={styles["nav__item"]}
          onClick={() => navigate("/settings/choose-country")}
        >
          <div className={styles["nav__item-text"]}>
            <h5>Choose Your Country</h5>
            <p>
              <img src={flag} alt="flag" />
              France
            </p>
          </div>
          <div className={styles["nav__item-chev"]}>{chevronRight}</div>
        </div>
        <div
          className={styles["nav__item"]}
          onClick={() => navigate("/settings/become-referral")}
        >
          <div className={styles["nav__item-text"]}>
            <h5>Become a referral</h5>
            <p>Add your friends refferal link</p>
          </div>
          <div className={styles["nav__item-chev"]}>{chevronRight}</div>
        </div>
        <div className={styles["nav__item"]} onClick={() => setModal("delete")}>
          <div className={styles["nav__item-text"]}>
            <h5>Delete Account</h5>
          </div>
          <div className={styles["nav__item-chev"]}>{chevronRight}</div>
        </div>
      </div>
      <AnimatePresence>
        {modal === "delete" && (
          <ModalCenter setModal={setModal}>
            <DeleteAccount setModal={setModal} />
          </ModalCenter>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;
