import express from "express";
import authRoutes from "./routes/authRoutes";

const app = express();

app.use(express.json());
// Mount authentication routes
app.use("/api/auth", authRoutes);
// Future route mounting examples:
// app.use("/api/users", userRoutes);
// app.use("/api/products", productRoutes);
// app.use("/api/authors", authorRoutes);
// app.use("/api/categories", categoryRoutes);
// General pattern examples:
// app.use("/ExampleOne", ExampleOneRoutes);
// app.use("/ExampleTwo", ExampleTwoRoutes);
// app.use("/ExampleThree", ExampleThreeRoutes);

export default app;
