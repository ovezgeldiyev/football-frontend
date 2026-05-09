import { useState, useRef, useEffect } from "react";
import styles from "../matches.module.scss";
import coin from "@/assets/images/icons/coin.png";

const Bet = () => {
  const [betAmount, setBetAmount] = useState(2500);
  const [isBetPlaced, setIsBetPlaced] = useState(false);
  const balance = 5000;
  const sliderRef = useRef<HTMLInputElement>(null);
  const thumbRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value);
    setBetAmount(value);
    updateSliderPosition(value);
  };

  const updateSliderPosition = (value: number) => {
    if (!sliderRef.current || !thumbRef.current || !progressRef.current) return;

    const percentage = (value / balance) * 100;
    const thumbPosition = `calc(${percentage}% - ${12 * (percentage / 100)}px)`;

    thumbRef.current.style.left = thumbPosition;
    progressRef.current.style.width = `${percentage}%`;
  };

  const handlePlaceBet = () => {
    setIsBetPlaced(true);
  };

  useEffect(() => {
    updateSliderPosition(betAmount);
  }, []);

  return (
    <div className={styles["bet"]}>
      {isBetPlaced ? (
        <div className={styles["betDone"]}>
          <div className={styles["betDone__top"]}>
            <p>Bet Amount:</p>
            <span>
              <img src={coin} alt="" />
            </span>
            <p>{betAmount}</p>
          </div>
          <div className={styles["bet__foot"]}>
            <button
              disabled
              type="button"
              onClick={() => setIsBetPlaced(false)}
            >
              Change bet
            </button>
          </div>
        </div>
      ) : (
        <div className={styles["betPlace"]}>
          <div className={styles["bet__top"]}>
            <h5>Balance</h5>
            <div className={styles["bet__balance"]}>
              <span>
                <img src={coin} alt="" />
              </span>
              <h4>{balance}</h4>
            </div>
          </div>
          <div className={styles["betMain"]}>
            <h6>Your bet amount</h6>
            <div className={styles["betMain__range"]}>
              <div className={styles["slider-container"]}>
                <input
                  type="range"
                  ref={sliderRef}
                  min="0"
                  max={balance}
                  value={betAmount}
                  onChange={handleSliderChange}
                  className={styles["custom-slider"]}
                />
                <div className={styles["slider-track"]}></div>
                <div
                  ref={progressRef}
                  className={styles["slider-progress"]}
                ></div>
                <div ref={thumbRef} className={styles["slider-thumb"]}></div>
              </div>
              <div className={styles["betMain__amount"]}>
                <div className={styles["bet__balance"]}>
                  <span>
                    <img src={coin} alt="coin" />
                  </span>
                  <h4>{betAmount}</h4>
                </div>
                <p>{Math.round((betAmount / balance) * 100)}%</p>
              </div>
            </div>
            <div className={styles["betMain__row"]}>
              <p>Your potential earnings</p>
              <div className={styles["betMain__earn"]}>
                <p>
                  <span>
                    <img src={coin} alt="coin" />
                  </span>
                  <b>100 x 1.56 =</b>
                </p>
                <p>
                  <span>
                    <img src={coin} alt="coin" />
                  </span>
                  <b>156</b>
                </p>
              </div>
            </div>
          </div>
          <div className={styles["bet__foot"]}>
            <button type="button" onClick={handlePlaceBet}>
              Place Your Bet
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Bet;
