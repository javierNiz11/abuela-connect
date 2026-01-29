const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*", // En prod deberíamos restringir esto
    methods: ["GET", "POST"]
  }
});

// Estado simple en memoria
// En una app real, esto iría a una BD
let medicationSchedule = [
  // Ejemplo: { id: 1, time: '14:30', label: 'Pastilla de la presión' }
];

io.on('connection', (socket) => {
  console.log('Usuario conectado:', socket.id);

  socket.on('join_room', (room) => {
    socket.join(room);
    console.log(`Usuario ${socket.id} se unió a la sala: ${room}`);
  });

  // Señalización WebRTC
  socket.on('call_user', (data) => {
    // data: { userToCall, signalData, from, name }
    io.to(data.userToCall).emit("call_user", { 
      signal: data.signalData, 
      from: data.from, 
      name: data.name 
    });
  });

  socket.on("answer_call", (data) => {
    // data: { to, signal }
    io.to(data.to).emit("call_accepted", data.signal);
  });

  // Eventos de la Abuela (Auto-Llamada)
  socket.on('grandma_calling_family', () => {
    // Notificar a todos en la sala 'family'
    io.to('family').emit('incoming_call_from_grandma', {
        from: socket.id
    });
  });

  socket.on('disconnect', () => {
    console.log('Usuario desconectado:', socket.id);
  });
});

// API para gestionar horarios (desde la vista de familia)
app.get('/api/schedule', (req, res) => {
  res.json(medicationSchedule);
});

app.post('/api/schedule', (req, res) => {
  const { time, label } = req.body;
  const newItem = { id: Date.now(), time, label };
  medicationSchedule.push(newItem);
  io.emit('schedule_updated', medicationSchedule); // Notificar a la abuela si es necesario
  res.status(201).json(newItem);
});

app.delete('/api/schedule/:id', (req, res) => {
  const { id } = req.params;
  medicationSchedule = medicationSchedule.filter(item => item.id != id);
  io.emit('schedule_updated', medicationSchedule);
  res.json({ success: true });
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});
