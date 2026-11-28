import Navbar from "../../components/Navbar";
import RegisterForm from "../components/RegisterForm";

export default function Register() {
  return (
    <div className="mx-auto max-w-5xl px-4">
      <header className="flex justify-center pt-5">
        <Navbar />
      </header>

      <main className="mt-10 space-y-4">
        <h1 className="text-3xl font-bold">Register Page</h1>
        <RegisterForm />
      </main>
    </div>
  );
}
