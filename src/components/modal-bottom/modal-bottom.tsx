import { MouseEvent, ReactNode } from "react";
import styles from "./modal-bottom.module.scss";
import { motion } from "framer-motion";
import ReactDom from "react-dom";
import classNames from "classnames";
const ModalBottom = ({
  size,
  setModal,
  children,
}: {
  size?: string;
  setModal: (value: string | null) => void;
  children?: ReactNode;
}) => {
  const closeFunc = (e: MouseEvent<HTMLButtonElement | HTMLDivElement>) => {
    if (e.currentTarget === e.target) setModal(null);
  };
  const portalTarget = document.getElementById("popups");
  if (!portalTarget) {
    console.error("No element with ID 'popups' found in the DOM.");
    return null; // Prevent rendering if the target is not available
  }
  return ReactDom.createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      exit={{ opacity: 0 }}
      className={styles["modal"]}
      onClick={closeFunc}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        exit={{ opacity: 0, y: 20 }}
        className={classNames(styles["modal__inner"], {
          [styles.big]: size === "big",
          [styles.medium]: size === "medium",
        })}
      >
        {children ?? "No content available"}
      </motion.div>
    </motion.div>,
    portalTarget
  );
};
export { ModalBottom };
