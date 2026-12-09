import express, { Router } from 'express'
import factController from '../controller/factController'
import errorHandler from '../services/errorHandler'

const router:Router = express.Router()

router.route('/').post(errorHandler(factController.addFact))
router.route('/:id').delete(errorHandler(factController.deleteFact)).patch(errorHandler(factController.updateFact))

export default router