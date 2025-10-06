import { useParams, useEffect, useState } from "react";

export default function PostPage() {
  const { id } = useParams();
  const [post, setPost] = useState(null);

  useEffect(() => {
    async function fetchPost() {
      const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
      if (res.ok) {
        const data = await res.json();
        setPost(data);
      }
    }
    fetchPost();
  }, [id]);

  if (!post) return <h2>Loading post...</h2>;

  return (
    <div>
      <h1>{post.title}</h1>
      <p>{post.body}</p>
    </div>
  );
}
