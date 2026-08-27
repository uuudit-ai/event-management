```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />

  <title>Krafton Heaven | Event Management</title>

  <meta
    name="description"
    content="Krafton Heaven — Events as original as you. Discover beautiful event experiences and place your enquiry online."
  />

  <style>
    /* =========================
       RESET & GLOBAL
    ========================== */

    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    html {
      scroll-behavior: smooth;
    }

    body {
      font-family: Arial, Helvetica, sans-serif;
      background: #fffaf5;
      color: #211b19;
      line-height: 1.6;
    }

    a {
      text-decoration: none;
      color: inherit;
    }

    button,
    input,
    textarea,
    select {
      font: inherit;
    }

    img {
      width: 100%;
      display: block;
    }

    .container {
      width: min(1180px, 92%);
      margin: auto;
    }

    .section {
      padding: 80px 0;
    }

    .section-label {
      color: #d75b3d;
      text-transform: uppercase;
      letter-spacing: 3px;
      font-size: 13px;
      font-weight: 800;
      margin-bottom: 10px;
    }

    .section-title {
      font-size: clamp(32px, 6vw, 56px);
      line-height: 1.05;
      letter-spacing: -2px;
      margin-bottom: 18px;
    }

    .section-description {
      color: #766b65;
      max-width: 600px;
    }

    /* =========================
       NAVBAR
    ========================== */

    .navbar {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      z-index: 1000;

      background: rgba(255, 250, 245, 0.92);
      backdrop-filter: blur(15px);

      border-bottom: 1px solid #eadfd8;
    }

    .nav-container {
      min-height: 72px;

      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 20px;
    }

    .logo {
      font-size: 22px;
      font-weight: 900;
      letter-spacing: -1px;
    }

    .logo span {
      color: #d75b3d;
    }

    .nav-links {
      display: none;
      gap: 30px;
      color: #665d58;
      font-size: 15px;
      font-weight: 600;
    }

    .nav-links a:hover {
      color: #d75b3d;
    }

    .cart-button {
      border: none;
      background: #211b19;
      color: white;

      padding: 11px 17px;
      border-radius: 50px;

      font-weight: 800;
      cursor: pointer;

      transition: 0.2s;
    }

    .cart-button:hover {
      background: #d75b3d;
      transform: translateY(-2px);
    }

    /* =========================
       HERO
    ========================== */

    .hero {
      min-height: 100vh;

      display: flex;
      align-items: center;

      padding: 120px 0 70px;

      color: white;

      background:
        linear-gradient(
          90deg,
          rgba(20, 14, 12, 0.88),
          rgba(20, 14, 12, 0.38)
        ),
        url("https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=1600&auto=format&fit=crop&q=85&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8ZXZlbnQlMjBtYW5hZ2VtZW50fGVufDB8fDB8fHww");

      background-size: cover;
      background-position: center;
    }

    .hero-content {
      max-width: 760px;
    }

    .hero-label {
      text-transform: uppercase;
      letter-spacing: 4px;
      color: #ffd399;
      font-size: 13px;
      font-weight: 800;
      margin-bottom: 18px;
    }

    .hero h1 {
      font-size: clamp(48px, 11vw, 100px);
      line-height: 0.92;
      letter-spacing: -6px;
      margin-bottom: 25px;
    }

    .hero p {
      max-width: 600px;
      font-size: 18px;
      color: #f2e9e4;
      margin-bottom: 30px;
    }

    .primary-button {
      display: inline-flex;
      align-items: center;
      justify-content: center;

      padding: 15px 25px;

      background: #d75b3d;
      color: white;

      border-radius: 50px;

      font-weight: 900;

      box-shadow: 0 12px 30px rgba(215, 91, 61, 0.35);

      transition: 0.2s;
    }

    .primary-button:hover {
      transform: translateY(-3px);
    }

    /* =========================
       PRODUCTS
    ========================== */

    .products-header {
      display: flex;
      flex-direction: column;
      gap: 20px;

      margin-bottom: 30px;
    }

    .products-carousel {
      display: flex;
      gap: 20px;

      overflow-x: auto;

      padding: 5px 3px 25px;

      scroll-snap-type: x mandatory;

      scrollbar-width: thin;
    }

    .product-card {
      flex: 0 0 82%;
      max-width: 350px;

      background: white;

      border: 1px solid #eadfd8;

      border-radius: 24px;

      overflow: hidden;

      box-shadow: 0 15px 40px rgba(52, 33, 24, 0.09);

      scroll-snap-align: start;

      transition: 0.25s;
    }

    .product-card:hover {
      transform: translateY(-6px);
    }

    .product-image {
      height: 245px;
      object-fit: cover;
    }

    .product-content {
      padding: 20px;
    }

    .product-content h3 {
      font-size: 21px;
      margin-bottom: 8px;
    }

    .product-description {
      color: #766b65;
      font-size: 14px;
      margin-bottom: 15px;
    }

    .product-bottom {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
    }

    .price {
      font-size: 20px;
      font-weight: 900;
    }

    .add-cart {
      border: none;
      background: #211b19;
      color: white;

      padding: 11px 15px;

      border-radius: 12px;

      font-weight: 800;

      cursor: pointer;
    }

    .add-cart:hover {
      background: #d75b3d;
    }

    /* =========================
       ABOUT
    ========================== */

    .about {
      background: #211b19;
      color: white;
    }

    .about-grid {
      display: grid;
      gap: 25px;
    }

    .about-text p {
      color: #d8ceca;
      max-width: 650px;
    }

    .feature {
      padding: 25px;

      border: 1px solid #4a3e39;

      background: #2b2420;

      border-radius: 20px;
    }

    .feature-icon {
      font-size: 28px;
      margin-bottom: 10px;
    }

    .feature h3 {
      margin-bottom: 7px;
    }

    .feature p {
      color: #cfc3bd;
      font-size: 14px;
    }

    /* =========================
       ORDER SECTION
    ========================== */

    .order-section {
      background: #f5eee8;
    }

    .order-wrapper {
      display: grid;
      gap: 30px;
    }

    .order-info {
      padding: 30px;

      background: #211b19;
      color: white;

      border-radius: 25px;
    }

    .order-info p {
      color: #d7ceca;
      margin-top: 15px;
    }

    .order-info ul {
      margin-top: 25px;
      padding-left: 20px;

      color: #e8dfda;
    }

    .order-form {
      background: white;

      padding: 30px;

      border-radius: 25px;

      box-shadow: 0 15px 40px rgba(52, 33, 24, 0.08);
    }

    .form-title {
      font-size: 28px;
      margin-bottom: 22px;
    }

    .form-group {
      margin-bottom: 18px;
    }

    .form-group label {
      display: block;

      font-weight: 800;

      font-size: 14px;

      margin-bottom: 7px;
    }

    .form-group input,
    .form-group textarea,
    .form-group select {
      width: 100%;

      padding: 13px 14px;

      border: 1px solid #ddd2ca;

      border-radius: 12px;

      outline: none;

      background: #fffdfb;
    }

    .form-group textarea {
      min-height: 120px;
      resize: vertical;
    }

    .form-group input:focus,
    .form-group textarea:focus,
    .form-group select:focus {
      border-color: #d75b3d;
    }

    .submit-button {
      width: 100%;

      border: none;

      padding: 15px;

      border-radius: 13px;

      background: #d75b3d;
      color: white;

      font-weight: 900;

      cursor: pointer;
    }

    .submit-button:hover {
      background: #bb472c;
    }

    /* =========================
       CONTACT
    ========================== */

    .contact-grid {
      display: grid;
      gap: 25px;
    }

    .contact-card {
      padding: 30px;

      border: 1px solid #eadfd8;

      background: white;

      border-radius: 22px;
    }

    .contact-card strong {
      display: block;
      margin-bottom: 5px;
    }

    .contact-card a {
      color: #d75b3d;
      font-weight: 800;
    }

    /* =========================
       FOOTER
    ========================== */

    footer {
      padding: 30px 0;

      border-top: 1px solid #eadfd8;

      color: #766b65;

      font-size: 14px;
    }

    .footer-container {
      display: flex;
      justify-content: space-between;
      gap: 15px;

      flex-wrap: wrap;
    }

    /* =========================
       WHATSAPP
    ========================== */

    .whatsapp-button {
      position: fixed;

      right: 18px;
      bottom: 18px;

      width: 60px;
      height: 60px;

      display: flex;
      align-items: center;
      justify-content: center;

      background: #25d366;

      color: white;

      border-radius: 50%;

      font-size: 28px;

      box-shadow: 0 12px 30px rgba(0, 0, 0, 0.25);

      z-index: 900;
    }

    /* =========================
       CART SIDEBAR
    ========================== */

    .cart-overlay {
      position: fixed;

      inset: 0;

      background: rgba(0, 0, 0, 0.45);

      z-index: 1998;

      opacity: 0;
      visibility: hidden;

      transition: 0.3s;
    }

    .cart-overlay.active {
      opacity: 1;
      visibility: visible;
    }

    .cart-sidebar {
      position: fixed;

      top: 0;
      right: 0;

      width: min(430px, 100%);

      height: 100vh;

      background: white;

      z-index: 1999;

      transform: translateX(100%);

      transition: 0.3s;

      padding: 25px;

      display: flex;
      flex-direction: column;
    }

    .cart-sidebar.active {
      transform: translateX(0);
    }

    .cart-header {
      display: flex;
      align-items: center;
      justify-content: space-between;

      border-bottom: 1px solid #eadfd8;

      padding-bottom: 18px;
    }

    .close-cart {
      width: 40px;
      height: 40px;

      border: none;

      background: #f4eee9;

      border-radius: 50%;

      cursor: pointer;
    }

    .cart-items {
      flex: 1;

      overflow-y: auto;

      padding: 20px 0;
    }

    .cart-item {
      display: flex;

      justify-content: space-between;

      gap: 15px;

      padding: 15px 0;

      border-bottom: 1px solid #eadfd8;
    }

    .cart-item h4 {
      margin-bottom: 4px;
    }

    .cart-item small {
      color: #766b65;
    }

    .remove-item {
      border: none;

      background: none;

      color: #d75b3d;

      cursor: pointer;

      font-weight: 700;
    }

    .cart-empty {
      text-align: center;

      color: #766b65;

      padding: 50px 10px;
    }

    .cart-footer {
      border-top: 1px solid #eadfd8;

      padding-top: 18px;
    }

    .cart-total {
      display: flex;
      justify-content: space-between;

      font-size: 20px;

      font-weight: 900;

      margin-bottom: 15px;
    }

    .checkout-button {
      width: 100%;

      padding: 14px;

      border: none;

      background: #d75b3d;

      color: white;

      border-radius: 12px;

      font-weight: 900;

      cursor: pointer;
    }

    /* =========================
       RESPONSIVE
    ========================== */

    @media (min-width: 700px) {
      .nav-links {
        display: flex;
      }

      .products-header {
        flex-direction: row;

        justify-content: space-between;

        align-items: end;
      }

      .product-card {
        flex-basis: 310px;
      }

      .about-grid {
        grid-template-columns: 1.4fr 1fr 1fr;
      }

      .order-wrapper {
        grid-template-columns: 0.8fr 1.2fr;
        align-items: start;
      }

      .contact-grid {
        grid-template-columns: 1fr 1fr;
      }
    }

    @media (min-width: 1000px) {
      .hero {
        padding-left: 4%;
      }
    }
  </style>
</head>

<body>

  <!-- =========================
       NAVIGATION
  ========================== -->

  <nav class="navbar">
    <div class="container nav-container">

      <a href="#" class="logo">
        Krafton <span>Heaven</span>
      </a>

      <div class="nav-links">
        <a href="#events">Events</a>
        <a href="#about">Why Us</a>
        <a href="#order">Order</a>
        <a href="#contact">Contact</a>
      </div>

      <button class="cart-button" onclick="openCart()">
        🛒 Cart
        (<span id="cartCount">0</span>)
      </button>

    </div>
  </nav>


  <!-- =========================
       HERO
  ========================== -->

  <header class="hero">

    <div class="container hero-content">

      <div class="hero-label">
        Krafton Heaven • Event Management
      </div>

      <h1>
        Events as original as you.
      </h1>

      <p>
        From intimate celebrations to unforgettable gatherings,
        Krafton Heaven turns your ideas into beautifully planned
        experiences.
      </p>

      <a href="#events" class="primary-button">
        Shop Now ↓
      </a>

    </div>

  </header>


  <!-- =========================
       EVENTS / PRODUCTS
  ========================== -->

  <section class="section" id="events">

    <div class="container">

      <div class="products-header">

        <div>
          <div class="section-label">
            Our Event Packages
          </div>

          <h2 class="section-title">
            Choose your perfect experience.
          </h2>
        </div>

        <p class="section-description">
          Browse our event packages and add the experiences
          you are interested in to your cart.
        </p>

      </div>


      <div class="products-carousel" id="productsCarousel">

        <!-- Product 1 -->

        <article class="product-card">

          <img
            class="product-image"
            src="https://images.unsplash.com/photo-1599739291060-4578e77dac5d?w=700&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8ZXZlbnQlMjBtYW5hZ2VtZW50JTIwbGlrZSUyMGxpZ2h0aW5nfGVufDB8fDB8fHww"
            alt="Event lighting decoration"
          />

          <div class="product-content">

            <h3>
              Lighting & Decoration
            </h3>

            <p class="product-description">
              Beautiful lighting and decorative arrangements
              for memorable celebrations.
            </p>

            <div class="product-bottom">

              <span class="price">
                ₹4,999
              </span>

              <button
                class="add-cart"
                onclick="addToCart(
                  'Lighting & Decoration',
                  4999
                )"
              >
                Add to Cart
              </button>

            </div>

          </div>

        </article>


        <!-- Product 2 -->

        <article class="product-card">

          <img
            class="product-image"
            src="https://images.unsplash.com/photo-1576967402682-19976eb930f2?w=700&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZXZlbnQlMjBtYW5hZ2VtZW50JTIwbGlrZSUyMHNpbmdpbmd8ZW58MHx8MHx8fDA%3D"
            alt="Live music event"
          />

          <div class="product-content">

            <h3>
              Live Music & Entertainment
            </h3>

            <p class="product-description">
              Create an energetic atmosphere with live music
              and entertainment arrangements.
            </p>

            <div class="product-bottom">

              <span class="price">
                ₹9,999
              </span>

              <button
                class="add-cart"
                onclick="addToCart(
                  'Live Music & Entertainment',
                  9999
                )"
              >
                Add to Cart
              </button>

            </div>

          </div>

        </article>


        <!-- Product 3 -->

        <article class="product-card">

          <img
            class="product-image"
            src="https://images.unsplash.com/photo-1657816925116-9bbb2a45fb6d?w=700&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8ZXZlbnQlMjBtYW5hZ2VtZW50JTIwbGlrZSUyMGludGVyaW9yJTIwZGVzaWdufGVufDB8fDB8fHww"
            alt="Event interior design"
          />

          <div class="product-content">

            <h3>
              Event Interior Design
            </h3>

            <p class="product-description">
              Elegant venue styling and interior arrangements
              designed around your event.
            </p>

            <div class="product-bottom">

              <span class="price">
                ₹14,999
              </span>

              <button
                class="add-cart"
                onclick="addToCart(
                  'Event Interior Design',
                  14999
                )"
              >
                Add to Cart
              </button>

            </div>

          </div>

        </article>


        <!-- Extra Package -->

        <article class="product-card">

          <img
            class="product-image"
            src="https://images.unsplash.com/photo-1507504031003-b417219a0fde?w=700&auto=format&fit=crop&q=80"
            alt="Wedding event"
          />

          <div class="product-content">

            <h3>
              Complete Wedding Setup
            </h3>

            <p class="product-description">
              A complete event experience combining decoration,
              lighting and venue styling.
            </p>

            <div class="product-bottom">

              <span class="price">
                ₹24,999
              </span>

              <button
                class="add-cart"
                onclick="addToCart(
                  'Complete Wedding Setup',
                  24999
                )"
              >
                Add to Cart
              </button>

            </div>

          </div>

        </article>

      </div>

    </div>

  </section>


  <!-- =========================
       ABOUT
  ========================== -->

  <section class="section about" id="about">

    <div class="container about-grid">

      <div class="about-text">

        <div class="section-label">
          Why Krafton Heaven
        </div>

        <h2 class="section-title">
          Big ideas.
          Smooth execution.
        </h2>

        <p>
          We combine creative event concepts, thoughtful planning
          and beautiful execution to make every celebration feel
          unique.
        </p>

      </div>


      <div class="feature">

        <div class="feature-icon">
          ✨
        </div>

        <h3>
          Creative Concepts
        </h3>

        <p>
          Personalized themes, decorations and event experiences.
        </p>

      </div>


      <div class="feature">

        <div class="feature-icon">
          📋
        </div>

        <h3>
          Simple Planning
        </h3>

        <p>
          Choose packages, add them to your cart and send your
          requirements directly to us.
        </p>

      </div>

    </div>

  </section>


  <!-- =========================
       ORDER FORM
  ========================== -->

  <section class="section order-section" id="order">

    <div class="container order-wrapper">


      <div class="order-info">

        <div class="section-label">
          Place Your Order
        </div>

        <h2 class="section-title">
          Let's plan your event.
        </h2>

        <p>
          Complete the form to send your event requirements.
          Your selected cart packages will automatically be
          included in the email enquiry.
        </p>

        <ul>
          <li>Select one or more event packages.</li>
          <li>Enter your contact information.</li>
          <li>Tell us about your event.</li>
          <li>Click Submit Order.</li>
        </ul>

      </div>


      <form
        class="order-form"
        id="orderForm"
        onsubmit="submitOrder(event)"
      >

        <h3 class="form-title">
          Customer Details
        </h3>


        <div class="form-group">

          <label for="customerName">
            Full Name *
          </label>

          <input
            type="text"
            id="customerName"
            name="customerName"
            placeholder="Enter your full name"
            required
          />

        </div>


        <div class="form-group">

          <label for="customerEmail">
            Email Address *
          </label>

          <input
            type="email"
            id="customerEmail"
            name="customerEmail"
            placeholder="Enter your email"
            required
          />

        </div>


        <div class="form-group">

          <label for="customerPhone">
            Phone Number *
          </label>

          <input
            type="tel"
            id="customerPhone"
            name="customerPhone"
            placeholder="Enter your phone number"
            required
          />

        </div>


        <div class="form-group">

          <label for="eventType">
            Event Type
          </label>

          <select id="eventType">

            <option value="Birthday">
              Birthday
            </option>

            <option value="Wedding">
              Wedding
            </option>

            <option value="Corporate Event">
              Corporate Event
            </option>

            <option value="Concert">
              Concert / Live Show
            </option>

            <option value="Private Party">
              Private Party
            </option>

            <option value="Other">
              Other
            </option>

          </select>

        </div>


        <div class="form-group">

          <label for="eventDate">
            Preferred Event Date
          </label>

          <input
            type="date"
            id="eventDate"
          />

        </div>


        <div class="form-group">

          <label for="guestCount">
            Approximate Number of Guests
          </label>

          <input
            type="number"
            id="guestCount"
            min="1"
            placeholder="Example: 100"
          />

        </div>


        <div class="form-group">

          <label for="message">
            Additional Requirements
          </label>

          <textarea
            id="message"
            placeholder="Tell us about your event, venue, theme, decoration requirements, etc."
          ></textarea>

        </div>


        <button
          type="submit"
          class="submit-button"
        >
          📧 Submit Order & Email Enquiry
        </button>

      </form>

    </div>

  </section>


  <!-- =========================
       CONTACT
  ========================== -->

  <section class="section" id="contact">

    <div class="container">

      <div class="section-label">
        Contact
      </div>

      <h2 class="section-title">
        Let's create something special.
      </h2>

      <div class="contact-grid">

        <div class="contact-card">

          <strong>
            Krafton Heaven
          </strong>

          <p>
            Event Management
          </p>

        </div>


        <div class="contact-card">

          <strong>
            Owner's Email
          </strong>

          <p>
            <a href="mailto:talukudit@gmail.com">
              talukudit@gmail.com
            </a>
          </p>

        </div>

      </div>

    </div>

  </section>


  <!-- =========================
       FOOTER
  ========================== -->

  <footer>

    <div class="container footer-container">

      <span>
        © 2026 Krafton Heaven
      </span>

      <span>
        Events as original as you.
      </span>

    </div>

  </footer>


  <!-- =========================
       WHATSAPP
  ========================== -->

  <a
    class="whatsapp-button"
    href="https://wa.me/9864533972"
    target="_blank"
    rel="noopener"
    aria-label="Chat with Krafton Heaven on WhatsApp"
  >
    💬
  </a>


  <!-- =========================
       CART OVERLAY
  ========================== -->

  <div
    class="cart-overlay"
    id="cartOverlay"
    onclick="closeCart()"
  ></div>


  <!-- =========================
       CART SIDEBAR
  ========================== -->

  <aside
    class="cart-sidebar"
    id="cartSidebar"
  >

    <div class="cart-header">

      <h2>
        Your Cart
      </h2>

      <button
        class="close-cart"
        onclick="closeCart()"
      >
        ✕
      </button>

    </div>


    <div
      class="cart-items"
      id="cartItems"
    >
      <div class="cart-empty">
        Your cart is empty.
      </div>
    </div>


    <div class="cart-footer">

      <div class="cart-total">

        <span>
          Total
        </span>

        <span>
          ₹<span id="cartTotal">0</span>
        </span>

      </div>

      <button
        class="checkout-button"
        onclick="goToOrderForm()"
      >
        Continue to Order Form
      </button>

    </div>

  </aside>


  <!-- =========================
       JAVASCRIPT
  ========================== -->

  <script>

    /* =========================
       CART DATA
    ========================== */

    let cart = [];


    /* =========================
       ADD TO CART
    ========================== */

    function addToCart(name, price) {

      cart.push({
        name: name,
        price: price
      });

      updateCart();

      openCart();

    }


    /* =========================
       REMOVE FROM CART
    ========================== */

    function removeFromCart(index) {

      cart.splice(index, 1);

      updateCart();

    }


    /* =========================
       UPDATE CART
    ========================== */

    function updateCart() {

      const cartItems =
        document.getElementById("cartItems");

      const cartCount =
        document.getElementById("cartCount");

      const cartTotal =
        document.getElementById("cartTotal");


      cartCount.textContent = cart.length;


      if (cart.length === 0) {

        cartItems.innerHTML = `
          <div class="cart-empty">
            Your cart is empty.
          </div>
        `;

        cartTotal.textContent = "0";

        return;
      }


      let total = 0;


      cartItems.innerHTML = cart
        .map((item, index) => {

          total += item.price;

          return `
            <div class="cart-item">

              <div>

                <h4>
                  ${item.name}
                </h4>

                <small>
                  ₹${item.price.toLocaleString("en-IN")}
                </small>

              </div>

              <button
                class="remove-item"
                onclick="removeFromCart(${index})"
              >
                Remove
              </button>

            </div>
          `;

        })
        .join("");


      cartTotal.textContent =
        total.toLocaleString("en-IN");

    }


    /* =========================
       OPEN CART
    ========================== */

    function openCart() {

      document
        .getElementById("cartSidebar")
        .classList.add("active");

      document
        .getElementById("cartOverlay")
        .classList.add("active");

    }


    /* =========================
       CLOSE CART
    ========================== */

    function closeCart() {

      document
        .getElementById("cartSidebar")
        .classList.remove("active");

      document
        .getElementById("cartOverlay")
        .classList.remove("active");

    }


    /* =========================
       GO TO ORDER FORM
    ========================== */

    function goToOrderForm() {

      closeCart();

      document
        .getElementById("order")
        .scrollIntoView({
          behavior: "smooth"
        });

    }


    /* =========================
       SUBMIT ORDER
    ========================== */

    function submitOrder(event) {

      event.preventDefault();


      if (cart.length === 0) {

        alert(
          "Please add at least one event package to your cart before submitting the order."
        );

        document
          .getElementById("events")
          .scrollIntoView({
            behavior: "smooth"
          });

        return;

      }


      const name =
        document
          .getElementById("customerName")
          .value
          .trim();


      const email =
        document
          .getElementById("customerEmail")
          .value
          .trim();


      const phone =
        document
          .getElementById("customerPhone")
          .value
          .trim();


      const eventType =
        document
          .getElementById("eventType")
          .value;


      const eventDate =
        document
          .getElementById("eventDate")
          .value;


      const guestCount =
        document
          .getElementById("guestCount")
          .value;


      const message =
        document
          .getElementById("message")
          .value
          .trim();


      const selectedPackages =
        cart
          .map(
            item =>
              `- ${item.name}: ₹${item.price.toLocaleString("en-IN")}`
          )
          .join("\n");


      const total =
        cart.reduce(
          (sum, item) =>
            sum + item.price,
          0
        );


      const emailSubject =
        "Krafton Heaven - New Event Order";


      const emailBody = `
Hello Krafton Heaven,

I would like to enquire about the following event packages:

${selectedPackages}

Total Package Value:
₹${total.toLocaleString("en-IN")}

CUSTOMER DETAILS
-------------------------
Name: ${name}
Email: ${email}
Phone: ${phone}

EVENT DETAILS
-------------------------
Event Type: ${eventType}
Preferred Date: ${eventDate || "Not specified"}
Number of Guests: ${guestCount || "Not specified"}

Additional Requirements:
${message || "None"}

Please contact me with availability, final pricing and further details.

Thank you,
${name}
      `.trim();


      const mailto =
        "mailto:talukudit@gmail.com" +
        "?subject=" +
        encodeURIComponent(emailSubject) +
        "&body=" +
        encodeURIComponent(emailBody);


      window.location.href = mailto;

    }


    /* =========================
       INITIAL CART
    ========================== */

    updateCart();

  </script>

</body>
</html>
```
