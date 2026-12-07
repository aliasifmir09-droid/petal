import { factsJson } from "@/lib/ai-facts";

export function GET() {
  return Response.json(factsJson(), {
    headers: {
      "Cache-Control": "public, max-age=3600",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
