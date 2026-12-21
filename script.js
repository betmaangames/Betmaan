const toggle=document.querySelector('.nav-toggle');const nav=document.querySelector('.nav');if(toggle&&nav){toggle.addEventListener('click',()=>{const opened=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(opened));toggle.textContent=opened?'×':'☰'});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.textContent='☰'}))}
const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
document.querySelectorAll('.faq details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)document.querySelectorAll('.faq details').forEach(other=>{if(other!==d)other.open=false})}));
document.querySelectorAll('.demo-form').forEach(form=>form.addEventListener('submit',e=>{e.preventDefault();const msg=form.querySelector('.form-message');if(form.id==='none')return;const pass=form.querySelector('#signup-password');const confirm=form.querySelector('#confirm-password');if(pass&&confirm&&pass.value!==confirm.value){msg.textContent='Passwords do not match. Please check and try again.';confirm.focus();return;}msg.textContent='Demo form validated. Connect secure backend authentication to enable real accounts.';}));
// Games catalogue: the full directory remains available without JavaScript.
(function initGameCatalogue() {
  const bar = document.querySelector('.game-filter-bar');
  const grid = document.getElementById('game-catalogue');
  const status = document.getElementById('game-filter-status');
  if (!bar || !grid) return;
  const buttons = Array.from(bar.querySelectorAll('[data-game-filter]'));
  const cards = Array.from(grid.querySelectorAll('[data-game-category]'));
  const applyFilter = key => {
    let count = 0;
    cards.forEach(card => {
      const visible = key === 'all' || card.dataset.gameCategory.split(/\s+/).includes(key);
      card.hidden = !visible;
      if (visible) count++;
    });
    buttons.forEach(button => {
      const active = button.dataset.gameFilter === key;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    if (status) status.textContent = 'Showing ' + count + ' of ' + cards.length + ' game guides.';
  };
  buttons.forEach(button => button.addEventListener('click', () => applyFilter(button.dataset.gameFilter)));
  bar.hidden = false;
  applyFilter('all');
})();
