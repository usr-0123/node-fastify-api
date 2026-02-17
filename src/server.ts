import { app } from "./app.ts";
import connectDb from "./config/db.ts";
import userRoutes from "./routes/user.routes.ts";

const start = async () => {
    try {
        await connectDb();

        app.register(userRoutes);

        await app.listen({ port: 3000 });
        console.log("Server running on http://localhost:3000");
    } catch (error) {
        console.log("Error logged:", error);
        app.log.error(error);
        process.exit(1);
    }
};

start();