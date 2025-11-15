import express from "express";
import { randomBytes } from "crypto";
import logger from "./middlewares/logger.ts";
import { Comment } from "./types/comments.model.ts";
import EventEntity, { EventType } from "./EventEntity.ts";
import { errorLogger } from "./utils/errorLogger.ts";
const app = express();

const PORT = 4001;

const generateId = () => {
  return randomBytes(4).toString("hex");
};

const commentsByPostId: Record<string, Record<string, Comment>> = {};

app.use(express.json());

app.use(logger);

app.post("/posts/:postId/comments", (req, res) => {
  const { content } = req.body;
  const { postId } = req.params;
  const id = generateId();
  const comments = commentsByPostId[postId] || {};
  const newComment = { id, content } as Comment;
  comments[id] = newComment;
  commentsByPostId[postId] = comments;
  EventEntity.emitEvent(EventType.CommentCreated, {
    id,
    content,
    postId,
  }).catch((error) => {
    errorLogger(error);
  });
  res.status(201).send(newComment);
});

app.get("/posts/:postId/comments", (req, res) => {
  const { postId } = req.params;
  const comments = commentsByPostId[postId]
    ? Object.values(commentsByPostId[postId])
    : [];
  res.send(comments);
});

app.post("/events", (req, res) => {
  res.send({ status: "OK" });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
