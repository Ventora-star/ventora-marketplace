-- DropForeignKey
ALTER TABLE "public"."Order" DROP CONSTRAINT "Order_vendorProfileId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Product" DROP CONSTRAINT "Product_vendorProfileId_fkey";

-- AlterTable
ALTER TABLE "public"."Product" ADD COLUMN     "image" TEXT,
ALTER COLUMN "tags" DROP DEFAULT;

-- AlterTable
ALTER TABLE "public"."UserRanking" ALTER COLUMN "updatedAt" DROP DEFAULT;

-- AddForeignKey
ALTER TABLE "public"."Product" ADD CONSTRAINT "Product_vendorProfileId_fkey" FOREIGN KEY ("vendorProfileId") REFERENCES "public"."VendorProfile"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Order" ADD CONSTRAINT "Order_vendorProfileId_fkey" FOREIGN KEY ("vendorProfileId") REFERENCES "public"."VendorProfile"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
