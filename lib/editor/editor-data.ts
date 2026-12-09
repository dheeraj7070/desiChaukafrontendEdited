"use server"
import { EditorData } from "@/types/editor";
import { publicRequestEnvelope } from "../envelope";

export async function getEditorData(productId: string) {
  return await publicRequestEnvelope<EditorData>(`/product/${productId}/metadata`);
}
