document.addEventListener('DOMContentLoaded', () => {
  // 1. ระบบเปิด-ปิดเมนูบนมือถือ (Responsive Mobile Menu)
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mainNav = document.getElementById('mainNav');
  const navLinks = document.querySelectorAll('.nav-link');

  if (mobileMenuBtn && mainNav) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    // ปิดเมนูอัตโนมัติเมื่อกดเลือกรายการบนมือถือ
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. ไฮไลต์เมนูตามตำแหน่งที่กำลังเลื่อนดู (Active Navigation on Scroll)
  const sections = document.querySelectorAll('section[id], footer[id]');
  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY + 140;
    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');
      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  });

  // 3. ระบบฟอร์มติดต่อ/สอบถามใน Footer
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('customerName').value.trim();
      const msg = document.getElementById('customerMsg').value.trim();
      if (name && msg) {
        alert(`ขอบคุณคุณ ${name} สำหรับข้อความสอบถาม ทางทีมงาน FRESH & CALM จะรีบติดต่อกลับโดยเร็วที่สุดครับ`);
        contactForm.reset();
      }
    });
  }
});

// 4. ระบบตะกร้าสินค้าและการคำนวณโปรโมชั่นแพ็กคู่ 299 บาท
let cartItems = [];

function addToCart(productName, price) {
  cartItems.push({ name: productName, price: price });
  renderCart();
}

function addPromoPair() {
  cartItems.push({ name: 'Citrus Fresh Body Wash 250 ml', price: 159 });
  cartItems.push({ name: 'Aloe Calm Body Wash 250 ml', price: 169 });
  renderCart();
  const cartBox = document.getElementById('cartBox');
  if (cartBox) {
    cartBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

function resetCart() {
  cartItems = [];
  renderCart();
}

function checkoutCart() {
  if (cartItems.length === 0) {
    alert('กรุณาเลือกสินค้าลงตะกร้าก่อนยืนยันสั่งซื้อครับ');
    return;
  }
  const total = calculateTotal();
  alert(`ยืนยันรายการสั่งซื้อจำนวน ${cartItems.length} ขวด\nยอดชำระสุทธิ: ${total} บาท\nขอบคุณที่เลือกใช้ FRESH & CALM Daily Body Care ครับ!`);
  resetCart();
}

function calculateTotal() {
  const count = cartItems.length;
  const pairs = Math.floor(count / 2);
  const remainder = count % 2;
  let total = pairs * 299;
  if (remainder === 1) {
    total += cartItems[count - 1].price;
  }
  return total;
}

function renderCart() {
  const countEl = document.getElementById('cartCount');
  const detailEl = document.getElementById('cartDetail');
  const count = cartItems.length;

  countEl.textContent = count;

  if (count === 0) {
    detailEl.textContent = 'ยังไม่มีสินค้าในตะกร้า (ซื้อผลิตภัณฑ์ครบ 2 ขวด รับราคาแพ็กคู่ 299 บาททันที!)';
    return;
  }

  const pairs = Math.floor(count / 2);
  const total = calculateTotal();
  const promoNote = pairs > 0 ? ` — ใช้สิทธิ์โปรโมชั่นแพ็กคู่ 299 บาท จำนวน ${pairs} ชุด` : ' (เพิ่มอีก 1 ขวดเพื่อรับราคาแพ็กคู่ 299 บาท)';

  detailEl.textContent = `ยอดรวมสุทธิ: ${total} บาท${promoNote}`;
}