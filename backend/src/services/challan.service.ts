import { prisma } from "../config/database";
import { generateChallanNumber } from "../utils/challan-number";

interface ChallanItemInput {
  productId: number;
  quantity: number;
}

export async function createChallan(
  customerId: number,
  items: ChallanItemInput[],
  status: "DRAFT" | "CONFIRMED",
  userId: number
) {
  return prisma.$transaction(async (tx) => {
    if (!items.length) {
      throw new Error("At least one product is required");
    }

    const productIds = items.map(
      item => item.productId
    );

    const products = await tx.product.findMany({
      where: {
        id: {
          in: productIds
        }
      }
    });

    if (products.length !== productIds.length) {
      throw new Error("One or more products not found");
    }

    let totalQuantity = 0;

    const challanItems = [];

    for (const item of items) {
      const product = products.find(
        p => p.id === item.productId
      );

      if (!product) {
        throw new Error("Product not found");
      }

      if (item.quantity <= 0) {
        throw new Error(
          `Invalid quantity for ${product.name}`
        );
      }

      if (
        status === "CONFIRMED" &&
        product.currentStock < item.quantity
      ) {
        throw new Error(
          `Insufficient stock for ${product.name}. Available: ${product.currentStock}`
        );
      }

      const totalPrice =
        Number(product.unitPrice) * item.quantity;

      totalQuantity += item.quantity;

      challanItems.push({
        productId: product.id,
        productName: product.name,
        sku: product.sku,
        unitPrice: product.unitPrice,
        totalPrice,
        quantity: item.quantity
      });
    }

    const challan = await tx.challan.create({
      data: {
        challanNumber: generateChallanNumber(),
        customerId,
        createdById: userId,
        totalQuantity,
        status,
        items: {
          create: challanItems
        }
      },
      include: {
        items: true,
        customer: true
      }
    });

    if (status === "CONFIRMED") {
      for (const item of items) {
        const product = products.find(
          p => p.id === item.productId
        )!;

        await tx.product.update({
          where: {
            id: product.id
          },
          data: {
            currentStock: {
              decrement: item.quantity
            }
          }
        });

        await tx.stockMovement.create({
          data: {
            productId: product.id,
            quantity: item.quantity,
            type: "OUT",
            reason: `Sales Challan ${challan.challanNumber}`,
            createdById: userId
          }
        });
      }
    }

    return challan;
  });
}

export async function getChallans() {
  return prisma.challan.findMany({
    include: {
      customer: true,
      createdBy: {
        select: {
          name: true
        }
      },
      items: true
    },
    orderBy: {
      createdAt: "desc"
    }
  });
}