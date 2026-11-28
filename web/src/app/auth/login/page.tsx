import Navbar from "../../components/Navbar";
import LoginForm from "../components/LoginForm";

export default function Login() {
  return (
    <div className="mx-auto max-w-5xl px-4">
      <header className="flex justify-center pt-5">
        <Navbar />
      </header>

      <main className="mt-10 space-y-4">
        <h1 className="text-3xl font-bold">Login Page</h1>
        <LoginForm />
      </main>
    </div>
  );
}