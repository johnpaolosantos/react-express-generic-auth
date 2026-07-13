import React from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../lib/axios";
import type { User } from "../types/users";

interface NavbarProps {
    user: User | null;
    setUser: React.Dispatch<React.SetStateAction<User | null>>;
}
const Navbar = ({ user, setUser }: NavbarProps) => {
    const navigate = useNavigate();

    const handleLogout = async () => {
        await api.post("/users/logout");
        setUser(null);
        navigate("/");
    };

    return (
        <nav className="bg-gray-800 text-white">
            <div className="max-w-6xl mx-auto p-4 flex justify-between items-center">
                <Link to="/" className="font-bold">
                    Generic Node/React Auth
                </Link>
                <div>
                    {user ? (
                        <button
                            onClick={handleLogout}
                            className="bg-red-500 px-3 py-1 rounded"
                        >
                            Logout
                        </button>
                    ) : (
                        <>
                            <Link to="/login" className="mx-2">
                                Login
                            </Link>
                            <Link to="/register" className="mx-2">
                                Register
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;