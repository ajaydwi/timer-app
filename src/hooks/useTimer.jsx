import { useState, useRef } from "react";

export function useTimer({ hrs, mins, secs }) {
  let [time, setTime] = useState({ hr: hrs, min: mins, sec: secs });
  const [isStart, setIsStart] = useState(false);
  const ref = useRef(null);

  function logic() {
    setTime((pre) => {
      let { hr, min, sec } = pre;
      // 1:0:0

      if (sec === 0 && min === 0 && hr === 0) {
        clearInterval(ref.current);
        return { hr: 0, min: 0, sec: 0 };
      }

      if (sec > 0) {
        return { ...pre, sec: sec - 1 };
      }

      if (min > 0) {
        return { ...pre, min: min - 1, sec: 59 };
      }

      if (hr > 0) {
        return { hr: hr - 1, min: 59, sec: 59 };
      }

      return pre;
    });
  }

  // Start/Pause toggle
  function toggleTimer() {
    if (isStart) {
      clearInterval(ref.current);
      setIsStart(false);
    } else {
      ref.current = setInterval(logic, 1000);
      setIsStart(true);
    }
  }

  // Reset to initial values
  function resetTimer() {
    clearInterval(ref.current);
    setTime({ hr: hrs, min: mins, sec: secs });
    setIsStart(false);
  }

  // For external state updates (input fields)
  function valueSetter(updatedFunction) {
    return setTime(updatedFunction);
  }

  return {
    setValue: valueSetter,
    time,
    toggleTimer,
    isStart,
    setIsStart,
    resetTimer,
  };
}
