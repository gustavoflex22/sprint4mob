const { WebSocketServer } = require("ws");

const PORT = 8080;
const server = new WebSocketServer({ port: PORT });

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function createReading() {
  const now = new Date();
  return {
    id: `reading-${now.getTime()}`,
    deviceId: "care-band-demo-01",
    heartRate: randomInt(68, 118),
    stressIndex: randomInt(18, 88),
    temperatureCelsius: Number((36.1 + Math.random() * 2).toFixed(1)),
    stepsToday: randomInt(2200, 11200),
    capturedAt: now.toISOString()
  };
}

server.on("connection", (socket) => {
  console.log("Mobile client connected");

  const timer = setInterval(() => {
    socket.send(JSON.stringify(createReading()));
  }, 2500);

  socket.on("close", () => {
    clearInterval(timer);
    console.log("Mobile client disconnected");
  });
});

console.log(`Care Plus IoT simulator running on ws://localhost:${PORT}`);
