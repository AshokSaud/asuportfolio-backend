import express, { Router } from 'express'
import experienceController from '../controller/experienceController'

const router:Router =express.Router()

router.route("/").post(experienceController.createExperience).get(experienceController.getExperience)
router.route("/:id").delete(experienceController.deleteExperience).patch(experienceController.updateExperience)


export default router