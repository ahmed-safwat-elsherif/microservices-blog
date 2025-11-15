import axios from "axios";

export enum EventType {
  PostCreated = "PostCreated",
  CommentCreated = "CommentCreated",
  CommentModerated = "CommentModerated",
  PostUpdated = "PostUpdated",
  CommentUpdated = "CommentUpdated",
  CommentDeleted = "CommentDeleted",
  CommentRejected = "CommentRejected",
  CommentApproved = "CommentApproved",
}
export default class EventEntity {
  constructor(public type: string, public data: any) {}

  static emitEvent<T = any>(eventName: `${EventType}`, data: T) {
    return axios.post("http://localhost:4005/events", {
      type: eventName,
      data,
    });
  }
}
