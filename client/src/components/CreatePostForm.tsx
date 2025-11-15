import React, { useCallback, useRef, useState } from "react";
import { Card, Box, Flex, Text, TextArea, Button } from "@radix-ui/themes";
import axios from "axios";
import { Post } from "../types/posts";
import { RocketIcon } from "@radix-ui/react-icons";

type CreatePostFormProps = {
  onPostCreated: (post: Post) => void;
};

const CreatePostForm = ({ onPostCreated }: CreatePostFormProps) => {
  const [loading, setLoading] = useState(false);

  const textAreaRef = useRef<HTMLTextAreaElement>(null);

  const handleCreatePost = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const title = textAreaRef.current?.value;

      if (title) {
        try {
          setLoading(true);
          const { data } = await axios.post("http://localhost:4000/posts", {
            title,
          });
          textAreaRef.current!.value = "";
          onPostCreated(data as Post);
        } catch (error) {
          console.error(error);
        } finally {
          setLoading(false);
        }
      }
    },
    [onPostCreated]
  );

  return (
    <Box maxWidth="440px">
      <Card>
        <form onSubmit={handleCreatePost}>
          <Flex gap="3" direction="column">
            <Text size="4">Create a new post</Text>
            <TextArea placeholder="What's on your mind?" ref={textAreaRef} />
            <Flex justify="end">
              <Button loading={loading}>
                Post <RocketIcon />
              </Button>
            </Flex>
          </Flex>
        </form>
      </Card>
    </Box>
  );
};

export default CreatePostForm;
