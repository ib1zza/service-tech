import { MigrationInterface, QueryRunner } from "typeorm";

export class ExpandAppealMechanism1796428800000 implements MigrationInterface {
  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      'ALTER TABLE IF EXISTS "appeals" ALTER COLUMN "mechanism" TYPE varchar(50)',
    );
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      'ALTER TABLE IF EXISTS "appeals" ALTER COLUMN "mechanism" TYPE varchar(25)',
    );
  }
}
