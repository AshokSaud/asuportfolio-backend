import { Request, Response } from "express";
import Service from "../database/model/serviceModel";
import envConfig from "../config/envConfig";

const HEX = /^#[0-9A-Fa-f]{6}$/;

class ServiceController {
  // admin: returns hidden services too, so you can edit them.
  // The public page gets visible services through aboutController.getAbout.
  async getAllServices(req: Request, res: Response) {
    try {
      const portfolioId = envConfig.portfolio_id;
      if (!portfolioId) {
        res.status(500).json({ message: "PORTFOLIO_PROFILE_ID is not configured" });
        return;
      }

      const services = await Service.findAll({
        where: { portfolioId },
        order: [["sortOrder", "ASC"]],
      });

      res.status(200).json({ message: "services fetched successfully", data: services });
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  }

  async addService(req: Request, res: Response) {
    try {
      const { icon, color, title, short, detail, tags, sortOrder } = req.body;

      if (!icon || !color || !title || !short || !detail) {
        res.status(400).json({ message: "Please provide icon, color, title, short, detail" });
        return;
      }

      if (!HEX.test(color)) {
        res.status(400).json({ message: "color must be a hex value like #61DAFB" });
        return;
      }

      if (tags !== undefined && !Array.isArray(tags)) {
        res.status(400).json({ message: "tags must be an array" });
        return;
      }

      const portfolioId = envConfig.portfolio_id;
      if (!portfolioId) {
        res.status(500).json({ message: "PORTFOLIO_PROFILE_ID is not configured" });
        return;
      }

      const lastService = await Service.findOne({
        where: { portfolioId },
        order: [["sortOrder", "DESC"]],
      });
      const parsedOrder =
        sortOrder === undefined || sortOrder === "" ? undefined : Number(sortOrder);
      const newSortOrder = parsedOrder ?? (lastService ? lastService.sortOrder + 1 : 0);

      const service = await Service.create({
        portfolioId,
        icon,
        color,
        title,
        short,
        detail,
        tags: tags ?? [],
        sortOrder: newSortOrder,
      });

      res.status(201).json({ message: "New service added successfully", data: service });
    } catch (error: any) {
      console.log("ADD SERVICE ERROR:", error);
      res.status(500).json({
        message: error?.original?.message || error?.message || "Internal server error",
      });
    }
  }

  async updateService(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { icon, color, title, short, detail, tags, sortOrder, isVisible } = req.body;

      if (color && !HEX.test(color)) {
        res.status(400).json({ message: "color must be a hex value like #61DAFB" });
        return;
      }

      if (tags !== undefined && !Array.isArray(tags)) {
        res.status(400).json({ message: "tags must be an array" });
        return;
      }

      const service = await Service.findOne({
        where: { id: id as string, portfolioId: envConfig.portfolio_id },
      });
      if (!service) {
        res.status(404).json({ message: "No service with this id" });
        return;
      }

      const parsedOrder =
        sortOrder === undefined || sortOrder === "" ? undefined : Number(sortOrder);

      await service.update({
        icon: icon ?? service.icon,
        color: color ?? service.color,
        title: title ?? service.title,
        short: short ?? service.short,
        detail: detail ?? service.detail,
        tags: tags ?? service.tags,
        sortOrder: parsedOrder ?? service.sortOrder,
        isVisible: isVisible ?? service.isVisible,
      });

      res.status(200).json({ message: "Service updated successfully" });
    } catch (error: any) {
      console.log("UPDATE SERVICE ERROR:", error);
      res.status(500).json({
        message: error?.original?.message || error?.message || "Internal server error",
      });
    }
  }

  async deleteService(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const service = await Service.findOne({
        where: { id: id as string, portfolioId: envConfig.portfolio_id },
      });
      if (!service) {
        res.status(404).json({ message: "No service with this id" });
        return;
      }

      await service.destroy();

      res.status(200).json({ message: "Service deleted successfully" });
    } catch (error: any) {
      console.log("DELETE SERVICE ERROR:", error);
      res.status(500).json({
        message: error?.original?.message || error?.message || "Internal server error",
      });
    }
  }
}

export default new ServiceController();