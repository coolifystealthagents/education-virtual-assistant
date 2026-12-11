import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Education Communication Workflow", "description": "The work includes automated communication templates and schedules, integration of communication tools for workflow efficiency.", "alternates": {"canonical": "https://educationvirtualassistant.com/services/education-communication-automation"}, "openGraph": {"images": ["https://educationvirtualassistant.com/service-photos/education-communication-automation.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="education-communication-automation")!; return <Landing s={s}/>}
