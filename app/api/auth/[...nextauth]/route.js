import { handlers } from "@/auth";
import { withApiLogging } from "@/lib/api-logger";

export const GET = withApiLogging(handlers.GET);
export const POST = withApiLogging(handlers.POST);
