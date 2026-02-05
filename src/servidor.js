import { config } from "dotenv"; // Load environment variables from .env file.
import express from "express"; // Import the Express framework.
import cors from "cors";
import emailRoute from "./routes/email.routes.js";
import recibosRoute from "./routes/recibos.routes.js";
import morgan from "morgan";
config(); // Initialize dotenv to use environment variables.

const app = express();
const PORT = process.env.PORT || 3000; // Set the server port from environment variable or default to 3000.
// Apply JSON parsing and CORS with configured options as global middleware.
app.use(
  cors({
    origin: ["http://localhost", "http://localhost:4000"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  }),
);
app.use(morgan("dev"));
app.use(express.json());
app.use(emailRoute);
app.use(recibosRoute);

// Start the server and log the port.
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
