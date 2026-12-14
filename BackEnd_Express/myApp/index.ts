import express, { type Express, type Request, type Response } from "express";
import { CrudService } from "./crude.service.ts";

// ============================================================================
// App & Service Initialization
// ============================================================================

const app: Express = express();
const PORT: number = 3000;
const service = new CrudService();

// Lets create dictionary called menue
// Category is Key, its value is array of strings
const menue = new Map<string, string[]>();
menue.set("Starters", ["Bread", "Soup", "Salad"]);
menue.set("Main Course", ["Rice", "Pasta", "Meat", "Fish"]);
menue.set("Desserts", ["Ice Cream", "Cake", "Fruit"]);

// ============================================================================
// Basic & HTTP Method Routes
// ============================================================================

app.get("/mine", (_req: Request, res: Response): void => {
    res.send("Hello World");
});

// You can test this post method through terminal
// by using curl -X POST http://localhost:3000/submit
// -X stands for method
app.post("/submit", (_req: Request, res: Response): void => {
    res.send("Form submitted!");
    console.log(`from the terminal`);
});

// curl -X PUT http://localhost:3000/update
app.put("/update", (_req: Request, res: Response): void => {
    res.send("Item updated!");
    console.log(`from the terminal`);
});

// curl -X DELETE http://localhost:3000/delete
app.delete("/delete", (_req: Request, res: Response): void => {
    res.send("Item deleted!");
    console.log(`from the terminal`);
});

// ============================================================================
// Route Parameter Example
// ============================================================================

// Route parameter is a dynamic value embedded in the URL
// test it in the browser through "http://localhost:3000/posts/123"
app.get("/posts/:postId", (req: Request<{ postId: string }>, res: Response): void => {
    const postId: string = req.params.postId;
    res.send("Your requested post is: " + postId);
});

// ============================================================================
// Menu Routes
// ============================================================================

app.get("/menue/:categories", (req: Request<{ categories: string }>, res: Response): void => {
    const category: string = req.params.categories;
    // check if category exists
    const item: string[] | undefined = menue.get(category);
    if (item) {
        res.status(200).send(item);
    } else {
        res.status(404).send("Category not found");
    }
});

app.get("/main_menue/:category", (req: Request<{ category: string }>, res: Response): void => {
    const category: string = req.params.category;
    const item: string[] | undefined = menue.get(category);
    if (item) {
        res.json(item);
    } else {
        res.redirect("/nerCustome");
    }
});

app.get("/nerCustome", (_req: Request, res: Response): void => {
    res.send("<h1>Sorry! Category not found</h1>");
});

// ============================================================================
// CRUD Service Routes
// ============================================================================

app.post("/crud_service", async (_req: Request, res: Response): Promise<void> => {
    const result = await service.writeToFile();
    res.status(200).send(result);
});

app.get("/crud_service", async (_req: Request, res: Response): Promise<void> => {
    const result = await service.getAll();
    res.status(200).json(result);
});

// ============================================================================
// Server Startup
// ============================================================================

app.listen(PORT, (): void => {
    console.log(`Server is running on port ${PORT}`);
});
