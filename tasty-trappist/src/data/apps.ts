// Apps listed under PROJECTS in the header menu and footer. To add an app,
// give it a data file like puzzler.ts and append it here.
import { puzzler } from "./puzzler";

export interface App {
    name: string;
    href: string;
    pages: { href: string; label: string }[];
}

export const apps: App[] = [puzzler];
