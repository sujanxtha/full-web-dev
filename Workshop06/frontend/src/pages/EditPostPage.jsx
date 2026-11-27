import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import PostForm from "../components/PostForm";

function EditPostPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [post, setPost] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        axios.get(`https://workshop06-blog-api.onrender.com/api/posts/${id}`)
            .then((response) => setPost(response.data))
            .catch(() => setError("Failed to load post."));
    }, [id]);

    async function handleSubmit(updatedPost) {
        try {
            await axios.put(
                `https://workshop06-blog-api.onrender.com/api/posts/${id}`,
                updatedPost
            );
            navigate(`/posts/${id}`);
        } catch (error) {
            setError(error.response?.data?.message || "Failed to update post.");
        }
    }

    return (
        <div className="edit-post-page">
            <h2>Edit Blog Post</h2>

            {error && <p>{error}</p>}

            {!post && !error && <p>Loading...</p>}

            {post && (
                <PostForm
                    key={id}
                    initialValues={post}
                    onSubmit={handleSubmit}
                    buttonText="Update Post"
                />
            )}
        </div>
    );
}

export default EditPostPage;