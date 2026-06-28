
import {WebSocketServer, WebSocket} from "ws";

const wss = new WebSocketServer({port : 8080});

interface User{
    socket: WebSocket;
    room: string;
}

let allSockets: User[] = [];

wss.on("connection", (socket)=>{
    socket.on("message",(message)=>{
        const parsedMessage = JSON.parse(message as unknown as string);
        if(parsedMessage.type === "join"){
            allSockets.push({
                socket: socket,
                room: parsedMessage.payload.roomId
            });
            allSockets.forEach((x)=>{
            console.log(x.room);
            });
        }
        if(parsedMessage.type === "chat"){
            const currentUserRoom = allSockets.find((x)=>x.socket==socket)?.room;
            allSockets.forEach(x=>{
                if(x.room==currentUserRoom){
                    x.socket.send(parsedMessage.payload.message);
                }
            })
        }
    });
    socket.on("disconnect",()=>{
        allSockets = allSockets.filter((x)=>{
            x.socket != socket;
        });
        allSockets.forEach((x)=>{
            console.log(x.room);
        });
    });

});