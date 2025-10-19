export function getBirthdayDateUTC(): Date {
  // October 19, 2025 at midnight Las Vegas time
  // Las Vegas is in Pacific Time Zone (UTC-7 during PDT in October)
  // So midnight Oct 19, 2025 Las Vegas = 7:00 AM UTC Oct 19, 2025
  return new Date(Date.UTC(2025, 9, 19, 7, 0, 0));
}

export function isUnlocked(): boolean {
  const now = new Date();
  const birthdayUTC = getBirthdayDateUTC();
  return now >= birthdayUTC;
}

export function getTimeRemaining(): {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  total: number;
} {
  const now = new Date();
  const birthdayUTC = getBirthdayDateUTC();
  const total = birthdayUTC.getTime() - now.getTime();

  if (total <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, total: 0 };
  }

  const seconds = Math.floor((total / 1000) % 60);
  const minutes = Math.floor((total / 1000 / 60) % 60);
  const hours = Math.floor((total / (1000 * 60 * 60)) % 24);
  const days = Math.floor(total / (1000 * 60 * 60 * 24));

  return { days, hours, minutes, seconds, total };
}
