import { GetStaticPaths, GetStaticProps } from "next";
import { Post, Author } from "../../types";
import { getAllPosts, getPostById, getAuthorById } from "../../lib/api";

interface PostProps {
    post: Post;
    author: Author;
}

export default function PostPage({ post, author }: PostProps) {
    return (
        <article style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
            <h1>{post.title}</h1>
            <p style={{ fontStyle: 'italic' }}>
                By {author.name} - {post.date}</p>
                <hr />
                <div style={{ marginTop: '20px' }}>
                    {post.content}
                    </div>
                    <div style={{ marginTop: '20px' }}>
                        {post.tags.map((tag) => (
                            <span key={tag} style={{ marginRight: '8px', padding: '4px 8px', backgroundColor: '#f0f0f0', borderRadius: '4px' }}>
                                #{tag}
                            </span>
                        ))}
                    </div>
                    </article>
    );
}

export const getStaticPaths: GetStaticPaths = async () => {
    const posts = await getAllPosts();

const paths = posts.map((post) => ({
    params: { id: post.id },
    }));

return {
    paths,
    fallback: 'blocking',
};
};

export const getStaticProps: GetStaticProps<PostProps> = async ({ params }) => {
    const id = params?.id as string;
    const post = await getPostById(id);

if (!post) {
    return { notFound: true };
}

const author = await getAuthorById(post.author);
if (!author) {
    return { notFound: true };
}

return {
    props: { post, author },
    revalidate: 60,
};
};