import { AccessPayload } from "@/middlewares/check_auth.mid";

declare global {
  namespace Express {
    interface Request {
      user?: AccessPayload;
    }
  }
}