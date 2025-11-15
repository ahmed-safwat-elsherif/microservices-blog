import { Flex, Text } from "@radix-ui/themes";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./api/queryClient";
import PostsLayout from "./components/PostsLayout";

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Flex direction="column" gap="2">
        <Text>Microservices Blog App</Text>
        <PostsLayout />
      </Flex>
    </QueryClientProvider>
  );
}

export default App;
