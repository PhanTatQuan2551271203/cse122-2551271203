const form = document.querySelector('#date-form');
const dayInput = document.querySelector('#input-day');
const monthInput = document.querySelector('#input-month');
const yearInput = document.querySelector('#input-year');
const error = document.querySelector('#error');
const weekdays = ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'];

function showCalendar(date) {
  document.querySelector('#year').textContent = date.getFullYear();
  document.querySelector('#month').textContent = 'Tháng ' + (date.getMonth() + 1);
  document.querySelector('#day').textContent = date.getDate();
  document.querySelector('#weekday').textContent = weekdays[date.getDay()];
  const hour = new Date().getHours();
  document.querySelector('#greeting').textContent = hour < 12 ? 'Chào buổi sáng!' : hour < 18 ? 'Chào buổi chiều!' : 'Chào buổi tối!';
}

const today = new Date();
dayInput.value = today.getDate();
monthInput.value = today.getMonth() + 1;
yearInput.value = today.getFullYear();
showCalendar(today);

form.addEventListener('submit', event => {
  event.preventDefault();
  const day = Number(dayInput.value);
  const month = Number(monthInput.value);
  const year = Number(yearInput.value);
  const date = new Date(0);
  date.setHours(12, 0, 0, 0);
  date.setFullYear(year, month - 1, day);
  if (!Number.isInteger(day) || !Number.isInteger(month) || !Number.isInteger(year) || year < 1 || year > 9999 || date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
    error.textContent = 'Ngày tháng năm không hợp lệ. Vui lòng nhập lại.';
    return;
  }
  error.textContent = '';
  showCalendar(date);
});
