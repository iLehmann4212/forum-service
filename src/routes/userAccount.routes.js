import {Router} from "express";
import UserAccountController from "../controllers/userAccount.controller.js";
// import validate from "../middlewares/validation.middleware.js";

const router = Router();

router.post('/register', UserAccountController.register);
router.delete('/user/:user',UserAccountController.deleteUser)
router.patch('/user/:user',UserAccountController.updateUser)
router.patch('/user/:user/role/:role', UserAccountController .changeRole);
router.delete('/user/:user/role/:role', UserAccountController .changeRole);

export default router;