import express, { Router } from 'express'
import aboutController from '../controller/aboutController'
import { multer,storage } from "../Middleware/multerMiddleware";
import errorHandler from '../services/errorHandler';

const upload = multer({storage: storage})


const router:Router = express.Router()

router.route("/")
.patch(upload.single("photoUrl"),errorHandler(aboutController.updateAbout))
.get(errorHandler(aboutController.getAbout))
.post(upload.single("photoUrl"),errorHandler(aboutController.addAbout))


export default router