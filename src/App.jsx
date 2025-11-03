import React, { useState } from "react";

export default function App() {
  const [file, setFile] = useState(null);

  const handleFileChange = (e) => setFile(e.target.files[0]);
  const handleVerify = () => {
    if (!file) {
      alert("Please choose a file first!");
      return;
    }
    alert(`Verifying ${file.name}...`);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gray-900 via-gray-950 to-black text-white px-4">
      <div className="bg-gray-900/70 backdrop-blur-lg p-10 rounded-2xl shadow-2xl text-center w-full max-w-md transform hover:scale-[1.02] transition duration-300">
        {/* Title */}
        <h1 className="text-4xl font-extrabold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2 drop-shadow-md">
          ChainDocs
        </h1>

        {/* Subtitle */}
        <p className="text-gray-300 mb-8">
          Secure Blockchain-based Document Verification System
        </p>

        {/* File Upload */}
        <div className="flex flex-col items-center gap-3">
          <input
            type="file"
            onChange={handleFileChange}
            className="w-full text-sm text-gray-300 bg-gray-800/80 rounded-lg p-2 border border-gray-700 cursor-pointer file:mr-3 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-600 hover:file:bg-blue-700 transition"
          />

          {/* Verify Button */}
          <button
            onClick={handleVerify}
            className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-semibold py-2 px-6 rounded-lg shadow-md transition-transform hover:scale-105"
          >
            Verify Document
          </button>
        </div>

        {/* Footer */}
        <footer className="mt-8 text-xs text-gray-500">
          © 2025{" "}
          <span className="text-blue-400 font-semibold">ChainDocs</span> | Blockchain Document Verification
        </footer>
      </div>
    </div>
  );
}
