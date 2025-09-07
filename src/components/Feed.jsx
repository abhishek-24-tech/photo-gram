import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, query, orderBy, onSnapshot, limit } from "firebase/firestore";
import PostCard from "./PostCard";

export default function Feed(){
  const [posts, setPosts] = useState([]);

  useEffect(()=>{
    const q = query(collection(db, "posts"), orderBy("createdAt", "desc"), limit(50));
    const unsub = onSnapshot(q, (snap) => {
      const arr = snap.docs.map(d=>({ id: d.id, ...d.data() }));
      setPosts(arr);
    });
    return () => unsub();
  }, []);

  return (
    <div className="space-y-6">
      {posts.map(p => <PostCard key={p.id} post={p} />)}
    </div>
  );
}
