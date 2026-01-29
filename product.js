// Product page interactions and dynamic rendering of all images as product cards
(function(){
  // mobile menu toggle
  const menuBtn = document.querySelector('.links-container > button');
  const menu = document.querySelector('.menu');
  if(menuBtn && menu){
    menuBtn.addEventListener('click', ()=> menu.classList.toggle('show'));
  }

  // language dropdown
  const langBtn = document.querySelector('.language-btn');
  const langSelect = document.getElementById('language-select');
  if(langBtn && langSelect){
    langBtn.addEventListener('click', ()=> langSelect.classList.toggle('show'));
  }

  // Files from the 'furniture image' directory. Each will be rendered as a product card.
  const imageFiles = [
    'bed.png','bed1.jfif','bed2.jpg','bed3.jpg','bed4.webp','bed5.webp','bed6.jpg','bed7.webp',
    'board.webp','board1.webp','board2.webp','board3.webp','board4.webp','board5.webp',
    'dinning.jfif','dinning1.webp','dinning10.webp','dinning11.webp','dinning3.webp','dinning4.webp','dinning5.webp','dinning6.webp','dinning7.webp','dinning8.webp','dinning9.webp',
    'hisroty.webp',
    'luxary chairs.png','luxary2.png','luxary3.png','luxary4.png','luxary5.png','non-background-dinning.png',
    'of1.webp','of4.webp','of5.webp','of6.webp','of7.webp','ofice2.webp','ofice3.webp',
    'sofa.webp','sofa1.webp','sofa10.webp','sofa11.webp','sofa12.webp','sofa2.webp','sofa3.webp','sofa4.webp','sofa5.webp','sofa6.webp','sofa7.webp','sofa8.webp','sofa9.webp'
  ];

  // Helpers to derive product info from filename
  const toTitleCase = (s) => s.replace(/[-_]+/g, ' ').replace(/\s+/g, ' ').trim()
    .replace(/\b\w/g, c => c.toUpperCase());

  function detectCategory(lowerName){
    if(lowerName.startsWith('sofa')) return 'Sofa';
    if(lowerName.startsWith('bed')) return 'Bed';
    if(lowerName.includes('dinning')) return 'Dining Set';
    if(lowerName.startsWith('board')) return 'Sideboard';
    if(lowerName.startsWith('ofice') || lowerName.startsWith('of')) return 'Office Furniture';
    if(lowerName.includes('luxary')) return 'Luxury Chair';
    if(lowerName.includes('history') || lowerName.includes('hisroty')) return 'Wall Art';
    return toTitleCase(lowerName.replace(/\.[^.]+$/, ''));
  }

  function descriptionFor(category){
    switch(category){
      case 'Sofa': return 'Comfortable contemporary seating with durable upholstery and support.';
      case 'Bed': return 'Solid frame with supportive base for restful sleep and timeless style.';
      case 'Dining Set': return 'Elegant dining ensemble designed for family meals and hosting.';
      case 'Sideboard': return 'Functional storage with shelves and drawers to organize essentials.';
      case 'Office Furniture': return 'Ergonomic design built for productivity and all‑day comfort.';
      case 'Luxury Chair': return 'Premium accent chair that elevates your living space with style.';
      case 'Wall Art': return 'Decorative piece to add character and texture to your interiors.';
      default: return 'Quality craftsmanship and materials for everyday living.';
    }
  }

  function priceFor(category, i){
    // Generate a deterministic price range per category using the index
    const base = {
      'Sofa': 799,
      'Bed': 899,
      'Dining Set': 599,
      'Sideboard': 249,
      'Office Furniture': 219,
      'Luxury Chair': 199,
      'Wall Art': 149,
      'Default': 299
    }[category] || 299;
    const variance = (i % 8) * 50; // 0..350 steps
    return `$${(base + variance).toLocaleString()}`;
  }

  function badgeFor(i){
    if(i % 9 === 0) return 'New';
    if(i % 7 === 0) return '-10%';
    return '';
  }

  function displayName(file){
    const lower = file.toLowerCase();
    const category = detectCategory(lower);
    // Extract any trailing number to produce a nicer incremental name
    const matchNum = lower.match(/(\d+)/);
    const suffix = matchNum ? ` ${matchNum[1]}` : '';
    if(category === 'Wall Art') return 'Artistic Wall Panel';
    if(category === 'Office Furniture'){
      // Try to guess sub-type by name hints
      if(lower.includes('of') && !lower.includes('ofice') && (lower.includes('1') || lower.includes('4'))) return 'Ergonomic Office Chair';
      if(lower.includes('of5') || lower.includes('of6')) return 'Standing/Executive Desk';
      if(lower.includes('of7') || lower.includes('ofice')) return 'Premium Office Chair';
      return 'Office Furniture';
    }
    if(category === 'Sideboard') return `Sideboard Cabinet${suffix}`;
    if(category === 'Dining Set') return lower.includes('non-background') ? 'Dining Set (Studio)' : `Dining Set${suffix}`;
    if(category === 'Luxury Chair') return `Luxury Chair${suffix}`;
    if(category === 'Bed') return `Bed Frame${suffix}`;
    if(category === 'Sofa') return `Sofa${suffix}`;
    return toTitleCase(file.replace(/\.[^.]+$/, ''));
  }

  function buildCard({src, title, desc, price, badge}){
    const article = document.createElement('article');
    article.className = 'card';

    const media = document.createElement('div');
    media.className = 'card-media';
    const img = document.createElement('img');
    img.src = src; img.alt = title;
    media.appendChild(img);
    if(badge){
      const b = document.createElement('span');
      b.className = 'card-badge';
      b.textContent = badge;
      media.appendChild(b);
    }

    const body = document.createElement('div');
    body.className = 'card-body';
    const h3 = document.createElement('h3'); h3.className = 'card-title'; h3.textContent = title;
    const p = document.createElement('p'); p.className = 'card-desc'; p.textContent = desc;
    body.appendChild(h3); body.appendChild(p);

    const footer = document.createElement('div');
    footer.className = 'card-footer';
    const priceEl = document.createElement('span'); priceEl.className = 'price'; priceEl.textContent = price;
    const btn = document.createElement('button'); btn.className = 'add-btn'; btn.textContent = 'Add to cart'; btn.setAttribute('data-product', title);
    footer.appendChild(priceEl); footer.appendChild(btn);

    article.appendChild(media);
    article.appendChild(body);
    article.appendChild(footer);
    return article;
  }

  function renderAll(){
    const grid = document.querySelector('.products-section .grid');
    if(!grid) return;
    grid.innerHTML = '';
    imageFiles.forEach((file, i) => {
      const lower = file.toLowerCase();
      const category = detectCategory(lower);
      const title = displayName(file);
      const desc = descriptionFor(category);
      const price = priceFor(category, i);
      const badge = badgeFor(i);
      const src = `furniture image/${file}`;
      const card = buildCard({src, title, desc, price, badge});
      grid.appendChild(card);
    });
  }

  // add-to-cart demo handler
  document.addEventListener('click', (e)=>{
    const btn = e.target.closest('.add-btn');
    if(!btn) return;
    const name = btn.getAttribute('data-product') || 'Item';
    btn.disabled = true;
    const original = btn.textContent;
    btn.textContent = 'Added';
    setTimeout(()=>{ btn.disabled = false; btn.textContent = original; }, 1200);
    console.log('Added to cart:', name);
  });

  // Render when DOM is ready
  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', renderAll);
  } else {
    renderAll();
  }
})();
