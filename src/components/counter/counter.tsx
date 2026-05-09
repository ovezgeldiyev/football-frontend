import { useEffect, useState } from "react";
import styles from "./counter.module.scss";
const Counter = () => {
  // Listing date for the airdrop
  const listingDate = new Date("2026-09-26T00:00:00");
  // State for countdown values
  const [timeLeft, setTimeLeft] = useState({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
  });

  // Calculate countdown
  useEffect(() => {
    const update = () => {
      console.log("Updating countdown...");
      const now = new Date().getTime();
      const diff = listingDate.getTime() - now;
      if (diff <= 0) {
        setTimeLeft({ days: "00", hours: "00", minutes: "00", seconds: "00" });
        clearInterval(timer);
        return;
      }
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);
      setTimeLeft({
        days: String(days).padStart(2, "0"),
        hours: String(hours).padStart(2, "0"),
        minutes: String(minutes).padStart(2, "0"),
        seconds: String(seconds).padStart(2, "0"),
      });
    };
    // Initial call

    update();
    // Update every second
    const timer = setInterval(update, 1000);

    // Cleanup interval on component unmount
    return () => clearInterval(timer);
  }, []);
  return (
    <div className={styles["counter"]}>
      {" "}
      <div className={styles["counter__item"]}>
        <span className={styles["counter__item-num"]}>
          <span>{timeLeft.days}</span>
        </span>
        <span className={styles["counter__item-inter"]}>Day</span>
      </div>
      <div className={styles["counter__item"]}>
        <span className={styles["counter__item-num"]}>
          <span>{timeLeft.hours}</span>
        </span>
        <span className={styles["counter__item-inter"]}>Hours</span>
      </div>
      <div className={styles["counter__item"]}>
        <span className={styles["counter__item-num"]}>
          <span>{timeLeft.minutes}</span>
        </span>
        <span className={styles["counter__item-inter"]}>Min</span>
      </div>
      <div className={styles["counter__item"]}>
        <span className={styles["counter__item-num"]}>
          <span>{timeLeft.seconds}</span>
        </span>
        <span className={styles["counter__item-inter"]}>Sec</span>
      </div>
    </div>
  );
};
export { Counter };
