import RegisterForm from "../components/register/RegisterForm";

function RegisterPage() {
  return (
    <div className="max-w-4xl mx-auto p-4 h-screen justify-center items-center">
      <div className="text-center mb-8">
        <h1 className="text-xl">Register</h1>
        <p className="text-4xl">
          Join poster today and hang out with your friends
        </p>
      </div>
      <RegisterForm />
    </div>
  );
}

export default RegisterPage;