import React, { useEffect, useState } from "react";

function Timer({
  totalTime = 45,
  onComplete = () => {},
  onTick = () => {},
  autoStart = true,
  show = true,
  style = {},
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
    <div
      style={{
        position: "absolute",
        top: 20,
        right: 20,
        padding: "6px 12px",
        backgroundColor: "rgba(5, 10, 255, 0.7)",
        color: "white",
        fontSize: "18px",
        borderRadius: "8px",
        zIndex: 1000,
        ...style,
      }}
    >
      ⏳ {timeLeft}s
    </div>
  );
}

export default Timer;
