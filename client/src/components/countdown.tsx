import { useEffect, useState } from "react";
import { getTimeRemaining } from "@/lib/timezone";
import { Card } from "@/components/ui/card";

export function Countdown() {
  const [timeRemaining, setTimeRemaining] = useState(getTimeRemaining());

  useEffect(() => {
    const timer = setInterval(() => {
      const remaining = getTimeRemaining();
      setTimeRemaining(remaining);
      
      if (remaining.total <= 0) {
        window.location.reload();
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const timeUnits = [
    { value: timeRemaining.days, label: "Days" },
    { value: timeRemaining.hours, label: "Hours" },
    { value: timeRemaining.minutes, label: "Minutes" },
    { value: timeRemaining.seconds, label: "Seconds" },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[hsl(230,35%,15%)] to-[hsl(230,25%,8%)] text-[hsl(45,15%,95%)] px-4">
      <div className="text-center space-y-16 max-w-4xl w-full">
        <div className="space-y-6">
          <h1 className="font-serif text-5xl md:text-7xl font-semibold text-[hsl(40,60%,70%)]" data-testid="text-countdown-title">
            Happy Birthday, Dad!
          </h1>
          <p className="text-xl md:text-2xl text-[hsl(45,15%,85%)]" data-testid="text-countdown-subtitle">
            Las Vegas, Nevada
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {timeUnits.map((unit, index) => (
            <Card
              key={unit.label}
              className="bg-[hsl(230,30%,12%)] border-[hsl(230,25%,18%)] p-6 md:p-8"
              data-testid={`card-countdown-${unit.label.toLowerCase()}`}
            >
              <div className="space-y-3">
                <div
                  className={`font-mono text-4xl md:text-6xl font-bold text-[hsl(35,80%,75%)] ${
                    index === 3 ? "animate-pulse-subtle" : ""
                  }`}
                  data-testid={`text-countdown-${unit.label.toLowerCase()}-value`}
                >
                  {String(unit.value).padStart(2, "0")}
                </div>
                <div className="text-sm md:text-base text-[hsl(45,15%,75%)] uppercase tracking-wider" data-testid={`text-countdown-${unit.label.toLowerCase()}-label`}>
                  {unit.label}
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-lg md:text-xl text-[hsl(45,15%,75%)] space-y-2">
          <p data-testid="text-countdown-date">October 19, 2025</p>
          <p className="text-base text-[hsl(45,15%,65%)]" data-testid="text-countdown-timezone">
            Midnight • Pacific Time
          </p>
        </div>
      </div>
    </div>
  );
}
