import { StudentController } from "../controller/student.controller.js";
import { upload } from "../helper/storage.helper.js";
import { Router } from "express";

const router = Router();

router.get("/", StudentController.getAll);
router.get("/:id", StudentController.getById);
router.post("/", upload.single("photo"), StudentController.create);
router.patch("/:id", upload.single("photo"), StudentController.update);
router.delete("/:id", StudentController.delete);

export default router;
