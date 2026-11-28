import Router from "express"
import check_auth from "@/middlewares/check_auth.mid";
import TestsController from "@/controllers/tests.controller";

const router = Router();
const controller= new TestsController();

router.post('/create-test', check_auth, controller.create_test.bind(controller))

export default router;