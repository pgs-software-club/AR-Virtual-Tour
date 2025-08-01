import React, { useEffect, useState } from "react";
import { FaHome, FaTrophy } from "react-icons/fa";

function Timer({
  totalTime = 120,
  onComplete = () => {},
  onTick = () => {},
  autoStart = true,
  show = true,
  style = {},
  className = "timer", // default class
}) {
  const [timeLeft, setTimeLeft] = useState(totalTime);
  const [isActive, setIsActive] = useState(autoStart);

  useEffect(() => {
    setTimeLeft(totalTime);
    if (autoStart) setIsActive(true);
  }, [totalTime, autoStart]);

  useEffect(() => {
    if (!isActive || timeLeft <= 0) return;

    const interval = setInterval(() => {
      setTimeLeft((prevTime) => {
        const updatedTime = prevTime - 1;
        onTick(updatedTime);
        if (updatedTime <= 0) {
          clearInterval(interval);
          setIsActive(false);
          onComplete();
        }
        return updatedTime;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive, timeLeft, onComplete, onTick]);

  if (!show) return null;

  return (
    <div className={className} style={style}>
      ⏳ {timeLeft}s
    </div>
  );
}
export default Timer;
