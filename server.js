const express = require('express');
‎const app = express();
‎const server = require('http').createServer(app);
‎const io = require('socket.io')(server);
‎const PORT = process.env.PORT || 3000;
‎io.on('connection', (socket) => {
‎console.log('User connected: ' + socket.id);
‎socket.on('disconnect', () => {
‎console.log('User disconnected');
‎});
‎});
‎server.listen(PORT, () => {
‎console.log(Server is running on port ${PORT});
‎});
