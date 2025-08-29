/*
  Warnings:

  - You are about to drop the column `isMuted` on the `todo` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "public"."todo" DROP COLUMN "isMuted",
ADD COLUMN     "istextMuted" BOOLEAN NOT NULL DEFAULT false;
