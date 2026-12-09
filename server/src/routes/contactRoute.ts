import express, { Router } from 'express'
import contactController from '../controller/contactController'
import errorHandler from '../services/errorHandler'


const router:Router = express.Router()

router.route("/").post(errorHandler(contactController.createContact)).get(errorHandler(contactController.getAllContacts))
router.route("/:id").get(errorHandler(contactController.getContact)).delete(errorHandler(contactController.deleteContact))


export default router