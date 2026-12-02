import approvedDocs from "../approved-knowledge.js";
import websiteDocs from "../website-library.js";

export async function onRequestGet() {
  const docs = [
    ...approvedDocs.filter(doc => doc?.status === "approved"),
    ...websiteDocs
  ].map(({ title, section, tags, content }) => ({ title, section, tags, content }));
  return new Response(JSON.stringify({ docs }), {
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store"
    }
  });
}
