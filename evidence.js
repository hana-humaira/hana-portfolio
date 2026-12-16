const popup = document.getElementById('evidence-popup');
const popupTitle = document.getElementById('popup-title');
const slides = document.getElementById('slides');
const counter = document.getElementById('counter');
const prevBtn = document.querySelector('.arrow.prev');
const nextBtn = document.querySelector('.arrow.next');
const closeBtn = document.querySelector('.popup-close');

let total = 0;

// Card thumbnails: show the first image of each card
document.querySelectorAll('.ecard').forEach(function (card) {
  const first = card.dataset.img.split(',')[0].trim();
  const thumb = card.querySelector('.thumb');
  const img = document.createElement('img');
  img.src = first;
  img.alt = '';
  img.addEventListener('error', function () {
    thumb.textContent = card.dataset.title;
  });
  thumb.appendChild(img);

  // Open popup on click
  card.addEventListener('click', function () {
    openPopup(card);
  });
});

function openPopup(card) {
  popupTitle.textContent = card.dataset.title;
  slides.innerHTML = '';

  const files = card.dataset.img.split(',');
  total = files.length;

  files.forEach(function (file, i) {
    const slide = document.createElement('div');
    slide.className = 'slide';
    const img = document.createElement('img');
    img.src = file.trim();
    img.alt = card.dataset.title + ' ' + (i + 1);
    img.addEventListener('error', function () {
      slide.innerHTML = '<div class="missing">Image coming soon</div>';
    });
    slide.appendChild(img);
    slides.appendChild(slide);
  });

  // Only show arrows and counter when there is more than one image
  prevBtn.hidden = total < 2;
  nextBtn.hidden = total < 2;
  counter.hidden = total < 2;

  popup.showModal();
  slides.scrollLeft = 0;
  updateCounter();
}

function currentIndex() {
  return Math.round(slides.scrollLeft / slides.clientWidth);
}

function updateCounter() {
  counter.textContent = (currentIndex() + 1) + ' / ' + total;
}

function goTo(index) {
  if (index < 0) index = 0;
  if (index > total - 1) index = total - 1;
  slides.scrollTo({ left: index * slides.clientWidth, behavior: 'smooth' });
}

// Arrows
prevBtn.addEventListener('click', function () { goTo(currentIndex() - 1); });
nextBtn.addEventListener('click', function () { goTo(currentIndex() + 1); });

// Keyboard arrows
popup.addEventListener('keydown', function (e) {
  if (e.key === 'ArrowLeft') goTo(currentIndex() - 1);
  if (e.key === 'ArrowRight') goTo(currentIndex() + 1);
});

// Update counter while swiping
slides.addEventListener('scroll', function () {
  window.requestAnimationFrame(updateCounter);
});

// Close
closeBtn.addEventListener('click', function () { popup.close(); });
popup.addEventListener('click', function (e) {
  if (e.target === popup) popup.close();
});
