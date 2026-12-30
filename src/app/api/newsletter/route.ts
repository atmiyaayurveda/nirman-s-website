import { handleLead } from "@/lib/leads";

export function POST(request: Request) {
  return handleLead(request, "newsletter", { email: 254, role: 60 }, ["email"]);
}
