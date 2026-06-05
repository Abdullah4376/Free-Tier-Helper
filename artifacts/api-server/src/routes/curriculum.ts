import { curriculum } from "../data/curriculum";
import type { Router } from "express";
import { Router as createRouter } from "express";

const router: Router = createRouter();

router.get("/curriculum", (_req, res) => {
  res.json(curriculum);
});

export default router;
