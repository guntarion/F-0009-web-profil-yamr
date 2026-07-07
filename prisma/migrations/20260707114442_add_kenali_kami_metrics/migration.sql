-- CreateTable
CREATE TABLE "kenali_kami_metrics" (
    "id" TEXT NOT NULL,
    "key" TEXT NOT NULL,
    "count" INTEGER NOT NULL DEFAULT 0,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "kenali_kami_metrics_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "kenali_kami_metrics_key_key" ON "kenali_kami_metrics"("key");
