import bcrypt from "bcryptjs";
import {
  PrismaClient,
  Role,
  CustomerType,
  CustomerStatus,
} from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Starting database seed...");

  // Create Admin User
  const password = await bcrypt.hash("Admin@123", 10);

  const admin = await prisma.user.upsert({
    where: {
      email: "admin@erp.com",
    },
    update: {},
    create: {
      name: "System Admin",
      email: "admin@erp.com",
      password,
      role: Role.ADMIN,
    },
  });

  console.log("Admin user created:", admin.email);

  // Create sample customer
  const existingCustomer = await prisma.customer.findFirst({
    where: {
      email: "rahul@example.com",
    },
  });

  if (!existingCustomer) {
    await prisma.customer.create({
      data: {
        name: "Rahul Sharma",
        mobile: "9876543210",
        email: "rahul@example.com",
        businessName: "Sharma Distributors",
        gstNumber: "29ABCDE1234F1Z5",
        type: CustomerType.WHOLESALE,
        address: "Bangalore, Karnataka",
        status: CustomerStatus.ACTIVE,
        createdById: admin.id,
      },
    });

    console.log("Sample customer created");
  }

  // Create sample product 1
  const existingProduct1 = await prisma.product.findUnique({
    where: {
      sku: "RICE-25",
    },
  });

  if (!existingProduct1) {
    await prisma.product.create({
      data: {
        name: "Premium Rice 25kg",
        sku: "RICE-25",
        category: "Groceries",
        unitPrice: 1250,
        currentStock: 100,
        minStock: 20,
        warehouse: "Bangalore Warehouse",
        createdById: admin.id,
      },
    });

    console.log("Rice product created");
  }

  // Create sample product 2
  const existingProduct2 = await prisma.product.findUnique({
    where: {
      sku: "OIL-5L",
    },
  });

  if (!existingProduct2) {
    await prisma.product.create({
      data: {
        name: "Cooking Oil 5L",
        sku: "OIL-5L",
        category: "Groceries",
        unitPrice: 750,
        currentStock: 60,
        minStock: 15,
        warehouse: "Bangalore Warehouse",
        createdById: admin.id,
      },
    });

    console.log("Cooking oil product created");
  }

  console.log("Seed completed successfully!");
}

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });