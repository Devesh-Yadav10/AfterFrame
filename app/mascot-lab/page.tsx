import { notFound } from "next/navigation";
import { MascotLabPreview } from "./preview";

export default function MascotLab() {
  if (process.env.NODE_ENV !== "development") notFound();
  return <MascotLabPreview />;
}
