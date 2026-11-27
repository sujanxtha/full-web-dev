import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function HomePage() {
    const [posts, setPosts] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        axios.get("https://workshop06-blog-api.onrender.com/api/posts")
            .then((response) => setPosts(response.data))
            .catch(() => setError("Failed to load posts."));
    }, []);

    return (
        <div className="home-page">
            <h2>All Blog Posts</h2>

            {error && <p>{error}</p>}

            {!error && posts.length === 0 && (
                <p>No blog posts available.</p>
            )}

            {posts.map((post) => (
                <article className="post-card" key={post._id}>
                    <h3>{post.title}</h3>
                    <p>Author: {post.author}</p>
                    <p>{post.content}</p>

                    <Link to={`/posts/${post._id}`}>
                        Read More
                    </Link>
                </article>
            ))}
        </div>
    );
}

export default HomePage;