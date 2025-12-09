
"use client";
import { useState } from "react";
import axios from "axios";
import { API_BASE } from "@/lib/api";

// DocumentCard component - Displays individual document details in a professional card format
function DocumentCard({ doc }) {
  return (
    // Card container with glassmorphic styling, rounded corners, shadow, and smooth hover animation
    <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-md rounded-xl shadow-lg border border-white/60 dark:border-slate-600/20 p-6 flex flex-col justify-between hover:scale-105 hover:shadow-2xl transition-all duration-300 ease-in-out">
      
      {/* File Name */}
      <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-3 leading-tight">
        {doc.fileName}
      </h2>

      {/* Snippet */}
      <p className="text-slate-600 dark:text-slate-400 mb-4 leading-relaxed">
        {doc.snippet || "No preview available"}
      </p>

      <div className="flex justify-between items-center mt-auto">
        
        {/* Document ID */}
        <span className="text-sm text-slate-500 dark:text-slate-500">ID: {doc.id}</span>

        {/* Download Link */}
        <a
          href={`http://localhost:8080/api/documents/${doc.id}/download`}
          target="_blank"
          className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 hover:underline text-sm font-medium transition-colors duration-200"
        >
          View
        </a>
      </div>
    </div>
  );
}

// SearchPage component - Handles document search functionality with a professional UI
export default function SearchPage() {
  // State for search query and results
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  // Handle search request to the backend API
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
    // Root container with professional gradient background matching other pages
    <div className="min-h-screen bg-gradient-to-br from-slate-200 via-blue-300 to-indigo-400 p-6">
      <div className="max-w-5xl mx-auto">
        
        {/* Page Title */}
        <h1 className="text-4xl font-bold text-center text-slate-900 dark:text-slate-100 mb-12 drop-shadow">
          Search Documents
        </h1>

        {/* Search Bar Container - Glassmorphic styling for a professional look */}
        <div className="flex items-center gap-3 mb-16 p-4 w-full max-w-4xl mx-auto rounded-3xl shadow-2xl bg-white/70 dark:bg-slate-800/70 backdrop-blur-lg border border-white/60 dark:border-slate-600/20">
          
          {/* Input Field - Transparent background to blend with glassmorphism */}
          <input
            type="text"
            placeholder="Type document name or keywords..."
            className="bg-transparent text-slate-900 dark:text-slate-100 p-3 pl-6 rounded-2xl flex-grow focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 placeholder-slate-500 dark:placeholder-slate-400"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          />

          {/* Search Button - Professional styling with hover effects */}
          <button
            onClick={handleSearch}
            className="bg-slate-800 dark:bg-slate-700 text-white px-6 py-3 rounded-2xl hover:bg-slate-700 dark:hover:bg-slate-600 transition-all duration-300 shadow-lg flex-shrink-0"
          >
            Search
          </button>
        </div>

        {/* Results Section */}
        {results.length === 0 ? (
          <p className="text-center text-slate-700 dark:text-slate-300 mt-20 text-lg">
            No documents found. Try searching something else.
          </p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {results.map((doc) => (
              <DocumentCard key={doc.id} doc={doc} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
