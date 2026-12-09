import express, { Router } from 'express'
import serviceController from '../controller/serviceController'
import errorHandler from '../services/errorHandler'



const router:Router = express.Router()

router.route('/').get(errorHandler(serviceController.getAllServices)).post(errorHandler(serviceController.addService))
router.route('/:id').delete(errorHandler(serviceController.deleteService)).patch(errorHandler(serviceController.updateService))


export default router