import { useState } from "react";

function PostForm({ initialValues = {}, onSubmit, buttonText }) {
    const [title, setTitle] = useState(initialValues.title || "");
    const [content, setContent] = useState(initialValues.content || "");
    const [author, setAuthor] = useState(initialValues.author || "");

    function handleSubmit(event) {
        event.preventDefault();
        onSubmit({ title, content, author });
    }

    return (
        <form onSubmit={handleSubmit} className="post-form">
            <label>Title</label>
            <input
                type="text"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                required
            />

            <label>Author</label>
            <input
                type="text"
                value={author}
                onChange={(event) => setAuthor(event.target.value)}
                required
            />

            <label>Content</label>
            <textarea
                value={content}
                onChange={(event) => setContent(event.target.value)}
                rows="6"
                required
            />

            <button type="submit">{buttonText}</button>
        </form>
    );
}

export default PostForm;