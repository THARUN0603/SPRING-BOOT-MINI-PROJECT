/* ---------- FOOD MENU: change names and prices here only ---------- */
const photo = id => `https://images.unsplash.com/photo-${id}?w=600`;
const foods = [
  { id: 1, name: 'Margherita Pizza', category: 'Pizza', price: 199, description: 'Classic cheese pizza with fresh tomato sauce.', image: photo('1579751626657-72bc17010498') },
  { id: 2, name: 'Pepperoni Pizza', category: 'Pizza', price: 299, description: 'Loaded pepperoni with delicious mozzarella cheese.', image: 'images/menu-pizza.jpg' },
  { id: 3, name: 'Farmhouse Pizza', category: 'Pizza', price: 349, description: 'Fresh vegetables, cheese and tasty toppings.', image: photo('1513104890138-7c749659a591') },
  { id: 4, name: 'Cheese Burger', category: 'Burger', price: 149, description: 'Juicy burger with cheese, lettuce and special sauce.', image: 'images/menu-burger.jpg' },
  { id: 5, name: 'Chicken Burger', category: 'Burger', price: 199, description: 'Crispy chicken patty with fresh vegetables.', image: photo('1606755962773-d324e0a13086') },
  { id: 6, name: 'Double Burger', category: 'Burger', price: 249, description: 'Double patty burger with double cheese.', image: 'images/doubleburger.jpg', fallback: ['images/dubleburger.jpg', 'images/double-burger.jpeg', 'images/dubleburger.jpeg', 'images/double-burger.png'] },
  { id: 7, name: 'Veg Burger', category: 'Burger', price: 129, description: 'Crispy veg patty with fresh lettuce, tomato and creamy sauce.', image: 'images/vegburger.jpg' },
  { id: 8, name: 'Chocolate Thick Shake', category: 'Milkshake', price: 169, description: 'Thick chocolate shake blended with ice cream, whipped cream and chocolate drizzle.', image: photo('1553787499-6f9133860278') },
  { id: 9, name: 'Strawberry Milkshake', category: 'Milkshake', price: 139, description: 'Sweet strawberry milkshake made with fresh milk.', image: 'images/strawberryms.jpg'},
  { id: 10, name: 'Oreo Milkshake', category: 'Milkshake', price: 159, description: 'Creamy Oreo milkshake with crunchy cookies.', image: photo('1577805947697-89e18249d767') },
  { id: 11, name: 'Mango Milkshake', category: 'Milkshake', price: 149, description: 'Thick and creamy mango milkshake made with real mango pulp.', image: 'images/mangoms.jpg' },
  { id: 12, name: 'Fried Chicken', category: 'Chicken', price: 249, description: 'Crispy golden fried chicken with special seasoning.', image: photo('1626082927389-6cd097cdc6ec') },
  { id: 13, name: 'Chicken Wings', category: 'Chicken', price: 199, description: 'Spicy chicken wings with delicious sauce.', image: photo('1527477396000-e27163b481c2') },
  { id: 14, name: 'Chicken Nuggets', category: 'Chicken', price: 179, description: 'Crunchy chicken nuggets served with dip.', image: 'images/menu-nuggets.jpg' },
  { id: 15, name: 'Chicken Roll', category: 'Chicken', price: 179, description: 'Juicy spiced chicken wrapped in a soft roll with fresh veggies and sauce.', image: 'images/chickenroll.jpg' },
  { id: 16, name: 'Lemon Mojito', category: 'Mojito', price: 99, description: 'Fresh lemon, mint leaves and sparkling soda over ice.', image: 'images/lemonmojito.jpg' },
  { id: 17, name: 'Blue Berry Mojito', category: 'Mojito', price: 109, description: 'Cool and refreshing blueberry mojito with crushed ice.', image: 'images/blueberry.jpg' },
  { id: 18, name: 'Mint Mojito', category: 'Mojito', price: 99, description: 'Cool mint leaves, lime and soda served over crushed ice.', image: 'images/mint.jpg' },
  { id: 19, name: 'Strawberry Mojito', category: 'Mojito', price: 119, description: 'Sweet strawberry, fresh mint and sparkling soda with ice.', image: 'images/strawberry.jpg' },
  { id: 20, name: 'French Fries', category: 'Fries', price: 89, description: 'Golden, crispy fries with a sprinkle of sea salt.', image: 'images/frenchfries.jpg' },
];

/* ---------- COMBOS: change items and combo price here only ---------- */
/* items = food ids from the foods list above, price = combo price */
const combos = [
  { id: 'combo1', name: 'Burger Combo', items: [4, 13, 16], price: 299 },
  { id: 'combo2', name: 'Pizza Party', items: [2, 12, 9], price: 499 },
  { id: 'combo3', name: 'Snack Duo', items: [15, 13], price: 249 },
  { id: 'combo4', name: 'Veg Lover Combo', items: [7, 20, 16], price: 259 },
  { id: 'combo5', name: 'Double Shake Meal', items: [7, 13, 18], price: 279 },
  { id: 'combo6', name: 'Family Feast', items: [1, 10, 19], price: 449 },
  { id: 'combo7', name: 'Chicken Lover Combo', items: [5, 11, 13], price: 419 },
  { id: 'combo8', name: 'Sweet Sip Duo', items: [20, 8], price: 229 }
];
const findCombo = id => combos.find(c => c.id === id);
const comboSeparate = c => c.actual || c.items.reduce((sum, i) => sum + findFood(i).price, 0);

/* ---------- BANNER SLIDES ---------- */
/* Floating ingredients: [image, left %, top %, width px, rotate deg, delay] */
const slides = [
  {
    word: 'BURGER', id: 4, img: 'burger', bg: '#f5c542', ink: '#1c1208', ghost: 'rgba(255,255,255,.55)',
    btn: '#1c1208', btnInk: '#ffd45e', pill: 'rgba(0,0,0,.1)',
    badge: 'Ultimate Cheeseburger', title: 'Big Bite.<br>Bigger<br>Satisfaction.',
    text: 'A flame-grilled patty under melted cheddar, crisp lettuce, ripe tomato and our house sauce, stacked in a toasted sesame bun.',
    bits: [['tomato',21,17,82,0,0],['onion',28,82,68,-20,1],['onion',76,79,74,15,.5],['tomato',73,19,58,15,1.5],['cheese',89,39,64,0,1],['chili',61,12,66,-20,2]]
  },
  {
    word: 'CRUNCH', id: 14, img: 'nuggets', bg: '#f0a31c', ink: '#3b1a02', ghost: 'rgba(130,50,0,.2)',
    btn: '#3b1a02', btnInk: '#ffd77a', pill: 'rgba(0,0,0,.1)',
    badge: 'Crispy Chicken Nuggets', title: 'Crunch Worth<br>Craving.',
    text: 'Golden, juicy bites in a shatter-crisp coating, served piping hot with your favourite dips.',
    bits: [['nugget',7,20,86,-15,0],['nugget',85,73,80,25,1],['chili',26,83,84,0,2],['nugget',71,15,62,40,.5],['chili',87,32,66,140,.8],['nugget',29,81,54,10,1.2]]
  },
  {
    word: 'SHAKE', id: 8, img: 'choco-shake-cutout', bg: '#c98a4b', ink: '#2b1409', ghost: 'rgba(70,30,8,.30)',
    btn: '#2b1409', btnInk: '#ffd9a0', pill: 'rgba(43,20,9,.12)',
    badge: 'Chocolate Thick Shake', title: 'Pure Choco<br>Bliss.',
    text: 'Thick, creamy chocolate shake topped with whipped cream, chocolate chips and a rich fudge drizzle, served ice cold.',
    bits: [['ice',9,20,92,-15,0],['chip',82,20,50,20,1],['ice',68,80,84,25,.5],['chip',16,79,56,-30,1.4],['chip',90,46,42,40,.3],['ice',34,14,56,-10,2],['chip',56,88,46,15,1.1],['ice',92,86,54,-25,.7],['chip',37,70,40,25,1.7]]
  },
  {
    word: 'PIZZA', id: 2, img: 'pizza', imgClass: 'small', bg: '#d8391f', ink: '#fff1d9', ghost: 'rgba(80,10,0,.36)',
    btn: '#ffe08a', btnInk: '#6b1608', pill: 'rgba(255,255,255,.12)',
    badge: 'Wood-fired Pepperoni', title: 'A Slice Of<br>Happiness.',
    text: 'Hand-stretched base, bubbling mozzarella and crisp pepperoni, fresh from a roaring oven.',
    bits: [['pepperoni',11,18,76,0,0],['tomato',81,16,72,20,1],['cheese',24,84,80,-10,.6],['pepperoni',76,80,78,10,1.4],['onion',28,17,52,-20,2],['cheese',90,40,60,30,.3],['chili',60,88,80,20,1]]
  },
  {
    word: 'FRIES', id: 20, img: 'fries', bg: '#c71f2b', ink: '#fff1dc', ghost: 'rgba(70,0,10,.32)',
    btn: '#ffd35c', btnInk: '#5a0a12', pill: 'rgba(255,255,255,.12)',
    badge: 'Golden Loaded Fries', title: 'Stay Golden.<br>Stay Crispy.',
    text: 'Thick-cut potatoes fried twice for a fluffy centre and a shattering crust, finished with flakes of sea salt.',
    bits: [['fry',17,18,100,-30,0],['fry',74,23,104,50,1],['fry',70,77,96,-50,.5],['fry',27,82,98,30,1.5],['fry',57,13,76,20,2],['fry',89,42,70,-20,.2],['chili',23,85,76,40,1]]
  }
];

const $ = id => document.getElementById(id);
const src = name => name.includes('.') ? `images/${name}` : `images/${name}.webp`;
const hero = $('hero');
const playIcon = "<svg viewBox='0 0 16 16'><path d='M4 2l10 6-10 6z'/></svg>";
const pauseIcon = "<svg viewBox='0 0 16 16'><rect x='3' y='2' width='3.5' height='12' rx='1'/><rect x='9.5' y='2' width='3.5' height='12' rx='1'/></svg>";
const cart = {};
const findFood = id => foods.find(f => f.id === id);
const SLIDE_TIME = 5500;
let elapsed = 0, lastTime = performance.now(), away = false;
let current = 0, paused = false, category = 'All', priceFrame, addTimer, startX = null;

/* Load every image early so slides change smoothly */
slides.flatMap(s => [s.img, ...s.bits.map(b => b[0])]).forEach(n => { new Image().src = src(n); });

/* Thumbnails */
slides.forEach((s, n) => {
  const b = document.createElement('button');
  b.innerHTML = `<img src="${src(s.img)}" alt="">`;
  b.setAttribute('aria-label', s.badge);
  b.onclick = () => go(n, n > current ? 1 : -1);
  $('thumbs').appendChild(b);
});

/* Restart a CSS animation */
function restart(el, cls) {
  el.classList.remove(cls);
  void el.offsetWidth;
  el.classList.add(cls);
}

/* Fade out the old element and remove it */
function leave(el, ms) {
  if (!el) return;
  el.classList.add('out');
  setTimeout(() => el.remove(), ms);
}

function go(n, dir = 1) {
  current = (n + slides.length) % slides.length;
  const s = slides[current];
  const { price } = findFood(s.id);

  /* colours */
  const root = document.documentElement.style;
  const vars = { dir, bg: s.bg, ink: s.ink, ghost: s.ghost, btn: s.btn, btnink: s.btnInk, pill: s.pill };
  for (const key in vars) root.setProperty('--' + key, vars[key]);

  /* text */
  $('badge').textContent = s.badge;
  $('h1').innerHTML = s.title;
  $('desc').textContent = s.text;
  restart($('copy'), 'go');
  restart($('buy'), 'go');

  /* price count-up */
  cancelAnimationFrame(priceFrame);
  const start = performance.now();
  (function tick(now) {
    const k = Math.max(0, Math.min(1, (now - start) / 700));
    $('price').textContent = '₹' + Math.round(price * (1 - Math.pow(1 - k, 3)));
    if (k < 1) priceFrame = requestAnimationFrame(tick);
  })(start);

  /* big background word */
  $('ghost').innerHTML = [...s.word].map((c, i) => `<span style="animation-delay:${i * 60}ms">${c}</span>`).join('');

  /* main food image */
  leave($('par').querySelector('.fw:not(.out)'), 520);
  const food = document.createElement('div');
  food.className = 'fw';
  food.innerHTML = `<img src="${src(s.img)}" alt="${s.badge}"${s.photo || s.imgClass ? ' class="' + [s.photo && 'photo', s.photoClass, s.imgClass].filter(Boolean).join(' ') + '"' : ''}>`;
  $('par').appendChild(food);

  /* floating ingredients */
  leave($('bits').querySelector('.set:not(.out)'), 450);
  const set = document.createElement('div');
  set.className = 'set';
  set.innerHTML = s.bits.map(([name, x, y, w, r, d], i) =>
    `<div class="bit" style="left:${x}%;top:${y}%;width:${w}px;--n:${i};--r:${r}deg;--d:${d}"><img src="${src(name)}" alt=""></div>`
  ).join('');
  $('bits').appendChild(set);

  /* counter, thumbnails, progress bar */
  $('num').textContent = String(current + 1).padStart(2, '0');
  [...$('thumbs').children].forEach((b, i) => b.classList.toggle('on', i === current));
  elapsed = 0;
  $('prog').style.transform = 'scaleX(0)';
}
/* Autoplay timer (moves the progress line and changes the slide) */
function autoplay(now) {
  const dt = Math.min(now - lastTime, 100);
  lastTime = now;
  if (!paused && !away) {
    elapsed += dt;
    $('prog').style.transform = `scaleX(${Math.min(elapsed / SLIDE_TIME, 1)})`;
    if (elapsed >= SLIDE_TIME) go(current + 1, 1);
  }
  requestAnimationFrame(autoplay);
}
requestAnimationFrame(autoplay);

/* Buttons */
$('next').onclick = () => go(current + 1, 1);
$('prev').onclick = () => go(current - 1, -1);

$('pause').innerHTML = pauseIcon;
$('pause').onclick = () => {
  paused = !paused;
  hero.classList.toggle('paused', paused);
  $('pause').innerHTML = paused ? playIcon : pauseIcon;
  $('pause').setAttribute('aria-label', paused ? 'Play' : 'Pause');
};

/* ---------- SAVE / LOAD CART (the order page reads it from here) ---------- */
const CART_KEY = 'foodiehub_cart';

function saveCart() {
  const lines = Object.keys(cart).map(id => {
    const item = id.startsWith('combo') ? findCombo(id) : findFood(Number(id));
    return { id, name: item.name, price: item.price, qty: cart[id] };
  });
  try { localStorage.setItem(CART_KEY, JSON.stringify(lines)); } catch (e) {}
}

function loadCart() {
  try {
    JSON.parse(localStorage.getItem(CART_KEY) || '[]').forEach(l => {
      const item = String(l.id).startsWith('combo') ? findCombo(l.id) : findFood(Number(l.id));
      if (item && l.qty > 0) cart[l.id] = l.qty;
    });
  } catch (e) {}
}

/* ---------- CART (banner and menu share it) ---------- */
function updateCart() {
  let count = 0, total = 0, rows = '';
  for (const id in cart) {
    const food = id.startsWith('combo') ? findCombo(id) : findFood(Number(id));
    const qty = cart[id];
    count += qty;
    total += food.price * qty;
    rows += `<p>${food.name} x ${qty} = ₹${food.price * qty}</p>`;
  }
  $('cart-items').innerHTML = rows || '<p>Your cart is empty.</p>';
  $('cart-total').textContent = total;
  $('cc').textContent = count;
  saveCart();
}

function addToCart(id) {
  cart[id] = (cart[id] || 0) + 1;
  updateCart();
  restart($('cc'), 'bump');
}

$('add').onclick = () => {
  addToCart(slides[current].id);
  const sign = $('add').firstElementChild;
  sign.textContent = '✓';
  clearTimeout(addTimer);
  addTimer = setTimeout(() => sign.textContent = '+', 1100);
};

$('clear').onclick = () => {
  for (const id in cart) delete cart[id];
  updateCart();
};

/* ---------- MENU CARDS, SEARCH AND FILTERS ---------- */
function displayFoods() {
  const text = $('search').value.trim().toLowerCase();
  const list = foods.filter(f =>
    (category === 'All' || f.category === category) && f.name.toLowerCase().includes(text)
  );

  $('menu-grid').innerHTML = list.map(f => `
    <div class="food-card">
      <img src="${f.image}" data-id="${f.id}" alt="${f.name}" loading="lazy">
      <div class="food-info">
        <h3>${f.name}</h3>
        <p>${f.description}</p>
        <div class="price-row">
          <span class="card-price">₹${f.price}</span>
          <button class="add-btn" data-id="${f.id}">+ Add</button>
        </div>
      </div>
    </div>`).join('') || '<div class="no-results">No food items found!</div>';

  /* if an online photo does not load, show a text placeholder */
    $('menu-grid').querySelectorAll('img').forEach(img => {
    const tries = [...(findFood(Number(img.dataset.id)).fallback || [])];
    img.onerror = () => {
      if (tries.length) img.src = tries.shift();
      else {
        img.onerror = null;
        img.src = 'https://placehold.co/600x400/222222/ffffff?text=FoodieHub';
      }
    };
  });
}

function displayCombos() {
  $('combo-grid').innerHTML = combos.map(c => {
    const separate = comboSeparate(c);
    const items = c.items.map(findFood);
    return `
    <div class="combo-card">
      <span class="combo-save">Save ₹${separate - c.price}</span>
      <h3>${c.name}</h3>
      <div class="combo-imgs">${items.map(f => `<img src="${f.image}" alt="${f.name}" loading="lazy">`).join('')}</div>
      <ul class="combo-items">${items.map(f => `<li><span>${f.name}</span><span>₹${f.price}</span></li>`).join('')}</ul>
      <div class="combo-total">
        Separate price: <span class="old">₹${separate}</span><br>
        Difference: <span class="diff">₹${separate - c.price} less</span>
      </div>
      <div class="combo-price-row">
        <span class="combo-price">₹${c.price}</span>
        <button class="add-btn" data-combo="${c.id}">+ Add Combo</button>
      </div>
    </div>`;
  }).join('');
}

$('combo-grid').onclick = e => {
  const button = e.target.closest('[data-combo]');
  if (button) addToCart(button.dataset.combo);
};

$('menu-grid').onclick = e => {
  const button = e.target.closest('.add-btn');
  if (button) addToCart(Number(button.dataset.id));
};

$('filters').onclick = e => {
  const button = e.target.closest('button');
  if (!button) return;
  category = button.dataset.category;
  [...$('filters').children].forEach(b => b.classList.toggle('active', b === button));
  displayFoods();
};

$('search').oninput = displayFoods;

/* Swipe, keyboard, mouse movement */
hero.addEventListener('touchstart', e => startX = e.touches[0].clientX, { passive: true });
hero.addEventListener('touchend', e => {
  if (startX === null) return;
  const dx = e.changedTouches[0].clientX - startX;
  startX = null;
  if (Math.abs(dx) > 45) go(current + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
});

addEventListener('keydown', e => {
  if (e.target.matches('input') || scrollY > innerHeight / 2) return;
  if (e.key === 'ArrowRight') go(current + 1, 1);
  if (e.key === 'ArrowLeft') go(current - 1, -1);
});

hero.addEventListener('mousemove', e => {
  const x = (e.clientX / innerWidth - .5) * 2;
  const y = (e.clientY / innerHeight - .5) * 2;
  $('par').style.transform = `translate(calc(-50% + ${x * 16}px), calc(-50% + ${y * 12}px))`;
  $('bits').style.transform = `translate(${x * -22}px, ${y * -16}px)`;
});

/* Pause the banner while you are reading the menu */
addEventListener('scroll', () => { away = scrollY > innerHeight * .6; }, { passive: true });

go(0);
displayFoods();
displayCombos();
loadCart();
updateCart();

/* Coming back from the order page with the Back button: refresh the cart */
addEventListener('pageshow', e => { if (e.persisted) location.reload(); });

/* About Us numbers come from the menu data */
$('stat-dishes').textContent = foods.length;
$('stat-combos').textContent = combos.length;
$('stat-cats').textContent = new Set(foods.map(f => f.category)).size;
