import cvJson from "./assets/cv.json";
import {JobDetails, JobList} from "./components/Job.tsx";
import {SkillDetails, SkillList} from "./components/Skill.tsx";
import {SchoolDetails, SchoolList} from "./components/Education.tsx";
import {MembershipList, OrganizationDetails} from "./components/Memberships.tsx";
import {VolunteerList} from "./components/Volunteering.tsx";
import {CertificationDetails, CertificationList} from "./components/Certifications.tsx";

export interface CVData {
    certifications: CertificationList,
    jobs: JobList,
    memberships: MembershipList,
    person: PersonData,
    schools: SchoolList,
    skills: SkillList,
    volunteering: VolunteerList,
    summary: string,
    antiAI: boolean,
}

export interface WebLinkData {
    fakey?: string | undefined,
    pdfImage?: string | undefined,
    text: string,
    url: string
}

export interface LinkData {
    linkedin: string,
    github: string,
    web: WebLinkData
}

export interface PersonData {
    email: string | undefined,
    image: string | undefined,
    links: LinkData,
    location: string,
    name: string,
    phone: string | undefined,
    title: string
}

const Data = () => {
    return {
        certifications: {certifications: [...cvJson.certifications as CertificationDetails[]]},
        jobs: {jobs: [...cvJson.jobs as JobDetails[]]},
        memberships: {organizations: [...cvJson.memberships as OrganizationDetails[]]},
        person: {...cvJson.person as PersonData, links: {...cvJson.person.links as LinkData}},
        schools: {schools: [...cvJson.education as SchoolDetails[]]},
        skills: {skills: [...cvJson.skills as SkillDetails[]]},
        volunteering: {organizations: [...cvJson.volunteering as OrganizationDetails[]]},
        summary: cvJson.summary,
        antiAI: cvJson.antiAI
    }
};

export default Data;
