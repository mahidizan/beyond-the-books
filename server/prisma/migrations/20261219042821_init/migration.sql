-- CreateTable
CREATE TABLE "Entry" (
    "id" SERIAL NOT NULL,
    "browserId" TEXT NOT NULL,
    "pairId" TEXT NOT NULL,
    "bookRating" INTEGER NOT NULL DEFAULT 0,
    "movieRating" INTEGER NOT NULL DEFAULT 0,
    "bookReview" TEXT NOT NULL DEFAULT '',
    "movieReview" TEXT NOT NULL DEFAULT '',
    "bookStatus" TEXT NOT NULL DEFAULT '',
    "movieStatus" TEXT NOT NULL DEFAULT '',
    "artworkVote" TEXT NOT NULL DEFAULT '',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Entry_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Adaptation" (
    "id" TEXT NOT NULL,
    "browserId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "movieTitle" TEXT NOT NULL,
    "author" TEXT NOT NULL,
    "bookYear" TEXT NOT NULL,
    "movieYear" TEXT NOT NULL,
    "genre" TEXT NOT NULL,
    "isbn" TEXT NOT NULL,
    "movieId" INTEGER NOT NULL,
    "description" TEXT NOT NULL,

    CONSTRAINT "Adaptation_pkey" PRIMARY KEY ("browserId","id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Entry_browserId_pairId_key" ON "Entry"("browserId", "pairId");
