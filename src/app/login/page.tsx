import LoginForm from "@/app/components/login/LoginForm";
import Image from "next/image";
function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col justify-center px-4 bg-gray-100 text-black">
      <h1 className="text-4xl p-2"> Login</h1>
      <p className="text-2xl p-2">
        Welcome to poster, a social media app designed specially for the working
        class. Share your favourite memes with your friends.
      </p>
      <div className="flex gap-3">
        <div className="">
          <Image width={500} height={500} src="/PosterImage.jpg" alt="" />
        </div>
        <div className="flex-1 items-center flex w-full">
          <LoginForm />
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
