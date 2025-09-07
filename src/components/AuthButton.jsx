import React, { useEffect, useState } from "react";
import { auth, provider } from "../firebase";
import { signInWithPopup, signOut, onAuthStateChanged } from "firebase/auth";

export default function AuthButton() {
  const [user, setUser] = useState(null);
  useEffect(() => onAuthStateChanged(auth, setUser), []);

  const login = async () => {
    try { await signInWithPopup(auth, provider); } catch (e) { console.error(e); }
  };
  const logout = async () => { await signOut(auth); };

  if (!user) {
    return <button onClick={login} className="bg-blue-600 text-white px-3 py-1 rounded">Sign in</button>;
  }
  return (
    <div className="flex items-center gap-3">
      <img src={user.photoURL} alt="avatar" className="w-8 h-8 rounded-full" />
      <span>{user.displayName}</span>
      <button onClick={logout} className="ml-2 bg-red-500 text-white px-2 py-1 rounded">Sign out</button>
    </div>
  );
}
