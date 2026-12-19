'use strict';

(() => {
  const form = document.querySelector('#register-form');
  const result = document.querySelector('#form-result');
  const fields = {
    fullname: document.querySelector('#fullname'),
    email: document.querySelector('#email'),
    password: document.querySelector('#password'),
    confirmPassword: document.querySelector('#confirm-password')
  };
  const touched = new Set();

  // Biểu thức kiểm tra địa chỉ có tên hộp thư, @ và tên miền có phần mở rộng.
  const emailPattern = /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/;

  function getError(name) {
    const value = fields[name].value;
    switch (name) {
      case 'fullname':
        return value.trim() ? '' : 'Vui lòng nhập họ và tên.';
      case 'email':
        if (!value.trim()) return 'Vui lòng nhập email.';
        return emailPattern.test(value.trim()) ? '' : 'Email không hợp lệ (ví dụ: an@example.com).';
      case 'password':
        if (!value) return 'Vui lòng nhập mật khẩu.';
        return value.length >= 6 ? '' : 'Mật khẩu phải có ít nhất 6 ký tự.';
      case 'confirmPassword':
        if (!value) return 'Vui lòng xác nhận mật khẩu.';
        return value === fields.password.value ? '' : 'Xác nhận mật khẩu không khớp.';
      default:
        return '';
    }
  }

  function validateField(name) {
    const field = fields[name];
    const message = document.querySelector(`#${field.id}-message`);
    const error = getError(name);
    const valid = error === '';
    field.classList.toggle('is-valid', valid);
    field.classList.toggle('is-invalid', !valid);
    field.setAttribute('aria-invalid', String(!valid));
    message.classList.toggle('is-valid', valid);
    message.classList.toggle('is-invalid', !valid);
    message.textContent = valid ? '✓ Hợp lệ' : `✗ ${error}`;
    return valid;
  }

  function hideResult() {
    result.hidden = true;
    result.textContent = '';
  }

  for (const [name, field] of Object.entries(fields)) {
    field.addEventListener('blur', () => {
      touched.add(name);
      validateField(name);
    });
    field.addEventListener('input', () => {
      hideResult();
      if (touched.has(name)) validateField(name);
      // Sửa mật khẩu gốc phải kiểm tra lại ô xác nhận đã được tương tác.
      if (name === 'password' && touched.has('confirmPassword')) validateField('confirmPassword');
    });
  }

  form.addEventListener('submit', event => {
    // Bài tập chạy phía trình duyệt: không gửi thông tin và mật khẩu ra ngoài.
    event.preventDefault();
    hideResult();
    let firstInvalid = null;
    for (const name of Object.keys(fields)) {
      touched.add(name);
      if (!validateField(name) && !firstInvalid) firstInvalid = fields[name];
    }
    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }
    result.textContent = `✓ Dữ liệu đăng ký của ${fields.fullname.value.trim()} hợp lệ. Kiểm tra biểu mẫu thành công!`;
    result.hidden = false;
    result.focus();
  });
})();
