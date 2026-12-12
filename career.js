const buttons = document.querySelectorAll('.explore-btn');

buttons.forEach(function (button) {
  button.addEventListener('click', function () {
    const details = button.nextElementSibling;
    const isOpen = button.getAttribute('aria-expanded') === 'true';

    if (isOpen) {
      details.hidden = true;
      button.textContent = 'Explore +';
      button.setAttribute('aria-expanded', 'false');
    } else {
      details.hidden = false;
      button.textContent = 'Close −';
      button.setAttribute('aria-expanded', 'true');
    }
  });
});
