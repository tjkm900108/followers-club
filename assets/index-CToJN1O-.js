(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=[{name:`Urban Fashion ZA`,category:`Business`,icon:`👗`,location:`South Africa`,followers:`2.4K`,description:`Fashion, clothing and lifestyle inspiration.`,featured:!0},{name:`SoundWave Music`,category:`Entertainment`,icon:`🎵`,location:`Johannesburg`,followers:`8.2K`,description:`Discover independent musicians and new sounds.`,featured:!0},{name:`Next Level Sports`,category:`Sports`,icon:`⚽`,location:`South Africa`,followers:`5.1K`,description:`Sports news, athletes and sporting inspiration.`,featured:!0},{name:`Creative Canvas`,category:`Arts`,icon:`🎨`,location:`Cape Town`,followers:`1.8K`,description:`Art, illustration, photography and design.`,featured:!0},{name:`Digital Creator`,category:`Content Creator`,icon:`📸`,location:`Pretoria`,followers:`3.6K`,description:`Digital content, videos and creative ideas.`},{name:`Smart Academy`,category:`Education`,icon:`📚`,location:`South Africa`,followers:`4.3K`,description:`Knowledge, tutorials and educational content.`},{name:`Tech Universe`,category:`Technology`,icon:`💻`,location:`Durban`,followers:`6.7K`,description:`Technology, gaming and digital innovation.`},{name:`Lifestyle Daily`,category:`Lifestyle`,icon:`🌍`,location:`South Africa`,followers:`9.1K`,description:`Travel, lifestyle and everyday inspiration.`}],t=[`All`,`Business`,`Entertainment`,`Sports`,`Arts`,`Content Creator`,`Education`,`Technology`,`Lifestyle`],n=`All`,r=document.querySelector(`#app`);r.innerHTML=`
<header class="header">
  <a href="#" class="logo">FOLLOWERS<span>CLUB.</span></a>
  <button class="join-btn" id="joinTop">Join Club +</button>
</header>

<main>
  <section class="hero">
    <div class="eyebrow">✦ THE COMMUNITY OF GROWTH</div>
    <h1>Grow your audience.<br><span>Find your people.</span></h1>
    <p>Discover real people, connect with creators and grow your community together.</p>

    <div class="search-wrap">
      <span>⌕</span>
      <input id="search" type="search" placeholder="Search creators, businesses, sports...">
    </div>

    <div class="hero-stats">
      <div><strong>REAL</strong><small>People</small></div>
      <div><strong>8</strong><small>Categories</small></div>
      <div><strong>ONE</strong><small>Community</small></div>
    </div>
  </section>

  <section class="featured">
    <div class="section-heading">
      <div>
        <span class="eyebrow">DISCOVER</span>
        <h2>Featured creators</h2>
      </div>
      <span class="scroll-hint">SWIPE →</span>
    </div>
    <div class="carousel" id="carousel"></div>
  </section>

  <section class="directory" id="directory">
    <div class="section-heading">
      <div>
        <span class="eyebrow">YOUR COMMUNITY</span>
        <h2>Explore profiles</h2>
      </div>
      <span class="profile-count" id="count">8 PROFILES</span>
    </div>

    <div class="filters" id="filters"></div>
    <div class="cards" id="cards"></div>
  </section>

  <section class="cta">
    <span class="eyebrow">YOUR JOURNEY STARTS HERE</span>
    <h2>Someone is waiting<br>to discover you.</h2>
    <p>Create your profile and become part of a growing community.</p>
    <button class="primary-btn" id="joinBottom">Create my profile →</button>
  </section>
</main>

<footer>
  <a href="#" class="logo">FOLLOWERS<span>CLUB.</span></a>
  <p>Real people. Real connections. Real growth.</p>
  <div class="footer-links">
    <a href="#directory">Discover</a>
    <a href="#directory">Community</a>
    <a href="mailto:hello@followersclub.co.za">Contact</a>
  </div>
  <small>© 2026 Followers Club. Built for community.</small>
<div class="founder-credit">
<h3>Founder & Creator</h3>
<p>Keitumetse Modisenyane</p>
<p>Born: 08 January 1990</p>
<p>Mokwallo, Vredefort 838, Mandela Section</p>
<p>Contact: 082 542 7103</p>
</div>
</footer>

<div class="modal-backdrop" id="modal">
  <div class="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
    <button class="close" id="closeModal" aria-label="Close">×</button>
    <div id="modalContent"></div>
  </div>
</div>
`;var i=document.querySelector(`#cards`),a=document.querySelector(`#carousel`),o=document.querySelector(`#filters`),s=document.querySelector(`#search`),c=document.querySelector(`#modal`),l=document.querySelector(`#modalContent`);function u(e,t){return`
    <article class="profile-card" data-index="${t}">
      <div class="card-top">
        <span class="avatar">${e.icon}</span>
        <span class="verified">✦ MEMBER</span>
      </div>
      <span class="category">${e.category}</span>
      <h3>${e.name}</h3>
      <p>${e.description}</p>
      <div class="card-meta">
        <span>📍 ${e.location}</span>
        <span>♡ ${e.followers}</span>
      </div>
      <button class="view-btn" data-index="${t}">View profile →</button>
    </article>
  `}function d(){let t=s.value.toLowerCase().trim(),r=e.map((e,t)=>({...e,index:t})).filter(e=>(n===`All`||e.category===n)&&[e.name,e.category,e.description,e.location].join(` `).toLowerCase().includes(t));i.innerHTML=r.length?r.map(e=>u(e,e.index)).join(``):`<p class="empty">No profiles found. Try another search.</p>`,document.querySelector(`#count`).textContent=`${r.length} PROFILES`}function f(e){l.innerHTML=`
    <div class="modal-avatar">${e.icon}</div>
    <span class="category">${e.category}</span>
    <h2 id="modalTitle">${e.name}</h2>
    <p>${e.description}</p>
    <div class="detail-box">
      <p>📍 ${e.location}</p>
      <p>♡ ${e.followers} community followers (demo data)</p>
    </div>
    <p class="notice">Explore this profile and choose whether to follow its linked social account.</p>
    <button class="primary-btn full" id="registerFromProfile">Create your own profile</button>
  `,c.classList.add(`open`),document.querySelector(`#registerFromProfile`).onclick=p}function p(){l.innerHTML=`
    <span class="eyebrow">JOIN THE COMMUNITY</span>
    <h2 id="modalTitle">Create your profile</h2>
    <p>Introduce yourself to the Followers Club community.</p>
    <form id="registerForm">
      <label>Full name or business name</label>
      <input name="name" required maxlength="70" placeholder="Your name">
      <label>Email address</label>
      <input name="email" type="email" required placeholder="you@example.com">
      <label>Membership type</label>
      <select name="role" required>
        <option value="">Choose your role</option>
        <option>Creator looking for followers</option>
        <option>Community supporter</option>
        <option>Business</option>
        <option>Artist or entertainer</option>
        <option>Sports personality</option>
      </select>
      <label>Category</label>
      <select name="category" required>
        ${t.filter(e=>e!==`All`).map(e=>`<option>${e}</option>`).join(``)}
      </select>
      <label>Social media username or profile link</label>
      <input name="social" required maxlength="200" placeholder="@yourusername or profile URL">
      <button class="primary-btn full" type="submit">Create demo profile →</button>
    </form>
    <p class="notice">Demo only: this prototype saves basic profile information on this device. Do not enter sensitive information. Secure account registration will be added with a backend.</p>
  `,document.querySelector(`#registerForm`).onsubmit=e=>{e.preventDefault();let t=Object.fromEntries(new FormData(e.target)),n=JSON.parse(localStorage.getItem(`fc-profiles`)||`[]`);n.push({...t,createdAt:new Date().toISOString()}),localStorage.setItem(`fc-profiles`,JSON.stringify(n)),l.innerHTML=`
      <div class="success-icon">✓</div>
      <h2 id="modalTitle">Welcome to the club!</h2>
      <p>Your demo profile has been saved on this device.</p>
      <button class="primary-btn full" id="done">Done</button>
    `,document.querySelector(`#done`).onclick=m}}function m(){c.classList.remove(`open`)}o.innerHTML=t.map(e=>`<button class="filter ${e===`All`?`active`:``}" data-category="${e}">${e}</button>`).join(``),a.innerHTML=e.filter(e=>e.featured).map(t=>`
  <article class="feature-card" data-index="${e.indexOf(t)}">
    <span class="feature-icon">${t.icon}</span>
    <div><strong>${t.name}</strong><small>${t.category} · ${t.location}</small></div>
    <span>↗</span>
  </article>
`).join(``),o.onclick=e=>{let t=e.target.closest(`[data-category]`);t&&(n=t.dataset.category,o.querySelectorAll(`.filter`).forEach(e=>e.classList.toggle(`active`,e===t)),d())},s.oninput=d,i.onclick=t=>{let n=t.target.closest(`[data-index]`);n&&f(e[Number(n.dataset.index)])},a.onclick=t=>{let n=t.target.closest(`[data-index]`);n&&f(e[Number(n.dataset.index)])},document.querySelector(`#joinTop`).onclick=p,document.querySelector(`#joinBottom`).onclick=p,document.querySelector(`#closeModal`).onclick=m,c.onclick=e=>{e.target===c&&m()},document.addEventListener(`keydown`,e=>{e.key===`Escape`&&m()}),d();var h=`/followers-club/donations.jpeg`,g=[`Your support helps us build a stronger community.`,`Every contribution helps Followers Club grow.`,`Thank you for supporting independent web development.`,`Together we can build something meaningful.`],_=document.querySelector(`footer`);if(_){let e=document.createElement(`button`);e.className=`primary-btn donation-button`,e.textContent=`♡ Support Followers Club`,_.appendChild(e);let t=document.createElement(`div`);t.className=`donation-backdrop`,t.innerHTML=`
    <section class="donation-panel" role="dialog" aria-modal="true">
      <button class="donation-close" aria-label="Close">×</button>

      <span class="eyebrow">COMMUNITY SUPPORT</span>

      <h2>Support our journey</h2>

      <p>Your contribution helps us improve Followers Club.</p>

      <div class="donation-message"></div>

      <img class="donation-image" src="${h}"
        alt="Donation QR code">

      <p>Scan the QR code using your banking app.</p>

      <button class="primary-btn full refresh-message">
        Suggest another message
      </button>

      <p class="notice">
        Donations are voluntary. Please verify payment details
        before making a payment.
      </p>
    </section>
  `,document.body.appendChild(t);let n=t.querySelector(`.donation-message`);function r(){n.textContent=g[Math.floor(Math.random()*g.length)]}e.onclick=()=>{r(),t.classList.add(`open`)},t.querySelector(`.donation-close`).onclick=()=>{t.classList.remove(`open`)},t.querySelector(`.refresh-message`).onclick=r,t.onclick=e=>{e.target===t&&t.classList.remove(`open`)},document.addEventListener(`keydown`,e=>{e.key===`Escape`&&t.classList.remove(`open`)})}