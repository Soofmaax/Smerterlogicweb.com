import type { BlogPost } from "./blog";
import posts from "./generated/blog.json";

export function getAllPosts(): BlogPost[] {
  return posts as BlogPost[];
}
