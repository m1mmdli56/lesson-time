function updateClock() {
  const now = new Date();

  const seconds = now.getSeconds();
  const minutes = now.getMinutes();
  const hours = now.getHours();

  const hourDeg = (hours % 12) * 30 + minutes * 0.5; // hər saat 30°, hər dəqiqə 0.5°
  const minuteDeg = minutes * 6; // hər dəqiqə 6°
  const secondDeg = seconds * 6; // hər saniyə 6°

  document.getElementById(
    "hour"
  ).style.transform = `translateX(-50%) rotate(${hourDeg}deg)`;
  document.getElementById(
    "minute"
  ).style.transform = `translateX(-50%) rotate(${minuteDeg}deg)`;
  document.getElementById(
    "second"
  ).style.transform = `translateX(-50%) rotate(${secondDeg}deg)`;
}

setInterval(updateClock, 1000);
updateClock(); // ilk açılışda dərhal göstərsin
