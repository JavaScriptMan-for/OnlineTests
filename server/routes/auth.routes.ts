import { Router } from "express";
import AuthController from "@/controllers/auth.controller";
import check_auth from "@/middlewares/check_auth.mid";

const router = Router();

const controller = new AuthController();

router.post('/register', controller.register.bind(controller))
router.post('/login', controller.login.bind(controller))
router.post('/refresh', controller.refresh.bind(controller))
router.get('/check-auth', check_auth, controller.check_auth.bind(controller))

export default router;