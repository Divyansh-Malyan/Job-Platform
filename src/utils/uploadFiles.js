import axios from "axios";
import { API_URL } from "../api/config";

export const imageTypes = "image/jpeg,image/png,image/webp";
const uuid = "[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}";
const resumePath = new RegExp("^/api/storage/resume/" + uuid + "/" + uuid + "\\.pdf$");

export function protectedResume(value) {
  return typeof value === "string" && resumePath.test(value) ? value : null;
}

// Editors pass null only when the user explicitly selected removal.
export async function saveMedia(kind, file) {
  const url = API_URL + "/storage/" + kind;
  if (file === null) {
    await axios.delete(url);
    return null;
  }
  const resume = kind === "resume";
  const maxMiB = resume ? 4 : 2;
  const allowed = resume ? ["application/pdf"] : imageTypes.split(",");
  if (!allowed.includes(file.type) || !file.size || file.size > maxMiB * 1024 * 1024) {
    throw new Error(resume ? "Choose a PDF up to 4 MiB." : "Choose a JPEG, PNG, or WebP up to 2 MiB.");
  }
  const { data } = await axios.put(url, file, { headers: { "Content-Type": file.type } });
  return data.reference;
}
