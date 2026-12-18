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
                  roles: [
                      {
                          title: current.title,
                          period: current.period,
                          summary: current.description,
                          achievements: current.achievements,
                      },
                  ],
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
                achievements: [
                    "Managed a fleet of 100+ devices with Jamf, from deployment to ongoing support.",
                    "Maintained corporate IT infrastructure and documented procedures for the support team.",
                ],
                summary:
                    "Returned to hands-on support, looking after infrastructure and a fleet of 100+ devices with Jamf.",
            },
            {
                title: "Corporate Engineering Manager",
                period: "Nov 2024 – Jun 2025",
                achievements: [
                    "Managed corporate IT infrastructure and the systems used by engineering teams.",
                    "Coordinated technology changes across teams and reviewed how they worked together on day-to-day IT operations.",
                ],
                summary:
                    "Managed corporate IT and engineering systems. Worked with teams across Ferocia to plan technology changes and improve day-to-day operations.",
            },
            {
                title: "Technical Support Engineer",
                period: "Jan 2023 – Nov 2024",
                achievements: [
                    "Deployed Jamf for mobile device management and set up devices for new employees.",
                    "Ran IT onboarding and wrote procedures for recurring support tasks.",
                ],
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
                achievements: [
                    "Led a three-person service desk, prioritised incoming tickets and coordinated support across departments.",
                    "Held weekly one-on-ones with each team member to review their work and development.",
                ],
                summary:
                    "Led a team of three. Ran weekly one-on-ones, prioritised tickets and coordinated support with other departments.",
            },
            {
                title: "IT Support Technician",
                period: "May 2021 – Jun 2022",
                achievements: [
                    "Redesigned IT induction and onboarded 50+ employees. Built a knowledge base for common IT questions.",
                    "Administered Google Workspace and Okta, and managed the Mac fleet in Jamf.",
                ],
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
                achievements: [
                    "Supported 100+ education and enterprise clients using the Totara learning management system.",
                    "Diagnosed SCORM integration faults, raised urgent cases in daily developer meetings and explained fixes to clients.",
                ],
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
                achievements: [
                    "Provided level two iOS and level one macOS support across APAC and the US. Maintained customer satisfaction ratings in the top 10%.",
                    "Handled repair escalations, billing disputes and fraud investigations. Documented software faults for engineering.",
                ],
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
                achievements: [
                    "Triaged walk-up and remote support requests across the South Australian corrections network.",
                    "Created accounts and managed access in z/OS and Active Directory. Supported Exchange services.",
                ],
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
                achievements: [
                    "Staffed Sydney’s Techstop and supported employees worldwide by chat, phone and video.",
                    "Managed concurrent support chats and a ticket queue, helping teammates diagnose complex macOS, Linux and Windows issues.",
                ],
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
                achievements: [
                    "Diagnosed ADSL, NBN and WDSL faults from line diagnostics and guided customers through modem and router configuration.",
                ],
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
                achievements: [
                    "Led a community video conferencing project alongside my IT support role. Managed the tender and vendor selection, integrated the equipment and planned community training.",
                ],
                summary:
                    "Led a community video conferencing project from vendor selection to installation and training plans, alongside my support role.",
            },
            {
                title: "IT Support Officer",
                period: "Aug 2011 – Aug 2014",
                achievements: [
                    "Cut hardware deployment time from three weeks to one by building a universal system image for the council.",
                    "Supported Windows Server and Active Directory and maintained the council’s website in Unity CMS.",
                ],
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
