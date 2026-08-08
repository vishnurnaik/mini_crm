import { prisma } from "../config/database";

export async function getCustomers(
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
            mobile: {
              contains: search
            }
          },
          {
            businessName: {
              contains: search
            }
          }
        ]
      }
    : {};

  const [customers, total] = await Promise.all([
    prisma.customer.findMany({
      where,
      skip,
      take: limit,
      orderBy: {
        createdAt: "desc"
      }
    }),
    prisma.customer.count({ where })
  ]);

  return {
    data: customers,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit)
    }
  };
}

export async function createCustomer(
  data: any,
  userId: number
) {
  return prisma.customer.create({
    data: {
      ...data,
      createdById: userId
    }
  });
}

export async function updateCustomer(
  id: number,
  data: any
) {
  return prisma.customer.update({
    where: { id },
    data
  });
}

export async function getCustomer(id: number) {
  return prisma.customer.findUnique({
    where: { id },
    include: {
      followUps: {
        orderBy: {
          createdAt: "desc"
        }
      },
      challans: true
    }
  });
}

export async function addFollowUp(
  customerId: number,
  note: string,
  followUpAt: Date,
  userId: number
) {
  return prisma.followUp.create({
    data: {
      customerId,
      note,
      followUpAt,
      createdById: userId
    }
  });
}