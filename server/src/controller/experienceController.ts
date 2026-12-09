import { Request, Response } from "express";
import Experience from "../database/model/experienceModel";



class ExperienceController {
    async createExperience(req: Request, res: Response) {
        const { company, role, duration, description,orderIndex } = req.body
        if (!company || !role || !duration || !description) {
            res.status(400).json({
                message: "Please provide company,role,duration,description"
            })
            return
        }
        const lastExperience = await Experience.findOne({
            order:[['orderIndex','DESC']]
        })
        const newOrderIndex = orderIndex ?? (lastExperience ? lastExperience.orderIndex + 1: 0)

        const experience = await Experience.create({
            company,
            role,
            duration,
            description,
            orderIndex:newOrderIndex
        })
        res.status(200).json({
            message: "Experience created successfully",
            data: experience
        })
    }

    async getExperience(req: Request, res: Response) {
        try {
            const experiences = await Experience.findAll()
            res.status(200).json({
                message: "Experiences fetched",
                data:experiences
            })
        } catch (error) {
            console.log(error)
        }
    }

    async updateExperience(req:Request,res:Response):Promise<void>{
        const {id} = req.params
        const{company,role,duration,description,orderIndex} = req.body
        const datas = await Experience.findByPk(id as string)
        if(!datas){
            res.status(400).json({
                message:"No experiences available with this id"
            })
            return
        }
        const newOrderIndex = orderIndex ?? datas.orderIndex
        const data = await Experience.update({
            company,
            role,
            duration,
            description,
            orderIndex: newOrderIndex
        },{
            where:{
                id:id
            }
        })
        res.status(200).json({
            message:"Experience updated successfully"
        })
    }

    async deleteExperience(req:Request,res:Response){
        const {id} = req.params
        const datas = await Experience.findByPk(id as string)
        if(!datas){
            res.status(400).json({
                message:"No experiences available with this id"
            })
        }else{
            await Experience.destroy({
                where:{
                    id:id
                }
            })
            res.status(200).json({
                message:"Experience deleted"
            })
        }
    }
}

export default new ExperienceController