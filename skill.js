const popup = document.getElementById('evidence-popup');
const popupSkill = document.getElementById('popup-skill');
const popupTitle = document.getElementById('popup-title');
const popupImages = document.getElementById('popup-images');
const popupMissing = document.getElementById('popup-missing');
const closeBtn = document.querySelector('.popup-close');

document.querySelectorAll('.view-btn').forEach(function (button) {
  button.addEventListener('click', function () {
    popupSkill.textContent = 'Evidence · ' + button.dataset.skill;
    popupTitle.textContent = button.dataset.title;

    popupImages.innerHTML = '';
    popupMissing.hidden = true;

    const files = button.dataset.img.split(',');
    let failed = 0;

    files.forEach(function (file, i) {
      const img = document.createElement('img');
      img.src = file.trim();
      img.alt = button.dataset.title + (files.length > 1 ? ' (' + (i + 1) + ')' : '');
      img.addEventListener('error', function () {
        img.remove();
        failed++;
        if (failed === files.length) popupMissing.hidden = false;
      });
      popupImages.appendChild(img);
    });

    popup.showModal();
  });
});

closeBtn.addEventListener('click', function () {
  popup.close();
});

popup.addEventListener('click', function (event) {
  if (event.target === popup) popup.close();
});
