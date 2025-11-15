import express from "express";
import axios from "axios";
import cors from "cors";
import { EventData, EventType } from "./EventType.ts";
import logger from "./middlewares/logger.ts";
import { errorLogger } from "./utils/errorLogger.ts";

const PORT = 4002;
const app = express();

type Comment = {
  id: string;
  content: string;
  postId: string;
};

type Post = {
  id: string;
  title: string;
  comments: Record<string, Comment> | null;
};

const posts: Record<string, Post> = {};

app.use(cors());
app.use(logger);

app.use(express.json());

const handleEvent = (type: `${EventType}`, data: any) => {
  switch (type) {
    case EventType.PostCreated: {
      const { id, title } = data;
      posts[id] = { id, title, comments: null };
      break;
    }
    case EventType.CommentCreated: {
      const { id, content, postId } =
        data as EventData[EventType.CommentCreated];
      const post = posts[postId];
      if (post) {
        post.comments = post.comments || ({} as Record<string, Comment>);
        post.comments[id] = { id, content, postId };
      }
      break;
    }
  }
};

app.get("/posts", (_, res) => {
  const postsList = Object.values(posts).map((post) => ({
    id: post.id,
    title: post.title,
    comments: post.comments ? Object.values(post.comments) : [],
  }));

  res.send(postsList);
});

app.post("/events", (req, res) => {
  const { type, data } = req.body;
  console.table([
    {
      "Event Type": type,
      "Event Data": data,
    },
  ]);
  handleEvent(type, data);
  res.send({ status: "OK" });
});

app.listen(PORT, () => {
  console.log(`Query service is running on port ${PORT}`);
  axios
    .get("http://localhost:4005/events")
    .then((res) => {
      console.log("Events are being replayed");

      res.data.forEach((event: { type: string; data: any }) => {
        handleEvent(event.type as `${EventType}`, event.data);
        console.log("Events replayed");
      });
    })
    .catch((error) => {
      console.log("Error while replaying events");
      errorLogger(error);
    });
});
