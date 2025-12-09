"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
      <h1 className="text-xl font-semibold text-blue-600">
        Document Manager
      </h1>

        <div className="flex gap-6 text-gray-700">
    <Link href="/" className="hover:text-blue-500">
      Home
    </Link>
    <Link href="/upload" className="hover:text-blue-500">
      Upload
    </Link>
    <Link href="/search" className="hover:text-blue-500">
      Search
    </Link>
  </div>
</nav>

  );
}
