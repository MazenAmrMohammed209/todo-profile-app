"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
    const pathname = usePathname();

    return (
        <nav className="bg-white shadow-md p-4 border-b border-gray-200">
            <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
                <h1 className="text-2xl font-bold text-purple-600 tracking-wide">
                    ToDoList
                </h1>
                {/* Links */}
                <div className="flex space-x-10">
                    <Link
                        href="/"
                        className={`font-bold text-wrap transition ${
                            pathname === "/"
                            ? "text-blue-600"
                            : "text-gray-600 hover:text-blue-600"
                        }`}
                    >
                        Home
                    </Link>

                    <Link
                        href="/profile"
                        className={`font-bold text-wrap transition ${
                            pathname === "/"
                            ? "text-blue-600"
                            : "text-gray-600 hover:text-blue-600"
                        }`}
                    >
                        Profile
                    </Link>
                    
                </div>
            </div>
        </nav>
    );
}
