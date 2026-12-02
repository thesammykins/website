// Apps listed under APPS in the header menu and footer. To add an app,
// give it a data file like pastimery.ts and append it here.
import { pastimery } from "./pastimery";

export interface App {
    name: string;
    href: string;
}

export const apps: App[] = [pastimery];
