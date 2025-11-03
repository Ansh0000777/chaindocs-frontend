import React, { useState } from "react";
import CryptoJS from "crypto-js";

export default function UploadDoc() {
  const [file, setFile] = useState(null);
  const [msg, setMsg] = useState("");

  const handleUpload = async () => {
    if (!file) return alert("Select a file!");
    const reader = new FileReader();
    reader.onload = async () => {
      const hash = CryptoJS.SHA256(reader.result).toString();
      const res = await fetch("http://localhost:5000/verifyUpload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ filename: file.name, filehash: hash }),
      });
      const data = await res.json();
      setMsg(data.message);
    };
    reader.readAsText(file);
  };

  return (
    <div>
      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <button onClick={handleUpload}>Upload & Verify</button>
      <p>{msg}</p>
    </div>
  );
}
