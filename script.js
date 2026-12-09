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
      
      // Вызов функции подсветки на карте (добавишь, когда будет готова карта)
      console.log('Показать на карте:', locationId);
    });
  });
});
