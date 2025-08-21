import { useEffect, useState } from "react";

export default function App() {
  const day = [
    "SUNDAY","MONDAY","TUESDAY","WEDNESDAY","THURSDAY","FRIDAY","SATURDAY",
  ];
  const month = [
    "JANUARY","FEBRUARY","MARCH","APRIL","MAY","JUNE","JULY","AUGUST","SEPTEMBER","OCTOBER","NOVEMBER","DECEMBER",
  ];

  const [date, setDate] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setDate(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const hari = day[date.getDay()];
  const tanggal = date.getDate();
  const bulan = month[date.getMonth()];
  const tahun = date.getFullYear();

  const TimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  return (
    <>
      <main className="flex flex-col items-center justify-center min-h-screen font-semibold text-blue-900 px-4 text-center">
        <section className="date mb-2">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
            {hari} {tanggal} {bulan} {tahun}
          </h1>
        </section>

        <section className="time mb-2">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
            {date.toLocaleTimeString("id-ID", {
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit",
            })}
          </h1>
        </section>

        <section className="timezone">
          <h2 className="text-xl sm:text-2xl md:text-3xl">{TimeZone}</h2>
        </section>
      </main>
    </>
  );
}
