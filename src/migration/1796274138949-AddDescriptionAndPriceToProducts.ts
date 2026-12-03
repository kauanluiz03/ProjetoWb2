import {type  MigrationInterface, type QueryRunner } from "typeorm";

export class AddDescriptionAndPriceToProducts1796274138949 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query("ALTER TABLE products ADD COLUMN description LONGTEXT NOT NULL AFTER slug");
    await queryRunner.query("ALTER TABLE products ADD COLUMN price DECIMAL(10,2) NOT NULL AFTER description");
}

   public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropColumn("products", "price");
    await queryRunner.dropColumn("products", "description");
}

}
