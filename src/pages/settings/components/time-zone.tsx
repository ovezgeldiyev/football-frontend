import { chevronLeft } from "@/constants/SVG";
import styles from "../settings.module.scss";
import { useNavigate } from "react-router-dom";
import { Select } from "@/components/select";
const selectList = [
  {
    id: "1",
    value: "(GMT+1:00) Oslo",
  },
  {
    id: "2",
    value: "(GMT+1:00) Copenhagen",
  },
  {
    id: "3",
    value: "(GMT+1:00) Brussles",
  },
  {
    id: "4",
    value: "(GMT+1:00) Amsterdma, Berlin",
  },
  {
    id: "5",
    value: "(GMT+1:00) Oslo",
  },
  {
    id: "6",
    value: "(GMT+1:00) Copenhagen",
  },
];
const TimeZone = () => {
  const navigate = useNavigate();
  return (
    <>
      <h2>
        <span className={styles["back"]} onClick={() => navigate("/settings")}>
          {chevronLeft}
        </span>
        Settings
      </h2>
      <div className={styles["select"]}>
        <label htmlFor="">Time Zone</label>
        <Select list={selectList} selected={selectList[0]} />
      </div>
    </>
  );
};

export default TimeZone;
