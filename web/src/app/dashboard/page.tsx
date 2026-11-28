import Navbar from "../components/Navbar";
import UserCard from "./components/UserCard";
import Logout from "./components/Logout";

export default async function Dashboard() {
  return (
    <div className="mx-auto max-w-5xl px-4">
      <header className="flex justify-center pt-5">
        <Navbar />
      </header>

      <main className="mt-10 space-y-4">
        <h1 className="text-3xl font-bold">Dashboard Page</h1>
        <UserCard />
        <Logout />
      </main>
    </div>
  );
}