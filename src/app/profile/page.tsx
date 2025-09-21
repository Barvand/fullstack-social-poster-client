"use client";
import { useAuth } from "../context/useAuth";
import Image from "next/image";

function ProfilePage() {
  const { currentUser } = useAuth();

  console.log(currentUser);
  return (
    <div>
      <h1>Welcome to your profile {currentUser ? currentUser.username : ""}</h1>
      <Image
        src={currentUser?.profilePicture ?? "/default-avatar.png"}
        height={1000}
        width={1000}
        alt={currentUser?.username ?? "Profile picture"}
        className="rounded-full"
      />
    </div>
  );
}

export default ProfilePage;
