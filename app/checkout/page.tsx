"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Checkout() {
  const router = useRouter();
  const [items, setItems] = useState<any[]>([]);
  const [discountApplied, setDiscountApplied] = useState(false);
  const [discountAmount, setDiscountAmount] = useState(0);
  const [subtotal, setSubtotal] = useState(0);
  const [state, setState] = useState("");
  const [discountCode, setDiscountCode] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("razorpay");
  const [isReady, setIsReady] = useState(false);

  // Form states
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const loadCart = () => {
    const CartObj = (window as any).Cart;
    const ProductsObj = (window as any).PRODUCTS;
    if (CartObj && ProductsObj) {
      const cartItems = CartObj.getItems();
      setItems(cartItems);
      setSubtotal(CartObj.getTotal());
      setIsReady(true);
    } else {
      setTimeout(loadCart, 100);
    }
  };

  useEffect(() => {
    loadCart();
    
    // Set up a listener for storage events or a custom event if Cart triggers it
    const handleCartUpdate = () => {
      loadCart();
    };
    window.addEventListener('cartUpdated', handleCartUpdate);
    return () => window.removeEventListener('cartUpdated', handleCartUpdate);
  }, []);

  const total = subtotal - discountAmount;
  const shippingCost = state ? 150 : 0;
  const finalTotal = total + shippingCost;

  const showToast = (msg: string) => {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = msg;
    document.body.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => { toast.classList.remove('show'); setTimeout(() => toast.remove(), 300); }, 2500);
  };

  const applyDiscount = () => {
    const code = discountCode.trim().toUpperCase();
    if (code === 'ASHSKY10') {
      setDiscountApplied(true);
      setDiscountAmount(Math.round(subtotal * 0.1));
      showToast('Discount applied! 10% off');
    } else if (code === 'WELCOME5') {
      setDiscountApplied(true);
      setDiscountAmount(Math.round(subtotal * 0.05));
      showToast('Discount applied! 5% off');
    } else {
      showToast('Invalid discount code');
    }
  };

  const [orderComplete, setOrderComplete] = useState(false);

  const placeOrder = () => {
    if (!email || !name || !phone || !state) {
      showToast('Please fill in all required fields');
      return;
    }

    if (items.length === 0) {
      showToast('Your cart is empty');
      return;
    }

    if (paymentMethod === 'razorpay') {
      showToast('Redirecting to Razorpay...');
      setTimeout(() => {
        (window as any).Cart.clear();
        setOrderComplete(true);
      }, 2000);
    } else {
      (window as any).Cart.clear();
      setOrderComplete(true);
    }
  };

  if (orderComplete) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '40px', fontFamily: 'var(--font-primary)' }}>
        <div>
          <div style={{ fontSize: '4rem', marginBottom: '16px', color: '#00b090' }}>&#10004;</div>
          <h1 style={{ color: '#2f1c6a', marginBottom: '12px' }}>Order Confirmed!</h1>
          <p style={{ color: '#666', marginBottom: '8px' }}>Thank you, {name}! Your {paymentMethod === 'cod' ? 'COD ' : ''}order has been placed successfully.</p>
          <p style={{ color: '#666', marginBottom: '24px' }}>A confirmation email will be sent to <strong>{email}</strong></p>
          <p style={{ color: '#999', fontSize: '0.85rem', marginBottom: '24px' }}>Order ID: #ASH{Date.now().toString().slice(-8)} {paymentMethod === 'cod' ? '| Payment: Cash on Delivery' : ''}</p>
          <Link href="/" style={{ display: 'inline-block', padding: '12px 28px', background: '#673de6', color: 'white', borderRadius: '8px', fontWeight: 600, textDecoration: 'none' }}>Back to Home</Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <header style={{ borderBottom: '1px solid #eee', padding: '16px 0', textAlign: 'center' }}>
        <Link href="/">
          <img src="/assets/images/logo.png" alt="ASHSKY CHEM" style={{ height: '50px', margin: '0 auto' }} />
        </Link>
      </header>

      <section style={{ paddingTop: '60px', paddingBottom: '40px', backgroundColor: '#ffffff' }}>
        <div className="container">
          <h1 style={{ fontSize: '4.8rem', fontWeight: 300, color: 'var(--color-primary)', letterSpacing: '-1.5px', maxWidth: '800px', lineHeight: '1.05', marginBottom: '50px' }}>
            Secure Checkout
          </h1>
          <div style={{ display: 'flex', gap: '32px', borderBottom: '1px solid #e5e7eb', marginBottom: '20px' }}>
            <span style={{ fontSize: '1.05rem', fontWeight: 500, color: 'var(--color-primary)', borderBottom: '2px solid var(--color-primary)', paddingBottom: '12px', marginBottom: '-1px', cursor: 'pointer' }}>Payment &amp; Delivery</span>
          </div>
        </div>
      </section>

      <div className="container">
        <div className="checkout-layout">
          {/* Left: Form */}
          <div className="checkout-form-section">
            <h2>Contact</h2>
            <div className="form-group">
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="form-control" placeholder="Email" required />
            </div>

            <h3>Delivery</h3>
            <div className="form-group">
              <input type="text" value={name} onChange={e => setName(e.target.value)} className="form-control" placeholder="Full name" required />
            </div>
            <div className="form-group">
              <select className="form-select" defaultValue="IN">
                <option value="IN">India</option>
                <option value="US">United States</option>
                <option value="GB">United Kingdom</option>
                <option value="AE">UAE</option>
                <option value="SA">Saudi Arabia</option>
                <option value="NP">Nepal</option>
                <option value="BD">Bangladesh</option>
                <option value="LK">Sri Lanka</option>
              </select>
            </div>
            <div className="form-group">
              <input type="text" className="form-control" placeholder="Address" required />
            </div>
            <div className="form-row">
              <div className="form-group">
                <input type="text" className="form-control" placeholder="City" required />
              </div>
              <div className="form-group">
                <select className="form-select" value={state} onChange={e => setState(e.target.value)}>
                  <option value="">State</option>
                  <option>Andhra Pradesh</option>
                  <option>Bihar</option>
                  <option>Chhattisgarh</option>
                  <option>Delhi</option>
                  <option>Goa</option>
                  <option>Gujarat</option>
                  <option>Haryana</option>
                  <option>Jharkhand</option>
                  <option>Karnataka</option>
                  <option>Kerala</option>
                  <option>Madhya Pradesh</option>
                  <option>Maharashtra</option>
                  <option>Odisha</option>
                  <option>Punjab</option>
                  <option>Rajasthan</option>
                  <option>Tamil Nadu</option>
                  <option>Telangana</option>
                  <option>Uttar Pradesh</option>
                  <option>West Bengal</option>
                </select>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <input type="text" className="form-control" placeholder="PIN code" required />
              </div>
              <div className="form-group">
                <div className="phone-input-group">
                  <div className="phone-prefix">
                    <span>&#127470;&#127473;</span>
                    <span>&#9662;</span>
                  </div>
                  <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="Phone number" required />
                </div>
              </div>
            </div>

            <h3>Shipping method</h3>
            {state ? (
              <div style={{ padding: '16px', border: '1px solid #ddd', borderRadius: 'var(--radius)', background: '#fafafa' }}>
                Standard Shipping (\u20b9150)
              </div>
            ) : (
              <div className="shipping-placeholder">
                Enter delivery details to view shipping options
              </div>
            )}

            <h3>Payment</h3>
            <div className="payment-methods">
              <label className={`payment-option ${paymentMethod === 'razorpay' ? 'selected' : ''}`} onClick={() => setPaymentMethod('razorpay')}>
                <input type="radio" name="payment" value="razorpay" readOnly checked={paymentMethod === 'razorpay'} />
                <span className="payment-label">Razorpay</span>
                <div className="payment-icons">
                  <span className="payment-icon-pill">VISA</span>
                  <span className="payment-icon-pill">MC</span>
                  <span className="payment-icon-pill">AMEX</span>
                  <span className="payment-icon-pill">RuPay</span>
                  <span className="payment-icon-pill">UPI</span>
                </div>
              </label>
              <label className={`payment-option ${paymentMethod === 'cod' ? 'selected' : ''}`} onClick={() => setPaymentMethod('cod')}>
                <input type="radio" name="payment" value="cod" readOnly checked={paymentMethod === 'cod'} />
                <span className="payment-label">Cash on Delivery</span>
              </label>
            </div>

            <div style={{ marginTop: '30px' }}>
              <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '16px', fontSize: '1rem' }} onClick={placeOrder}>
                Place Order
              </button>
            </div>
            <p style={{ marginTop: '12px', fontSize: '0.8rem', color: 'var(--color-gray)', textAlign: 'center' }}>
              By placing this order you agree to our terms and conditions.
            </p>
          </div>

          {/* Right: Order Summary */}
          <div className="checkout-summary">
            <div>
              {items.length === 0 ? (
                <p style={{ textAlign: 'center', color: 'var(--color-gray)', padding: '30px 0' }}>Your cart is empty. <Link href="/store" style={{ color: 'var(--color-primary)' }}>Go to Store</Link></p>
              ) : (
                items.map((item, idx) => {
                  const p = (window as any).PRODUCTS?.find((prod: any) => prod.id === item.id);
                  if (!p) return null;
                  return (
                    <div className="checkout-item" key={idx}>
                      <div className="checkout-img-wrap">
                        <img src={p.image} alt={p.name} />
                        <span className="qty-badge">{item.qty}</span>
                      </div>
                      <div className="checkout-item-info">
                        <h4>{p.name}</h4>
                      </div>
                      <span className="checkout-item-price">&#8377;{(p.price * item.qty).toLocaleString('en-IN')}</span>
                    </div>
                  );
                })
              )}
            </div>
            <div className="discount-row">
              <input type="text" placeholder="Enter discount code" value={discountCode} onChange={e => setDiscountCode(e.target.value)} />
              <button onClick={applyDiscount}>Apply</button>
            </div>
            {items.length > 0 && (
              <div className="checkout-totals">
                <div className="row">
                  <span>Subtotal</span>
                  <span>&#8377;{subtotal.toLocaleString('en-IN')}</span>
                </div>
                {discountApplied && (
                  <div className="row" style={{ color: 'var(--color-success)' }}>
                    <span>Discount</span>
                    <span>-&#8377;{discountAmount.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="row">
                  <span>Shipping</span>
                  <span>{state ? '₹150' : 'Choose shipping destination'}</span>
                </div>
                <div className="row total">
                  <span>Total</span>
                  <span>&#8377;{finalTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
