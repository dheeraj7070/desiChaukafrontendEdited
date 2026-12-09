import { getEditorData } from "@/lib/editor/editor-data";
import { Error } from "./error";
import {Editor} from "@/components/product/Editor";

export async function EditorLoader({ productId }: { productId: string }) {
  const res = await getEditorData(productId);
    
    
  if (!res.ok) return <Error message={res.message} />;

  return <Editor value={res.data?.jsonString ?? null} />;
}
