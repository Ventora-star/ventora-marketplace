-- Alinha o banco Neon com o schema.prisma atual.
-- Banco vazio (0 dados): DROP da tabela órfã "UserRole" é seguro aqui.
-- Não apaga produtos/usuários/eventos, porque ainda não existe nenhum.

-- A migration 20260417134825 criou uma TABELA "UserRole" e um enum "RoleType",
-- mas o schema espera uma COLUNA "roles" do tipo enum "UserRole"[] na tabela "User".
-- Remove a tabela órfã para liberar o nome "UserRole" para o enum.
DROP TABLE IF EXISTS "UserRole";
DROP TYPE IF EXISTS "RoleType";

-- Enum de papéis, como no schema.prisma
CREATE TYPE "UserRole" AS ENUM ('CUSTOMER', 'VENDOR', 'ADMIN');

-- Coluna que faltava na tabela "User" (causa do erro P2022 no seed)
ALTER TABLE "User" ADD COLUMN "roles" "UserRole"[] NOT NULL DEFAULT ARRAY['CUSTOMER'::"UserRole"];

-- Valores de EventType que o schema espera, mas o banco não tinha
ALTER TYPE "EventType" ADD VALUE 'VIEW_DESCRIPTION';
ALTER TYPE "EventType" ADD VALUE 'VIEW_REVIEWS';
ALTER TYPE "EventType" ADD VALUE 'VIEW_QUESTIONS';
ALTER TYPE "EventType" ADD VALUE 'VIEW_IMAGES';

-- Colunas de Product que o schema espera, mas nunca foram criadas
ALTER TABLE "Product" ADD COLUMN "tags" TEXT[] NOT NULL DEFAULT '{}',
ADD COLUMN "cartAdds" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN "favorites" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN "sales" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN "views" INTEGER NOT NULL DEFAULT 0;

-- Tabela Badge: existe no schema, nunca foi criada nas migrations
CREATE TABLE "Badge" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "rarity" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Badge_pkey" PRIMARY KEY ("id")
);
ALTER TABLE "Badge" ADD CONSTRAINT "Badge_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- Tabela UserRanking: existe no schema, nunca foi criada nas migrations
CREATE TABLE "UserRanking" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "role" "UserRole" NOT NULL,
    "points" INTEGER NOT NULL DEFAULT 0,
    "rank" TEXT NOT NULL DEFAULT 'BRONZE_1',
    "season" TEXT NOT NULL DEFAULT 'BETA',
    "boost" DOUBLE PRECISION NOT NULL DEFAULT 1.0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "UserRanking_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "UserRanking_userId_role_key" ON "UserRanking"("userId", "role");
ALTER TABLE "UserRanking" ADD CONSTRAINT "UserRanking_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- vendorProfileId é obrigatório no schema, mas estava anulável no banco.
-- Banco vazio, então é seguro torná-lo NOT NULL.
ALTER TABLE "Product" ALTER COLUMN "vendorProfileId" SET NOT NULL;
ALTER TABLE "Order" ALTER COLUMN "vendorProfileId" SET NOT NULL;
