/* GATE Sutra catalogue configuration.
   Before launch, edit each item's price, description, status, and checkoutUrl.
   Never publish a product as available until its PDF has been checked and its payment link works.
*/
const products = [
  {id:'dbms-normalization',subject:'DBMS',number:'01',title:'Normalization, visually explained',description:'A compact visual guide to functional dependencies, keys and normal forms, with worked examples and common exam traps.',level:'Concept notes',status:'In preparation',price:'Planned price ₹39',checkoutUrl:''},
  {id:'toc-automata',subject:'TOC',number:'02',title:'The Automata Atlas',description:'A structured revision companion for finite automata, regular expressions and language recognition patterns.',level:'Visual revision',status:'In preparation',price:'Planned price ₹39',checkoutUrl:''},
  {id:'os-scheduling',subject:'OS',number:'03',title:'Scheduling & memory traps',description:'A focused set of scheduling, paging and memory-management ideas that are easy to mix up under exam pressure.',level:'Exam traps',status:'In preparation',price:'Planned price ₹29',checkoutUrl:''},
  {id:'coa-cache',subject:'COA',number:'04',title:'Cache numericals made clear',description:'A step-by-step reference for cache mapping, hit/miss calculations and common numerical patterns.',level:'Numerical practice',status:'In preparation',price:'Planned price ₹39',checkoutUrl:''},
  {id:'digital-logic',subject:'Digital Logic',number:'05',title:'Digital logic quick revision',description:'A concise refresher for Boolean algebra, K-maps, multiplexers and sequential-logic fundamentals.',level:'Quick revision',status:'In preparation',price:'Planned price ₹29',checkoutUrl:''},
  {id:'gate-revision-kit',subject:'GATE CSE',number:'06',title:'The GATE CSE revision kit',description:'A subject-wise collection of compact visual notes and practice-focused revision aids.',level:'Bundle',status:'Planned bundle',price:'Planned price ₹99',checkoutUrl:''}
];

const grid = document.getElementById('product-grid');
const searchInput = document.getElementById('resource-search');
const filterButtons = [...document.querySelectorAll('.filter-chip')];
const dialog = document.getElementById('product-dialog');
const dialogContent = document.getElementById('dialog-content');
let activeFilter = 'All';

function escapeHtml(value){
  return String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
}

function productCard(product){
  const number = escapeHtml(product.number);
  return `
    <article class="product-card" data-subject="${escapeHtml(product.subject)}" data-id="${escapeHtml(product.id)}" tabindex="0" role="button" aria-label="View ${escapeHtml(product.title)} details">
      <div class="product-visual">
        <span class="visual-index">${number}</span>
        <div class="visual-lines"><i></i><i></i><i></i></div>
        <span class="visual-accent"></span>
        <span class="visual-subject">${escapeHtml(product.subject.toUpperCase())} / GATE CSE</span>
      </div>
      <div class="product-info">
        <div class="product-meta"><span>${escapeHtml(product.level)}</span><span class="product-status">${escapeHtml(product.status)}</span></div>
        <h3>${escapeHtml(product.title)}</h3>
        <p>${escapeHtml(product.description)}</p>
        <div class="product-bottom"><span class="product-price">${escapeHtml(product.price)}<small> · indicative</small></span><span class="product-action">View details <span>↗</span></span></div>
      </div>
    </article>`;
}

function renderProducts(){
  const query = searchInput.value.trim().toLowerCase();
  const shown = products.filter(p => {
    const matchesFilter = activeFilter === 'All' || p.subject === activeFilter || (activeFilter === 'All' && p.subject === 'GATE CSE');
    const haystack = `${p.title} ${p.subject} ${p.description} ${p.level}`.toLowerCase();
    return matchesFilter && haystack.includes(query);
  });
  grid.innerHTML = shown.length ? shown.map(productCard).join('') : '<div class="empty-state">No matching resource found. Try another subject or search term.</div>';
}

function openProduct(product){
  const checkoutUrl = typeof product.checkoutUrl === 'string' && /^https:\/\//i.test(product.checkoutUrl) ? product.checkoutUrl : '';
  const previewUrl = typeof product.previewUrl === 'string' && /^https?:\/\//i.test(product.previewUrl) ? product.previewUrl : '';
  const actions = [
    previewUrl ? `<a class="button button-primary dialog-button" href="${escapeHtml(previewUrl)}" target="_blank" rel="noopener noreferrer">View sample pages <span>↗</span></a>` : '',
    checkoutUrl ? `<a class="button button-primary dialog-button" href="${escapeHtml(checkoutUrl)}" target="_blank" rel="noopener noreferrer">Continue to secure checkout <span>↗</span></a>` : ''
  ].filter(Boolean).join('');
  dialogContent.innerHTML = `
    <div class="dialog-kicker">${escapeHtml(product.subject)} · ${escapeHtml(product.level)}</div>
    <h2 class="dialog-title">${escapeHtml(product.title)}</h2>
    <p class="dialog-desc">${escapeHtml(product.description)}</p>
    <div class="dialog-note">${checkoutUrl ? 'You will complete payment on the linked checkout page. Check the product details and delivery terms before paying.' : 'This is a catalogue preview. The resource is still in preparation, so no payment is being accepted for it yet. The final listing will include sample pages, exact contents, file format and a working checkout link.'}</div>
    <span class="dialog-status">${escapeHtml(product.status.toUpperCase())}</span>
    ${actions ? `<div class="dialog-actions">${actions}</div>` : ''}`;
  dialog.showModal();
}

grid.addEventListener('click', event => {
  const card = event.target.closest('.product-card');
  if(!card) return;
  const product = products.find(p => p.id === card.dataset.id);
  if(product) openProduct(product);
});
grid.addEventListener('keydown', event => {
  if((event.key === 'Enter' || event.key === ' ') && event.target.classList.contains('product-card')){
    event.preventDefault();
    const product = products.find(p => p.id === event.target.dataset.id);
    if(product) openProduct(product);
  }
});
filterButtons.forEach(button => button.addEventListener('click', () => {
  activeFilter = button.dataset.filter;
  filterButtons.forEach(item => item.classList.toggle('active', item === button));
  renderProducts();
}));
searchInput.addEventListener('input', renderProducts);
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if(event.target === dialog) dialog.close(); });
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded','false');
}));
document.getElementById('year').textContent = new Date().getFullYear();
renderProducts();
