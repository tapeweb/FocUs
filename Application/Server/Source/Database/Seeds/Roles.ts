import { database } from "@/config/database";
import { rolesTable, rolesEnum } from "@/database/schema/databaseTable/roles";

export const seedRoles = async () => {
  const values = rolesEnum.enumValues.map((roleName) => ({ roleName }));

  await database
    .insert(rolesTable)
    .values(values)
    .onConflictDoNothing({ target: rolesTable.roleName });
};

const main = async () => {
  await seedRoles();
  process.exit(0);
};

main().catch((error) => {
  console.error(`Seed failed: ${error}`);
  process.exit(1);
});
