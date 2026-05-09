import styles from "../matches.module.scss";
import field from "@/assets/images/matches/field.svg";
import star from "@/assets/images/matches/star.svg";
import player1 from "@/assets/images/matches/players/1.png";
import player2 from "@/assets/images/matches/players/2.png";
import player3 from "@/assets/images/matches/players/3.png";
import player4 from "@/assets/images/matches/players/4.png";
import player5 from "@/assets/images/matches/players/5.png";
import player6 from "@/assets/images/matches/players/6.png";
import player7 from "@/assets/images/matches/players/7.png";
import player8 from "@/assets/images/matches/players/8.png";
import player9 from "@/assets/images/matches/players/9.png";
import player10 from "@/assets/images/matches/players/10.png";
import player11 from "@/assets/images/matches/players/11.png";

const Field = () => {
  return (
    <div className={styles["field"]}>
      <div className={styles["field__title"]}>
        <h5>Lineups</h5>
      </div>
      <div className={styles["fieldMain"]}>
        <div className={styles["fieldMain__bg"]}>
          <img src={field} alt="player" />
        </div>
        <div className={styles["fieldMain__keeper"]}>
          <div className={styles["fieldItem"]}>
            <div className={styles["fieldItem__image"]}>
              <img src={player1} alt="player" />
            </div>
            <div className={styles["fieldItem__rate"]}>
              <span>
                <img src={star} alt="star" />
              </span>
              <p>10</p>
            </div>
          </div>
        </div>
        <div className={styles["fieldMain__defend"]}>
          <div className={styles["fieldItem"]}>
            <div className={styles["fieldItem__image"]}>
              <img src={player2} alt="player" />
            </div>
            <div className={styles["fieldItem__rate"]}>
              <span>
                <img src={star} alt="star" />
              </span>
              <p>23</p>
            </div>
          </div>
          <div className={styles["fieldItem"]}>
            <div className={styles["fieldItem__image"]}>
              <img src={player3} alt="player" />
            </div>
            <div className={styles["fieldItem__rate"]}>
              <span>
                <img src={star} alt="star" />
              </span>
              <p>11</p>
            </div>
          </div>
          <div className={styles["fieldItem"]}>
            <div className={styles["fieldItem__image"]}>
              <img src={player4} alt="player" />
            </div>
            <div className={styles["fieldItem__rate"]}>
              <span>
                <img src={star} alt="star" />
              </span>
              <p>07</p>
            </div>
          </div>
        </div>
        <div className={styles["fieldMain__half"]}>
          <div className={styles["fieldItem"]}>
            <div className={styles["fieldItem__image"]}>
              <img src={player2} alt="player" />
            </div>
            <div className={styles["fieldItem__rate"]}>
              <span>
                <img src={star} alt="star" />
              </span>
              <p>23</p>
            </div>
          </div>
          <div className={styles["fieldItem"]}>
            <div className={styles["fieldItem__image"]}>
              <img src={player3} alt="player" />
            </div>
            <div className={styles["fieldItem__rate"]}>
              <span>
                <img src={star} alt="star" />
              </span>
              <p>11</p>
            </div>
          </div>
          <div className={styles["fieldItem"]}>
            <div className={styles["fieldItem__image"]}>
              <img src={player4} alt="player" />
            </div>
            <div className={styles["fieldItem__rate"]}>
              <span>
                <img src={star} alt="star" />
              </span>
              <p>07</p>
            </div>
          </div>
        </div>
        <div className={styles["fieldMain__middle"]}>
          <div className={styles["fieldItem"]}>
            <div className={styles["fieldItem__image"]}>
              <img src={player5} alt="player" />
            </div>
            <div className={styles["fieldItem__rate"]}>
              <span>
                <img src={star} alt="star" />
              </span>
              <p>25</p>
            </div>
          </div>
          <div className={styles["fieldItem"]}>
            <div className={styles["fieldItem__image"]}>
              <img src={player3} alt="player" />
            </div>
            <div className={styles["fieldItem__rate"]}>
              <span>
                <img src={star} alt="star" />
              </span>
              <p>11</p>
            </div>
          </div>
          <div className={styles["fieldItem"]}>
            <div className={styles["fieldItem__image"]}>
              <img src={player6} alt="player" />
            </div>
            <div className={styles["fieldItem__rate"]}>
              <span>
                <img src={star} alt="star" />
              </span>
              <p>14</p>
            </div>
          </div>
        </div>
        <div className={styles["fieldMain__middle2"]}>
          <div className={styles["fieldItem"]}>
            <div className={styles["fieldItem__image"]}>
              <img src={player7} alt="player" />
            </div>
            <div className={styles["fieldItem__rate"]}>
              <span>
                <img src={star} alt="star" />
              </span>
              <p>37</p>
            </div>
          </div>
          <div className={styles["fieldItem"]}>
            <div className={styles["fieldItem__image"]}>
              <img src={player8} alt="player" />
            </div>
            <div className={styles["fieldItem__rate"]}>
              <span>
                <img src={star} alt="star" />
              </span>
              <p>08</p>
            </div>
          </div>
          <div className={styles["fieldItem"]}>
            <div className={styles["fieldItem__image"]}>
              <img src={player9} alt="player" />
            </div>
            <div className={styles["fieldItem__rate"]}>
              <span>
                <img src={star} alt="star" />
              </span>
              <p>14</p>
            </div>
          </div>
        </div>
        <div className={styles["fieldMain__half2"]}>
          <div className={styles["fieldItem"]}>
            <div className={styles["fieldItem__image"]}>
              <img src={player7} alt="player" />
            </div>
            <div className={styles["fieldItem__rate"]}>
              <span>
                <img src={star} alt="star" />
              </span>
              <p>37</p>
            </div>
          </div>
          <div className={styles["fieldItem"]}>
            <div className={styles["fieldItem__image"]}>
              <img src={player7} alt="player" />
            </div>
            <div className={styles["fieldItem__rate"]}>
              <span>
                <img src={star} alt="star" />
              </span>
              <p>37</p>
            </div>
          </div>
          <div className={styles["fieldItem"]}>
            <div className={styles["fieldItem__image"]}>
              <img src={player9} alt="player" />
            </div>
            <div className={styles["fieldItem__rate"]}>
              <span>
                <img src={star} alt="star" />
              </span>
              <p>14</p>
            </div>
          </div>
          <div className={styles["fieldItem"]}>
            <div className={styles["fieldItem__image"]}>
              <img src={player9} alt="player" />
            </div>
            <div className={styles["fieldItem__rate"]}>
              <span>
                <img src={star} alt="star" />
              </span>
              <p>14</p>
            </div>
          </div>
        </div>
        <div className={styles["fieldMain__defend"]}>
          <div className={styles["fieldItem"]}>
            <div className={styles["fieldItem__image"]}>
              <img src={player7} alt="player" />
            </div>
            <div className={styles["fieldItem__rate"]}>
              <span>
                <img src={star} alt="star" />
              </span>
              <p>37</p>
            </div>
          </div>
          <div className={styles["fieldItem"]}>
            <div className={styles["fieldItem__image"]}>
              <img src={player10} alt="player" />
            </div>
            <div className={styles["fieldItem__rate"]}>
              <span>
                <img src={star} alt="star" />
              </span>
              <p>21</p>
            </div>
          </div>
          <div className={styles["fieldItem"]}>
            <div className={styles["fieldItem__image"]}>
              <img src={player7} alt="player" />
            </div>
            <div className={styles["fieldItem__rate"]}>
              <span>
                <img src={star} alt="star" />
              </span>
              <p>37</p>
            </div>
          </div>
        </div>
        <div className={styles["fieldMain__keeper2"]}>
          <div className={styles["fieldItem"]}>
            <div className={styles["fieldItem__image"]}>
              <img src={player11} alt="player" />
            </div>
            <div className={styles["fieldItem__rate"]}>
              <span>
                <img src={star} alt="star" />
              </span>
              <p>01</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Field;
