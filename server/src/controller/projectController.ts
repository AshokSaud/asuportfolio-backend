import { Request, Response } from "express";
import Project from "../database/model/projectModel";
import multer from 'multer'
import envConfig from "../config/envConfig";


const parseTags = (raw: unknown): string[] => {
    if (Array.isArray(raw)) return raw as string[];
    if (typeof raw !== "string") return [];
    const s = raw.trim();
    if (s.startsWith("[")) {
        try {
            const parsed = JSON.parse(s);
            return Array.isArray(parsed) ? parsed : [];
        } catch {
            return [];
        }
    }
    return s.split(",").map(t => t.trim()).filter(Boolean);
};

class ProjectController {
    async addProjet(req: Request, res: Response) {
        try {
            const imageUrl = req.file ? req.file.filename : "https://cdn.pixabay.com/photo/2024/07/20/17/12/warning-8908707_1280.png"
            const { title, description, liveUrl, githubUrl, orderIndex, featured } = req.body
            if (!title || !description || !githubUrl || featured === undefined) {
                res.status(400).json({
                    message: "Please provide title,description,githubUrl"
                })
                return
            }
            const projectID = envConfig.portfolio_id
            if (!projectID) {
                res.status(500).json({ message: "PORTFOLIO_PROFILE_ID is not configured" })
                return
            }

            const tags = parseTags(req.body.tags);
            const lastExperience = await Project.findOne({
                where: { portfolioId: projectID },
                order: [['orderIndex', 'DESC']]
            })
            const parsedOrder = orderIndex === undefined || orderIndex === ""
                ? undefined
                : Number(orderIndex)
            const newOrderIndex = parsedOrder ?? (lastExperience ? lastExperience.orderIndex + 1 : 0)
            const newProject = await Project.create({
                portfolioId: projectID,
                title,
                description,
                liveUrl,
                githubUrl,
                orderIndex: newOrderIndex,
                imageUrl,
                tags,
                featured: featured === "true" || featured === true,
            })
            res.status(201).json({
                message: "New project added successfully",
                data: newProject
            })
        } catch (error: any) {
            console.log("ADD PROJECT ERROR:", error);
            res.status(500).json({
                message: error?.original?.message || error?.message || "Internal server error"
            });
        }
    }

    async getProject(req: Request, res: Response) {
    try {
        const projectId = envConfig.portfolio_id

        if (!projectId) {
            res.status(500).json({ message: "PORTFOLIO_PROFILE_ID is not configured" })
            return
        }

        const projects = await Project.findAll({
            where: { portfolioId: envConfig.portfolio_id },
            order: [['orderIndex', 'ASC']]
        })
        res.status(200).json({
            message: "projects fetched successfully",
            data: projects
        })
    } catch (error) {
        res.status(500).json({ message: "Internal server error" })
    }

}

    async deleteProject(req: Request, res: Response) {
    const { id } = req.params
    const projects = await Project.findByPk(id as string)
    if (!projects) {
        res.status(404).json({
            message: "No project with this id"
        })
        return
    } else {
        await Project.destroy({
            where: {
                id: id
            }
        })
        res.status(200).json({
            message: "Project deleted successfully"
        })
    }
}

    async updateProject(req: Request, res: Response) {
    const { id } = req.params
    const { title, description, liveUrl, githubUrl, orderIndex, featured } = req.body

    const tags = parseTags(req.body.tags)

    if (!title || !description || !githubUrl || tags.length === 0 || featured === undefined) {
        res.status(400).json({
            message: "Please provide title, description, githubUrl, tags, featured"
        })
        return
    }

    const project = await Project.findByPk(id as string)
    if (!project) {
        res.status(404).json({
            message: "No project with this id"
        })
        return
    }

    const parsedOrder = orderIndex === undefined || orderIndex === ""
        ? undefined
        : Number(orderIndex)
    const newOrderIndex = parsedOrder ?? project.orderIndex

    const imageUrl = req.file ? req.file.filename : project.imageUrl

await Project.update({
        title,
        description,
        liveUrl,
        githubUrl,
        orderIndex: newOrderIndex,
        imageUrl,
        tags,
        featured: featured === "true" || featured === true
    }, {
        where: { id: id }
    })
    const updatedProject = await Project.findByPk(id as string)
    res.status(200).json({
        message: "Project updated successfully",
        data: updatedProject
    })
}
}

export default new ProjectController