"use client";
import Link from "next/link";
import { useAuth } from "@/app/context/useAuth";
import Image from "next/image";

function Navigation() {
  const { currentUser, logout } = useAuth();

  return (
    <nav className="bg-gray-800 p-4 text-white h-24 items-center border-b border-gray-700">
      <div className="md:max-w-7xl mx-auto w-full max-w-5xl px-4 py-4 flex justify-between items-center">
        <Link href={"/"}>Navigation</Link>

        <ol className="flex space-x-4">
          <li className="p-2">Home</li>
          <li className="p-2">About</li>
          <li className="p-2">Contact</li>

          <div className="account-btn flex space-x-4 ml-20">
            {currentUser ? (
              <>
                <div className="flex">
                  <Image
                    src={currentUser?.profilePicture ?? "/default-avatar.png"}
                    height={50}
                    width={50}
                    alt={currentUser?.username ?? "Profile picture"}
                    className="rounded-full object-cover"
                  />
                  <span className="p-2">👋 {currentUser.username}</span>
                  <Link
                    className="border border-gray-500 rounded p-2"
                    href={`/profile/${currentUser.id}`}
                  >
                    Profile
                  </Link>
                </div>
                <button
                  className="border border-gray-500 rounded p-2"
                  onClick={logout}
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link className="p-2" href="/login">
                  Login
                </Link>
                <Link
                  className="border border-gray-500 rounded p-2"
                  href="/register"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </ol>
      </div>
    </nav>
  );
}

export default Navigation;
