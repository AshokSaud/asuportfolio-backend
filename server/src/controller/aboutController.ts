import { Request, Response } from "express";
import About from "../database/model/aboutModel";
import Fact from "../database/model/factModel";
import Service from "../database/model/serviceModel";
import envConfig from "../config/envConfig";

class AboutController {
  // public: everything the About page needs in one response
  async getAbout(req: Request, res: Response) {
    try {
      const portfolioId = envConfig.portfolio_id;
      if (!portfolioId) {
        res.status(500).json({ message: "PORTFOLIO_PROFILE_ID is not configured" });
        return;
      }

      const [about, facts, services] = await Promise.all([
        About.findOne({ where: { portfolioId } }),
        Fact.findAll({
          where: { portfolioId },
          order: [["sortOrder", "ASC"]],
          attributes: ["id", "label", "value", "sortOrder"],
        }),
        Service.findAll({
          where: { portfolioId, isVisible: true },
          order: [["sortOrder", "ASC"]],
          attributes: ["id", "icon", "color", "title", "short", "detail", "tags", "sortOrder"],
        }),
      ]);

      if (!about) {
        res.status(404).json({ message: "About content is not added yet" });
        return;
      }

      res.status(200).json({
        message: "about fetched successfully",
        data: { ...about.toJSON(), facts, services },
      });
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  }

  // admin: add the About content (only once)
  async addAbout(req: Request, res: Response) {
    try {
      const photoUrl = req.file ? req.file.filename : undefined;
      const { name, role, location, timeZone, openToWork, replyNote } = req.body;

      if (!name || !role) {
        res.status(400).json({ message: "Please provide name, role" });
        return;
      }

      //form data sends intro as text, so turn it into an array first
      let { intro } = req.body;
      if (typeof intro === "string") {
        try {
          intro = JSON.parse(intro);
        } catch {
          res.status(400).json({ message: "intro must be an array of paragraphs" });
          return;
        }
      }

      if (intro !== undefined && !Array.isArray(intro)) {
        res.status(400).json({ message: "intro must be an array of paragraphs" });
        return;
      }

      const portfolioId = envConfig.portfolio_id;
      if (!portfolioId) {
        res.status(500).json({ message: "PORTFOLIO_PROFILE_ID is not configured" });
        return;
      }

      const existing = await About.findOne({ where: { portfolioId } });
      if (existing) {
        res.status(400).json({ message: "About content already exists, update it instead" });
        return;
      }

      const about = await About.create({
        portfolioId,
        name,
        role,
        photoUrl,
        intro,
        location,
        timeZone,
        openToWork,
        replyNote,
      });

      res.status(201).json({
        message: "About added successfully",
        data: about,
      });
    } catch (error: any) {
      console.log("ADD ABOUT ERROR:", error);
      if (error?.name === "SequelizeUniqueConstraintError") {
        res.status(400).json({ message: "About content already exists, update it instead" });
        return;
      }
      res.status(500).json({
        message: error?.original?.message || error?.message || "Internal server error",
      });
    }
  }

  // admin: update the existing About content
  async updateAbout(req: Request, res: Response) {
    try {
      const photoUrl = req.file ? req.file.filename : undefined;
      const { name, role, location, timeZone, openToWork, replyNote } = req.body;

      let { intro } = req.body;
      if (typeof intro === "string") {
        try {
          intro = JSON.parse(intro);
        } catch {
          res.status(400).json({ message: "intro must be an array of paragraphs" });
          return;
        }
      }


      if (intro !== undefined && !Array.isArray(intro)) {
        res.status(400).json({ message: "intro must be an array of paragraphs" });
        return;
      }

      const about = await About.findOne({
        where: { portfolioId: envConfig.portfolio_id },
      });
      if (!about) {
        res.status(404).json({ message: "No about content found, add it first" });
        return;
      }

      // only overwrite what was sent, keep the rest as it is
      await about.update({
        name: name ?? about.name,
        role: role ?? about.role,
        photoUrl: photoUrl ?? about.photoUrl,
        intro: intro ?? about.intro,
        location: location ?? about.location,
        timeZone: timeZone ?? about.timeZone,
        openToWork: openToWork ?? about.openToWork,
        replyNote: replyNote ?? about.replyNote,
      });

      res.status(200).json({ message: "About updated successfully" });
    } catch (error: any) {
      console.log("UPDATE ABOUT ERROR:", error);
      res.status(500).json({
        message: error?.original?.message || error?.message || "Internal server error",
      });
    }
  }
}

export default new AboutController();