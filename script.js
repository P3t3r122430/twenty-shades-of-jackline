const message = `Jackline,

Today is a celebration of twenty incredible years of growth, laughter, courage, dreams, and unforgettable moments.

You have a rare ability to bring energy wherever you go, turn ordinary moments into lasting memories, and leave people smiling long after you've left the room.

Your humor, determination, kindness, and authenticity make you someone people naturally gravitate toward.

As you step into this new decade of life, remember that the future belongs to those who dare to dream bigger than yesterday.

Keep believing.

Keep growing.

Keep exploring.

Keep becoming everything you are capable of becoming.

The best chapters of your story are still waiting to be written.

Happy 20th Birthday, Jackline.`;

const reasons = [
['Your Smile',''],
['Your Laugh',''],
['Your Personality',''],
['Your Kind Heart',''],
['Your Beautiful Soul',''],
['Your Little Habits',''],
['Your Sense of Humor',''],
['Your Strength',''],
['Your Confidence',''],
['Your Energy',''],
['Your Honesty',''],
['Your Dreams',''],
['Your Voice',''],
['Your Thoughts',''],
['Your Patience',''],
['Your Effort',''],
['Your Passion',''],
['Your Growth.',''],
['Your Heart',''],
['Simply You,Because the best thing about you is that there is only one Jackline.','']
];

const typeTarget = document.querySelector('#typewriter');
let typingTimer;

function typeMessage() {
  clearTimeout(typingTimer);
  typeTarget.textContent = '';

  let i = 0;

  (function write() {
    typeTarget.textContent = message.slice(0, i++);
    if (i <= message.length) {
      typingTimer = setTimeout(write, 17);
    }
  })();
}

typeMessage();

document
  .querySelector('#replay-message')
  .addEventListener('click', typeMessage);

document.querySelector('#reasons-grid').innerHTML =
  reasons
    .map(
      (r, i) => `
      <article class="reason-card">
        <span>${String(i + 1).padStart(2, '0')}</span>
        <h3>${r[0]}</h3>
      </article>
    `
    )
    .join('');

const gallery = document.querySelector('#gallery');

gallery.innerHTML = Array.from(
  { length: 13 },
  (_, i) => `
    <figure>
      <img
        src="assets/images/photo${i + 1}.jpg"
        alt="Jackline Memory ${i + 1}"
        loading="lazy"
        decoding="async"
      />
      <figcaption>
        Celebrating Jackline · ${String(i + 1).padStart(2, '0')}
      </figcaption>
    </figure>
  `
).join('');

const lightbox = document.querySelector('#lightbox');
const lightboxImg = lightbox.querySelector('img');
const caption = document.querySelector('#lightbox-caption');

gallery.addEventListener('click', e => {
  if (e.target.tagName !== 'IMG') return;

  lightboxImg.src = e.target.src;
  caption.textContent = e.target.alt;

  lightbox.showModal();
});

document
  .querySelector('.close-lightbox')
  .addEventListener('click', () => lightbox.close());

lightbox.addEventListener('click', e => {
  if (e.target === lightbox) {
    lightbox.close();
  }
});

const canvas = document.querySelector('#confetti');
const ctx = canvas.getContext('2d');

let pieces = [];

function resize() {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
}

addEventListener('resize', resize);

resize();

function celebrate() {
  pieces = Array.from({ length: 180 }, () => ({
    x: innerWidth / 2,
    y: innerHeight / 2,
    r: 4 + Math.random() * 5,
    dx: (Math.random() - 0.5) * 15,
    dy: -4 - Math.random() * 12,
    color: [
      '#ff5b7f',
      '#ffd36e',
      '#b7a0ff',
      '#8edac5',
      '#ffffff'
    ][Math.floor(Math.random() * 5)],
    life: 90 + Math.random() * 45,
    tilt: Math.random() * 6
  }));

  requestAnimationFrame(draw);
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  pieces.forEach(p => {
    p.x += p.dx;
    p.y += p.dy;
    p.dy += 0.16;
    p.tilt += 0.13;
    p.life--;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.tilt);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * 0.65);
    ctx.restore();
  });

  pieces = pieces.filter(
    p => p.life > 0 && p.y < canvas.height + 30
  );

  if (pieces.length) {
    requestAnimationFrame(draw);
  }
}

document
  .querySelector('#celebrate')
  .addEventListener('click', e => {
    celebrate();
    e.currentTarget.innerHTML =
      'Your next chapter begins <span>♥</span>';
  });

function hearts() {
  const rain = document.querySelector('#heart-rain');

  for (let i = 0; i < 36; i++) {
    const heart = document.createElement('span');

    heart.className = 'heart-particle';
    heart.textContent = '♥';

    heart.style.left = `${Math.random() * 100}vw`;
    heart.style.bottom = `${-5 - Math.random() * 15}vh`;
    heart.style.fontSize = `${14 + Math.random() * 24}px`;

    heart.style.setProperty(
      '--x',
      `${(Math.random() - 0.5) * 180}px`
    );

    rain.appendChild(heart);

    setTimeout(() => heart.remove(), 3100);
  }
}

document
  .querySelector('#gift-button')
  .addEventListener('click', e => {
    celebrate();
    hearts();

    document.querySelector('#gift-message').hidden = false;

    e.currentTarget.hidden = true;

    const song = document.querySelector('#birthday-song');

    song.play().catch(() => {});
  });