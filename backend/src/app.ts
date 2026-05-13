import express from "express";
import cors from "cors";

import propertyRoutes from "./routes/propertyRoutes";


import { notFoundMiddleware } from "./middleware/notFoundMiddleware";
import { errorMiddleware } from "./middleware/errorMiddleware";


const app = express();

app.use(cors());

app.use(express.json());

app.use("/properties",propertyRoutes);

app.use(notFoundMiddleware);
app.use(errorMiddleware);

const PORT = 3000;

app.listen(PORT,()=>{
    console.log(`Server running on port ${PORT}`);
});