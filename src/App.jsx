import React from "react";
import Feed from "./components/Feed";
import UploadPost from "./components/UploadPost";
import AuthButton from "./components/AuthButton";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">PhotoGram</h1>
        <div className="flex items-center gap-3">
          <AuthButton />
        </div>
      </header>

      <main className="max-w-3xl mx-auto p-4">
        <UploadPost />
        <div className="mt-6"><Feed /></div>
      </main>
    </div>
  );
}
