import { getPosts } from "../api/posts";
import { UndefinedInitialDataOptions, useQuery } from "@tanstack/react-query";
import { Post } from "../types/posts";
import { QueryKeys } from "../api/queryClient";

type UsePostsOptions = Omit<
  UndefinedInitialDataOptions<Post[], Error, Post[], readonly unknown[]>,
  "queryKey" | "queryFn"
>;

export default function usePosts(options?: UsePostsOptions) {
  return useQuery<Post[], Error>({
    ...options,
    queryKey: [QueryKeys.posts],
    queryFn: getPosts,
  });
}
