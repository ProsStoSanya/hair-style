import React, { useState, useEffect } from "react";

function Clock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    // Очищення таймера при розмонтуванні компонента
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="sm:text-xl md:text-3xl font-bold font-sans mt-5 ml-5 mr-3">
      {time.toLocaleTimeString()}

    </div>
  );
}

export default Clock;
