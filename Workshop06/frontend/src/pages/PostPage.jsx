import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";

function PostPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [post, setPost] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        axios.get(`https://workshop06-blog-api.onrender.com/api/posts/${id}`)
            .then((response) => setPost(response.data))
            .catch(() => setError("Failed to load post."));
    }, [id]);

    async function handleDelete() {
        if (!window.confirm("Are you sure you want to delete this post?")) {
            return;
        }

        try {
            await axios.delete(`https://workshop06-blog-api.onrender.com/api/posts/${id}`);
            navigate("/");
        } catch {
            setError("Failed to delete post.");
        }
    }

    return (
        <div className="post-page">
            {error && <p>{error}</p>}

            {!post && !error && <p>Loading...</p>}

            {post && (
                <article>
                    <h2>{post.title}</h2>
                    <p>Author: {post.author}</p>
                    <p>{post.content}</p>
                    <p>
                        Published: {new Date(post.createdAt).toLocaleDateString()}
                    </p>

                    <div className="post-actions">
                        <Link to={`/posts/${id}/edit`}>Edit Post</Link>

                        <button onClick={handleDelete}>
                            Delete Post
                        </button>

                        <Link to="/">Back to Home</Link>
                    </div>
                </article>
            )}
        </div>
    );
}

export default PostPage;