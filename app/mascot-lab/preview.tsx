"use client";

import { MascotFace, moods } from "../../components/mascot";

export function MascotLabPreview() {
  return (
    <main style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", maxWidth: 480, margin: "60px auto", gap: 40 }}>
      {moods.map(mood => <div key={mood} style={{ textAlign: "center" }}><MascotFace mood={mood}/>{mood}</div>)}
    </main>
  );
}
