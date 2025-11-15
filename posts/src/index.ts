import express from "express";
import { randomBytes } from "crypto";
import { Post } from "./types/posts.model.ts";
import logger from "./middlewares/logger.ts";
import cors from "cors";
import EventEntity, { EventType } from "./EventEntity.ts";
import { errorLogger } from "./utils/errorLogger.ts";

const app = express();

const PORT = 4000;

const generateId = () => {
  return randomBytes(4).toString("hex");
};

const posts: Record<string, Post> = {};

app.use(cors());
app.use(express.json());

app.use(logger);

app.post("/posts", (req, res) => {
  const { title } = req.body;
  const id = generateId();
  posts[id] = { id, title };

  EventEntity.emitEvent(EventType.PostCreated, { id, title }).catch((error) => {
    errorLogger(error);
  });

  res.status(201).send(posts[id]);
});

app.post("/events", (req, res) => {
  const { event } = req.body;
  console.log(`Event received: ${event}`);
  res.send({ status: "OK" });
});

app.get("/posts", (_, res) => {
  res.send(Object.values(posts));
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
