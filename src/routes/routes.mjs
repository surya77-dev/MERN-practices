import { Router } from "express";
import ArcsRouter from "./arcs.mjs"
import UsersRouters from "./users.mjs"

const route = Router();

route.use(UsersRouters);
route.use(ArcsRouter);


export default route;
