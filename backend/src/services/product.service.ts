import { prisma } from "../config/database";

export async function getProducts(
  page = 1,
  limit = 10,
  search = ""
) {
  const skip = (page - 1) * limit;

  const where = search
    ? {
        OR: [
          {
            name: {
              contains: search
            }
          },
          {
            sku: {
              contains: search
            }
          },
          {
            category: {
              contains: search
            }
          }
        ]
      }
    : {};

  const [data, total] = await Promise.all([
    prisma.product.findMany({
      where,
      skip,
      take: limit,
      orderBy: {
        createdAt: "desc"
      }
    }),
    prisma.product.count({ where })
  ]);

  return {
    data,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit)
    }
  };
}

export async function createProduct(
  data: any,
  userId: number
) {
  return prisma.product.create({
    data: {
      ...data,
      createdById: userId
    }
  });
}

export async function updateProduct(
  id: number,
  data: any
) {
  return prisma.product.update({
    where: { id },
    data
  });
}