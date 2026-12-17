/* script.js */

const cities = [
    {name: 'New York', tz: 'America/New_York'},
    {name: 'London', tz: 'Europe/London'},
    {name: 'Tokyo', tz: 'Asia/Tokyo'},
    {name: 'Sydney', tz: 'Australia/Sydney'},
    {name: 'Mumbai', tz: 'Asia/Kolkata'},
    {name: 'Dubai', tz: 'Asia/Dubai'},
    {name: 'Singapore', tz: 'Asia/Singapore'},
    {name: 'Los Angeles', tz: 'America/Los_Angeles'},
    {name: 'Paris', tz: 'Europe/Paris'},
    {name: 'Moscow', tz: 'Europe/Moscow'}
];

const userTz = Intl.DateTimeFormat().resolvedOptions().timeZone;
const container = document.getElementById('clocks');
const searchInput = document.getElementById('search');
const themeToggle = document.getElementById('theme-toggle');

// Create card elements for each city
function createCard(city) {
    const card = document.createElement('div');
    card.className = 'card';
    if (city.tz === userTz) card.classList.add('user-clock');

    const title = document.createElement('div');
    title.className = 'city-name';
    title.textContent = city.name;

    const timeEl = document.createElement('div');
    timeEl.className = 'time';

    const dateEl = document.createElement('div');
    dateEl.className = 'date';

    const tzEl = document.createElement('div');
    tzEl.className = 'tz';

    const dnEl = document.createElement('div');
    dnEl.className = 'day-night';

    card.appendChild(title);
    card.appendChild(timeEl);
    card.appendChild(dateEl);
    card.appendChild(tzEl);
    card.appendChild(dnEl);

    // Store references for update
    card._timeEl = timeEl;
    card._dateEl = dateEl;
    card._tzEl = tzEl;
    card._dnEl = dnEl;
    card._city = city;

    return card;
}

const cards = cities.map(createCard);
cards.forEach(c => container.appendChild(c));

function updateClocks() {
    const now = new Date();
    cards.forEach(card => {
        const opts = {timeZone: card._city.tz, hour12:false};
        const fmtTime = new Intl.DateTimeFormat('en-US', {...opts, hour:'2-digit', minute:'2-digit', second:'2-digit'});
        const fmtDate = new Intl.DateTimeFormat('en-GB', {...opts, day:'numeric', month:'short', year:'numeric'});
        const fmtTz = new Intl.DateTimeFormat('en-US', {timeZone: card._city.tz, timeZoneName:'short'});

        const timeStr = fmtTime.format(now);
        const dateStr = fmtDate.format(now);
        const tzAbbrMatch = fmtTz.formatToParts(now).find(p=>p.type==='timeZoneName');
        const tzAbbr = tzAbbrMatch ? tzAbbrMatch.value : '';

        card._timeEl.textContent = timeStr;
        card._dateEl.textContent = dateStr;
        card._tzEl.textContent = tzAbbr;

        // Day or night based on hour
        const localHourStr = new Intl.DateTimeFormat('en-US', {...opts, hour:'numeric'}).format(now);
        const hourInt = parseInt(localHourStr, 10);
        const isDay = hourInt >= 6 && hourInt < 18;
        card._dnEl.textContent = isDay ? 'Day' : 'Night';
    });
}

updateClocks();
setInterval(updateClocks, 1000);

// Search filter
searchInput.addEventListener('input', () => {
    const term = searchInput.value.trim().toLowerCase();
    cards.forEach(card => {
        const cityName = card._city.name.toLowerCase();
        card.style.display = cityName.includes(term) ? '' : 'none';
    });
});

// Theme toggle
function setTheme(theme){
    if(theme==='dark') document.body.classList.add('dark'); else document.body.classList.remove('dark');
}
const storedTheme = localStorage.getItem('theme');
if(storedTheme) setTheme(storedTheme);
else {
    // default to light
    setTheme('light');
}

themeToggle.addEventListener('click', () => {
    const isDark = document.body.classList.contains('dark');
    if(isDark){setTheme('light'); localStorage.setItem('theme','light');}
    else{setTheme('dark'); localStorage.setItem('theme','dark');}
});






