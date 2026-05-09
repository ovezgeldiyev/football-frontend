import styles from "../airdrop.module.scss";
import airdrop from "@/assets/images/airdrop.png";
import airdropBg from "@/assets/images/airdrop-bg.png";
import { Counter } from "@/components/counter";
import left from "@/assets/images/shapes/left.svg";
import right from "@/assets/images/shapes/right.svg";
import coin from "@/assets/images/icons/coin.png";
import { infoIcon } from "@/constants/SVG";
const Head = () => {
  return (
    <div className={styles["head"]}>
      <div className={styles["head__bg"]}>
        <img src={airdropBg} alt="airdropBg" />
      </div>
      <div className={styles["head__inner"]}>
        <h2>Air Drop</h2>
        <div className={styles["head__icon"]}>
          <img src={airdrop} alt="friends" />
        </div>
        <div className={styles["head__counter"]}>
          <Counter />
        </div>
        <h6>
          <img src={left} alt="left" />
          <span> Listing Date</span>
          <img src={right} alt="right" />
        </h6>
        <h3>September 26, 2024</h3>
        <div className={styles["head__tbm"]}>
          <button type="button">{infoIcon}</button>
          <p>AirDrop allocation points</p>
          <h4>
            <img src={coin} alt="coind" /> TBA
          </h4>
        </div>
      </div>
    </div>
  );
};

export default Head;
