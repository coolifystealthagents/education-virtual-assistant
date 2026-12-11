import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Enrollment Tracking", "description": "The work includes accurate tracking of learner enrollment data, regular updates and status reports.", "alternates": {"canonical": "https://educationvirtualassistant.com/services/learner-enrollment-monitoring"}, "openGraph": {"images": ["https://educationvirtualassistant.com/service-photos/learner-enrollment-monitoring.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="learner-enrollment-monitoring")!; return <Landing s={s}/>}
