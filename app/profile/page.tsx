import NavBar from "@/components/NavBar";

export default function Profile() {
  return (
    <div className="min-h-screen">
      <NavBar />
      <main className="max-w-4xl mx-auto p-8">
        <h2 className="text-2xl font-semibold text-black mb-4">Profile</h2>
        <p className="text-zinc-600">Manage your profile settings.</p>
      </main>
    </div>
  );
}
