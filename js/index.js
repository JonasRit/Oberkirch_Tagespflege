const toggleButton = document.getElementById('toggle-button');
const dropdownMenu = document.getElementById('dropdown-menu');

toggleButton.addEventListener('click', () => {
  const isOpen = !dropdownMenu.classList.contains('hidden');

  if (isOpen) {
    dropdownMenu.classList.add('hidden');
    dropdownMenu.classList.remove('flex');
  } else {
    dropdownMenu.classList.remove('hidden');
    dropdownMenu.classList.add('flex');
  }
});

const track = document.getElementById('slider-track');
const total = 3;
let current = 0;
let timer;
let animating = false;

function startTimer() {
  clearInterval(timer);
  timer = setInterval(() => goTo(1), 4000);
}

function goTo(direction) {
  if (animating) return;
  animating = true;

  if (direction === 1) {
    track.style.transition = 'none';
    track.style.transform = 'translateX(0%)';

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        track.style.transition = 'transform 500ms ease-in-out';
        track.style.transform = 'translateX(-100%)';

        track.addEventListener('transitionend', () => {
          track.style.transition = 'none';
          track.style.transform = 'translateX(0%)';
          track.appendChild(track.firstElementChild);
          animating = false;
        }, { once: true });
      });
    });

  } else {
    track.insertBefore(track.lastElementChild, track.firstElementChild);
    track.style.transition = 'none';
    track.style.transform = 'translateX(-100%)';

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        track.style.transition = 'transform 500ms ease-in-out';
        track.style.transform = 'translateX(0%)';

        track.addEventListener('transitionend', () => {
          animating = false;
        }, { once: true });
      });
    });
  }

  current = (current + direction + total) % total;
  updateDots();
  startTimer();
}

function updateDots() {
  document.querySelectorAll('.dot').forEach((dot, i) => {
    dot.classList.toggle('opacity-100', i === current);
    dot.classList.toggle('opacity-50', i !== current);
  });
}

document.getElementById('prev').addEventListener('click', () => goTo(-1));
document.getElementById('next').addEventListener('click', () => goTo(1));
document.querySelectorAll('.dot').forEach((dot, i) =>
  dot.addEventListener('click', () => {
    const diff = ((i - current) + total) % total;
    goTo(diff <= total / 2 ? 1 : -1);
  })
);

startTimer();
updateDots();