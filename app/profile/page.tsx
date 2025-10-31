"use client";

import Image from "next/image";
import { Mail, Phone, MapPin, Globe, User } from "lucide-react";

export default function ProfilePage() {
const user = {
    name: "Mazen Amr",
    role: "Front-End Developer",
    description:
        "Passionate developer with a love for building clean, modern user interfaces and great user experiences.",
    email: "Mazen.amr.mea209@gmail.com",
    phone: "+20 106 274 2965",
    location: "Cairo, Egypt",
    website: "https://MazenAmr.dev",
    image: "",
};

return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <div className="bg-white shadow-xl rounded-3xl p-10 max-w-2xl w-full text-center">
        {/* Profile Image */}
        <div className="flex justify-center mb-6">
            {user.image ? (
                <Image
                    src={user.image}
                    alt="Profile Image"
                    width={120}
                    height={120}
                    className="rounded-full object-cover border-4 border-blue-500"
                />
        ) : (
        <div className="bg-gray-200 w-28 h-28 rounded-full flex items-center justify-center border-4 border-blue-500">
            <User className="w-12 h-12 text-gray-500" />
        </div>
        )}
        </div>

        {/* Name and Role */}
        <h1 className="text-2xl font-semibold text-gray-800">{user.name}</h1>
        <p className="text-blue-600 font-medium">{user.role}</p>

        {/* Description */}
        <p className="text-gray-600 mt-3 text-sm">{user.description}</p>

        {/* Contact Info */}
        <div className="mt-8 space-y-3 text-left">
        <div className="flex items-center gap-3 justify-center">
            <Mail className="w-5 h-5 text-blue-600" />
            <span className="text-gray-700">{user.email}</span>
            </div>
        <div className="flex items-center gap-3 justify-center">
            <Phone className="w-5 h-5 text-blue-600" />
            <span className="text-gray-700">{user.phone}</span>
        </div>
        <div className="flex items-center gap-3 justify-center">
            <MapPin className="w-5 h-5 text-blue-600" />
            <span className="text-gray-700">{user.location}</span>
            </div>
            <div className="flex items-center gap-3 justify-center">
            <Globe className="w-5 h-5 text-blue-600" />
            <a
                href={user.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 hover:underline"
            >
            {user.website}
            </a>
            </div>
        </div>
    </div>
</div>
);
}
