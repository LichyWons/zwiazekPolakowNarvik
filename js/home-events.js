// Trzy najbliższe wydarzenia na stronie głównej (dane: js/events.js)
const homeEvents = document.querySelector('#homeEvents');
const startOfToday = new Date();
startOfToday.setHours(0, 0, 0, 0);

const nextEvents = events
  .map((event) => ({ ...event, day: new Date(`${event.date}T00:00`) }))
  .filter((event) => event.day >= startOfToday)
  .sort((a, b) => a.day - b.day)
  .slice(0, 3);

if (nextEvents.length) {
  homeEvents.innerHTML = nextEvents
    .map(
      (event) => `
      <article class="event-card-simple">
        <div class="event-date-box">
          <div>
            <span class="event-day">${event.day.getDate()}</span>
            <span class="event-month">${event.day.toLocaleDateString('pl-PL', { month: 'short' })}</span>
          </div>
        </div>
        <div class="event-card-content">
          <p class="event-meta">${event.time} · ${event.location}</p>
          <h3>${event.title}</h3>
          <p>${event.description}</p>
        </div>
      </article>`,
    )
    .join('');
}
