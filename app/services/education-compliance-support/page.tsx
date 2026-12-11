import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Compliance Documentation Support", "description": "The work includes compiling necessary compliance documents and organizing and maintain compliance records.", "alternates": {"canonical": "https://educationvirtualassistant.com/services/education-compliance-support"}, "openGraph": {"images": ["https://educationvirtualassistant.com/service-photos/education-compliance-support.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="education-compliance-support")!; return <Landing s={s}/>}
