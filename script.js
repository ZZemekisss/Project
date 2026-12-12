document.addEventListener('DOMContentLoaded', () => {
  const buttons = document.querySelectorAll('.tab-btn');
  const panes = document.querySelectorAll('.tab-pane');

  // Переключение вкладок
  function switchTab(targetId) {
    buttons.forEach(btn => btn.classList.remove('active'));
    panes.forEach(pane => pane.classList.remove('active'));

    const targetBtn = document.querySelector(`.tab-btn[data-tab="${targetId}"]`);
    const targetPane = document.getElementById(targetId);

    if (targetBtn && targetPane) {
      targetBtn.classList.add('active');
      targetPane.classList.add('active');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  buttons.forEach(button => {
    button.addEventListener('click', () => {
      switchTab(button.getAttribute('data-tab'));
    });
  });

  // Аккордеон во вкладке Information
  document.querySelectorAll('.accordion-header').forEach(header => {
    header.addEventListener('click', () => {
      header.parentElement.classList.toggle('active');
    });
  });

  // Переход по кнопкам кабинетов обратно на карту (tab1)
  document.querySelectorAll('.map-jump-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const locationId = btn.getAttribute('data-location');
      switchTab('tab1');
      

      console.log('Показать на карте:', locationId);
    });
  });
});
// function time(){
// ||day ===6

// if (!timeEl) return;
// const now = new Date();
// let hour = String(now.getHours()).padStart(2, '0');
// const minutes = String(now.getMinutes()).padStart(2, '0');
// timeEl.textContent = `${hour}:${minutes}`;
// }
// time();
// const now = new Date();
// const msUntilNextMinute = (60 - now.getSeconds()) * 1000 - now.getMilliseconds();
// setTimeout(() => {
//     updateTime();
//     setInterval(updateTime, 60000);
//   }, msUntilNextMinute);

const firstSchedule = {
  "0 урок": "08:00 – 08:20",
  "1 урок": "08:30 – 09:10",
  "2 урок": "09:20 – 10:00",
  "3 урок": "10:10 – 10:50",
  "4 урок": "11:00 – 11:40",
  "5 урок": "11:45 – 12:25",
  "6 урок": "12:35 – 13:15",
  "7 урок": "13:25 – 14:05",
  "8 урок": "14:15 – 14:55",
  "9 урок": "15:00 – 15:40",
  "10 урок": "15:45 – 16:25",
  "11 урок": "16:30 – 17:10"
};
const secondSchedule = {
  "1 урок": "08:00 – 08:40",
  "2 урок": "08:55 – 09:35",
  "3 урок": "09:50 – 10:30",
  "4 урок": "10:40 – 11:20",
  "5 урок": "11:30 – 12:10",
  "6 урок": "12:25 – 13:05",
  "7 урок": "13:15 – 13:55",
  "8 урок": "14:10 – 14:50",
  "9 урок": "15:05 – 15:45",
  "10 урок": "15:50 – 16:30",
  "11 урок": "16:35 – 17:15",
  "12 урок": "17:20 – 18:00"
};

const toMinutes = (timeStr) => {
    const [hours, minutes] = timeStr.trim().split(':').map(Number);
    return hours * 60 + minutes;
  };
function updateCurrentLesson() {
  const timeEl = document.querySelector('.time');
  if (!timeEl) return;
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const day = now.getDay();
  if (day === 0||day === 6) {
    timeEl.textContent = "Сегодня выходной";
    return;}
    const schedule = (day === 1||day===4) ? firstSchedule : secondSchedule;
    const lessons = Object.entries(schedule).map(([name, range]) => {
    const [startStr, endStr] = range.split(/[–-]/);
    return {
      name,
      start: toMinutes(startStr),
      end: toMinutes(endStr)
    };
  });
  const activeLesson = lessons.find(
    (lesson) => currentMinutes >= lesson.start && currentMinutes < lesson.end
  );
  if (activeLesson) {
    timeEl.textContent = `Сейчас идёт: ${activeLesson.name}`;
  } else if (currentMinutes < lessons[0].start) {
    timeEl.textContent = "Уроки ещё не начались";
  } else if (currentMinutes >= lessons[lessons.length - 1].end) {
    timeEl.textContent = "Уроки закончились";
  } else {
    timeEl.textContent = "Сейчас перемена";
  }
}
  updateCurrentLesson()
setInterval(updateCurrentLesson(), 60000);
