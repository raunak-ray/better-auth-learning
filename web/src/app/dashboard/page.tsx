import Navbar from "../components/Navbar";

export default function Dashboard() {
  return (
    <div className="mx-auto max-w-5xl px-4">
      <header className="flex justify-center pt-5">
        <Navbar />
      </header>

      <main className="mt-10">
        <h1 className="text-3xl font-bold">Dashboard Page</h1>
      </main>
    </div>
  );
}