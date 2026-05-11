import React, { useState } from 'react';
import './App.css';

const App = () => {
  const [selectedColor, setSelectedColor] = useState('#6366f1');
  const [lang, setLang] = useState('ka');
  const [cart, setCart] = useState([]);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState('idle');

  const content = {
    ka: {
      slogan: "ჩვენი პროდუქცია მყიდველს ხედვის თავისუფლებას ანიჭებს",
      title: "ფერების სტუდია",
      subtitle: "აირჩიეთ თქვენი იდეალური ტონი",
      cart: "კალათა",
      total: "სულ:",
      checkout: "გადახდა",
      confirmTitle: "გადახდა წარმატებულია!",
      confirmSub: "თქვენი საღებავი გზაშია.",
      buy: "კალათაში დამატება",
      previewTitle: "კედლის პრევიუ",
      back: "უკან",
      close: "დახურვა",
      founderTitle: "დამფუძნებლის შესახებ",
      founderName: "ლაშა დარჩია",
      founderBio: "ლაშა დარჩია არის პიონერი, რომელმაც საფუძვლიანად შეისწავლა და განავითარა საღებავების ბიზნესი საქართველოში. მისი ხედვით, ფერი არ არის მხოლოდ საფარი — ეს არის თვითგამოხატვისა და თავისუფლების საშუალება.",
      products: [
        { id: 1, name: 'პრემიუმ მატი', price: 45, size: '1ლ' },
        { id: 2, name: 'ინდუსტრიული გლანსი', price: 120, size: '5ლ' },
        { id: 3, name: 'ექსტერიერის საღებავი', price: 75, size: '2.5ლ' }
      ]
    },
    en: {
      slogan: "Our products grant freedom of vision for the buyers",
      title: "Chroma Studio",
      subtitle: "Find your perfect shade",
      cart: "Cart",
      total: "Total:",
      checkout: "Checkout",
      confirmTitle: "Payment Successful!",
      confirmSub: "Your custom paint is on the way.",
      buy: "Add to Cart",
      previewTitle: "Wall Preview",
      back: "Back",
      close: "Close",
      founderTitle: "About the Founder",
      founderName: "Lasha Darchia",
      founderBio: "Lasha Darchia is a pioneer who explored and revolutionized the paint business in Georgia. His vision transformed paint from a simple coating into a medium of self-expression and creative freedom.",
      products: [
        { id: 1, name: 'Premium Matte', price: 25, size: '1L' },
        { id: 2, name: 'Industrial Gloss', price: 85, size: '5L' },
        { id: 3, name: 'Exterior Protection', price: 45, size: '2.5L' }
      ]
    }
  };

  const t = content[lang];

  const addToCart = (product) => {
    setCart([...cart, { ...product, color: selectedColor }]);
  };

  const handlePayment = () => {
    setPaymentStatus('processing');
    setTimeout(() => {
      setPaymentStatus('success');
      setCart([]);
    }, 2000);
  };

  const totalPrice = cart.reduce((acc, item) => acc + item.price, 0);

  return (
    <div className="app-wrapper">
      <div className="slogan-bar">
        <p>{t.slogan}</p>
      </div>

      <nav className="navbar">
        <div className="logo">{t.title}</div>
        <div className="nav-controls">
          <button className="cart-btn" onClick={() => setIsCheckingOut(true)}>
            🛒 {t.cart} ({cart.length})
          </button>
          <button className="lang-toggle" onClick={() => setLang(lang === 'en' ? 'ka' : 'en')}>
            {lang === 'en' ? 'ქართული' : 'English'}
          </button>
        </div>
      </nav>

      <header className="hero-section">
        <div className="hero-text">
          <h1>{t.subtitle}</h1>
          <div className="input-wrapper">
            <input type="color" value={selectedColor} onChange={(e) => setSelectedColor(e.target.value)} />
            <code className="hex-text">{selectedColor.toUpperCase()}</code>
          </div>
        </div>
        <div className="visualizer-card" style={{ backgroundColor: selectedColor }}>
          <div className="glass-overlay"><h3>{t.previewTitle}</h3></div>
        </div>
      </header>

      <main className="shop-grid">
        {t.products.map(p => (
          <div key={p.id} className="paint-card">
            <div className="product-visual">
              <div className="bucket">
                <div className="bucket-handle"></div>
                <div className="bucket-body" style={{ background: `linear-gradient(145deg, ${selectedColor}, #1a1a1a)` }}>
                  <div className="bucket-label">{p.size}</div>
                </div>
                <div className="bucket-lid"></div>
              </div>
            </div>
            <div className="product-info">
              <h3>{p.name}</h3>
              <p className="price">{lang === 'ka' ? `${p.price}₾` : `$${p.price}`}</p>
              <button className="buy-button" onClick={() => addToCart(p)}>{t.buy}</button>
            </div>
          </div>
        ))}
      </main>

      <section className="founder-section">
        <div className="founder-card">
          <div className="founder-image-placeholder">
            <span>LD</span>
          </div>
          <div className="founder-text">
            <p className="founder-label">{t.founderTitle}</p>
            <h2 className="founder-name">{t.founderName}</h2>
            <p className="founder-description">{t.founderBio}</p>
          </div>
        </div>
      </section>

      {isCheckingOut && (
        <div className="modal-overlay">
          <div className="modal-content">
            {paymentStatus === 'success' ? (
              <div className="success-view">
                <div className="check-icon">✓</div>
                <h2>{t.confirmTitle}</h2>
                <p>{t.confirmSub}</p>
                <button className="buy-button" onClick={() => {setIsCheckingOut(false); setPaymentStatus('idle')}}>
                  {t.close}
                </button>
              </div>
            ) : (
              <>
                <h2>{t.cart}</h2>
                <div className="cart-list">
                  {cart.length === 0 ? <p>Empty</p> : cart.map((item, index) => (
                    <div key={index} className="cart-item">
                      <div className="item-meta">
                        <span>{item.name}</span>
                        <div className="mini-color" style={{backgroundColor: item.color}}></div>
                      </div>
                      <span className="item-price">{lang === 'ka' ? `${item.price}₾` : `$${item.price}`}</span>
                    </div>
                  ))}
                </div>
                <div className="total-section">
                  <div className="total-row">
                    <span>{t.total}</span>
                    <span className="total-amount">{lang === 'ka' ? `${totalPrice}₾` : `$${totalPrice}`}</span>
                  </div>
                  <button 
                    className="pay-btn" 
                    disabled={paymentStatus === 'processing' || cart.length === 0}
                    onClick={handlePayment}
                  >
                    {paymentStatus === 'processing' ? "..." : t.checkout}
                  </button>
                  <button className="close-link" onClick={() => setIsCheckingOut(false)}>{t.back}</button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      <div className="spray-corner left" style={{ color: selectedColor }} />
      <div className="spray-corner right" style={{ color: selectedColor }} />
    </div>
  );
};

export default App;