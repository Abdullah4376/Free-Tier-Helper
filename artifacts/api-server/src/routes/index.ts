import { Router, type IRouter } from "express";
import healthRouter from "./health";
import progressRouter from "./progress";
import lessonsRouter from "./lessons";
import curriculumRouter from "./curriculum";
import portfolioRouter from "./portfolio";
import skillsRouter from "./skills";
import dashboardRouter from "./dashboard";
import feedbackRouter from "./feedback";

const router: IRouter = Router();

router.use(healthRouter);
router.use(progressRouter);
router.use(lessonsRouter);
router.use(curriculumRouter);
router.use(portfolioRouter);
router.use(skillsRouter);
router.use(dashboardRouter);
router.use(feedbackRouter);

export default router;
