import express from 'express';
import { createServer } from "http";
import { Server as socketIo } from 'socket.io';

let app = express()

const PORT = process.env.PORT || 5000

app.get("/", (req, res) => {
    res.send("Ready!");
})

// THIS IS THE ACTUAL SERVER WHICH IS RUNNING
const server = createServer(app);


// handing over server access to socket.io
const io = new socketIo(server, { cors: { origin: "*", methods: "*", } });


// ------- server-side connection events ----------- //

io.on("connection", (socket) => {
  console.log("New client connected with id: ", socket.id);
});

io.on("disconnect", (message) => {
  console.log("Client disconnected with id: ", message);
});


// setInterval(() => {
//   // to emit data to a certain client
//   io.emit("channel-1", `some data --> ${new Date().toLocaleString()}`);
// }, 1000);

server.listen(PORT, function () {
    console.log("server is running on", PORT);
})