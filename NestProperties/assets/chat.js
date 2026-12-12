/* Nest Properties helper chat. Runs fully in the page: no AI service, no cost per question.
   Answers come only from what Nest's own website says. */
(function () {
  if (window.__nestChat) return; window.__nestChat = true;
  var me = document.currentScript && document.currentScript.src;
  var BASE = me ? me.replace(/assets\/chat\.js.*$/, '') : '/sgc-client-demos/NestProperties/';
  var PHONE = '803.708.0061', TEL = 'tel:+18037080061', EMAIL = 'joanne@nestpropertiesrealestate.com';
  var RENTALS = 'https://nestproperties1.managebuilding.com/Resident/public/home';
  var APPLY = 'https://nestproperties1.managebuilding.com/Resident/rental-application/new';
  var L = {
    contact: { t: 'Contact the Nest team', u: BASE + 'contact/' },
    call: { t: 'Call ' + PHONE, u: TEL },
    rentals: { t: 'See available rentals', u: RENTALS, x: 1 },
    apply: { t: 'Apply online', u: APPLY, x: 1 },
    portal: { t: 'Open the resident portal', u: RENTALS, x: 1 },
    pm: { t: 'Property management', u: BASE + 'property-management/' },
    cash: { t: 'Get my cash offer', u: BASE + 'cash-offer/' },
    buy: { t: 'Start your home search', u: BASE + 'buy-a-home/' },
    purpose: { t: 'Our purpose', u: BASE + 'our-purpose/' }
  };

  var KB = [
    { k: ['cost', 'fee', 'fees', 'price', 'pricing', 'charge', 'how much', 'percent', 'rate'], a: 'Property management pricing depends on the property and what you need. Nest starts with a free conversation, then gives you a clear quote so there are no surprises.', l: ['contact', 'call'] },
    { k: ['screen', 'screening', 'background', 'credit check', 'income', 'vet'], a: 'Every applicant goes through Nest’s rental application, with background, credit and income checks before anyone is recommended.', l: ['pm'] },
    { k: ['late', 'collect', 'collection', 'pays late', 'unpaid'], a: 'Nest collects rent on time for owners and follows up on late rent, so you are not chasing it yourself.', l: ['pm'] },
    { k: ['repair', 'repairs', 'maintenance', 'broken', 'fix', 'leak', 'ac ', 'air conditioning', 'heat', 'plumbing', 'work order'], a: 'Nest has a service team that answers the phone and gets things fixed. Current residents can use the resident portal, and for anything urgent please call ' + PHONE + '.', l: ['portal', 'call'] },
    { k: ['apply', 'application', 'applying'], a: 'You can apply online for a Nest rental. Every application is reviewed so the right people get the keys.', l: ['apply', 'rentals'] },
    { k: ['available', 'listing', 'listings', 'for rent', 'vacancy', 'vacant', 'houses to rent', 'homes to rent', 'rent a home', 'looking to rent'], a: 'Current homes for rent are on Nest’s rentals page, and you can apply online from there.', l: ['rentals', 'apply'] },
    { k: ['portal', 'pay rent', 'resident', 'tenant login', 'log in', 'login'], a: 'Current residents can use the Nest resident portal. If you need help with it, call ' + PHONE + '.', l: ['portal', 'call'] },
    { k: ['sell', 'selling', 'cash', 'offer', 'as is', 'as-is', 'inherited', 'buy my house', 'we buy'], a: 'Nest buys homes in any condition and makes a cash offer on your home as is, with no repairs, cleaning or staging first. You hear back within 24 hours, and requesting an offer is not a commitment.', l: ['cash', 'call'] },
    { k: ['commit', 'obligation', 'have to say yes'], a: 'No. Requesting a cash offer is simply the first step. You decide what happens next.', l: ['cash'] },
    { k: ['how fast', 'how quickly', 'how long', 'hear back', 'respond', 'response', '24'], a: 'The Nest team aims to be in touch within 24 hours of your request.', l: ['contact', 'call'] },
    { k: ['buy a home', 'buying', 'first time', 'first-time', 'mortgage', 'loan', 'inspection', 'closing', 'purchase'], a: 'Nest helps buyers from the loan process through inspections to closing, with no jargon and no pressure. First time buyers are welcome.', l: ['buy', 'call'] },
    { k: ['area', 'areas', 'where', 'location', 'columbia', 'midlands', 'serve', 'located'], a: 'Nest Properties works in Columbia, SC and the Midlands.', l: ['contact'] },
    { k: ['experience', 'licensed', 'license', 'how long have', 'years'], a: 'Nest has more than 20 years of Columbia real estate experience, with a licensed property manager on staff and a local service team.', l: ['pm'] },
    { k: ['turnover', 'move out', 'move-out', 'renewal', 'renew', 'lease'], a: 'For owners, Nest handles smooth turnovers, from keys to condition checks, plus clean paperwork and lease renewals on time.', l: ['pm'] },
    { k: ['update', 'report', 'statement', 'how is my property'], a: 'Owners get clear updates so they always know how their property is doing.', l: ['pm'] },
    { k: ['give back', 'giving', 'charity', 'donate', 'purpose', 'club 180', 'sadie'], a: 'Nest donates a portion of every sale to local outreaches, including Club 180 Kids and Sadie’s Hope.', l: ['purpose'] },
    { k: ['phone', 'call', 'email', 'contact', 'talk', 'person', 'human', 'agent', 'joanne', 'reach'], a: 'You can call Nest at ' + PHONE + ' or email ' + EMAIL + '. A real local team answers, not a call center.', l: ['call', 'contact'] },
    { k: ['manage', 'management', 'property manager', 'landlord', 'my rental', 'owner', 'investor'], a: 'Nest’s licensed property manager and service team handle tenant calls, screening, rent collection, repairs and turnovers, so your rental feels like an investment again.', l: ['pm', 'contact'] }
  ];

  var ROLES = [
    { t: 'I own a rental property', a: 'Great. Nest handles screening, rent collection, repairs, turnovers and renewals for owners in Columbia and the Midlands, with a licensed property manager on staff. What would you like to know?', q: ['What does management cost?', 'How do you screen tenants?', 'What if rent is late?'] },
    { t: 'I want to rent a home', a: 'You can see Nest’s available homes for rent and apply online. What can I help with?', q: ['See available rentals', 'How do I apply?', 'How do you screen applicants?'] },
    { t: 'I’m a current resident', a: 'Welcome back. For maintenance or account help, use the resident portal or call ' + PHONE + ' for anything urgent.', q: ['I need a repair', 'Open the resident portal', 'Talk to someone'] },
    { t: 'I want to sell my house', a: 'Nest makes cash offers on homes as is, with no repairs needed, and gets back to you within 24 hours. What would you like to know?', q: ['What does as is mean?', 'Is it a commitment?', 'Get my cash offer'] },
    { t: 'I want to buy a home', a: 'Nest walks buyers through the loan process, home search, offer, inspections and closing. First time buyers are welcome.', q: ['Start your home search', 'Talk to someone'] }
  ];

  var css = '.nc-btn{position:fixed;right:18px;bottom:22px;z-index:2147483000;width:60px;height:60px;border-radius:50%;border:0;background:#B84B22;color:#fff;box-shadow:0 12px 30px -8px rgba(30,42,34,.6);cursor:pointer;display:flex;align-items:center;justify-content:center;transition:transform .2s}' +
    '.nc-btn:hover{transform:scale(1.06)}.nc-btn svg{width:28px;height:28px}' +
    '.nc-dot{position:absolute;top:4px;right:4px;width:12px;height:12px;border-radius:50%;background:#E9C46A;border:2px solid #B84B22}' +
    '.nc-tip{position:fixed;right:88px;bottom:34px;z-index:2147483000;background:#fff;color:#1e2a22;font:600 14px/1.3 system-ui,-apple-system,sans-serif;padding:10px 14px;border-radius:14px;box-shadow:0 10px 30px -10px rgba(0,0,0,.35);max-width:210px}' +
    '.nc-box{position:fixed;right:18px;bottom:94px;z-index:2147483001;width:min(370px,calc(100vw - 24px));height:min(560px,calc(100vh - 130px));background:#F9F4EC;border-radius:22px;box-shadow:0 30px 70px -20px rgba(30,42,34,.55),0 0 0 1px rgba(30,42,34,.08);display:none;flex-direction:column;overflow:hidden;font:15px/1.45 system-ui,-apple-system,sans-serif;color:#1e2a22}' +
    '.nc-box.open{display:flex}' +
    '.nc-head{background:#24402F;color:#fff;padding:14px 16px;display:flex;align-items:center;gap:10px}' +
    '.nc-head b{display:block;font-size:15px}.nc-head span{font-size:12px;opacity:.8}' +
    '.nc-x{margin-left:auto;background:none;border:0;color:#fff;font-size:24px;line-height:1;cursor:pointer;padding:4px 6px}' +
    '.nc-log{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px}' +
    '.nc-m{max-width:86%;padding:10px 13px;border-radius:16px;white-space:pre-wrap}' +
    '.nc-b{background:#fff;border:1px solid rgba(30,42,34,.08);border-bottom-left-radius:5px;align-self:flex-start}' +
    '.nc-u{background:#B84B22;color:#fff;border-bottom-right-radius:5px;align-self:flex-end}' +
    '.nc-opts{display:flex;flex-wrap:wrap;gap:7px;align-self:flex-start}' +
    '.nc-opts button,.nc-opts a{font:600 13px/1.2 system-ui,-apple-system,sans-serif;padding:8px 12px;border-radius:999px;border:1.5px solid #24402F;background:#fff;color:#24402F;cursor:pointer;text-decoration:none}' +
    '.nc-opts a{background:#24402F;color:#fff}' +
    '.nc-in{display:flex;gap:8px;padding:10px;border-top:1px solid rgba(30,42,34,.1);background:#fff}' +
    '.nc-in input{flex:1;border:1px solid rgba(30,42,34,.2);border-radius:999px;padding:10px 14px;font:16px system-ui,-apple-system,sans-serif;outline:none}' +
    '.nc-in button{border:0;background:#B84B22;color:#fff;border-radius:999px;padding:0 16px;font:700 14px system-ui,-apple-system,sans-serif;cursor:pointer}' +
    '@media (max-width:640px){.nc-btn{bottom:92px}.nc-tip{bottom:104px}.nc-box{bottom:162px;height:min(520px,calc(100vh - 190px))}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var btn = document.createElement('button');
  btn.className = 'nc-btn'; btn.setAttribute('aria-label', 'Chat with Nest Properties');
  btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg><span class="nc-dot"></span>';
  var tip = document.createElement('div'); tip.className = 'nc-tip'; tip.textContent = 'Questions? Ask Nest here.';
  var box = document.createElement('div'); box.className = 'nc-box'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Nest Properties chat');
  box.innerHTML = '<div class="nc-head"><div><b>Nest Properties</b><span>Usually replies instantly</span></div><button class="nc-x" aria-label="Close chat">×</button></div><div class="nc-log" aria-live="polite"></div><form class="nc-in"><input type="text" placeholder="Type your question" aria-label="Type your question" maxlength="200"><button type="submit">Send</button></form>';
  document.body.appendChild(btn); document.body.appendChild(tip); document.body.appendChild(box);
  var log = box.querySelector('.nc-log'), form = box.querySelector('form'), input = form.querySelector('input');
  setTimeout(function () { tip.style.display = 'none'; }, 7000);

  function scroll() { log.scrollTop = log.scrollHeight; }
  function say(text, who) { var d = document.createElement('div'); d.className = 'nc-m ' + (who === 'u' ? 'nc-u' : 'nc-b'); d.textContent = text; log.appendChild(d); scroll(); }
  function options(qs, links) {
    var w = document.createElement('div'); w.className = 'nc-opts';
    (links || []).forEach(function (k) { var x = L[k]; if (!x) return; var a = document.createElement('a'); a.href = x.u; a.textContent = x.t; if (x.x) { a.target = '_blank'; a.rel = 'noopener'; } w.appendChild(a); });
    (qs || []).forEach(function (q) { var b = document.createElement('button'); b.type = 'button'; b.textContent = q; b.onclick = function () { ask(q); }; w.appendChild(b); });
    log.appendChild(w); scroll();
  }
  function start() {
    say('Hi! I’m the Nest Properties helper. Which of these sounds like you?');
    var w = document.createElement('div'); w.className = 'nc-opts';
    ROLES.forEach(function (r) { var b = document.createElement('button'); b.type = 'button'; b.textContent = r.t; b.onclick = function () { say(r.t, 'u'); setTimeout(function () { say(r.a); options(r.q); }, 250); }; w.appendChild(b); });
    log.appendChild(w); scroll();
  }
  var direct = { 'See available rentals': 'rentals', 'Open the resident portal': 'portal', 'Get my cash offer': 'cash', 'Start your home search': 'buy' };
  function answer(q) {
    var s = ' ' + q.toLowerCase().replace(/[^a-z0-9 \-]/g, ' ') + ' ', best = null, score = 0;
    KB.forEach(function (e) { var n = 0; e.k.forEach(function (k) { if (s.indexOf(k.trim().length < 4 ? ' ' + k.trim() + ' ' : k) > -1) n += k.length > 6 ? 2 : 1; }); if (n > score) { score = n; best = e; } });
    if (direct[q]) { say('Here you go.'); options([], [direct[q]]); return; }
    if (best) { say(best.a); options(['Ask something else'], best.l); return; }
    say('I don’t have that answer here, but the Nest team can help. Call ' + PHONE + ' or send a message and they’ll get back to you within 24 hours.');
    options([], ['call', 'contact']);
  }
  function ask(q) {
    if (q === 'Ask something else') { input.focus(); return; }
    say(q, 'u'); setTimeout(function () { answer(q); }, 250);
  }
  form.addEventListener('submit', function (e) { e.preventDefault(); var q = input.value.trim(); if (!q) return; input.value = ''; ask(q); });
  var started = false;
  function toggle(open) { box.classList.toggle('open', open); tip.style.display = 'none'; btn.querySelector('.nc-dot') && open && btn.querySelector('.nc-dot').remove(); if (open && !started) { started = true; start(); } }
  btn.addEventListener('click', function () { toggle(!box.classList.contains('open')); });
  box.querySelector('.nc-x').addEventListener('click', function () { toggle(false); });
})();
