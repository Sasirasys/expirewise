import Link from "next/link";

export default function Welcome() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center font-sans min-h-screen">
      <main className="flex flex-col items-center justify-center text-center px-8">
        <h1 className="text-4xl font-bold text-primary mb-4">
          Welcome to ExpireWise
        </h1>
        <p className="text-lg text-zinc-600 mb-8 max-w-md">
          Your smart solution for managing food expiration dates and reducing
          waste.
        </p>
        <Link
          href="/home"
          className="bg-primary text-white px-6 py-3 rounded-full font-medium"
        >
          Continue
        </Link>
      </main>
    </div>
  );
}
