function getById(id) {
  return document.getElementById(id);
}

function renderDefaultLink(link) {
  if (link.href) {
    link.setAttribute('href', link.href);
  }
  if (link.textContent.trim() === '') {
    link.textContent = link.dataset.fallback || '';
  }
}

function applyBackground(element, imageUrl, defaultClass) {
  if (!element) return;
  if (imageUrl) {
    element.style.backgroundImage = `url('${imageUrl}')`;
    element.style.backgroundSize = 'cover';
    element.style.backgroundPosition = 'center';
  } else {
    element.style.backgroundImage = '';
    if (defaultClass) {
      element.classList.add(defaultClass);
    }
  }
}

function renderHome(data) {
  updateMetaTags(data);
  getById('siteTitleLink').textContent = data.siteName;
  getById('siteTitleLink').setAttribute('href', 'Layla el bery.html');
  getById('heroLabel').textContent = data.home.label;
  getById('heroHeading').textContent = data.home.title;
  getById('heroText').textContent = data.home.subtitle;
  getById('heroCta').textContent = data.home.ctaText;
  getById('heroCta').setAttribute('href', data.home.ctaHref);
  getById('featuredTitle').textContent = data.home.featuredTitle;
  getById('featuredSubtitle').textContent = data.home.featuredSubtitle;
  getById('commissionsTitle').textContent = data.home.commissionsTitle;
  getById('commissionsText').textContent = data.home.commissionsText;
  getById('commissionsCta').textContent = data.home.commissionsCta;
  getById('commissionsCta').setAttribute('href', data.home.commissionsCtaHref || 'commissions.html');
  renderProducts(data.home.products, 'productList');
  renderMediums(data.home.mediums, 'mediumGrid');
}

function renderShop(data) {
  document.title = `${data.shop.title} — ${data.siteName}`;
  const siteLink = getById('siteTitleLink');
  if (siteLink && !siteLink.dataset.noOverride) {
    siteLink.textContent = data.siteName;
    siteLink.setAttribute('href', 'Layla el bery.html');
  }
  getById('shopTitle').textContent = data.shop.title;
  getById('shopDescription').textContent = data.shop.description;
  renderCategories(data.shop.categories, 'shopTags');

  const searchInput = getById('productSearch');
  const products = getSiteData().home.products;

  function filterProducts() {
    const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
    const filtered = query
      ? products.filter((product) => {
          const text = `${product.title} ${product.description || ''} ${product.category || ''}`.toLowerCase();
          return text.includes(query);
        })
      : products;
    renderProducts(filtered, 'shopProductList');
  }

  if (searchInput) {
    searchInput.addEventListener('input', filterProducts);
  }

  filterProducts();
}

function renderAbout(data) {
  document.title = `${data.about.title} — ${data.siteName}`;
  getById('siteTitleLink').textContent = data.siteName;
  getById('siteTitleLink').setAttribute('href', 'Layla el bery.html');
  getById('aboutTitle').textContent = data.about.title;
  const aboutText = getById('aboutText');
  aboutText.innerHTML = '';
  data.about.paragraphs.forEach((paragraph) => {
    const p = document.createElement('p');
    p.textContent = paragraph;
    aboutText.appendChild(p);
  });
}

function renderCommissions(data) {
  document.title = `${data.commissions.title} — ${data.siteName}`;
  getById('siteTitleLink').textContent = data.siteName;
  getById('siteTitleLink').setAttribute('href', 'Layla el bery.html');
  getById('commissionsPageTitle').textContent = data.commissions.title;
  getById('commissionsPageDescription').textContent = data.commissions.description;
  const steps = getById('commissionSteps');
  steps.innerHTML = '';
  data.commissions.steps.forEach((step) => {
    const article = document.createElement('article');
    const number = document.createElement('div');
    number.className = 'step-number';
    number.textContent = step.title.slice(0, 1);
    const heading = document.createElement('h3');
    heading.textContent = step.title;
    const paragraph = document.createElement('p');
    paragraph.textContent = step.text;
    article.appendChild(number);
    article.appendChild(heading);
    article.appendChild(paragraph);
    steps.appendChild(article);
  });
}

function renderArtwork(data) {
  const productId = document.body.dataset.productId || document.querySelector('main')?.dataset.productId;
  const product = data.home.products.find((item) => item.id === productId);
  if (!product) return;
  document.title = `${product.title} — ${data.siteName}`;
  getById('siteTitleLink').textContent = data.siteName;
  getById('siteTitleLink').setAttribute('href', 'Layla el bery.html');
  getById('artworkTitle').textContent = product.title;
  getById('artworkPrice').textContent = product.price;
  getById('artworkDescription').textContent = product.description;
  getById('backToGallery').setAttribute('href', 'shop.html');
  const detailImage = getById('artworkDetailImage');
  if (product.image) {
    detailImage.style.backgroundImage = `url('${product.image}')`;
  }
}

function renderProducts(products, containerId) {
  const container = getById(containerId);
  if (!container) return;
  container.innerHTML = '';
  products.forEach((product, index) => {
    const card = document.createElement('article');
    card.className = 'art-card';
    const link = document.createElement('a');
    link.className = 'art-image';
    link.href = product.slug;
    if (product.image) {
      link.style.backgroundImage = `url('${product.image}')`;
      link.style.backgroundSize = 'cover';
      link.style.backgroundPosition = 'center';
    } else {
      link.classList.add(index % 2 === 0 ? 'art-image-1' : 'art-image-2');
    }
    const details = document.createElement('div');
    details.className = 'art-details';
    const titleLink = document.createElement('a');
    titleLink.href = product.slug;
    titleLink.textContent = product.title;
    const priceSpan = document.createElement('span');
    priceSpan.className = 'price';
    priceSpan.textContent = product.price;
    const artist = document.createElement('p');
    artist.textContent = product.artist;
    details.appendChild(titleLink);
    details.appendChild(priceSpan);
    details.appendChild(artist);
    // actions: category badge (optional) and ADD button to mimic perfume store
    const actions = document.createElement('div');
    actions.className = 'product-actions';
    const badge = document.createElement('span');
    badge.className = 'category-badge';
    badge.textContent = product.category || '';
    const addBtn = document.createElement('button');
    addBtn.className = 'add-button';
    addBtn.textContent = 'ADD';
    actions.appendChild(badge);
    actions.appendChild(addBtn);
    details.appendChild(actions);
    card.appendChild(link);
    card.appendChild(details);
    container.appendChild(card);
  });
}

function renderMediums(mediums, containerId) {
  const container = getById(containerId);
  if (!container) return;
  container.innerHTML = '';
  mediums.forEach((medium) => {
    const item = document.createElement('a');
    item.className = 'medium-card';
    item.href = '#';
    item.textContent = medium;
    container.appendChild(item);
  });
}

function renderCategories(categories, containerId) {
  const container = getById(containerId);
  if (!container) return;
  container.innerHTML = '';
  categories.forEach((category, index) => {
    const button = document.createElement('button');
    button.className = 'tag-button';
    if (index === 0) button.classList.add('active');
    button.textContent = category;
    container.appendChild(button);
  });
}

function updateMetaTags(data) {
  if (!data.meta) return;
  const metaMap = [
    { selector: 'meta[name="description"]', attribute: 'content', value: data.meta.description },
    { selector: 'meta[name="keywords"]', attribute: 'content', value: data.meta.keywords },
    { selector: 'meta[property="og:title"]', attribute: 'content', value: data.meta.ogTitle },
    { selector: 'meta[property="og:description"]', attribute: 'content', value: data.meta.ogDescription }
  ];
  metaMap.forEach(({ selector, attribute, value }) => {
    const node = document.querySelector(selector);
    if (node && value) node.setAttribute(attribute, value);
  });
  document.title = data.meta.title || data.siteName;
}

function renderFooter(data) {
  const footerTitle = getById('footerSiteName');
  if (footerTitle) {
    footerTitle.textContent = data.siteName;
  }
  const footerText = getById('footerText');
  if (footerText) {
    footerText.textContent = data.footerText;
  }
}

function setupAdmin(data) {
  const passwordGate = getById('passwordGate');
  const adminControls = getById('adminControls');
  const unlockButton = getById('unlockButton');
  const passwordInput = getById('adminPassword');
  const errorMessage = getById('passwordError');
  const saveButton = getById('saveAdmin');
  const resetButton = getById('resetAdmin');
  const addProductButton = getById('addProductButton');
  const downloadBackupBtn = getById('downloadBackup');
  const importBackupBtn = getById('importBackupBtn');
  const importBackupInput = getById('importBackupInput');
  const productEditor = getById('productEditor');
  const siteNameInput = getById('adminSiteName');
  const homeTitleInput = getById('adminHomeTitle');
  const homeSubtitleInput = getById('adminHomeSubtitle');
  const heroLabelInput = getById('adminHeroLabel');
  const heroCtaTextInput = getById('adminHeroCtaText');
  const heroCtaHrefInput = getById('adminHeroCtaHref');
  const shopTitleInput = getById('adminShopTitle');
  const shopDescriptionInput = getById('adminShopDescription');
  const shopCategoriesInput = getById('adminShopCategories');
  const featuredTitleInput = getById('adminFeaturedTitle');
  const featuredSubtitleInput = getById('adminFeaturedSubtitle');
  const commissionsTitleInput = getById('adminCommissionsTitle');
  const commissionsTextInput = getById('adminCommissionsText');
  const commissionsCtaInput = getById('adminCommissionsCta');
  const commissionsCtaHrefInput = getById('adminCommissionsCtaHref');
  const aboutTitleInput = getById('adminAboutTitle');
  const aboutParagraphs = getById('adminAboutParagraphs');
  const pageCommissionsTitleInput = getById('adminPageCommissionsTitle');
  const pageCommissionsDescriptionInput = getById('adminPageCommissionsDescription');
  const commissionStepsInput = getById('adminCommissionSteps');
  const metaTitleInput = getById('adminMetaTitle');
  const metaDescriptionInput = getById('adminMetaDescription');
  const metaKeywordsInput = getById('adminMetaKeywords');
  const ogTitleInput = getById('adminOgTitle');
  const ogDescriptionInput = getById('adminOgDescription');
  const footerTextInput = getById('adminFooterText');

  function buildProductFields() {
    productEditor.innerHTML = '';
    data.home.products.forEach((product, index) => {
      const card = document.createElement('div');
      card.className = 'admin-product-card';
      card.innerHTML = `
        <div class="admin-product-row">
          <label>Title</label>
          <input data-field="title" data-index="${index}" value="${product.title}">
        </div>
        <div class="admin-product-row">
          <label>Price</label>
          <input data-field="price" data-index="${index}" value="${product.price}">
        </div>
        <div class="admin-product-row">
          <label>Artist</label>
          <input data-field="artist" data-index="${index}" value="${product.artist}">
        </div>
        <div class="admin-product-row">
          <label>Image</label>
          <div class="admin-product-image">
            <img class="admin-product-image-preview" src="${product.image || ''}" alt="preview" style="max-width:120px;display:block;margin-bottom:8px;">
            <input type="file" accept="image/*" data-file-input="${index}">
            <input type="hidden" data-field="image" data-index="${index}" value="${product.image}">
          </div>
        </div>
        <div class="admin-product-row">
          <label>Description</label>
          <textarea data-field="description" data-index="${index}">${product.description}</textarea>
        </div>
        <button type="button" class="removeProductButton" data-index="${index}">Remove product</button>
      `;
      productEditor.appendChild(card);
      // attach file input handler to convert upload to data URL and store in hidden field
      const fileInput = card.querySelector(`input[data-file-input="${index}"]`);
      const hiddenImageInput = card.querySelector(`input[data-field="image"][data-index="${index}"]`);
      const previewImg = card.querySelector('.admin-product-image-preview');
      if (fileInput) {
        fileInput.addEventListener('change', (e) => {
          const file = e.target.files && e.target.files[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = function(ev) {
            const dataUrl = ev.target.result;
            if (hiddenImageInput) hiddenImageInput.value = dataUrl;
            if (previewImg) previewImg.src = dataUrl;
          };
          reader.readAsDataURL(file);
        });
      }
    });
  }

  function syncProductValues() {
    const inputs = productEditor.querySelectorAll('[data-field]');
    inputs.forEach((input) => {
      const index = Number(input.dataset.index);
      const field = input.dataset.field;
      data.home.products[index][field] = input.value;
    });
  }

  function handleRemoveProduct(index) {
    data.home.products.splice(index, 1);
    buildProductFields();
  }

  function unlockAdmin() {
    if (passwordInput.value.trim() === 'Lailakhaled177') {
      passwordGate.classList.add('hidden');
      adminControls.classList.remove('hidden');
      siteNameInput.value = data.siteName;
      heroLabelInput.value = data.home.label;
      homeTitleInput.value = data.home.title;
      homeSubtitleInput.value = data.home.subtitle;
      heroCtaTextInput.value = data.home.ctaText;
      heroCtaHrefInput.value = data.home.ctaHref;
      featuredTitleInput.value = data.home.featuredTitle;
      featuredSubtitleInput.value = data.home.featuredSubtitle;
      commissionsTitleInput.value = data.home.commissionsTitle;
      commissionsTextInput.value = data.home.commissionsText;
      commissionsCtaInput.value = data.home.commissionsCta;
      commissionsCtaHrefInput.value = data.home.commissionsCtaHref || 'commissions.html';
      shopTitleInput.value = data.shop.title;
      shopDescriptionInput.value = data.shop.description;
      shopCategoriesInput.value = data.shop.categories.join('\n');
      aboutTitleInput.value = data.about.title;
      aboutParagraphs.value = data.about.paragraphs.join('\n\n');
      pageCommissionsTitleInput.value = data.commissions.title;
      pageCommissionsDescriptionInput.value = data.commissions.description;
      commissionStepsInput.value = data.commissions.steps.map((step) => `${step.title} | ${step.text}`).join('\n');
      metaTitleInput.value = data.meta.title;
      metaDescriptionInput.value = data.meta.description;
      metaKeywordsInput.value = data.meta.keywords;
      ogTitleInput.value = data.meta.ogTitle;
      ogDescriptionInput.value = data.meta.ogDescription;
      footerTextInput.value = data.footerText;
      buildProductFields();
    } else {
      errorMessage.textContent = 'Password incorrect. Try again.';
    }
  }

  function saveAdminData() {
    syncProductValues();
    data.siteName = siteNameInput.value;
    data.home.label = heroLabelInput.value;
    data.home.title = homeTitleInput.value;
    data.home.subtitle = homeSubtitleInput.value;
    data.home.ctaText = heroCtaTextInput.value;
    data.home.ctaHref = heroCtaHrefInput.value;
    data.home.featuredTitle = featuredTitleInput.value;
    data.home.featuredSubtitle = featuredSubtitleInput.value;
    data.home.commissionsTitle = commissionsTitleInput.value;
    data.home.commissionsText = commissionsTextInput.value;
    data.home.commissionsCta = commissionsCtaInput.value;
    data.home.commissionsCtaHref = commissionsCtaHrefInput.value;
    data.shop.title = shopTitleInput.value;
    data.shop.description = shopDescriptionInput.value;
    data.shop.categories = shopCategoriesInput.value.split('\n').map((category) => category.trim()).filter(Boolean);
    data.about.title = aboutTitleInput.value;
    data.about.paragraphs = aboutParagraphs.value.split('\n\n').map((paragraph) => paragraph.trim()).filter(Boolean);
    data.commissions.title = pageCommissionsTitleInput.value;
    data.commissions.description = pageCommissionsDescriptionInput.value;
    data.commissions.steps = commissionStepsInput.value.split('\n').map((line) => {
      const [title, text] = line.split('|').map((part) => part.trim());
      return { title: title || 'Step', text: text || '' };
    }).filter((step) => step.title || step.text);
    data.meta.title = metaTitleInput.value;
    data.meta.description = metaDescriptionInput.value;
    data.meta.keywords = metaKeywordsInput.value;
    data.meta.ogTitle = ogTitleInput.value;
    data.meta.ogDescription = ogDescriptionInput.value;
    data.footerText = footerTextInput.value;
    saveSiteData(data);
    alert('Site content saved. Refresh a page to see updates.');
  }

  unlockButton.addEventListener('click', unlockAdmin);
  passwordInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      unlockAdmin();
    }
  });

  resetButton.addEventListener('click', () => {
    if (confirm('Reset all content to defaults? This cannot be undone.')) {
      resetSiteData();
    }
  });

  addProductButton.addEventListener('click', () => {
    data.home.products.push({
      id: Date.now().toString(),
      title: 'New Product',
      price: '$0',
      artist: 'Artist',
      image: '',
      slug: 'artwork-new.html',
      description: 'Enter a description for the new product.'
    });
    buildProductFields();
  });

  productEditor.addEventListener('click', (event) => {
    if (event.target.classList.contains('removeProductButton')) {
      const index = Number(event.target.dataset.index);
      handleRemoveProduct(index);
    }
  });

  saveButton.addEventListener('click', saveAdminData);

  function exportSiteData() {
    try {
      const payload = JSON.stringify(data, null, 2);
      const blob = new Blob([payload], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'layla-site-backup.json';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch (err) {
      alert('Failed to create backup: ' + (err && err.message));
    }
  }

  function importSiteFile(file) {
    const reader = new FileReader();
    reader.onload = function(e) {
      try {
        const imported = JSON.parse(e.target.result);
        if (!imported) throw new Error('Invalid JSON');
        saveSiteData(imported);
        alert('Backup imported. The page will reload to apply changes.');
        window.location.reload();
      } catch (err) {
        alert('Failed to import backup: ' + (err && err.message));
      }
    };
    reader.readAsText(file);
  }

  if (downloadBackupBtn) downloadBackupBtn.addEventListener('click', exportSiteData);
  if (importBackupBtn && importBackupInput) {
    importBackupBtn.addEventListener('click', () => importBackupInput.click());
    importBackupInput.addEventListener('change', (e) => {
      const f = e.target.files && e.target.files[0];
      if (f) importSiteFile(f);
    });
  }
}

// ====== SHOPPING CART FUNCTIONS ======

function getCart() {
  const cart = localStorage.getItem('laylaSiteCart');
  return cart ? JSON.parse(cart) : [];
}

function saveCart(cart) {
  localStorage.setItem('laylaSiteCart', JSON.stringify(cart));
}

function addToCart(product) {
  const cart = getCart();
  const existingItem = cart.find(item => item.id === product.id);
  
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      title: product.title,
      price: parseFloat(product.price.replace('$', '')),
      image: product.image,
      quantity: 1
    });
  }
  
  saveCart(cart);
  updateCartUI();
}

function removeFromCart(productId) {
  let cart = getCart();
  cart = cart.filter(item => item.id !== productId);
  saveCart(cart);
  updateCartUI();
}

function updateQuantity(productId, quantity) {
  const cart = getCart();
  const item = cart.find(item => item.id === productId);
  if (item) {
    item.quantity = Math.max(1, quantity);
    saveCart(cart);
    updateCartUI();
  }
}

function getCartTotal() {
  const cart = getCart();
  return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

function updateCartUI() {
  const cart = getCart();
  const cartCount = getById('cartCount');
  const cartItems = getById('cartItems');
  
  if (cartCount) {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
  }
  
  if (cartItems) {
    cartItems.innerHTML = '';
    if (cart.length === 0) {
      cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
    } else {
      cart.forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'cart-item';
        itemDiv.innerHTML = `
          <div class="cart-item-info">
            <img src="${item.image}" alt="${item.title}" class="cart-item-image">
            <div class="cart-item-details">
              <h4>${item.title}</h4>
              <p>$${item.price.toFixed(2)}</p>
            </div>
          </div>
          <div class="cart-item-controls">
            <button class="qty-btn" data-id="${item.id}" data-action="decrease">-</button>
            <input type="number" class="qty-input" data-id="${item.id}" min="1" value="${item.quantity}">
            <button class="qty-btn" data-id="${item.id}" data-action="increase">+</button>
            <button class="remove-btn" data-id="${item.id}">✕</button>
          </div>
          <div class="cart-item-price">
            $${(item.price * item.quantity).toFixed(2)}
          </div>
        `;
        cartItems.appendChild(itemDiv);
      });
    }
  }
  
  const totalPrice = getById('cartTotalPrice');
  if (totalPrice) {
    totalPrice.textContent = `$${getCartTotal().toFixed(2)}`;
  }
}

function setupCartHandlers() {
  // Cart toggle
  const cartToggle = getById('cartToggle');
  const cartModal = getById('cartModal');
  const closeCart = getById('closeCart');
  
  if (cartToggle && cartModal) {
    cartToggle.addEventListener('click', () => {
      cartModal.classList.toggle('active');
    });
  }
  
  if (closeCart && cartModal) {
    closeCart.addEventListener('click', () => {
      cartModal.classList.remove('active');
    });
  }
  
  // Cart items controls
  const cartItems = getById('cartItems');
  if (cartItems) {
    cartItems.addEventListener('click', (e) => {
      const productId = e.target.dataset.id;
      
      if (e.target.classList.contains('qty-btn')) {
        const action = e.target.dataset.action;
        const cart = getCart();
        const item = cart.find(i => i.id === productId);
        if (item) {
          if (action === 'increase') {
            item.quantity += 1;
          } else if (action === 'decrease' && item.quantity > 1) {
            item.quantity -= 1;
          }
          saveCart(cart);
          updateCartUI();
        }
      } else if (e.target.classList.contains('qty-input')) {
        const quantity = parseInt(e.target.value) || 1;
        updateQuantity(productId, quantity);
      } else if (e.target.classList.contains('remove-btn')) {
        removeFromCart(productId);
      }
    });
  }
  
  // Checkout button
  const checkoutBtn = getById('checkoutBtn');
  const checkoutModal = getById('checkoutModal');
  
  if (checkoutBtn && checkoutModal) {
    checkoutBtn.addEventListener('click', () => {
      const cart = getCart();
      if (cart.length === 0) {
        alert('Your cart is empty');
        return;
      }
      
      cartModal.classList.remove('active');
      checkoutModal.classList.add('active');
      renderOrderSummary();
    });
  }
  
  // Close checkout
  const closeCheckout = getById('closeCheckout');
  if (closeCheckout && checkoutModal) {
    closeCheckout.addEventListener('click', () => {
      checkoutModal.classList.remove('active');
    });
  }
  
  // Stripe checkout button
  const stripeCheckoutBtn = getById('stripeCheckoutBtn');
  if (stripeCheckoutBtn) {
    stripeCheckoutBtn.addEventListener('click', handleStripeCheckout);
  }
}

function renderOrderSummary() {
  const cart = getCart();
  const orderSummary = getById('orderSummary');
  const checkoutTotal = getById('checkoutTotal');
  
  if (orderSummary) {
    orderSummary.innerHTML = cart.map(item => `
      <div class="order-item">
        <span>${item.title}</span>
        <span>${item.quantity}x $${item.price.toFixed(2)}</span>
        <span>$${(item.price * item.quantity).toFixed(2)}</span>
      </div>
    `).join('');
  }
  
  if (checkoutTotal) {
    checkoutTotal.textContent = `$${getCartTotal().toFixed(2)}`;
  }
}

function handleStripeCheckout() {
  const customerName = getById('customerName').value;
  const customerEmail = getById('customerEmail').value;
  const customerPhone = getById('customerPhone').value;
  const customerAddress = getById('customerAddress').value;
  const cart = getCart();
  
  if (!customerName || !customerEmail || !customerPhone || !customerAddress) {
    alert('Please fill in all customer information');
    return;
  }
  
  if (cart.length === 0) {
    alert('Your cart is empty');
    return;
  }
  
  const total = getCartTotal();
  
  // In a real application, you would integrate with Stripe here
  // For now, we'll show a confirmation message
  alert(`Order placed!\n\nCustomer: ${customerName}\nEmail: ${customerEmail}\nTotal: $${total.toFixed(2)}\n\nThis is a demo. No actual payment was processed.\n\nTo integrate real payments, add Stripe API key and implement server-side payment processing.`);
  
  // Clear cart and close modal
  localStorage.removeItem('laylaSiteCart');
  updateCartUI();
  getById('checkoutForm').reset();
  getById('checkoutModal').classList.remove('active');
}

function setupAddToCartButtons() {
  const container = getById('shopProductList') || getById('productList');
  if (!container) return;
  
  container.addEventListener('click', (e) => {
    if (e.target.classList.contains('add-button')) {
      // Find the product data
      const card = e.target.closest('.art-card');
      if (!card) return;
      
      const titleElement = card.querySelector('.art-title');
      const priceElement = card.querySelector('.price');
      const imageElement = card.querySelector('.art-image');
      
      const product = {
        id: Date.now().toString(),
        title: titleElement?.textContent || 'Product',
        price: priceElement?.textContent || '$0',
        image: imageElement?.style.backgroundImage?.slice(5, -2) || '',
        slug: titleElement?.href || ''
      };
      
      addToCart(product);
      alert(`${product.title} added to cart!`);
    }
    
  });
}


function initPage() {
  const data = getSiteData();
  renderFooter(data);
  
  // Initialize cart
  updateCartUI();
  setupCartHandlers();
  setupAddToCartButtons();
  
  const pageType = document.body.dataset.page || document.querySelector('main')?.dataset.page;
  if (pageType === 'home') {
    renderHome(data);
  } else if (pageType === 'shop') {
    renderShop(data);
  } else if (pageType === 'about') {
    renderAbout(data);
  } else if (pageType === 'commissions') {
    renderCommissions(data);
  } else if (pageType === 'artwork') {
    renderArtwork(data);
  } else if (pageType === 'admin') {
    setupAdmin(data);
  }
}

window.addEventListener('DOMContentLoaded', initPage);
window.addEventListener("DOMContentLoaded", () => {
  const cartToggle = document.getElementById("cartToggle");
  const cartModal = document.getElementById("cartModal");
  const closeBtn = document.getElementById("closeCartBtn");

  if (cartToggle) {
    cartToggle.addEventListener("click", () => {
      cartModal.classList.add("active");
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      cartModal.classList.remove("active");
      
    });
  }
});