import express, { Router } from 'express'
import projectController from '../controller/projectController'

import { multer,storage } from '../Middleware/multerMiddleware'
import errorHandler from '../services/errorHandler'


const upload = multer({storage: storage})

const router:Router = express.Router()

router.route("/").post(upload.single("imageUrl"),errorHandler(projectController.addProjet)).get(errorHandler(projectController.getProject))
router.route("/:id").delete(errorHandler(projectController.deleteProject)).patch(upload.single("imageUrl"),errorHandler(projectController.updateProject))

export default router