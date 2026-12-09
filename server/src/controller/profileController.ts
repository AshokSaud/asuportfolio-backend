import { Request, Response } from "express";
import Profile from "../database/model/profileModel";
import envConfig from "../config/envConfig";



class ProfileController {
    async createProfile(req: Request, res: Response) {
        const profileUrl = req.file ? req.file.filename : ""
        const { name, role, tagline, email } = req.body
        if (!name || !role || !tagline || !email) {
            res.status(400).json({
                message: "please provide name,role,tagline,email"
            })
            return
        }
        const userProfile = await Profile.create({
            name,
            role,
            tagline,
            email,
            profileImage: profileUrl
        })
        res.status(200).json({
            message: "profile created successfully"
        })
    }

    async updateProfile(req: Request, res: Response) {
        const { id } = req.params 
        const { name, role, tagline, email } = req.body
       
        if (!name || !role || !tagline || !email) {
            res.status(400).json({
                message: "please provide name,role,tagline,email"
            })
            return
        }

        const profile = await Profile.findByPk(id as string)
        if (!profile) {
            res.status(404).json({
                message: "No profile of this id"
            })
            return
        }
         const profileUrl = req.file ? req.file.filename : profile.profileImage
        await Profile.update({
            name,
            role,
            tagline,
            email,
            profileImage:profileUrl
        }, {
            where: {
                id: id
            }
        })
        const updatedProfile = await Profile.findByPk(id as string)
        res.status(200).json({
            message: "Profile updated successfully",
            data: updatedProfile
        })

    }


    async getProfile(req: Request, res: Response) {
        try {
            const profileId = envConfig.portfolio_id

            if (!profileId) {
                return res.status(500).json({
                    message: "PORTFOLIO_PROFILE_ID is not configured",
                });
            }
            const profiles = await Profile.findByPk(profileId)

            if (!profiles) {
                 res.status(404).json({
                    message: "Profile not found",
                })
            }else{

                 res.status(200).json({
                    message: "Profile fetched successfully",
                    data: profiles,
                })
            }

        } catch (error) {
            res.status(500).json({
                message: "Internal server error"
            })
        }
    }

}

export default new ProfileController