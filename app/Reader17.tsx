"use client";
import {usePathname} from "next/navigation";
import Script from "next/script";
export default function Reader17(){
 const path=(usePathname()||"").replace(/\/$/,"");
 return ["/services/faculty-coordination-support", "/services/resource-library-support", "/services/scheduling-support", "/services/reporting-preparation", "/services/family-learner-communication", "/services/course-administration", "/services/learner-records", "/services/admissions-inquiry-support"].includes(path)?<><link rel="stylesheet" href="/service-media/guide17.css"/><Script src="/service-media/reader17.js" strategy="afterInteractive" /></>:null;
}
