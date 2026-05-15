// Edit events here. Dates must use YYYY-MM-DD format.
// Events with a date older than today move automatically to "Minione wydarzenia".

const events = [
  {
    date: '2026-05-16',
    time: '14:00',
    title: 'Wspólne polskie grillowanie',
    location: 'Narvik / Ørnesvika',
    description: 'Spotkanie członków i sympatyków związku.',
  },
  {
    date: '2026-06-20',
    time: '13:00',
    title: 'Rodzinne spotkanie plenerowe',
    location: 'Narvik i okolice',
    description:
      'Wspólne wydarzenie dla rodzin, dzieci i osób zainteresowanych polską kulturą.',
  },
  {
    date: '2026-11-11',
    time: '18:00',
    title: 'Święto Niepodległości',
    location: 'Narvik',
    description:
      'Uroczyste spotkanie z okazji Narodowego Święta Niepodległości.',
  },
  {
    date: '2026-05-03',
    time: '15:00',
    title: 'Obchody Święta Konstytucji 3 Maja',
    location: 'Narvik',
    description:
      'Spotkanie polskiej społeczności związane z obchodami święta narodowego.',
  },
  {
    date: '2026-04-12',
    time: '16:00',
    title: 'Spotkanie organizacyjne',
    location: 'Narvik',
    description: 'Rozmowa o planie działań związku i sprawach członkowskich.',
  },
];

const calendarGrid = document.querySelector('#calendarGrid');
const calendarTitle = document.querySelector('#calendarTitle');
const upcomingEventsContainer = document.querySelector('#upcomingEvents');
const pastEventsContainer = document.querySelector('#pastEvents');
const prevMonthButton = document.querySelector('#prevMonth');
const nextMonthButton = document.querySelector('#nextMonth');

const today = normalizeDate(new Date());
let currentMonth = new Date(today.getFullYear(), today.getMonth(), 1);

function normalizeDate(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function parseDate(dateString) {
  const [year, month, day] = dateString.split('-').map(Number);
  return new Date(year, month - 1, day);
}

function getDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

function formatMonthTitle(date) {
  return date.toLocaleDateString('pl-PL', {
    month: 'long',
    year: 'numeric',
  });
}

function formatShortMonth(date) {
  return date.toLocaleDateString('pl-PL', {
    month: 'short',
  });
}

function formatFullDate(dateString) {
  return parseDate(dateString).toLocaleDateString('pl-PL', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function getEventsForDate(date) {
  const key = getDateKey(date);
  return events.filter((event) => event.date === key);
}

function renderCalendar() {
  calendarGrid.innerHTML = '';
  calendarTitle.textContent = formatMonthTitle(currentMonth);

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const firstDay = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const mondayBasedOffset = (firstDay.getDay() + 6) % 7;

  for (let i = 0; i < mondayBasedOffset; i += 1) {
    const emptyDay = document.createElement('div');
    emptyDay.className = 'calendar-empty-day';
    calendarGrid.appendChild(emptyDay);
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    const date = new Date(year, month, day);
    const dayEvents = getEventsForDate(date);
    const dayElement = document.createElement('div');
    dayElement.className = 'calendar-day';

    if (getDateKey(date) === getDateKey(today)) {
      dayElement.classList.add('is-today');
    }

    const dateElement = document.createElement('span');
    dateElement.className = 'calendar-date';
    dateElement.textContent = day;
    dayElement.appendChild(dateElement);

    dayEvents.forEach((event) => {
      const eventDate = parseDate(event.date);
      const eventElement = document.createElement('span');
      eventElement.className = 'calendar-event';
      eventElement.textContent = event.title;

      if (eventDate < today) {
        eventElement.classList.add('is-past');
      }

      dayElement.appendChild(eventElement);
    });

    calendarGrid.appendChild(dayElement);
  }
}

function renderEventLists() {
  const upcoming = events
    .filter((event) => parseDate(event.date) >= today)
    .sort((a, b) => parseDate(a.date) - parseDate(b.date));

  const past = events
    .filter((event) => parseDate(event.date) < today)
    .sort((a, b) => parseDate(b.date) - parseDate(a.date));

  renderCards(
    upcomingEventsContainer,
    upcoming,
    'Brak nadchodzących wydarzeń.',
    false,
  );
  renderCards(pastEventsContainer, past, 'Brak minionych wydarzeń.', true);
}

function renderCards(container, eventList, emptyText, isPast) {
  container.innerHTML = '';

  if (!eventList.length) {
    const emptyMessage = document.createElement('p');
    emptyMessage.className = 'empty-message';
    emptyMessage.textContent = emptyText;
    container.appendChild(emptyMessage);
    return;
  }

  eventList.forEach((event) => {
    const eventDate = parseDate(event.date);
    const card = document.createElement('article');
    card.className = 'event-card-simple';

    card.innerHTML = `
      <div class="event-date-box ${isPast ? 'is-past' : ''}">
        <div>
          <span class="event-day">${eventDate.getDate()}</span>
          <span class="event-month">${formatShortMonth(eventDate)}</span>
        </div>
      </div>

      <div class="event-card-content">
        <p class="event-meta">${formatFullDate(event.date)} · ${event.time} · ${event.location}</p>
        <h3>${event.title}</h3>
        <p>${event.description}</p>
        <span class="event-status ${isPast ? 'is-past' : ''}">${isPast ? 'Minione' : 'Nadchodzące'}</span>
      </div>
    `;

    container.appendChild(card);
  });
}

prevMonthButton.addEventListener('click', () => {
  currentMonth = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth() - 1,
    1,
  );
  renderCalendar();
});

nextMonthButton.addEventListener('click', () => {
  currentMonth = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth() + 1,
    1,
  );
  renderCalendar();
});
function renderNextEventCard() {
  const nextEventCard = document.querySelector('#next-event-card');

  if (!nextEventCard) return;

  const now = new Date();

  const upcomingEvents = events
    .filter((event) => {
      const eventDate = new Date(`${event.date}T${event.time || '00:00'}`);
      return eventDate >= now;
    })
    .sort((a, b) => {
      const dateA = new Date(`${a.date}T${a.time || '00:00'}`);
      const dateB = new Date(`${b.date}T${b.time || '00:00'}`);
      return dateA - dateB;
    });

  if (upcomingEvents.length === 0) {
    nextEventCard.innerHTML = `
      <p><strong>Najbliższe wydarzenie</strong></p>
      <p>Brak zaplanowanych wydarzeń. Nowe informacje pojawią się wkrótce.</p>
    `;
    return;
  }

  const nextEvent = upcomingEvents[0];

  const formattedDate = new Date(
    `${nextEvent.date}T${nextEvent.time || '00:00'}`,
  ).toLocaleDateString('pl-PL', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  nextEventCard.innerHTML = `
    <p class="next-event-label"><strong>Najbliższe wydarzenie</strong></p>
    <h2>${nextEvent.title}</h2>
    <p class="next-event-date">${formattedDate} · ${nextEvent.time || ''}</p>
    <p>${nextEvent.location || 'Narwik i okolice'}</p>
    <p>${nextEvent.description || ''}</p>
  `;
}

renderCalendar();
renderEventLists();
renderNextEventCard();
