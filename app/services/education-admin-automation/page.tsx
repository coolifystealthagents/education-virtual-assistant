import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Education Administrative Task Automation", "description": "The work includes implementation of automation tools for routine administrative tasks, streamlined workflows to reduce manual data entry and errors.", "alternates": {"canonical": "https://educationvirtualassistant.com/services/education-admin-automation"}, "openGraph": {"images": ["https://educationvirtualassistant.com/service-photos/education-admin-automation.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="education-admin-automation")!; return <Landing s={s}/>}
