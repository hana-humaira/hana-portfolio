const popup = document.getElementById('career-popup');
const popupNum = document.getElementById('popup-num');
const popupTitle = document.getElementById('popup-title');
const popupBody = document.getElementById('popup-body');
const closeBtn = document.querySelector('.popup-close');

// Open popup when Explore is clicked
document.querySelectorAll('.explore-btn').forEach(function (button) {
  button.addEventListener('click', function () {
    const card = button.closest('.card');
    popupNum.textContent = card.querySelector('.num').textContent;
    popupTitle.textContent = card.querySelector('h2').textContent;
    popupBody.innerHTML = card.querySelector('.details').innerHTML;
    popup.showModal();
  });
});

// Close with the × button
closeBtn.addEventListener('click', function () {
  popup.close();
});

// Close when clicking outside the popup
popup.addEventListener('click', function (event) {
  if (event.target === popup) {
    popup.close();
  }
});
