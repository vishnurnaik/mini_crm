import { Request, Response } from "express";
import * as service from "../services/customer.service";

export async function listCustomers(
  req: Request,
  res: Response
) {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const search = String(req.query.search || "");

  const result = await service.getCustomers(
    page,
    limit,
    search
  );

  res.json(result);
}

export async function createCustomer(
  req: Request,
  res: Response
) {
  const customer = await service.createCustomer(
    req.body,
    req.user!.id
  );

  res.status(201).json(customer);
}

export async function updateCustomer(
  req: Request,
  res: Response
) {
  const customer = await service.updateCustomer(
    Number(req.params.id),
    req.body
  );

  res.json(customer);
}

export async function customerDetails(
  req: Request,
  res: Response
) {
  const customer = await service.getCustomer(
    Number(req.params.id)
  );

  if (!customer) {
    return res.status(404).json({
      message: "Customer not found"
    });
  }

  res.json(customer);
}

export async function createFollowUp(
  req: Request,
  res: Response
) {
  const followUp = await service.addFollowUp(
    Number(req.params.id),
    req.body.note,
    new Date(req.body.followUpAt),
    req.user!.id
  );

  res.status(201).json(followUp);
}