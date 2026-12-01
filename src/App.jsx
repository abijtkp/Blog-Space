
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import ProtectedRoute from "./components/ProtectedRoute";
import { Routes, Route, Navigate } from "react-router-dom";
import BlogList from "./pages/BlogList";
import AddBlog from "./pages/AddBlog";
import EditBlog from "./pages/EditBlog";
import ProtectedLayout from "./layouts/ProtectedLayout";
import "./App.css";

function App() {

    return (
        <div>
            <Routes>

                <Route
                    path="/"
                    element={<Navigate to="/login" replace />}
                />

                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                <Route
                    element={
                        <ProtectedRoute>
                            <ProtectedLayout />
                        </ProtectedRoute>
                    }
                >
                    <Route path="/home" element={<Home />} />
                    <Route path="/blogs" element={<BlogList />} />
                    <Route path="/add-blog" element={<AddBlog />} />
                    <Route path="/edit-blog/:id" element={<EditBlog />} />
                </Route>

            </Routes>
        </div>
    );
}

export default App;
