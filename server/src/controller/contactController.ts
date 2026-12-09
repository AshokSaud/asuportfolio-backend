import { Request, Response } from "express";
import ContactMessage from "../database/model/contactModel";
import sendMail from "../services/sendMail";


class ContactController {
    async createContact(req: Request, res: Response) {
        const { myName, email, subject, description } = req.body
        if (!myName || !email || !subject || !description) {
            res.status(400).json({
                message: "Please provide myName,email,subject,description"
            })
            return
        }
        await ContactMessage.create({
            myName,
            email,
            subject,
            description
        })

        try {
            await sendMail({
                to: process.env.NODEMAILER_GMAIL as string,
                subject: `Portfolio: ${subject}`,
                text: `Name: ${myName}\nEmail: ${email}\n\n${description}`,
                replyTo: email,
            });
        } catch (mailError) {
            console.log("Mail failed, but message is saved in DB", mailError);
        }
        try {
            await sendMail({
                to: email,
                subject: "Thanks for contacting me",
                text: `Hi ${myName},\n\nThanks for reaching out through my portfolio. I received your message and will get back to you within 1-2 days.\n\nAshok`,
            });
        } catch (replyError) {
            console.log("Auto-reply to visitor failed", replyError);
        }
        res.status(201).json({
            message: "Contact created successfully"
        })

    }

    async getAllContacts(req: Request, res: Response) {
        const data = await ContactMessage.findAll({
            order: [["createdAt", "DESC"]]
        })
        res.status(200).json({
            message: "All contacts fetched successfully",
            data
        })
    }
    async getContact(req: Request, res: Response) {
        const { id } = req.params
        const contact = await ContactMessage.findByPk(id as string)
        if (!contact) {
            res.status(404).json({
                message: "No contact of this id"
            })
        } else {
            res.status(200).json({
                message: "Contact fetched",
                data: contact
            })
        }
    }

    async deleteContact(req: Request, res: Response) {
        const { id } = req.params
        const contact = await ContactMessage.findByPk(id as string)
        if (!contact) {
            res.status(404).json({
                message: "No contact of this id"
            })
        } else {
            await ContactMessage.destroy({
                where: {
                    id: id
                }
            })
            res.status(200).json({
                message: "Contact deleted successfully"
            })
        }
    }

    async updateContact(req: Request, res: Response) {
        const { id } = req.params
        const { myName, email, subject, description } = req.body
        if (!myName || !email || !subject || !description) {
            res.status(400).json({
                message: "Please provide myName,email,subject,description"
            })
            return
        }
        const contact = await ContactMessage.findByPk(id as string)
        if (!contact) {
            res.status(404).json({
                message: "No contact of this id"
            })
        } else {
            await ContactMessage.update({
                myName,
                email,
                subject,
                description
            }, {
                where: {
                    id: id
                }
            })
            res.status(200).json({
                message: "Contact updated successfully"
            })
        }
    }
}

export default new ContactController