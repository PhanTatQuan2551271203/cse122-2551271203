const digits = document.querySelector('#digits');
const timeText = document.querySelector('#time-text');
const greeting = document.querySelector('#greeting');

function twoDigits(number) {
  return String(number).padStart(2, '0');
}

// Mỗi chữ số và dấu hai chấm dùng một ảnh GIF trong thư mục images.
const images = Array.from({ length: 8 }, () => {
  const image = document.createElement('img');
  image.alt = '';
  digits.append(image);
  return image;
});

function updateClock() {
  const now = new Date();
  const hour = now.getHours();
  const time = [twoDigits(hour), twoDigits(now.getMinutes()), twoDigits(now.getSeconds())].join(':');
  [...time].forEach((character, index) => {
    const file = character === ':' ? 'haicham.gif' : '0' + character + '.gif';
    const source = 'images/' + file;
    if (images[index].getAttribute('src') !== source) images[index].src = source;
  });
  timeText.textContent = time;
  const message = hour < 12 ? 'Chào buổi sáng!' : hour < 18 ? 'Chào buổi chiều!' : 'Chào buổi tối!';
  if (greeting.textContent !== message) greeting.textContent = message;
}

updateClock();
setInterval(updateClock, 1000);
