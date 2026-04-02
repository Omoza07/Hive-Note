import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding Database...");

  const users = [
    {
      name: "Arpit Akbari",
      email: "arpitakbari15@gmail.com",
      password: "Arpit@123",
      role: "ADMIN",
    },
    {
      name: "Hulsi Mehta",
      email: "Hulsimehta13@gmail.com",
      password: "Hulsi@123",
      role: "FACULTY",
    },
    {
      name: "Dilip Patel",
      email: "Dilippatel14@gmail.com",
      password: "Dilip@123",
      role: "FACULTY",
    },
  ];

  for (const user of users) {
    const existing = await prisma.user.findUnique({ where: { email: user.email } });
    if (!existing) {
      const hashedPassword = await bcrypt.hash(user.password, 10);
      await prisma.user.create({
        data: {
          name: user.name,
          email: user.email,
          password: hashedPassword,
          role: user.role,
        },
      });
      console.log(`Created ${user.role}: ${user.email}`);
    } else {
      console.log(`${user.role} already exists: ${user.email}`);
    }
  }

  console.log("Seeding complete!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
