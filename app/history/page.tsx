import NavBar from "@/components/NavBar";

export default function History() {
  return (
    <div className="min-h-screen">
      <NavBar />
      <main className="max-w-4xl mx-auto p-8">
        <h2 className="text-2xl font-semibold text-primary mb-4">History</h2>
        <p className="text-zinc-600">
          View your past food items and expiration history.
        </p>
      </main>
    </div>
  );
}
