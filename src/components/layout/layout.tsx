import { ReactNode } from "react";
import styles from "./layout.module.scss";
const Layout = ({
  children,
  back = true,
}: {
  children?: ReactNode;
  back?: boolean;
}) => {
  return <div className={styles["layout"]}>{children}</div>;
};
export { Layout };
