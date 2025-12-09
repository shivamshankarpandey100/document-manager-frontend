"use client";

import { useState } from "react";
import axios from "axios";
import { API_BASE } from "@/lib/api";

// DocumentCard component
function DocumentCard({ doc }) {
  return (
    <div className="bg-white rounded-lg shadow hover:shadow-lg transition p-5 flex flex-col justify-between">

      {/* File Name */}
      <h2 className="text-lg font-semibold text-gray-800 mb-2">
        {doc.fileName}
      </h2>

      {/* Snippet */}
      <p className="text-gray-600 mb-4">
        {doc.snippet || "No preview available"}
      </p>

      <div className="flex justify-between items-center mt-auto">

        {/* Document ID */}
        <span className="text-sm text-gray-500">ID: {doc.id}</span>

        {/* Download Link */}
        <a
          href={`http://localhost:8080/api/documents/${doc.id}/download`}
          target="_blank"
          className="text-blue-600 hover:underline text-sm"
        >
          View
        </a>
      </div>
    </div>
  );
}


// SearchPage component
export default function SearchPage() {
const [query, setQuery] = useState("");
const [results, setResults] = useState([]);

const handleSearch = async () => {
if (!query.trim()) return;
try {
const res = await axios.get(`http://localhost:8080/api/documents/search/meta?q=${query}`);

setResults(res.data);
} catch (error) {
console.error("Search error:", error);
}
};

return (
<div className="min-h-screen bg-gradient-to-br from-sky-500 via-indigo-500 to-purple-600 p-6">
<div className="max-w-4xl mx-auto">
<h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
Search Documents
</h1>

   <div 
  // Container: Replaced white background with a vibrant gradient, made it pill-shaped, and enhanced the shadow
  className="flex items-center gap-3 mb-16 p-2 w-full max-w-4xl mx-auto rounded-full shadow-2xl 
             bg-gradient-to-r from-red-400 via-[#14fc2f]-500 to-[#38E54D]-600"
>
  {/* Input Field: Set background to transparent to let the gradient show through, and removed border */}
  <input
    type="text"
    placeholder="Type document name or keywords..."
    // Made background white/transparent and fully rounded for the pill shape
    className="bg-white/90 text-gray-800 p-3 pl-6 rounded-full flex-grow focus:outline-none focus:ring-2 focus:ring-[#06bcef] dark:focus:ring-[#14fc2f]"
    value={query}
    onChange={(e) => setQuery(e.target.value)}
    onKeyDown={(e) => e.key === "Enter" && handleSearch()}
  />

  {/* Button: Styled to contrast slightly, using the deep gradient color (red) */}
  <button
    onClick={handleSearch}
    className="bg-[#38E54D] text-white px-6 py-3 rounded-full hover:bg-[#2CBF42] transition shadow-lg flex-shrink-0"

  >
    Search
  </button>
</div>

    {results.length === 0 ? (
      <p className="text-center text-grey-900 mt-20">
        No documents found. Try searching something else.
      </p>
    ) : (
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {results.map((doc) => (
          <DocumentCard key={doc.id} doc={doc} />
        ))}
      </div>
    )}
  </div>
</div>


);
}