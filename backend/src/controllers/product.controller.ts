import { Request, Response } from "express";
import * as service from "../services/product.service";

export async function listProducts(
  req: Request,
  res: Response
) {
  const result = await service.getProducts(
    Number(req.query.page) || 1,
    Number(req.query.limit) || 10,
    String(req.query.search || "")
  );

  res.json(result);
}

export async function createProduct(
  req: Request,
  res: Response
) {
  const product = await service.createProduct(
    req.body,
    req.user!.id
  );

  res.status(201).json(product);
}

export async function updateProduct(
  req: Request,
  res: Response
) {
  const product = await service.updateProduct(
    Number(req.params.id),
    req.body
  );

  res.json(product);
}