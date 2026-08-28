window.addEventListener('DOMContentLoaded', () => {
  // 백엔드 API 요청 (age 값을 받아옴)
  fetch('/getName')
    .then(response => response.json())
    .then(data => {
      const box = document.querySelector('.box');
      if (box) {
        box.textContent = `나이: ${data.age}`;
      }
    })
    .catch(error => {
      console.error('에러 발생:', error);
      const box = document.querySelector('.box');
      if (box) {
        box.textContent = '데이터를 가져오지 못했습니다.';
      }
    });
});
