import axiosBase from "axios";
import { Post } from "../types/posts";

const axios = axiosBase.create({
  baseURL: "http://localhost:4002",
});

export const getPosts = async () => {
  const { data } = await axios.get<Post[]>("/posts");
  return data;
};
