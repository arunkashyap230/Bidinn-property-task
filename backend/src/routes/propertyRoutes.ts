import express from "express";

import { createProperty, getProperties } from "../controllers/propertyController";
import { validateProperty } from "../validations/propertyValidation";


const routes = express.Router();

routes.get("/",getProperties);

routes.post("/",validateProperty,createProperty);

export default routes;