import React, { useState } from "react";
import { storage, db, auth } from "../firebase";
import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import imageCompression from "browser-image-compression";

export default function UploadPost(){
  const [file, setFile] = useState(null);
  const [caption, setCaption] = useState("");
  const user = auth.currentUser;

  const handleFile = async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    // Optional: client compression
    try {
      const compressed = await imageCompression(f, { maxSizeMB: 0.8, maxWidthOrHeight: 1280 });
      setFile(compressed);
    } catch (err) {
      console.warn("compression failed, use original", err);
      setFile(f);
    }
  };

  const upload = async () => {
    if (!user) return alert("Please sign in to upload");
    if (!file) return alert("Select image first");
    const path = `posts/${user.uid}/${Date.now()}_${file.name}`;
    const stRef = ref(storage, path);
    const uploadTask = uploadBytesResumable(stRef, file);
    uploadTask.on("state_changed", null, console.error, async () => {
      const url = await getDownloadURL(uploadTask.snapshot.ref);
      await addDoc(collection(db, "posts"), {
        uid: user.uid,
        displayName: user.displayName || null,
        photoURL: user.photoURL || null,
        imageUrl: url,
        caption: caption || "",
        createdAt: serverTimestamp(),
        likesCount: 0
      });
      setCaption(""); setFile(null);
      alert("Uploaded!");
    });
  };

  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="font-semibold mb-2">Create Post</h2>
      <input type="file" accept="image/*" onChange={handleFile} />
      <input value={caption} onChange={(e)=>setCaption(e.target.value)} placeholder="Write a caption..."
        className="w-full mt-2 p-2 border rounded" />
      <div className="mt-2">
        <button onClick={upload} className="bg-green-600 text-white px-4 py-2 rounded">Upload</button>
      </div>
    </div>
  );
}
