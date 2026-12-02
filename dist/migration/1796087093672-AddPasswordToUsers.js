import { TableColumn } from "typeorm";
export class AddPasswordToUsers1796087093672 {
    async up(queryRunner) {
        if (!(await queryRunner.hasColumn("users", "password"))) {
            await queryRunner.addColumn("users", new TableColumn({
                name: "password",
                type: "varchar",
                isNullable: false,
            }));
        }
        await queryRunner.query("ALTER TABLE `users` MODIFY COLUMN `password` VARCHAR(255) NOT NULL AFTER `email`");
    }
    async down(queryRunner) {
        await queryRunner.dropColumn("users", "password");
    }
}
//# sourceMappingURL=1796087093672-AddPasswordToUsers.js.map