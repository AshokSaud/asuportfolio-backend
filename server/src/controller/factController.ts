import { Request, Response } from "express";
import Fact from "../database/model/factModel";
import envConfig from "../config/envConfig";

// Facts are read through aboutController.getAbout, so no get method here.
class FactController {
  async addFact(req: Request, res: Response) {
    try {
      const { label, value, sortOrder } = req.body;

      if (!label || !value) {
        res.status(400).json({ message: "Please provide label, value" });
        return;
      }

      const portfolioId = envConfig.portfolio_id;
      if (!portfolioId) {
        res.status(500).json({ message: "PORTFOLIO_PROFILE_ID is not configured" });
        return;
      }

      const lastFact = await Fact.findOne({
        where: { portfolioId },
        order: [["sortOrder", "DESC"]],
      });
      const parsedOrder =
        sortOrder === undefined || sortOrder === "" ? undefined : Number(sortOrder);
      const newSortOrder = parsedOrder ?? (lastFact ? lastFact.sortOrder + 1 : 0);

      const fact = await Fact.create({ portfolioId, label, value, sortOrder: newSortOrder });

      res.status(201).json({ message: "New fact added successfully", data: fact });
    } catch (error: any) {
      console.log("ADD FACT ERROR:", error);
      res.status(500).json({
        message: error?.original?.message || error?.message || "Internal server error",
      });
    }
  }

  async updateFact(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { label, value, sortOrder } = req.body;

      const fact = await Fact.findOne({
        where: { id: id as string, portfolioId: envConfig.portfolio_id },
      });
      if (!fact) {
        res.status(404).json({ message: "No fact with this id" });
        return;
      }

      const parsedOrder =
        sortOrder === undefined || sortOrder === "" ? undefined : Number(sortOrder);

      await fact.update({
        label: label ?? fact.label,
        value: value ?? fact.value,
        sortOrder: parsedOrder ?? fact.sortOrder,
      });

      res.status(200).json({ message: "Fact updated successfully" });
    } catch (error: any) {
      console.log("UPDATE FACT ERROR:", error);
      res.status(500).json({
        message: error?.original?.message || error?.message || "Internal server error",
      });
    }
  }

  async deleteFact(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const fact = await Fact.findOne({
        where: { id: id as string, portfolioId: envConfig.portfolio_id },
      });
      if (!fact) {
        res.status(404).json({ message: "No fact with this id" });
        return;
      }

      await fact.destroy();

      res.status(200).json({ message: "Fact deleted successfully" });
    } catch (error: any) {
      console.log("DELETE FACT ERROR:", error);
      res.status(500).json({
        message: error?.original?.message || error?.message || "Internal server error",
      });
    }
  }
}

export default new FactController();