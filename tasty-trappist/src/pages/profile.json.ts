import { capabilities, certification, education, employers, person } from "../data/career";
import { projectDefs } from "../data/projects";

export function GET() {
    const projects = projectDefs.map(({ slug, name, description, url }) => ({
        name,
        description,
        url,
        story: `/projects/${slug}/`,
    }));
    return Response.json({
        ...person,
        work: "/work/",
        resume: "/resume/",
        employers,
        capabilities,
        certification,
        education,
        projects,
        notes: "/notes/",
    });
}
