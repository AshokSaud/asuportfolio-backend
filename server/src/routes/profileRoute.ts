import express,{ Router } from "express";
import profileController from "../controller/profileController";
import { multer,storage } from "../Middleware/multerMiddleware";
import { error } from "node:console";
import errorHandler from "../services/errorHandler";

const upload = multer({storage: storage})


const router:Router = express.Router()

router.route("/").post(upload.single("profileImage"),errorHandler(profileController.createProfile)).get(errorHandler(profileController.getProfile))
router.route("/:id").patch(upload.single("profileImage"),errorHandler(profileController.updateProfile))



export default router