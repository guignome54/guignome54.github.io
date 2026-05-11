function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  event.currentTarget.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}


document.addEventListener("DOMContentLoaded", () => {

  const rows = document.querySelectorAll("#page2 tbody tr:not(.section-title)");
  const themes = document.querySelectorAll("#page2 .section-title");

  let totalPlannedHours = 0;
  let totalRealHours = 0;

  rows.forEach(row => {
    const plannedPill = row.querySelector(".hours-pill.planned-hours");
    const realPill = row.querySelector(".hours-pill.real-hours");

    const plannedValue = parseInt(plannedPill?.textContent.replace(/\D/g, "") || "0");
    const realValue = parseInt(realPill?.textContent.replace(/\D/g, "") || "0");

    if (!isNaN(plannedValue)) totalPlannedHours += plannedValue;
    if (!isNaN(realValue)) totalRealHours += realValue;
  });

  animateCounter("themes-count", themes.length, "", 1200);
  animateCounter("activities-count", rows.length, "+", 1400);
  animateCounter("hours-count", totalRealHours, "h", 1800);
  animateCounter("real-hours-count", totalPlannedHours, "h", 1800);
});

/* animation fluide */
function animateCounter(id, target, suffix = "", duration = 1500) {
  const el = document.getElementById(id);
  let start = 0;
  const stepTime = 16;
  const increment = target / (duration / stepTime);

  const timer = setInterval(() => {
    start += increment;

    if (start >= target) {
      el.textContent = target + suffix;
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(start) + suffix;
    }
  }, stepTime);
}