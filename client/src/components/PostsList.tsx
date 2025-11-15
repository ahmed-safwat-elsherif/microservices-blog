import { Flex, Separator, Text } from "@radix-ui/themes";
import PostCard from "./PostCard";
import { AxiosError } from "axios";
import { Post } from "../types/posts";

type PostsListProps = {
  loading: boolean;
  error: AxiosError | null;
  posts: Post[];
};

const PostsList = ({ loading, error, posts }: PostsListProps) => {
  if (loading) {
    return <Text>Loading...</Text>;
  }

  if (error) {
    return <Text>Error: {error.message}</Text>;
  }

  if (posts?.length === 0) {
    return (
      <Text size="2" color="gray" weight="medium">
        No posts yet. Create one!
      </Text>
    );
  }

  return (
    <Flex direction="column" gap="2">
      {posts?.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </Flex>
  );
};

const PostsListLayout = (props: PostsListProps) => {
  return (
    <Flex direction="column" gap="2">
      <Text size="5" weight="medium">
        Posts
      </Text>
      <Separator />
      <PostsList {...props} />
    </Flex>
  );
};

export default PostsListLayout;
