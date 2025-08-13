const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');
const parcelRoutes = require('./routes/parcelRoutes');

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: '*' },
});

global._io = io; // make io available globally

app.use(cors());
app.use(express.json());

app.use('/api', authRoutes);
app.use('/api', parcelRoutes);

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => console.log("MongoDB connected"))
  .catch((err) => console.error(err));

// Socket.IO handlers
io.on('connection', (socket) => {
  socket.on('joinParcelRoom', (parcelId) => {
    socket.join(parcelId);
  });

  socket.on('leaveParcelRoom', (parcelId) => {
    socket.leave(parcelId);
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
