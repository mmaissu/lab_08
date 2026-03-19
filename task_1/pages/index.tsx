import { GetStaticProps } from "next";
import Link from "next/link";
import { Post } from "../types";
import { getAllPosts } from "../lib/api";

interface HomeProps {
    posts: Post[];
}

export default function Home({ posts }: HomeProps) {
  return (
    <main style={{ padding: "20px" }}>
      <h1>Atmosphere Blog</h1>
      <ul>
        {posts.map((post) => (
          <li key={post.id} style={{ marginBottom: '15px' }}>
          <Link href={`/posts/${post.id}`}>
          <h2 style={{ color: '#007bff', cursor: 'pointer' }}>{post.title}</h2>
          </Link>
          <p> By author ID: {post.author} | {post.readingTime} min read </p>
          </li>
        ))}
      </ul>
      </main>
  )
}

export const getStaticProps: GetStaticProps<HomeProps> = async () => {
  const posts = await getAllPosts();
  return {
    props: { posts },
    revalidate: 60,
  };
};