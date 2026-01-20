
import express, { urlencoded } from 'express';
import http from 'http'
import {Server} from 'socket.io';
import { json } from 'stream/consumers';
// import PORT from './config.js'
const app = express();
const server = http.createServer(app);

const io = new Server(server);

io.on('connection', (socket) => {
    console.log('a user is connected');
    socket.on('chat message', (msg) => {
        console.log('msg is :', msg);
        io.emit('chat message', msg);
    })

})
app.use(express.static('.'));
app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.get('/', (req, res) => {
    res.sendFile("C:/developer/socketExample/index.html", (error) => {
      console.log("error is ", error);
    });
})
const PORT = 3000;
server.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`);
})