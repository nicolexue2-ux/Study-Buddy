import { Router, type IRouter, type Request } from "express";
import { getAuth } from "@clerk/express";
import { db } from "@workspace/db";
import { studyProgressTable } from "@workspace/db/schema";
import { eq } from "drizzle-orm";

const router: IRouter = Router();

function getUserId(req: Request) {
  return getAuth(req).userId;
}

router.get("/progress", async (req, res) => {
  try {
    const userId = getUserId(req);
    if (!userId) {
      res.status(401).json({ error: "Unauthorized" });
      return;
    }

    const [progress] = await db
      .select({ data: studyProgressTable.data })
      .from(studyProgressTable)
      .where(eq(studyProgressTable.userId, userId))
      .limit(1);

    res.json({ data: progress?.data ?? null });
  } catch (error) {
    req.log.error({ err: error }, "Unable to load study progress");
    res.status(500).json({ error: "Unable to load study progress." });
  }
});

router.put("/progress", async (req, res) => {
  try {
    const userId = getUserId(req);
    if (!userId) {
      res.status(401).json({ error: "Unauthorized" });
      return;
    }

    const data = req.body?.data;
    if (!data || typeof data !== "object" || Array.isArray(data)) {
      res.status(400).json({ error: "Progress data must be an object." });
      return;
    }

    await db
      .insert(studyProgressTable)
      .values({ userId, data })
      .onConflictDoUpdate({
        target: studyProgressTable.userId,
        set: {
          data,
          updatedAt: new Date(),
        },
      });

    res.status(204).end();
  } catch (error) {
    req.log.error({ err: error }, "Unable to save study progress");
    res.status(500).json({ error: "Unable to save study progress." });
  }
});

export default router;