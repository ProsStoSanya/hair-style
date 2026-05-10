import React, { useEffect, useState } from "react";

function Time() {
  const [status, setStatus] = useState({ text: "", color: "" });

  useEffect(() => {
    const checkStatus = () => {
      const now = new Date();
      const g = now.getHours();      // godzina
      const d = now.getDay();        // dzień tygodnia (0 = niedziela, 6 = sobota)

      let text = "Zamknięte";
      let color = "gray";

      if (d === 0) {
        // Niedziela - zawsze zamknięte
        text = "Zamknięte";
        color = "gray";
      } else if (d === 6) {
        // Sobota - otwarte 8–14
        if (g >= 8 && g < 14) {
          text = "Otwarte";
          color = "green";
        }
      } else {
        // Poniedziałek–piątek - otwarte 8–17
        if (g >= 8 && g < 17) {
          text = "Otwarte";
          color = "green";
        }
      }

      setStatus({ text, color });
    };

    checkStatus(); // Перевірка при завантаженні
    const interval = setInterval(checkStatus, 60000); // Перевірка кожну хвилину

    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <h2 style={{ color: status.color }} className="sm:text-xm md:text-xl font-bold font-sans mt-5 ml-5">{status.text}</h2>
    </div>
  );
}
// md:relative md:top-0 md:left-0 md:mt-7 md:ml-2 font-bold sm:top-0
export default Time;
