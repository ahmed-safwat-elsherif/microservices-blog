import express from "express";
import logger from "./middlewares/logger.ts";
import cors from "cors";
import axios from "axios";
import { errorLogger } from "./utils/errorLogger.ts";

const app = express();

const PORT = 4005;

const POSTS_SERVICE_URL = "http://localhost:4000";
const COMMENTS_SERVICE_URL = "http://localhost:4001";
const QUERY_SERVICE_URL = "http://localhost:4002";

app.use(cors());
app.use(express.json());

app.use(logger);

const events: { type: string; data: any }[] = [];

app.post("/events", (req, res) => {
  const event = req.body;
  events.push(event);
  console.table([
    {
      "Event Type": event.type,
      "Event Data": event.data,
    },
  ]);

  axios.post(`${POSTS_SERVICE_URL}/events`, event).catch((error) => {
    errorLogger(error);
  });
  axios.post(`${COMMENTS_SERVICE_URL}/events`, event).catch((error) => {
    errorLogger(error);
  });
  axios.post(`${QUERY_SERVICE_URL}/events`, event).catch((error) => {
    errorLogger(error);
  });
  res.send({ status: "OK" });
});

app.get("/events", (_, res) => {
  res.send(events);
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
