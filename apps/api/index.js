import { Hono } from "hono";
import routes from "./dist/entry.mjs";

const app = new Hono();
app.route("/", routes);

export default app;
