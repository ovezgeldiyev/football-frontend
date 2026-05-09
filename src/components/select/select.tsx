import { AnimatePresence, motion } from "framer-motion";
import React, { useEffect, useRef, useState } from "react";
import styles from "./select.module.scss";
import { chevronRight } from "@/constants/SVG";
import classNames from "classnames";
interface ISelectItem {
  id: string;
  value: string;
  [key: string]: any;
}
interface ISelectProps {
  disabled?: boolean;
  selected: ISelectItem | null;
  list: ISelectItem[]; // `list` should be an array of IProjectItem
  key?: string | null; // Key to compare values for filtering
  onChange?: (item: ISelectItem) => void;
}
const Select: React.FC<ISelectProps> = ({
  disabled,
  selected,
  list,
  key = null,
  onChange,
}) => {
  const [active, setActive] = useState<boolean>(false);
  const wrapper = useRef<HTMLDivElement>(null);
  const [currentList, setCurrentList] = useState<ISelectItem[]>(list);
  const [currentSelected, setCurrentSelected] = useState<ISelectItem | null>(
    selected
  );

  const onClick = (item: ISelectItem): void => {
    setCurrentSelected(item);
    if (onChange) onChange(item);
    setActive(false);
  };

  const toggleActive = (): void => {
    setActive(!active);
  };

  // Update the list when the selected item or the list changes
  useEffect(() => {
    setCurrentList(
      !currentSelected
        ? list
        : list.filter((item) => {
            const compareKey = key ?? "value"; // Use the provided key or default to "value"
            return item[compareKey] !== currentSelected[compareKey];
          })
    );
  }, [list, currentSelected, key]);

  // Update the current selected item when `selected` prop changes
  useEffect(() => {
    setCurrentSelected(selected);
  }, [selected]);

  // Handle outside clicks to close the dropdown
  useEffect(() => {
    const windowClick = (event: MouseEvent): void => {
      if (wrapper.current && !wrapper.current.contains(event.target as Node)) {
        setActive(false);
      }
    };

    if (active) {
      window.addEventListener("click", windowClick);
    } else {
      window.removeEventListener("click", windowClick);
    }

    return () => window.removeEventListener("click", windowClick);
  }, [active]);

  return (
    <div
      className={classNames(styles["select"], {
        [styles.active]: active,
        [styles.disabled]: disabled,
      })}
      ref={wrapper}
    >
      <div className={styles["select__selected"]} onClick={toggleActive}>
        {currentSelected ? <>{currentSelected.value}</> : "Select"}
        {chevronRight}
      </div>
      <AnimatePresence>
        {active && (
          <motion.div
            className={styles["select__options"]}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            exit={{ opacity: 0, y: 10 }}
          >
            <div className={styles["select__options-list"]}>
              {currentList.map((item, index) => (
                <div
                  key={index}
                  className={styles["select__option"]}
                  onClick={() => onClick(item)}
                >
                  {item?.value}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export { Select };
