import { useEffect, useState } from "react";
import { FaRegMoon } from "react-icons/fa";
import { IoSunnyOutline } from "react-icons/io5";
import { LuRotateCcw } from "react-icons/lu";
import { LuPause } from "react-icons/lu";
import { IoPlayOutline } from "react-icons/io5";
import styles from "./Timer.module.css";
import { useTimer } from "../hooks/useTimer";

const Timer = () => {
  const [isDark, setIsDark] = useState(false);
  const { time, toggleTimer, isStart, setIsStart, resetTimer, setValue } =
    useTimer({
      hrs: 0,
      mins: 1,
      secs: 0,
    });

  useEffect(() => {
    if (isDark) {
      document.body.classList.add(styles.dark);
    } else {
      document.body.classList.remove(styles.dark);
    }
  }, [isDark]);

  function handleUiMode() {
    setIsDark((pre) => !pre);
  }

  function hanldeStart() {
    setIsStart((pre) => !pre);
    toggleTimer();
  }

  function handleChange(e) {
    if (isStart) return;
    if (e.target.value.length > 2) {
      e.target.value = e.target.value.slice(-2);
    }
    if (e.target.name === "hour")
      setValue((pre) => ({ ...pre, hr: e.target.value }));

    if (e.target.name === "minute")
      setValue((pre) => ({ ...pre, min: e.target.value }));
    if (e.target.name === "second")
      setValue((pre) => ({ ...pre, sec: e.target.value }));
  }

  function handleInput(e) {
    if (e.target.value < 0) e.target.value = 0;
    if (e.target.value > 59) e.target.value = 59;
  }
  function handleHrInput(e) {
    if (e.target.value < 0) e.target.value = 0;
  }

  return (
    <div className={styles.container}>
      <div className={styles.uiMode}>
        <div onClick={handleUiMode}>
          <span className={styles.icon}>
            {" "}
            {isDark ? <IoSunnyOutline /> : <FaRegMoon />}
          </span>
        </div>
      </div>
      <div className={styles.mainContainer}>
        <h1 className={styles.heading}>
          <span>
            {time.hr < 10 && String(time.hr).length < 2 ? 0 : ""}
            {time.hr}
          </span>{" "}
          :{" "}
          <span>
            {time.min < 10 && String(time.min).length < 2 ? 0 : ""}
            {time.min}
          </span>{" "}
          :{" "}
          <span>
            {time.sec < 10 && String(time.sec).length < 2 ? 0 : ""}
            {time.sec}
          </span>
        </h1>
        <div className={styles.buttonContainer}>
          <button
            className={styles.leftBtn}
            onClick={hanldeStart}
            style={
              isStart ? { backgroundColor: "oklch(68.1% 0.162 75.834) " } : {}
            }
          >
            <div className={styles.icon}>
              {isStart ? <LuPause /> : <IoPlayOutline />}
            </div>
            <span> {isStart ? "Pause" : "Start"}</span>
          </button>
          <button className={styles.rightBtn} onClick={resetTimer}>
            <div className={styles.icon}>
              {" "}
              <LuRotateCcw />
            </div>
            <span> Reset</span>
          </button>
        </div>
        <div
          className={styles.setTimerContainer}
          style={isDark ? { color: "oklch(70.8% 0 0)" } : {}}
        >
          <p>Set Timer</p>
          <div className={styles.editTimer}>
            <div className={styles.setBox}>
              <label htmlFor="hour">Hour</label>
              <input
                type="number"
                name="hour"
                id="hour"
                value={time.hr}
                onChange={handleChange}
                style={isStart ? { opacity: "0.5" } : {}}
                min={0}
                onInput={handleHrInput}
                className={isDark ? styles.inputDark : ""}
              />
            </div>
            <div className={styles.setBox}>
              <label htmlFor="minute">Minute</label>
              <input
                type="number"
                name="minute"
                id="minute"
                value={time.min}
                onChange={handleChange}
                style={isStart ? { opacity: "0.5" } : {}}
                min={0}
                max={59}
                onInput={handleInput}
                className={isDark ? styles.inputDark : ""}
              />
            </div>
            <div className={styles.setBox}>
              <label htmlFor="second">Second</label>
              <input
                type="number"
                name="second"
                id="second"
                value={time.sec}
                onChange={handleChange}
                style={isStart ? { opacity: "0.5" } : {}}
                min={0}
                max={59}
                maxLength={2}
                onInput={handleInput}
                className={isDark ? styles.inputDark : ""}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Timer;
