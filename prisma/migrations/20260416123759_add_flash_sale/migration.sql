-- AlterTable
ALTER TABLE "Product" ADD COLUMN     "flashEnd" TIMESTAMP(3),
ADD COLUMN     "flashSale" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "flashStart" TIMESTAMP(3),
ADD COLUMN     "originalPrice" DOUBLE PRECISION;
