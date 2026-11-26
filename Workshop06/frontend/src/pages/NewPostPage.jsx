import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import PostForm from "../components/PostForm";

function NewPostPage() {
    const navigate = useNavigate();
    const [error, setError] = useState("");

    async function handleSubmit(post) {
        try {
            await axios.post("http://localhost:3000/api/posts", post);
            navigate("/");
        } catch (error) {
            setError(error.response?.data?.message || "Failed to create post.");
        }
    }

    return (
        <div className="new-post-page">
            <h2>Create New Post</h2>

            {error && <p>{error}</p>}

            <PostForm
                onSubmit={handleSubmit}
                buttonText="Create Post"
            />
        </div>
    );
}

export default NewPostPage;