import { useEffect, useState } from "react";

import api from "./lib/axios";
import {
    BrowserRouter as Router,
    Routes,
    Route,
    Navigate,
} from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import NotFound from "./components/NotFound";

import type { User } from "./types/users";


function App() {
    const [user, setUser] = useState<User | null>(null);
    const [error, setError] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const res = await api.get("/users/me");
                setUser(res.data);
            } catch (err) {
                setUser(null);
                setError('Error');
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }

    return (
        <Router>
            <Navbar user={user} setUser={setUser} />
            <Routes>
                <Route path="/" element={<Home user={user} error={error} />} />
                <Route
                    path="/login"
                    element={user ? <Navigate to="/" /> : <Login setUser={setUser} />}
                />
                <Route
                    path="/register"
                    element={user ? <Navigate to="/" /> : <Register setUser={setUser} />}
                />
                <Route path="*" element={<NotFound />} />
            </Routes>
        </Router>
    );
}

export default App;