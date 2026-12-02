import { type MigrationInterface, type QueryRunner, TableColumn } from "typeorm";

export class AddPasswordToUsers1796087093672 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        if (!(await queryRunner.hasColumn("users", "password"))) {
            await queryRunner.addColumn("users", new TableColumn({
                name: "password",
                type: "varchar",
                isNullable: false,
            }));
        }

        await queryRunner.query("ALTER TABLE `users` MODIFY COLUMN `password` VARCHAR(255) NOT NULL AFTER `email`");
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropColumn("users", "password");
    }

}
