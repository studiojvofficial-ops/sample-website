import React, { useState } from 'react';
import axios from 'axios';

function App() {
  const [user, setUser] = useState(null); // User login check karne ke liye
  const [phone, setPhone] = useState(''); // Mobile number store karne ke liye
  const [orderStatus, setOrderStatus] = useState(null); // Tracking status ke liye
  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('All');
  const handleLogout = () => setUser(null);

  const [currentImg, setCurrentImg] = useState(0);
  const bannerImgs = [
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200",
    "https://images.unsplash.com/photo-1543353071-873f17a7a088?w=1200",
    "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1200"
  ];

  // Ye hissa images ko har 4 second mein badal dega
  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImg((prev) => (prev + 1) % bannerImgs.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const menu = [
    { id: 1, name: 'Truffle Mushroom Burger', price: 180, cat: 'Fast Food', rating: 4.9, img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500' },
    { id: 2, name: 'Peri-Peri Loaded Fries', price: 120, cat: 'Snacks', rating: 4.7, img: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?w=500' },
    { id: 3, name: 'Iced Caramel Macchiato', price: 150, cat: 'Drinks', rating: 4.8, img: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500' },
    { id: 4, name: 'Farmhouse Fresh Pizza', price: 299, cat: 'Fast Food', rating: 4.6, img: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=500' },
    { id: 5, name: 'Grilled Paneer Wrap', price: 140, cat: 'Snacks', rating: 4.5, img: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=500' },
  ];

  const filteredItems = menu.filter(item => 
    (category === 'All' || item.cat === category) &&
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

// 1. Login Function
  const handleLogin = (e) => {
    e.preventDefault();
    if (phone.length === 10) {
      setUser({ phone: phone });
    } else {
      alert("Kripya 10-digit mobile number daalein");
    }
  };

  // 2. Order Place karne ka function
  const placeOrder = async () => {
    try {
      const orderData = {
        phone: user.phone,
        items: cart,
        total: cart.reduce((a, b) => a + b.price * b.qty, 0),
        status: "Preparing"
      };
      await axios.post('http://localhost:5000/api/order', orderData);
      setOrderStatus("Preparing"); // Tracking bar dikhane ke liye
      setCart([]); // Cart khali karne ke liye
      alert("Order Successfully bhej diya gaya hai!");
    } catch (err) {
      alert("Server connected nahi hai!");
    }
  };

   if (!user) {
    return (
      <div style={{ height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', background: 'url(https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=1200) center/cover' }}>
        {/* Glass Effect Overlay */}
        <div style={{ background: 'rgba(255, 255, 255, 0.15)', backdropFilter: 'blur(15px)', padding: '50px', borderRadius: '40px', border: '1px solid rgba(255,255,255,0.2)', textAlign: 'center', width: '400px', boxShadow: '0 25px 50px rgba(0,0,0,0.3)' }}>
          <h1 style={{ color: 'white', fontWeight: '900', letterSpacing: '2px', fontSize: '36px', marginBottom: '5px' }}>JV STUDIO</h1>
          <p style={{ color: 'white', opacity: 0.8, marginBottom: '35px' }}>Authentic Flavors, Delivered.</p>
          <form onSubmit={handleLogin}>
            <input 
              type="number" 
              placeholder="Enter Mobile Number" 
              value={phone} 
              onChange={(e) => setPhone(e.target.value)} 
              style={{ width: '100%', padding: '18px', borderRadius: '15px', border: 'none', marginBottom: '20px', fontSize: '16px', outline: 'none', background: 'white' }} 
            />
            <button style={{ width: '100%', padding: '18px', background: '#E74C3C', color: 'white', border: 'none', borderRadius: '15px', fontWeight: 'bold', cursor: 'pointer', fontSize: '18px', boxShadow: '0 10px 20px rgba(231,76,60,0.3)' }}>Start Ordering →</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: '#FDFEFE', minHeight: '100vh', fontFamily: "'Segoe UI', Roboto, sans-serif" }}>
      
      {/* --- 🌟 Glassmorphism Navbar --- */}
      <nav style={{ position: 'sticky', top: 0, background: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(10px)', borderBottom: '1px solid #eee', padding: '15px 5%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 1000 }}>
        <h2 style={{ color: '#E74C3C', fontWeight: '800', letterSpacing: '-1px', margin: 0 }}>JV STUDIO <span style={{color:'#2C3E50'}}>KITCHEN</span></h2>
        
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          {/* --- YE CODE NAVBAR KE ANDAR ADD KAREIN --- */}
          <span style={{ display: 'inline-block', width: '10px', height: '10px', background: '#2ed573', borderRadius: '50%', boxShadow: '0 0 10px #2ed573' }}></span>
          
          <div style={{ fontSize: '14px', color: '#7F8C8D' }}>
            📱 {user.phone} | <span onClick={handleLogout} style={{color: '#E74C3C', cursor: 'pointer', fontWeight: 'bold'}}>Logout</span>
          </div>
          <input 
            type="text" 
            placeholder="Search your favorite food..." 
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ padding: '10px 20px', borderRadius: '30px', border: '1px solid #ddd', width: '300px',transition: '0.4s',outline: 'none', fontSize: '14px' }}
            onFocus={(e) => e.target.style.width = '400px'} // Click karne par 400px
  onBlur={(e) => e.target.style.width = '300px'}  // Bahar click karne par wapas 300px
          />
          <div style={{ position: 'relative', cursor: 'pointer' }}>
             <span style={{fontSize: '24px'}}>🛒</span>
             <span style={{ position: 'absolute', top: '-5px', right: '-10px', background: '#E74C3C', color: 'white', borderRadius: '50%', padding: '2px 7px', fontSize: '12px', fontWeight: 'bold' }}>{cart.length}</span>
          </div>
        </div>
      </nav>

{orderStatus && (
  <div style={{ background: '#2ed573', color: 'white', padding: '12px', textAlign: 'center', fontWeight: 'bold' }}>
    🚀 Order Status: {orderStatus} | Hum aapka khana taiyar kar rahe hain!
  </div>
)}

      {/* --- 🎨 Professional Hero Section --- */}
      <div style={{ width: '90%', margin: '20px auto', height: '350px', borderRadius: '30px', overflow: 'hidden', position: 'relative' }}>
        <img src={bannerImgs[currentImg]} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: '1s ease-in-out' }} />
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'linear-gradient(to right, rgba(0,0,0,0.8), transparent)', display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingLeft: '50px', color: 'white' }}>
          <h1 style={{ fontSize: '48px', marginBottom: '10px' }}>Premium Taste,<br/> Delivered Fast.</h1>
          <p style={{ fontSize: '18px', opacity: 0.9 }}>Get 40% OFF on your first 3 orders!</p>
          <button style={{ background: '#E74C3C', color: 'white', border: 'none', padding: '15px 40px', borderRadius: '50px', fontWeight: 'bold', width: 'fit-content', marginTop: '20px', cursor: 'pointer', boxShadow: '0 10px 20px rgba(231,76,60,0.3)' }}>Order Now</button>
        </div>
      </div>

      {/* --- 📁 Modern Filters --- */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', padding: '40px 0' }}>
        {['All', 'Fast Food', 'Snacks', 'Drinks'].map(cat => (
          <button 
            key={cat} 
            onClick={() => setCategory(cat)}
            style={{ padding: '12px 30px', borderRadius: '50px', border: 'none', background: category === cat ? '#2C3E50' : '#F4F7F6', color: category === cat ? 'white' : '#5D6D7E', cursor: 'pointer', transition: '0.3s', fontWeight: '600' }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* --- 🍱 Product Grid --- */}
      <div style={{ maxWidth: '1200px', margin: 'auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '30px', padding: '0 20px 100px 20px' }}>
        {filteredItems.map(item => (
          <div key={item.id} className="food-card"
               style={{ background: 'white', borderRadius: '25px', overflow: 'hidden', boxShadow: '0 15px 35px rgba(0,0,0,0.05)', transition: '0.3s' }}// --- YE DO LINES STYLE KE BAAD ADD KAREIN ---
               onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.03)'} 
               onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            <div style={{ position: 'relative' }}>
              <img src={item.img} style={{ width: '100%', height: '220px', objectFit: 'cover' }} alt={item.name} />
              {/* Agar rating 4.7 se zyada hai toh POPULAR tag dikhega */}
  {item.rating > 4.7 && (
    <div style={{ position: 'absolute', top: '15px', left: '15px', background: '#FFD700', color: '#000', padding: '4px 12px', borderRadius: '10px', fontSize: '10px', fontWeight: 'bold', zIndex: 10 }}>
      🔥 POPULAR
    </div>
  )}
              <div style={{ position: 'absolute', top: '15px', right: '15px', background: 'white', padding: '5px 12px', borderRadius: '20px', fontWeight: 'bold', fontSize: '14px' }}>⭐ {item.rating}</div>
            </div>
            <div style={{ padding: '20px' }}>
              <h3 style={{ margin: '0 0 10px 0', fontSize: '20px', color: '#2C3E50' }}>{item.name}</h3>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '22px', fontWeight: '800', color: '#E74C3C' }}>₹{item.price}</span>
                <button 
  onClick={() => {
    const existing = cart.find(i => i.id === item.id);

    if (existing) {
      setCart(cart.map(i =>
        i.id === item.id ? { ...i, qty: i.qty + 1 } : i
      ));
    } else {
      setCart([...cart, { ...item, qty: 1 }]);
    }
  }}
  style={{
    background: '#2C3E50',
    color: 'white',
    border: 'none',
    width: '45px',
    height: '45px',
    borderRadius: '15px',
    fontSize: '20px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  }}
>
  ➕
</button>
              </div>
            </div>
          </div>
        ))}
        {/* --- EMPTY STATE START --- */}
{/* 1. Ye tabhi dikhega jab filteredItems ki ginti (length) 0 hogi */}
{filteredItems.length === 0 && (
  <div style={{ 
    textAlign: 'center', 
    gridColumn: '1/-1', // 2. Ye line zaroori hai taaki message poori screen ke beech mein aaye
    padding: '80px 20px' 
  }}>
    {/* 3. Ek bada icon taaki user ko samajh aaye kuch nahi mila */}
    <div style={{ fontSize: '60px', marginBottom: '20px' }}>🔍</div>
    
    <h3 style={{ color: '#2C3E50', margin: '0 0 10px 0', fontSize: '24px' }}>
      Swaad nahi mila!
    </h3>
    
    <p style={{ color: '#7f8c8d', fontSize: '16px' }}>
      Maaf kijiye, humne bahut dhundha par is naam ka koi khana nahi mila.
    </p>

    {/* 4. Ek 'Reset' button taaki user wapas saare items dekh sake */}
    <button 
      onClick={() => {
        setSearchTerm(''); // Search khali kar dega
        setCategory('All'); // Category ko wapas 'All' kar dega
      }}
      style={{ 
        marginTop: '25px', 
        padding: '12px 30px', 
        background: '#E74C3C', 
        color: 'white', 
        border: 'none', 
        borderRadius: '50px', 
        fontWeight: 'bold',
        cursor: 'pointer',
        boxShadow: '0 10px 20px rgba(231,76,60,0.2)'
      }}
    >
      Saara Menu Wapas Dekhein
    </button>
  </div>
)}
{/* --- EMPTY STATE END --- */}
      </div>

      {/* --- PROGRESS BAR START --- */}
<div style={{ width: '100%', marginBottom: '15px' }}>
  <p style={{ fontSize: '13px', margin: '0 0 8px 0', color: 'white' }}>
    {/* Logic: Agar total 500 se upar hai toh 'Free Delivery' dikhao, nahi toh bacha hua amount dikhao */}
    {cart.reduce((a, b) => a + (b.price * b.qty), 0) >= 500 
      ? "🎉 Badhai ho! Muft Delivery (Free Delivery) milegi." 
      : `Sirf ₹${500 - cart.reduce((a, b) => a + (b.price * b.qty), 0)} aur jodein Free Delivery ke liye`}
  </p>
  
  {/* Bahar wali gray line */}
  <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.2)', borderRadius: '10px' }}>
    {/* Andar wali green line jo progress ke hisaab se badhegi */}
    <div style={{ 
      width: `${Math.min((cart.reduce((a, b) => a + (b.price * b.qty), 0) / 500) * 100, 100)}%`, 
      height: '100%', 
      background: '#2ed573', 
      borderRadius: '10px', 
      transition: '0.6s ease-in-out' 
    }}></div>
  </div>
</div>
{/* --- PROGRESS BAR END --- */}

      {/* --- 🛍️ Checkout Bar --- */}
      {cart.length > 0 && (
        <div style={{ position: 'fixed', bottom: '20px', left: '50%', transform: 'translateX(-50%)', background: '#2C3E50', color: 'white', width: '90%', maxWidth: '800px', padding: '20px 40px', borderRadius: '100px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 20px 40px rgba(0,0,0,0.4)', zIndex: 2000 }}>
          <div>
            <span style={{ opacity: 0.7, fontSize: '14px' }}>{cart.length} Items Selected</span>
            <h3 style={{ margin: 0 }}>Total: ₹{cart.reduce((a, b) => a + (b.price * b.qty), 0)}</h3>
          </div>
          <button 
  onClick={placeOrder} 
  style={{ background: '#E74C3C', color: 'white', border: 'none', padding: '15px 40px', borderRadius: '50px', fontWeight: 'bold', fontSize: '16px', cursor: 'pointer' }}
>
  Place Order →
</button>
        </div>
      )}
      {/* --- FOOTER SECTION --- */}
      <footer style={{ background: '#2C3E50', color: 'white', padding: '50px 5%', marginTop: '50px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '30px' }}>
          <div style={{ flex: 1, minWidth: '250px' }}>
            <h2 style={{ color: '#E74C3C' }}>JV STUDIO KITCHEN</h2>
            <p style={{ opacity: 0.7 }}>Sitapur ka sabse bharosemand food partner. Hum laate hain swaad seedhe aapke ghar tak.</p>
          </div>
          <div style={{ flex: 1, minWidth: '150px' }}>
            <h4>Contact Us</h4>
            <p style={{ opacity: 0.7 }}>📍 Jaitanpur, Kamlapur, Sitapur</p>
            <p style={{ opacity: 0.7 }}>📞 +91 91XXXXXXXX</p>
          </div>
        </div>
        <div style={{ textAlign: 'center', marginTop: '40px', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '20px', fontSize: '12px', opacity: 0.5 }}>
          © 2026 JV STUDIO | Created by Kamla Kant
        </div>
      </footer>
    </div>
  );
}

export default App;