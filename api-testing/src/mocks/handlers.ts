import { http, HttpResponse } from "msw";
import { type Post } from "../hooks/usePosts";

const URL = "http://localhost:4000/posts";

export let posts: Post[] = [
  { id: "1", title: "First Post", likes: 5 },
  { id: "2", title: "Second Post", likes: 10 },
];

export const handlers = [
  http.get(URL, async () => {
    console.log(posts);
    return HttpResponse.json(posts);
  }),

  http.post(URL, async ({ request }) => {
    const newPost = (await request.json()) as Post;
    newPost.id = Date.now().toString();
    posts.push(newPost);
    return HttpResponse.json(newPost, { status: 201 });
  }),

  http.put(`${URL}:id`, async ({ params, request }) => {
    const { id } = params;
    const updatedPost = (await request.json()) as Post;
    const index = posts.findIndex((post) => post.id === id);
    posts[index] = updatedPost;
    return HttpResponse.json(updatedPost, { status: 200 });
  }),

  http.delete(`${URL}/:id`, async ({ params }) => {
    const { id } = params;
    posts = posts.filter((post) => post.id !== id);
    return HttpResponse.json(null, { status: 200 });
  }),
];

export const getErrorHandler = [
  http.get(URL, () => {
    return HttpResponse.json({ message: "failed to fetch posts" }, { status: 500 });
  }),
];

export const createErrorHandler = [
  http.post(URL, () => {
    return HttpResponse.json({ message: "failed to create posts" }, { status: 400 });
  }),
];

export const updateErrorHandler = [
  http.put(`${URL}/:id`, () => {
    return HttpResponse.json({ message: "failed to update posts" }, { status: 400 });
  }),
];
export const deleteErrorHandler = [
  http.delete(`${URL}/:id`, () => {
    return HttpResponse.json({ message: "failed to delete posts" }, { status: 400 });
  }),
];
