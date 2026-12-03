// client/src/components/PostCard.jsx

export function PostCard({ post }) {
  return (
    <article className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
      <h2 className="text-xl font-bold text-gray-900 mb-2">{post.title}</h2>
      <p className="mt-1 text-sm text-gray-600">
        By {post.author?.displayName ?? "Unknown author"}
        {post.publishedAt && (
          <>
            {" · "}
            <time dateTime={post.publishedAt}>
              {new Date(post.publishedAt).toLocaleDateString()}
            </time>
          </>
        )}
      </p>
      <p className="mt-2 text-gray-700 whitespace-pre-wrap">{post.body}</p>
    </article>
  );
}