const WebSocket = require('ws');

const PORT = process.env.PORT || 10000;

const wss = new WebSocket.Server({ port: PORT });

let currentMessage = "در انتظار پیام استاد";

wss.on('connection', (ws) => {

  ws.send(JSON.stringify({
    type: "message",
    text: currentMessage
  }));

  ws.on('message', (msg) => {

    currentMessage = msg.toString();

    wss.clients.forEach(client => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(JSON.stringify({
          type: "message",
          text: currentMessage
        }));
      }
    });

  });

});

console.log("Server started");