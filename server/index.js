const express = require('express');
const mongoose = require('mongoose');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

app.use(cors());
app.use(express.json());

// 1. Database Connection (Aapki digital almari)
mongoose.connect('mongodb://127.0.0.1:27017/sample_restaurant')
.then(() => console.log("Database Connected!"))
.catch(err => console.log("DB Error:", err));

// 2. Order Database ka structure
const OrderSchema = new mongoose.Schema({
    customerName: String,
    address: String,
    items: Array,
    total: Number,
    status: { type: String, default: 'Pending' }
});
const Order = mongoose.model('Order', OrderSchema);

// 3. Naya Order lene wali API
app.post('/api/order', async (req, res) => {
    const newOrder = new Order(req.body);
    await newOrder.save();
    
    // 🔔 Admin ko signal bhejna (Real-time Notification)
    io.emit('admin-notification', newOrder); 
    res.status(200).send({ message: "Order Received!" });
});

// 4. Server Start karna
server.listen(5000, () => {
    console.log("Server chal raha hai: http://localhost:5000");
});