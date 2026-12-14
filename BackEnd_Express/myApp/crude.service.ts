import * as fsPromise from "fs/promises";
import * as path from "path";

export class CrudService {
    private readonly filePath: string = path.join(import.meta.dirname, "assets", "input.json");

    private menue: Map<string, string[]> = new Map([
        ["Starters", ["Bread", "Soup", "Salad"]],
        ["Main Course", ["Rice", "Pasta", "Meat", "Fish"]],
        ["Desserts", ["Ice Cream", "Cake", "Fruit"]],
    ]);

    /** Serializes the menu Map as formatted JSON and writes it to disk. */
    private async saveToFile(): Promise<string> {
        await fsPromise.mkdir(path.dirname(this.filePath), { recursive: true });
        const json = JSON.stringify(Object.fromEntries(this.menue), null, 2);
        await fsPromise.writeFile(this.filePath, json, "utf-8");
        return json;
    }

    async writeToFile(): Promise<string> {
        return this.saveToFile();
    }

    async getAll(): Promise<string> {
        return fsPromise.readFile(this.filePath, "utf-8");
    }

    async updateFile(key: string, value: string[]): Promise<string> {
        try {
            const raw = await fsPromise.readFile(this.filePath, "utf-8");
            if (raw.trim()) {
                const parsed = JSON.parse(raw) as Record<string, string[]>;
                this.menue = new Map(Object.entries(parsed));
            }
        } catch (err) {
            if ((err as NodeJS.ErrnoException).code !== "ENOENT") {
                throw err;
            }
        }

        this.menue.set(key, value);
        return this.saveToFile();
    }
}
