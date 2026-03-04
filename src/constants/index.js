import { meta, shopify } from "../assets/images";
import {
    car,
    contact,
    css,
    estate,
    express,
    git,
    github,
    html,
    javascript,
    linkedin,
    mongodb,
    motion,
    mui,
    nextjs,
    nodejs,
    pricewise,
    react,
    redux,
    sass,
    snapgram,
    summiz,
    tailwindcss,
    threads,
    typescript
} from "../assets/icons";

export const skills = [
    {
        imageUrl: css,
        name: "CSS",
        type: "Frontend",
    },
    {
        imageUrl: express,
        name: "Express",
        type: "Backend",
    },
    {
        imageUrl: git,
        name: "Git",
        type: "Version Control",
    },
    {
        imageUrl: github,
        name: "GitHub",
        type: "Version Control",
    },
    {
        imageUrl: html,
        name: "HTML",
        type: "Frontend",
    },
    {
        imageUrl: javascript,
        name: "JavaScript",
        type: "Frontend",
    },
    {
        imageUrl: mongodb,
        name: "MongoDB",
        type: "Database",
    },
    {
        imageUrl: motion,
        name: "Motion",
        type: "Animation",
    },
    {
        imageUrl: mui,
        name: "Material-UI",
        type: "Frontend",
    },
    {
        imageUrl: nextjs,
        name: "Next.js",
        type: "Frontend",
    },
    {
        imageUrl: nodejs,
        name: "Node.js",
        type: "Backend",
    },
    {
        imageUrl: react,
        name: "React",
        type: "Frontend",
    },
    {
        imageUrl: redux,
        name: "Redux",
        type: "State Management",
    },
    {
        imageUrl: sass,
        name: "Sass",
        type: "Frontend",
    },
    {
        imageUrl: tailwindcss,
        name: "Tailwind CSS",
        type: "Frontend",
    },
    {
        imageUrl: typescript,
        name: "TypeScript",
        type: "Frontend",
    }
];

export const experiences = [
    {
        title: "Web Developer",
        company_name: "netmeds",
        icon: shopify,
        iconBg: "#b7e4c7",
        date: "Oct 2024 - Mar 2025",
        points: [
            "Developed front-end features for the Multikart e-commerce platform using Angular, Typescript, and CSS.",
            "Implemented NgRx for state management, reducing reloads by 10% and enhancing user experience.",
            "Integrated product data from Restful APIs for real-time updates.", 
            "Designed mobile-responsive layouts, improving mobile conversion rates by 15%.", 
        ],
    },
    {
        title: "Angular Developer",
        company_name: "Multikart",
        icon: meta,
        iconBg: "#a2d2ff",
        date: "Mar 2025 - Present",
        points: [
    "Developed key modules for product listing, shopping cart, and checkout using Angular 16.", 
    "Built reusable Angular components, improving code reusability and speeding up feature development by 25%.", 
    "Integrated RESTful APIs for dynamic product management and secure order processing.", 
    "Optimized performance and responsiveness, resulting in a smoother shopping experience across devices.",
     "Implemented state management for cart and wishlist, enhancing user engagement and retention." 
        ],
    },
];

export const socialLinks = [
    {
        name: 'Contact',
        iconUrl: contact,
        link: '/contact',
    },
    {
        name: 'GitHub',
        iconUrl: github,
        link: 'https://github.com/YourGitHubUsername',
    },
    {
        name: 'LinkedIn',
        iconUrl: linkedin,
        link: 'https://www.linkedin.com/in/YourLinkedInUsername',
    }
];

export const projects = [
        {
        iconUrl: summiz,
        theme: 'btn-back-yellow',
        name: 'Portfolio',
        description: 'The project is a 3D interactive developer portfolio built using React, Three.js, and Tailwind CSS. It showcases your skills, projects, and contact information in an engaging, animated 3D environment.',
        link: 'http://localhost:5173/',
    },
    {
        iconUrl: pricewise,
        theme: 'btn-back-red',
        name: 'Klinik Hospital',
        description: 'A web-based application designed to digitize hospital operations such as patient registration, doctor appointments, and medical record management. The system simplifies the interaction between patients and hospitals by enabling online booking.',
        link: 'file:///F:/Project/clinic-website/team.html',
        
    },
    {
        iconUrl: threads,
        theme: 'btn-back-blue',
        name: 'netmeds',
        description: 'A web application inspired by Netmeds, built to provide users with an online pharmacy experience. The platform allows browsing and searching for medicines, health products, and wellness items, with features like cart management, order placement, and responsive design..',
        link: 'https://github.com/ArleRohan/NetMeds/tree/dnyaneshwari_kamble',
    },
    {
        iconUrl: estate,
        theme: 'btn-back-black',
        name: 'Multikart',
        description: 'Multikart is a modern Angular-based e-commerce template designed for building scalable online stores. It includes features like product listing, shopping cart, and responsive layouts for a seamless shopping experience.',
        link: 'https://github.com/Dnyanu786/Multikart',
    }
];