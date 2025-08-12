// Simple shopping cart + WhatsApp order sender
(function(){
  const cart = [];
  const cartList = document.getElementById('cart-items');
  const totalEl = document.getElementById('total');
  const sendBtn = document.getElementById('send-order');
  const clearBtn = document.getElementById('clear-cart');
  const stcNumberEl = document.getElementById('stc-number');

  // Change this to your WhatsApp number with  country code (e.g. 9665xxxxxxxx)
  const WHATSAPP_PHONE = '966536050535';
  // Change STC Pay number shown to customers
  const STC_PAY_NUMBER = '0536050535';
  stcNumberEl.textContent = STC_PAY_NUMBER;

  function formatCurrency(n){ return Number(n).toFixed(2); }

  function addToCart(name, price, qty){
    const existing = cart.find(i => i.name === name);
    if(existing){
      existing.qty += qty;
    } else {
      cart.push({ name, price, qty });
    }
    renderCart();
  }

  function renderCart(){
    cartList.innerHTML = '';
    let total = 0;
    cart.forEach(item => {
      const li = document.createElement('li');
      li.textContent = `${item.name} × ${item.qty} = ${formatCurrency(item.price * item.qty)} ر.س`;
      cartList.appendChild(li);
      total += item.price * item.qty;
    });
    totalEl.textContent = formatCurrency(total);
  }

  // wire product buttons
  document.querySelectorAll('.product').forEach(productEl => {
    const name = productEl.dataset.name;
    const price = parseFloat(productEl.dataset.price);
    const btn = productEl.querySelector('.add-btn');
    const qtyInput = productEl.querySelector('input[type="number"]');
    btn.addEventListener('click', () => {
      const qty = Math.max(1, parseInt(qtyInput.value) || 1);
      addToCart(name, price, qty);
    });
  });

  clearBtn.addEventListener('click', () => {
    cart.length = 0;
    renderCart();
  });

  sendBtn.addEventListener('click', () => {
    if(cart.length === 0){
      alert('السلة فارغة!');
      return;
    }
    let message = 'طلب جديد:%0A';
    cart.forEach(i => {
      message += `${i.name} × ${i.qty} = ${formatCurrency(i.price * i.qty)} ر.س%0A`;
    });
    message += `الإجمالي: ${formatCurrency(Number(totalEl.textContent))} ر.س%0A`;
    message += `الدفع عبر STC Pay إلى رقم: ${STC_PAY_NUMBER}%0A`;
    message += 'بعد التحويل، الرجاء إرسال صورة التحويل هنا.';
    const url = `https://wa.me/${WHATSAPP_PHONE}?text=${message}`;
    window.open(url, '_blank');
  });

  // initial render
  renderCart();
})();
