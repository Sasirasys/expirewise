import NavBar from "@/components/NavBar";

export default function Home() {
  return (
    <div className="min-h-screen">
      <NavBar />
      <main className="max-w-4xl mx-auto p-8">
        <h2 className="text-2xl font-semibold text-primary mb-4">Dashboard</h2>
        <p className="text-zinc-600">
          Welcome to your ExpireWise dashboard. Manage your food items here.
        </p>
      </main>
    </div>
  );
}
