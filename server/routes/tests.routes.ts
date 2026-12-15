import Router from "express"
import check_auth from "@/middlewares/check_auth.mid";
import TestsController from "@/controllers/tests.controller";
import upload from "@/middlewares/uploader.mid";

const router = Router();
const controller= new TestsController();

router.post('/create-test', check_auth, upload.array('files'), controller.create_test.bind(controller))
router.get('/get-tests', check_auth, controller.get_my_tests.bind(controller))
router.get('/get-test/:id', check_auth, controller.get_test.bind(controller))
router.delete('/delete-test/:id', check_auth, controller.delete_test.bind(controller))

export default router;