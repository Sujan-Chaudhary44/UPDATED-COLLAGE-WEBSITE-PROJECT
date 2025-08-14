// Footer year
document.addEventListener('DOMContentLoaded', () => {
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
  initCalendar();
  initNews();
});

// ------------------- Calendar -------------------
function initCalendar() {
  const calEl = document.getElementById('calendar');
  if (!calEl || typeof FullCalendar === 'undefined') return;

  const savedEvents = JSON.parse(localStorage.getItem('apexEvents') || '[]');

  const calendar = new FullCalendar.Calendar(calEl, {
    initialView: 'dayGridMonth',
    height: 'auto',
    headerToolbar: {
      left: 'prev,next today',
      center: 'title',
      right: 'dayGridMonth,timeGridWeek,timeGridDay'
    },
    events: savedEvents,
    eventClick: function(info) {
      if(confirm(`Delete event "${info.event.title}"?`)){
        info.event.remove();
        saveCalendar(calendar);
      }
    }
  });
  calendar.render();

  // Add Event Button
  const addBtn = document.getElementById('addEventBtn');
  const titleEl = document.getElementById('eventTitle');
  const dateEl = document.getElementById('eventDate');

  addBtn.addEventListener('click', () => {
    const title = titleEl.value.trim();
    const date = dateEl.value;
    if (!title || !date) { alert('Enter title and date'); return; }

    calendar.addEvent({ title, start: date });
    saveCalendar(calendar);
    titleEl.value=''; dateEl.value='';
  });

  function saveCalendar(cal) {
    const events = cal.getEvents().map(e => ({title:e.title, start:e.startStr}));
    localStorage.setItem('apexEvents', JSON.stringify(events));
  }
}

// ------------------- News -------------------
function initNews(){
  const newsList = document.getElementById('newsList');
  const newsTitle = document.getElementById('newsTitle');
  const newsDesc = document.getElementById('newsDesc');

  let savedNews = JSON.parse(localStorage.getItem('apexNews') || '[]');

  function renderNews(){
    newsList.innerHTML = '';
    savedNews.slice().reverse().forEach(item=>{
      const li = document.createElement('li');
      li.innerHTML = `<strong>${item.title}</strong><p class="muted">${item.desc}</p>`;
      newsList.appendChild(li);
    });
  }

  renderNews();

  document.getElementById('addNewsBtn').addEventListener('click', ()=>{
    const title = newsTitle.value.trim();
    const desc = newsDesc.value.trim();
    if(!title || !desc){ alert('Enter title and description'); return; }
    savedNews.push({title,desc});
    localStorage.setItem('apexNews',JSON.stringify(savedNews));
    renderNews();
    newsTitle.value=''; newsDesc.value='';
  });
}
