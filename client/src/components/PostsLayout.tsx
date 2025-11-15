import { useEffect, useState } from "react";
import { Post } from "../types/posts";
import CreatePostForm from "./CreatePostForm";
import PostsList from "./PostsList";
import { AxiosError } from "axios";
import { getPosts } from "../api/posts";

const PostsLayout = () => {
  const [loading, setLoading] = useState(true);

  const [error, setError] = useState<AxiosError | null>(null);

  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    setLoading(true);
    getPosts()
      .then((data) => setPosts(data))
      .catch(setError)
      .finally(() => setLoading(false));
  }, []);

  const handlePostCreated = (post: Post) => {
    setPosts((prev) => [...prev, post]);
  };
  return (
    <>
      <CreatePostForm onPostCreated={handlePostCreated} />
      <PostsList loading={loading} error={error} posts={posts} />
    </>
  );
};

export default PostsLayout;
