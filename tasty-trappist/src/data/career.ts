import { employment } from "./employment";

export const person = {
    name: "Samantha Myers",
    location: "Melbourne, Australia",
    email: "me+website@samanthamyers.au",
    linkedin: "https://www.linkedin.com/in/sammyers12/",
};

const current = employment.currentRole;
export const employers = [
    ...(employment.availableForDeployment
        ? []
        : [
              {
                  id: current.company.toLowerCase().replace(/\s+/g, "-"),
                  company: current.company,
                  url: current.companyUrl,
                  location: current.location,
                  roles: [{ title: current.title, period: current.period, summary: current.description }],
              },
          ]),
    {
        id: "ferocia",
        company: "Ferocia",
        url: "https://ferocia.com.au/",
        location: "Melbourne (Hybrid)",
        roles: [
            {
                title: "Technical Support Engineer",
                period: "Jun 2025 – May 2026",
                summary:
                    "Returned to hands-on support, looking after infrastructure and a fleet of 100+ devices with Jamf.",
            },
            {
                title: "Corporate Engineering Manager",
                period: "Nov 2024 – Jun 2025",
                summary:
                    "Managed corporate IT and engineering systems. Worked with teams across Ferocia to plan technology changes and improve day-to-day operations.",
            },
            {
                title: "Technical Support Engineer",
                period: "Jan 2023 – Nov 2024",
                summary:
                    "Set up devices, onboarded new starters and wrote the procedures for keeping the IT lights on. Also handled doors and the occasional plumbing situation.",
            },
        ],
    },
    {
        id: "redbubble",
        company: "Redbubble",
        url: "https://www.redbubble.com/",
        location: "Melbourne",
        roles: [
            {
                title: "Service Desk Lead",
                period: "Jun 2022 – Dec 2022",
                summary:
                    "Led a team of three. Ran weekly one-on-ones, prioritised tickets and coordinated support with other departments.",
            },
            {
                title: "IT Support Technician",
                period: "May 2021 – Jun 2022",
                summary:
                    "Redesigned IT induction for 50+ new Bubblers and built a knowledge base. Managed Google Workspace, Okta and the Mac fleet in Jamf.",
            },
        ],
    },
    {
        id: "kineo",
        company: "Kineo (Asia Pacific)",
        url: "https://kineo.com/",
        location: "Adelaide",
        roles: [
            {
                title: "Service Desk Agent",
                period: "May 2019 – May 2021",
                summary:
                    "Troubleshot Totara LMS and SCORM integration issues for 100+ clients. Took urgent problems to developer stand-ups and translated “developer” back into English.",
            },
        ],
    },
    {
        id: "apple",
        company: "Apple",
        url: "https://www.apple.com/",
        location: "Remote (APAC/US)",
        roles: [
            {
                title: "Product Specialist - At Home Advisor",
                period: "Apr 2017 – Feb 2018",
                summary:
                    "Provided level two iOS and level one macOS support. Handled escalations, billing and fraud investigations, and reported bugs to engineering.",
            },
        ],
    },
    {
        id: "corrections",
        company: "Dept. of Correctional Services SA",
        url: "https://www.corrections.sa.gov.au/",
        location: "Adelaide",
        roles: [
            {
                title: "Service Desk Officer",
                period: "Sep 2016 – Jan 2017",
                summary:
                    "Supported staff across the South Australian corrections network on contract. Managed accounts and access on z/OS, Active Directory and Exchange.",
            },
        ],
    },
    {
        id: "google",
        company: "Google",
        url: "https://www.google.com/",
        location: "Sydney",
        roles: [
            {
                title: "Frontline Support - IT Residency Program",
                period: "Aug 2015 – Aug 2016",
                summary:
                    "Staffed the Sydney Techstop and supported Googlers worldwide over chat, phone and video. Helped teammates resolve complex macOS, Linux and Windows issues.",
            },
        ],
    },
    {
        id: "internode",
        company: "Internode",
        url: "https://www.internode.on.net/",
        location: "Adelaide",
        roles: [
            {
                title: "Customer Service Representative",
                period: "Sep 2014 – Apr 2015",
                summary:
                    "Diagnosed ADSL, NBN and WDSL faults and walked customers through modem and router configuration.",
            },
        ],
    },
    {
        id: "gawler",
        company: "Town of Gawler",
        url: "https://www.gawler.sa.gov.au/",
        location: "Gawler, SA",
        roles: [
            {
                title: "Digital Local Government Project Officer",
                period: "Aug 2013 – Aug 2014",
                summary:
                    "Led a community video conferencing project from vendor selection to installation and training plans, alongside my support role.",
            },
            {
                title: "IT Support Officer",
                period: "Aug 2011 – Aug 2014",
                summary:
                    "Built a universal system image that cut hardware deployment from three weeks to one. Supported Windows Server and Active Directory and maintained the council website.",
            },
        ],
    },
];

export const capabilities = [
    {
        name: "Fleet management",
        example: "Managed 100+ devices with Jamf.",
        evidence: "Ferocia",
        href: "/work/#ferocia",
    },
    {
        name: "Identity & onboarding",
        example: "Ran IT inductions for 50+ people and managed Okta and Google Workspace.",
        evidence: "Redbubble",
        href: "/work/#redbubble",
    },
    {
        name: "Service desk leadership",
        example: "Led a team of three through weekly check-ins and daily ticket triage.",
        evidence: "Redbubble",
        href: "/work/#redbubble",
    },
    {
        name: "Technical support",
        example: "Helped staff across time zones on Mac, Linux and Windows.",
        evidence: "Google",
        href: "/work/#google",
    },
    {
        name: "Deployment",
        example: "Cut hardware rollout time from three weeks to one with a shared system image.",
        evidence: "Town of Gawler",
        href: "/work/#gawler",
    },
    {
        name: "Automation",
        example: "Built a Python tool to set up a Mac and roll changes back.",
        evidence: "new-mac on GitHub",
        href: "https://github.com/thesammykins/new-mac",
    },
    {
        name: "Native apps",
        example: "Built a menu bar app for controlling an LG TV from a Mac.",
        evidence: "LGTV Menu Bar",
        href: "/projects/lgtv-menu-bar/",
    },
    {
        name: "On-device AI",
        example: "Grouped browser tabs using Apple’s Foundation Models on the Mac.",
        evidence: "Tidy Tabs",
        href: "/projects/tidy-tabs/",
    },
];

export const certification = {
    title: "Jamf Certified Tech",
    issuer: "Jamf",
    date: "Jun 2022",
    id: "202407-82259",
};
export const education = { school: "Trinity College, Gawler", period: "2007 – 2010", level: "Year 11" };
