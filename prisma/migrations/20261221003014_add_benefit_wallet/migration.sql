-- CreateTable
CREATE TABLE "public"."BenefitWallet" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "role" "public"."UserRole" NOT NULL,
    "quantity" INTEGER NOT NULL DEFAULT 1,
    "used" INTEGER NOT NULL DEFAULT 0,
    "source" TEXT NOT NULL,
    "season" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3),
    "status" TEXT NOT NULL DEFAULT 'ACTIVE',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "BenefitWallet_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "BenefitWallet_userId_code_status_idx" ON "public"."BenefitWallet"("userId", "code", "status");

-- AddForeignKey
ALTER TABLE "public"."BenefitWallet" ADD CONSTRAINT "BenefitWallet_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
