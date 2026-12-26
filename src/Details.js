import logogradient from "./assets/logo.svg";
import logo from "./assets/logo2.svg";
import profile from "./assets/profile.jpeg";
import html from "./assets/techstack/html.png";
import css from "./assets/techstack/css.png";
import sass from "./assets/techstack/sass.png";
import js from "./assets/techstack/js.png";
import react from "./assets/techstack/react.png";
import redux from "./assets/techstack/redux.png";
import tailwind from "./assets/techstack/tailwind.png";
import bootstrap from "./assets/techstack/bootstrap.png";
import vscode from "./assets/techstack/vscode.png";
import github from "./assets/techstack/github.png";
import git from "./assets/techstack/git.png";
import npm from "./assets/techstack/npm.png";
import postman from "./assets/techstack/postman.png";
import figma from "./assets/techstack/figma.png";
import nextjs from "./assets/techstack/nextjs.png";
// Porject Images
import projectImage1 from "./assets/projects/medi-mart.png";
import projectImage2 from "./assets/projects/Bike Management.png";
import projectImage3 from "./assets/projects/ETicket.png";
import projectImage4 from "./assets/projects/globalAcademia.png";
import projectImage5 from "./assets/projects/supportos.jpg";
import projectImage6 from "./assets/projects/shebacare.jpg";

// Logos
export const logos = {
  logogradient: logogradient,
  logo: logo,
};

// Enter your Personal Details here
export const personalDetails = {
  name: "Mahammad Shariar Alam Sarker",
  tagline: "Full-Stack Developer building modern web applications with React, Next.js, TypeScript, NestJS, PostgreSQL, and the MERN/PERN stack.",
  img: profile,
  about: `I am a final-year BSc CSE student at the Institute of Science and Technology, Dhaka, and a full-stack developer with about 2 years of experience building production web applications.

I currently work as a Senior Web Developer at E-Learning and Earning Ltd. Before that, I worked as a Backend Developer at Softvence, Betopia Group. My core stack is React, Next.js, TypeScript, Node.js, NestJS, PostgreSQL, MongoDB, Prisma, Docker, WordPress, and Shopify.

My complete projects include ShebaCare, SupportOS, Medi-Mart, and Bike Management — covering role-based dashboards, secure authentication, payments, booking rules, AI-assisted customer support, and real business workflows.`,
};

// Enter your Social Media URLs here
export const socialMediaUrl = {
  linkdein: "https://www.linkedin.com/in/mahammad-shariar-alam-sarker-istian/",
  github: "https://github.com/mahammadshariaralamsarker",
  twitter: "https://twitter.com/",
  instagram: "https://www.instagram.com/",
  facebook: "https://www.facebook.com/profile.php?id=100087931313836",
};

// Enter your Work Experience here
export const workDetails = [
  {
    Position: "Senior Web Developer",
    Company: "E-Learning and Earning Ltd.",
    Location: "Dhaka, Bangladesh",
    Type: "Full Time",
    Duration: "Jul 2026 - Present",
  },
  {
    Position: "Backend Developer",
    Company: "Softvence, Betopia Group",
    Location: "Dhaka, Bangladesh",
    Type: "Full Time",
    Duration: "2025 - Jun 2026",
  },
  {
    Position: "Freelance Web Developer",
    Company: "Remote Clients",
    Location: "Remote",
    Type: "Freelance",
    Duration: "2024 - Present",
  },
];

// Enter your Education Details here
export const eduDetails = [
  {
    Position: "Software Development Track (SDT), Batch 9",
    Company: "Phitron",
    Location: "Online",
    Type: "Ongoing",
    Duration: "2026 - Present",
  },
  {
    Position: "Bachelor in Computer Science and Engineering (Final Year)",
    Company: `Institute of Science and Technology`,
    Location: "Dhaka",
    Type: "Full Time",
    Duration: "2021 - 2028 (Expected)",
  },
  {
    Position: "Next Level Web Development (Level 2) - Completed",
    Company: "Programming Hero",
    Location: "Online",
    Type: "Completed",
    Duration: "Jan 2025 - 2026",
  },
  {
    Position: "Complete Web Development with Jhanker Mahbub (Level 1) - Completed",
    Company: "Programming Hero",
    Location: "Online",
    Type: "Completed",
    Duration: "Jan 2024 - Aug 2024",
  },
];

// Tech Stack and Tools
export const techStackDetails = {
  html: html,
  css: css,
  js: js,
  react: react,
  nextjs: nextjs,
  redux: redux,
  sass: sass,
  tailwind: tailwind,
  bootstrap: bootstrap,
  vscode: vscode,
  postman: postman,
  npm: npm,
  git: git,
  github: github,
  figma: figma,
};

// Enter your Project Details here
export const projectDetails = [
  {
    id: 1,
    title: "Medi Mart",
    image: projectImage1,
    description: `Developed a full-stack role-based e-commerce and bike servicing platform using MERN stack with Next.js and ShurjoPay integration. The system includes separate dashboards for sellers and buyers, secure authentication with JWT, and fine-grained access control for managing products, services, and orders. Implemented ShurjoPay for payment processing, enabling users to complete transactions and receive automated invoices. Users can request bike servicing, receive discounts from sellers, and get feedback from admins after service completion. The application supports full profile management, real-time user-seller interaction, and complete CRUD operations for products and services.`,
    techstack: " React, Next.js, TypeScript, Tailwind CSS, Redux Toolkit, Radix UI, React Hook Form, Zod,Node.js, Express.js, MongoDB, Mongoose, JWT, Bcrypt, Cloudinary, Multer,ShurjoPay API, PDF Invoice (React PDF), Role-based Access Control, Vite, ESLint, Prettier, ts-node-dev, Git, Postman, VS Code",
    previewLink: "https://medi-mart-client-nine.vercel.app/",
    githubLink: "https://github.com/mahammadshariaralamsarker/medi-mart-client",

  },
  {
    id: 2,
    title: "Bike Management",
    image: projectImage2,
    description: `Bike Management: Built a full-stack platform with role-based access control for sellers and buyers, featuring secure authentication using JWT. Sellers can post products, offer bike servicing, and provide personalized discounts in response to user requests. Buyers can request services, accept offers, and confirm orders. Upon service completion, users receive feedback from the admin to ensure service quality and platform trust.`,
    techstack: "React, TypeScript, Tailwind CSS, Redux Toolkit, Radix UI, React Hook Form, Zod,Node.js, Express.js, MongoDB, Mongoose, JWT, Bcrypt, Cloudinary, Multer, PDF Invoice (React PDF),  ESLint, Prettier, Git, Postman",
    previewLink: "https://bike-management-client-taupe.vercel.app",
    githubLink: "https://github.com/mahammadshariaralamsarker/BikeManagementClient",
  },
  {
    id: 3,
    title: "E-Ticket",
    image: projectImage3,
    description: `E-Ticket: Your convenient travel companion.
Book bus tickets online, just like Shohoz.com.
Secure payments, hassle-free booking.
Purchase up to 4 tickets simultaneously.
Plan your journey with ease.`,
    techstack: "HTML,Tailwind CSS, JavaScript",
    previewLink: "https://radiant-alfajores-886f89.netlify.app/",
    githubLink: "https://github.com/mahammadshariaralamsarker/E-Ticket",
  },
  {
    id: 4,
    title: "ShebaCare",
    image: projectImage6,
    description: `Doctor appointment platform with Patient, Doctor, and Admin roles. Includes Google and email OTP login, JWT role-based authorization, doctor search, Stripe booking, double-booking prevention, offers, payment ledger, dashboards, and dynamic content management.`,
    techstack: "Next.js, TypeScript, NestJS, PostgreSQL, Prisma, JWT, Stripe, Tailwind CSS",
       previewLink: "https://shebacare-frontend.vercel.app",
    githubLink: "https://github.com/mahammadshariaralamsarker/shebacare-frontend",
  },
  {
    id: 5,
    title: "SupportOS",
    image: projectImage5,
    description: `AI customer-support platform for online shops: COD order confirmation, fake-order detection, Messenger and WhatsApp inbox, AI replies with human approval for risky actions, separate Admin and Shop panels, and per-shop social account connection.`,
    techstack: "Next.js, TypeScript, NestJS, PostgreSQL, Prisma, Docker, Gemini AI, Meta Messenger/WhatsApp APIs",
    previewLink: "https://github.com/mahammadshariaralamsarker/supportos-frontend",
    githubLink: "https://github.com/mahammadshariaralamsarker/supportos-backend",
  },
  {
    id: 6,
    title: "Global Academia",
    image: projectImage4,
    description: `Education consultancy platform for studying abroad — 100% scholarship guidance for China, diploma to PhD, with services, scholarship and admission pages and a clean responsive interface, built as a complete web project with structured pages and reusable components.`,
    techstack: "HTML, CSS, JavaScript, React, Tailwind CSS",
    previewLink: "https://6525608411ddcb38f9e30cd4--flourishing-caramel-4d2d77.netlify.app/",
    githubLink: "https://github.com/mahammadshariaralamsarker/global_academia",
  },
];

// Enter your Contact Details here
export const contactDetails = {
  email: "mahammadshariaralam@gmail.com",
  phone: "01856512495",
  whatsapp: "01518788918",
};
