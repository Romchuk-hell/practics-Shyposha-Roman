import axios from "axios";

export interface Post {
    id: number;
    title: string;
    body: string;
    views: number;
}

export async function getPosts(): Promise<Post[]> {
    const response = await axios.get<{ posts: Post[] }>("https://dummyjson.com/posts");
    return response.data.posts;
}
