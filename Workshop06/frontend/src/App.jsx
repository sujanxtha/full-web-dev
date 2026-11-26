import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import HomePage from "./pages/HomePage";
import NewPostPage from "./pages/NewPostPage";
import EditPostPage from "./pages/EditPostPage";
import PostPage from "./pages/PostPage";
import "./App.css";

function App() {
    return (
        <BrowserRouter>
            <Header />

            <main className="container">
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/new" element={<NewPostPage />} />
                    <Route path="/posts/:id" element={<PostPage />} />
                    <Route path="/posts/:id/edit" element={<EditPostPage />} />
                </Routes>
            </main>
        </BrowserRouter>
    );
}

export default App;