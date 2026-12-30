import { handleLead } from "@/lib/leads";

export function POST(request: Request) {
  return handleLead(
    request,
    "inquiry",
    { name: 120, org: 200, email: 254, serviceType: 100, budget: 60, details: 4000 },
    ["name", "email"]
  );
}
