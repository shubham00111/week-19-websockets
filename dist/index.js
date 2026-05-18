import WebSocket, { WebSocketServer } from "ws";
import http from "http";
const httpServer = http.createServer(function (request, response) {
    console.log(new Date() + " Received request for " + request.url);
    response.end("hi there");
});
const wss = new WebSocketServer({ server: httpServer });
let userCount = 0;
wss.on("connection", function (ws) {
    userCount++;
    ws.on("error", console.error);
    ws.on("message", function message(data, isBinary) {
        wss.clients.forEach(function each(client) {
            if (client.readyState === WebSocket.OPEN) {
                client.send(data, { binary: isBinary });
            }
        });
    });
    ws.send("Hello! Message From Server!!");
    console.log(`User count is ${userCount}`);
});
httpServer.listen(8080, function () {
    console.log(new Date() + " Server is listening on port 8080");
});
//# sourceMappingURL=index.js.map