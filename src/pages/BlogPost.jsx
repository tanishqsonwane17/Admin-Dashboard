// BlogPost.jsx
import { useParams } from "react-router";
import blogs from "../data/blog.json";
import ReactMarkdown from "react-markdown";

export default function BlogPost() {
  const { id } = useParams();
  const blog = blogs.find((b) => b.id === parseInt(id));

  if (!blog) return <h2>Blog not found</h2>;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <img src={blog.banner} alt={blog.title} className="rounded-xl mb-4" />
      <h1 className="text-4xl font-bold mb-2">{blog.title}</h1>
      <p className="text-gray-500 mb-4">
        By {blog.author} · {new Date(blog.date).toDateString()}
      </p>
      <div className="flex gap-2 mb-6">
        {blog.tags.map((tag) => (
          <span key={tag} className="bg-gray-200 px-2 py-1 rounded-md text-sm">
            #{tag}
          </span>
        ))}
      </div>
      <article className="prose dark:prose-invert max-w-none">
        <ReactMarkdown>{blog.content}</ReactMarkdown>
      </article>
    </div>
  );
}
