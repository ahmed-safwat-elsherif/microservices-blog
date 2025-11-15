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

export type EventData = {
  [EventType.PostCreated]: {
    id: string;
    title: string;
  };
  [EventType.CommentCreated]: {
    id: string;
    content: string;
    postId: string;
  };
};
