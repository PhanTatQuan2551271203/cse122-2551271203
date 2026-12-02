const form = document.querySelector('form');
const status = document.querySelector('#form-status');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  status.textContent =
    'Thông tin đã hợp lệ. Biểu mẫu thực hành chỉ kiểm tra dữ liệu trên trình duyệt.';
});

form.addEventListener('input', () => {
  status.textContent = '';
});
form.addEventListener('reset', () => {
  status.textContent = '';
});
