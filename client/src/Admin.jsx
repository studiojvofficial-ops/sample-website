import React, { useEffect, useState } from 'react';
import io from 'socket.io-client';

// Backend se connect karne ke liye
const socket = io('http://localhost:5000');

function Admin() {
  const [orders, setOrders] = useState([]);
  
  // 🔔 Notification Sound ki file (Public folder me honi chahiye)
  const playSound = () => {
    const audio = new Audio('https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3');
    audio.play();
  };

  useEffect(() => {
    // Jab naya order aaye
    socket.on('admin-notification', (newOrder) => {
      setOrders((prev) => [newOrder, ...prev]);
      playSound(); // Bell Bajao 🔔
      alert("⚠️ Naya Order Aaya Hai!");
    });

    return () => socket.off('admin-notification');
  }, []);

  const updateStatus = (id, status) => {
    alert(`Order ${id} ko ${status} kar diya gaya hai.`);
    setOrders(orders.filter(order => order._id !== id)); // List se hatane ke liye
  };

  return (
    <div style={{ padding: '30px', backgroundColor: '#2f3542', minHeight: '100vh', color: 'white', fontFamily: 'Arial' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #57606f', paddingBottom: '20px' }}>
        <h1>📊 Professional Admin Dashboard</h1>
        <div style={{ background: '#ff4757', padding: '10px 20px', borderRadius: '10px' }}>
          Live Orders: {orders.length}
        </div>
      </div>

      <div style={{ marginTop: '30px', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
        {orders.length === 0 && <p>Koi naya order nahi hai... ☕</p>}
        
        {orders.map((order, index) => (
          <div key={index} style={{ backgroundColor: 'white', color: '#2f3542', padding: '20px', borderRadius: '15px', boxShadow: '0 10px 20px rgba(0,0,0,0.3)' }}>
            <h3 style={{ color: '#ff4757', margin: '0 0 10px 0' }}>👤 {order.customerName}</h3>
            <p>📍 <b>Address:</b> {order.address}</p>
            <p>🍔 <b>Items:</b> {order.items.map(i => i.name).join(', ')}</p>
            <p style={{ fontSize: '20px', fontWeight: 'bold' }}>💰 Total: ₹{order.total}</p>
            <hr />
            <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
              <button 
                onClick={() => updateStatus(order._id, 'Preparing')}
                style={{ flex: 1, padding: '10px', backgroundColor: '#2ed573', border: 'none', color: 'white', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}
              >
                📦 Accept
              </button>
              <button 
                onClick={() => updateStatus(order._id, 'Rejected')}
                style={{ flex: 1, padding: '10px', backgroundColor: '#ff4757', border: 'none', color: 'white', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}
              >
                ❌ Reject
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Admin;