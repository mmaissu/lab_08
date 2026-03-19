import { Post, Author } from "../types";
const authors: Author[] = [
    { id: "1", name: "John Doe", bio: "John Doe is a software engineer", avatar: "https://via.placeholder.com/150" },
    { id: "2", name: "Jane Smith", bio: "Jane Smith is a software engineer", avatar: "https://via.placeholder.com/150" },
];

const posts: Post[] = [
    {
        id: "1",
        title: "Post 1",
        content: "This is the content of post 1",
        author: "1",
        date: "2021-01-01",
        tags: ["tag1", "tag2"],
        readingTime: 10,
    },
    {
        id: "2",
        title: "Post 2",
        content: "This is the content of post 2",
        author: "2",
        date: "2021-01-02",
        tags: ["tag3", "tag4"],
        readingTime: 15,
    },
];

export async function getAllPosts(): Promise<Post[]> {
    return posts;
}

export async function getPostById(id: string): Promise<Post | undefined> {
    return posts.find(post => post.id === id);
}

export async function getAuthorById(id: string): Promise<Author | undefined> {
    return authors.find(author => author.id === id);
}