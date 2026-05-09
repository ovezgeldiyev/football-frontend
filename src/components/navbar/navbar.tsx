import { NavLink } from "react-router-dom";
import styles from "./navbar.module.scss";
import {
  betIcon,
  clubIcon,
  friendsIcon,
  homeIcon,
  rankIcon,
} from "@/constants/SVG";
import airdrop from "@/assets/images/icons/airdrop.png";
const Navbar = () => {
  const navItems = [
    { path: "/", label: "Home", icon: homeIcon },
    { path: "/club", label: "Club", icon: clubIcon },
    { path: "/bet", label: "Bet", icon: betIcon },
    { path: "/friends", label: "Friends", icon: friendsIcon },
    { path: "/earn", label: "Earn", icon: rankIcon },
    { path: "/airdrop", label: "AirDrop", image: airdrop },
  ];
  return (
    <nav className={styles["navbar"]}>
      <div className="auto__container">
        <div className={styles["navbar__inner"]}>
          <div className={styles["navbar__inner-links"]}>
            {navItems.map((item) => (
              // TODO: Friends icon squashed
              <NavLink
                key={item.path}
                to={item.path}
                className={styles["link"]}
              >
                <div className={styles["link__icon"]}>
                  {item.icon ? (
                    item.icon
                  ) : (
                    <img src={item.image} alt={item.label} />
                  )}
                </div>
                <div className={styles["link__name"]}>{item.label}</div>
              </NavLink>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};
export { Navbar };
