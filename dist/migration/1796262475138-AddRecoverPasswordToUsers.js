import { TableColumn } from "typeorm";
export class AddRecoverPasswordToUsers1796262475138 {
    async up(queryRunner) {
        await queryRunner.addColumn("users", new TableColumn({
            name: "recoverPassword",
            type: "varchar",
            isUnique: true,
            isNullable: true,
        }));
        await queryRunner.query("ALTER TABLE users MODIFY COLUMN recoverPassword VARCHAR(255) AFTER password");
    }
    async down(queryRunner) {
        await queryRunner.dropColumn("users", "recoverPassword");
    }
}
//# sourceMappingURL=1796262475138-AddRecoverPasswordToUsers.js.map