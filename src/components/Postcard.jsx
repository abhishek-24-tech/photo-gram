import React, { useState, useEffect } from "react";
import { db, auth } from "../firebase";
import { doc, updateDoc, increment, runTransaction } from "firebase/firestore";

export default function PostCard({ post }){
  const [liked, setLiked] = useState(false); // simple local flag; for robust solution check likes subcollection
  const user = auth.currentUser;

  const toggleLike = async () => {
    if (!user) return alert("Sign in to like");
    const postRef = doc(db, "posts", post.id);
    try {
      await runTransaction(db, async (t) => {
        const snap = await t.get(postRef);
        if (!snap.exists()) throw "no post";
        const current = snap.data().likesCount || 0;
        // naive toggle: if liked true then decrement else increment
        t.update(postRef, { likesCount: liked ? current - 1 : current + 1 });
      });
      setLiked(!liked);
    } catch (e) { console.error(e); }
  };

  return (
    <div className="bg-white rounded shadow">
      <div className="p-3 flex items-center gap-3">
        <img src={post.photoURL || "https://placehold.co/40"} className="w-10 h-10 rounded-full" alt="" />
        <div>
          <div className="font-semibold">{post.displayName || "Anonymous"}</div>
          <div className="text-xs text-gray-500">{post.createdAt?.toDate ? post.createdAt.toDate().toLocaleString() : ""}</div>
        </div>
      </div>
      <img src={post.imageUrl} alt="" className="w-full object-cover" />
      <div className="p-3">
        <div className="flex items-center gap-3 mb-2">
          <button onClick={toggleLike} className="text-red-500">{liked ? "♥" : "♡"}</button>
          <div>{post.likesCount || 0} likes</div>
        </div>
        <div><span className="font-bold">{post.displayName || "Anon"}</span> {post.caption}</div>
      </div>
    </div>
  );
}