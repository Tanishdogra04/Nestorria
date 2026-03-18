import { Router } from "express";
import { propertyRouter } from "./propertyRoutes.js";
import { bookingRouter } from "./bookingRoutes.js";
import { agencyRouter } from "./agencyRoutes.js";
import { blogRouter } from "./blogRoutes.js";

const apiRouter = Router();

apiRouter.use("/properties", propertyRouter);
apiRouter.use("/bookings", bookingRouter);
apiRouter.use("/agencies", agencyRouter);
apiRouter.use("/blogs", blogRouter);

export { apiRouter };
