import "dotenv/config";
import db from "..";
import { advocates } from "../schema";
import { advocateData } from "./advocates";

async function main() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not set");
  }

  const records = await db.insert(advocates).values(advocateData).returning();
  console.log(`Seeded ${records.length} advocates`);
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
  });
