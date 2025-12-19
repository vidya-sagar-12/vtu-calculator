require("dotenv").config();
const mongoose = require("mongoose");
const http = require("http");
const { Server } = require("socket.io");

const app = require("./App");
const connectDB = require("./config/db");
const ClickCounter = require("./models/ClickCounter");

const PORT = process.env.PORT || 5000;

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

let clickCount = 0;

/**
 * Initialize DB and counter FIRST
 */
const startServer = async () => {
  try {
    await connectDB();

    const counter = await ClickCounter.findOneAndUpdate(
      { name: "home_button" },
      { $setOnInsert: { count: 0 } },
      { upsert: true, new: true }
    );

    clickCount = counter.count;

    io.on("connection", (socket) => {
      // Always send latest count
      socket.emit("count:update", clickCount);

      socket.on("button:click", async () => {
        try {
          const updated = await ClickCounter.findOneAndUpdate(
            { name: "home_button" },
            { $inc: { count: 1 } },
            { new: true }
          );

          clickCount = updated.count;
          io.emit("count:update", clickCount);
        } catch (err) {
          console.error("Click update failed:", err);
        }
      });
    });

    server.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (err) {
    console.error("Server startup failed:", err);
    process.exit(1);
  }
};

startServer();
