import { Request, Response } from "express";
import Skill, { CATEGORIES } from "../database/model/skillModel";
import envConfig from "../config/envConfig";

class SkillController {
  async addSkill(req: Request, res: Response) {
    try {
      const { name, category, iconKey, color, note, orderIndex } = req.body;

      if (!name || !category || !iconKey || !color || !note) {
        res.status(400).json({
          message: "Please provide name, category, iconKey, color, note",
        });
        return;
      }

      if (!CATEGORIES.includes(category)) {
        res.status(400).json({
          message: `category must be one of: ${CATEGORIES.join(", ")}`,
        });
        return;
      }

      const portfolioId = envConfig.portfolio_id;
      if (!portfolioId) {
        res.status(500).json({ message: "PORTFOLIO_PROFILE_ID is not configured" });
        return;
      }

      // order is per panel, so only look inside this category
      const lastSkill = await Skill.findOne({
        where: { portfolioId, category },
        order: [["orderIndex", "DESC"]],
      });
      const parsedOrder =
        orderIndex === undefined || orderIndex === "" ? undefined : Number(orderIndex);
      const newOrderIndex = parsedOrder ?? (lastSkill ? lastSkill.orderIndex + 1 : 0);

      const skills = await Skill.create({
        portfolioId,
        name,
        category,
        iconKey,
        color,
        note,
        orderIndex: newOrderIndex,
      });

      res.status(201).json({
         message: "New skill added successfully",
         data:skills
        });
    } catch (error: any) {
      console.log("ADD SKILL ERROR:", error);
      if (error?.name === "SequelizeUniqueConstraintError") {
        res.status(400).json({ message: "That skill already exists in this category" });
        return;
      }
      res.status(500).json({
        message: error?.original?.message || error?.message || "Internal server error",
      });
    }
  }

  async getSkill(req: Request, res: Response) {
    try {
      const portfolioId = envConfig.portfolio_id;
      if (!portfolioId) {
        res.status(500).json({ message: "PORTFOLIO_PROFILE_ID is not configured" });
        return;
      }

      const skills = await Skill.findAll({
        where: { portfolioId, published: true },
        order: [
          ["category", "ASC"],
          ["orderIndex", "ASC"],
        ],
        attributes: ["id", "name", "category", "iconKey", "color", "note", "orderIndex"],
      });

      res.status(200).json({
        message: "skills fetched successfully",
        data: skills,
      });
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  }

  async updateSkill(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { name, category, iconKey, color, note, orderIndex, published } = req.body;

      if (category && !CATEGORIES.includes(category)) {
        res.status(400).json({
          message: `category must be one of: ${CATEGORIES.join(", ")}`,
        });
        return;
      }

      const skill = await Skill.findOne({
        where: { id: id as string, portfolioId: envConfig.portfolio_id },
      });
      if (!skill) {
        res.status(404).json({ message: "No skill with this id" });
        return;
      }

      const parsedOrder =
        orderIndex === undefined || orderIndex === "" ? undefined : Number(orderIndex);

      // only overwrite what was sent, keep the rest as it is
      await skill.update({
        name: name ?? skill.name,
        category: category ?? skill.category,
        iconKey: iconKey ?? skill.iconKey,
        color: color ?? skill.color,
        note: note ?? skill.note,
        orderIndex: parsedOrder ?? skill.orderIndex,
        published: published ?? skill.published,
      });

      res.status(200).json({ message: "Skill updated successfully" });
    } catch (error: any) {
      console.log("UPDATE SKILL ERROR:", error);
      res.status(500).json({
        message: error?.original?.message || error?.message || "Internal server error",
      });
    }
  }

  async deleteSkill(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const skill = await Skill.findOne({
        where: { id: id as string, portfolioId: envConfig.portfolio_id },
      });
      if (!skill) {
        res.status(404).json({ message: "No skill with this id" });
        return;
      }

      await skill.destroy();

      res.status(200).json({ message: "Skill deleted successfully" });
    } catch (error: any) {
      console.log("DELETE SKILL ERROR:", error);
      res.status(500).json({
        message: error?.original?.message || error?.message || "Internal server error",
      });
    }
  }
}

export default new SkillController();