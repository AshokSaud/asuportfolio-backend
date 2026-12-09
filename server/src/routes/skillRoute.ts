import express, { Router } from 'express'
import skillController from '../controller/skillController'
import { multer,storage } from "../Middleware/multerMiddleware";
import errorHandler from '../services/errorHandler';

const upload = multer({storage: storage})

const router:Router = express.Router()

router.route("/").post(upload.single("icon"),errorHandler(skillController.addSkill)).get(errorHandler(skillController.getSkill))
router.route("/:id").delete(errorHandler(skillController.deleteSkill)).patch(upload.single("icon"),errorHandler(skillController.updateSkill))

export default router