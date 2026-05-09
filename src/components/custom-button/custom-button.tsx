import classNames from "classnames";
import styles from "./custom-button.module.scss";
import { MouseEventHandler, ReactNode } from "react";
const CustomButton = ({
  styleType,
  title,
  type,
  onClick,
  disabled,
  icon,
}: {
  styleType?: string;
  title?: string;
  type?: "button" | "submit" | "reset" | undefined;
  onClick?: MouseEventHandler<HTMLButtonElement> | undefined;
  disabled?: boolean;
  icon?: ReactNode;
}) => {
  return (
    <button
      onClick={onClick}
      className={classNames(styles["button"], {
        [styles.primary]: styleType === "primary",
        [styles.secondary]: styleType === "secondary",
        [styles.delete]: styleType === "delete",
        [styles.cancel]: styleType === "cancel",
        [styles.disabled]: disabled,
      })}
      type={type}
    >
      {icon} {title}
    </button>
  );
};
export { CustomButton };
