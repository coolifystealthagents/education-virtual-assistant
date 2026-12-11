import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Virtual Front Desk Services", "description": "The work includes managing incoming calls and emails and scheduling appointments and meetings.", "alternates": {"canonical": "https://educationvirtualassistant.com/services/virtual-front-desk"}, "openGraph": {"images": ["https://educationvirtualassistant.com/service-photos/virtual-front-desk.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="virtual-front-desk")!; return <Landing s={s}/>}
