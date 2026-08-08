import { Request, Response } from "express";
import * as service from "../services/challan.service";

export async function createChallan(
  req: Request,
  res: Response
) {
  try {
    const {
      customerId,
      items,
      status = "DRAFT"
    } = req.body;

    if (!customerId) {
      return res.status(400).json({
        message: "Customer is required"
      });
    }

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        message: "At least one product is required"
      });
    }

    const challan =
      await service.createChallan(
        Number(customerId),
        items.map((item: any) => ({
          productId: Number(item.productId),
          quantity: Number(item.quantity)
        })),
        status,
        req.user!.id
      );

    res.status(201).json(challan);
  } catch (error: any) {
    res.status(400).json({
      message: error.message
    });
  }
}

export async function listChallans(
  req: Request,
  res: Response
) {
  const challans =
    await service.getChallans();

  res.json(challans);
}