import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Education Event Planning Support", "description": "The work includes developing event timelines and schedules and coordinating with vendors and venues.", "alternates": {"canonical": "https://educationvirtualassistant.com/services/education-event-planning"}, "openGraph": {"images": ["https://educationvirtualassistant.com/service-photos/education-event-planning.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="education-event-planning")!; return <Landing s={s}/>}
