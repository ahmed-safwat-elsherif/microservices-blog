import { Post } from "../types/posts";
import { Card, Flex, Text, Box } from "@radix-ui/themes";

type PostCardProps = {
  post: Post;
};

const PostCard = ({ post }: PostCardProps) => {
  return (
    <Box asChild maxWidth="440px">
      <Card>
        <Flex gap="3" align="center">
          <Box>
            <Text as="div" size="2" weight="medium">
              {post.title}
            </Text>
          </Box>
        </Flex>
      </Card>
    </Box>
  );
};

export default PostCard;
