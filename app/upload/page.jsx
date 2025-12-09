
"use client";
import { useState } from "react";
import axios from "axios";
import { API_BASE } from "@/lib/api";

// UploadPage component - Handles file upload functionality with a professional UI
export default function UploadPage() {
  // State for selected file and upload response
  const [file, setFile] = useState(null);
  const [uploaded, setUploaded] = useState(null);

  // Handle file upload to the backend API
  const handleUpload = async () => {
    if (!file) return alert("Please choose a file!");

    const formData = new FormData();
    formData.append("file", file);
    console.log("error", API_BASE);

    const res = await axios.post(`http://localhost:8080/api/documents/upload`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    setUploaded(res.data);
  };

  return (
    // Root container with professional gradient background matching the Home component
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-200 via-blue-300 to-indigo-400 p-6">
      {/* Main upload card with glassmorphic styling for a professional look */}
      <div className="backdrop-blur-xl bg-white/70 dark:bg-slate-800/70 border border-white/60 dark:border-slate-600/20 shadow-xl p-10 rounded-3xl max-w-lg w-full text-center">
        
        {/* Page Title */}
        <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100 drop-shadow mb-3">
          Upload Document
        </h1>
        <p className="text-slate-700 dark:text-slate-300 mb-8">
          Upload PDF, DOCX, or Images and process them instantly.
        </p>

        {/* Icon - Added SVG for consistency and visual appeal */}
        <div className="flex justify-center mb-6">
          <svg width="96" height="96" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-90 drop-shadow-lg">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <polyline points="14,2 14,8 20,8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <line x1="16" y1="13" x2="8" y2="13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <line x1="16" y1="17" x2="8" y2="17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <polyline points="10,9 9,9 8,9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>

        {/* File Input */}
        <label className="block text-left text-slate-800 dark:text-slate-200 font-semibold mb-1">
          Choose File
        </label>
        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
          className="file:bg-blue-600 file:text-white file:rounded-lg file:px-4 file:py-2 file:border-none 
          file:cursor-pointer bg-white/20 dark:bg-slate-700/20 text-slate-900 dark:text-slate-100 placeholder-slate-500 dark:placeholder-slate-400 w-full p-2 rounded-lg border border-white/40 dark:border-slate-600/20"
        />

        {/* Upload Button */}
        <button
          onClick={handleUpload}
          className="w-full bg-slate-800 dark:bg-slate-700 text-white font-bold mt-6 py-3 rounded-lg 
          shadow-lg hover:bg-slate-700 dark:hover:bg-slate-600 transition-all duration-300"
        >
          Upload File
        </button>

        {/* Uploaded Info */}
        {uploaded && (
          <div className="mt-6 p-4 bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-300 rounded-lg border border-green-300 dark:border-green-600/20 shadow">
            <p className="font-semibold">Uploaded Successfully ✔</p>
            <p className="text-sm mt-1">
              File: <strong>{uploaded.fileName}</strong>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
