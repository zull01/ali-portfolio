import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";

export const DATA = {
  name: "Mohd Ali",
  initials: "MA",
  url: "https://zull.dev",
  location: "Muzaffarnagar, India",
  locationLink: "https://www.google.com/maps/place/Muzaffarnagar,+India",
  description:
    "Full-Stack Developer specializing in Next.js, Node.js, AWS, and DevOps. I build scalable, responsive web applications with production-grade deployment pipelines.",
  summary:
    "I’m a Full-Stack Web Developer with expertise in Next.js, Node.js, DevOps, and AWS deployment. I’ve delivered production-ready applications for startups and clients, achieving 99% uptime and optimized performance through CI/CD automation. My focus lies in scalable design systems, efficient deployment workflows, and intuitive UI/UX experiences.",
  avatarUrl: "/me.jpg",
  skills: [
    "Next.js",
    "React",
    "Node.js",
    "Express.js",
    "TailwindCSS",
    "TypeScript",
    "Docker",
    "AWS",
    "Nginx",
    "GitHub Actions",
    "CI/CD",
    "REST APIs",
    "Figma",
    "Adobe XD",
    "Photoshop",
    "Illustrator",
    "GSAP",
    "Shadcn UI",
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "alizull01@gmail.com",
    tel: "+919149065016",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/zull01",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/ime--ali",
        icon: Icons.linkedin,
        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/ime__ali",
        icon: Icons.x,
        navbar: true,
      },
      Instagram: {
        name: "Instagram",
        url: "https://instagram.com/ime__ali",
        icon: Icons.instagram,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:alizull01@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },

  work: [
    {
      company: "Freelance Web Developer",
      href: "#",
      badges: [],
      location: "Remote",
      title: "Full-Stack Developer",
      logoUrl: "/laptop.webp",
      start: "Feb 2022",
      end: "Present",
      description:
        "Designed and developed responsive websites for e-commerce and travel clients, improving SEO rankings and engagement. Delivered full-stack solutions with UI/UX, backend, and AWS deployment. Implemented optimizations reducing load times by 30% and improving mobile performance.",
    },
  ],

  education: [
    {
      school: "Board of High School and Intermediate Education, India",
      href: "#",
      degree: "Intermediate (PCM)",
      logoUrl: "/edu-logo.png",
      start: "2019",
      end: "2021",
    },
    {
      school: "Board of High School and Intermediate Education, India",
      href: "#",
      degree: "High School (Computer)",
      logoUrl: "/edu-logo.png",
      start: "2017",
      end: "2019",
    },
  ],

  projects: [
    {
      title: "JA Tour & Travels",
      href: "#",
      dates: "June 2025 – July 2025",
      active: true,
      description:
        "Full-Stack Web Application with DevOps Deployment | Developed a production-ready web app using Next.js and Node.js/Express. Deployed with Docker, Nginx, and AWS achieving 99% uptime. Built CI/CD with GitHub Actions reducing deployment time by 40% and improved Lighthouse performance from 65 to 92.",
      technologies: [
        "Next.js",
        "Node.js",
        "Sanity",
        "TailwindCSS",
        "ShadCN",
        "Lenis",
        "motion.dev",
        "CI/CD",
        "Docker",
        "AWS",
      ],
      links: [
        {
          type: "Website",
          href: "https://jatourtravels.com/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "",
      video: "/project-ja.webm",
    },
    {
      title: "Aashu-G Masale",
      href: "#",
      dates: "April 2020 – May 2020",
      active: false,
      description:
        "Designed and delivered a responsive business website using GoDaddy with custom animations and visual themes. Enhanced UI/UX and improved mobile responsiveness, increasing retention and engagement.",
      technologies: [
        "HTML",
        "CSS",
        "JavaScript",
        "GoDaddy",
        "Web Design",
        "Animations",
        "UI/UX Design",
      ],
      links: [],
      image: "/project-aashu-g.webp",
      video: "",
    },
  ],

  // Use it in future
  hackathons: [
    // {
    //   title: "",
    //   dates: "",
    //   location: "",
    //   description:
    //     "",
    //   image:
    //     "",
    //   win: "",
    //   mlh: "",
    //   links: [
    //     {
    //       title: "",
    //       icon: null,
    //       href: "",
    //     }
    //   ],
    // },
  ],
} as const;
