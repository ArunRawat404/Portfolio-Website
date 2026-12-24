export const calculateSizes = (isSmall, isMobile, isTablet) => {
    return {
        deskScale: isSmall ? 0.05 : isMobile ? 0.06 : 0.065,
        deskPosition: isMobile ? [0.5, -4.5, 0] : [0.25, -5.5, 0],
        cubePosition: isSmall ? [4, -6.5, 0] : isMobile ? [5, -6, 0] : isTablet ? [6, -6, 0] : [9, -6, 0],
        reactLogoPosition: isSmall ? [3, 4, 0] : isMobile ? [4.5, 5.5, 0] : isTablet ? [4.5, 5.5, 0] : [8.75, 5.5, 0],
        ringPosition: isSmall ? [-5.5, 8.5, 0] : isMobile ? [-8, 12, 0] : isTablet ? [-10, 12, 0] : [-16, 12, 0],
        targetPosition: isSmall ? [-5, -11.5, -10] : isMobile ? [-8, -11, -10] : isTablet ? [-11, -11, -10] : [-13, -10, -10],
    };
};

export const navLinks = [
    {
        id: 1,
        name: 'Home',
        href: '#home',
    },
    {
        id: 2,
        name: 'About',
        href: '#about',
    }, {
        id: 3,
        name: 'Projects',
        href: '#projects',
    },
    {
        id: 4,
        name: 'Work',
        href: '#experience',
    },
    {
        id: 5,
        name: 'Contact',
        href: '#contact',
    },
];

export const myProjects = [
    {
        title: "AI Natural-Language-to-SQL Agent",
        desc: "An LLM-powered context graph that unifies SAP Order-to-Cash data and lets you ask questions in plain English. The agent writes SQL, runs it against the data and explains the answer, while highlighting the matching orders, deliveries and invoices on a live graph.",
        subdesc:
            "Built with Python, FastAPI and the Google Gemini API, using a two-step prompting pipeline with deterministic SQL generation, conversation memory and guardrails that reject off-topic questions. The graph is rendered with NetworkX and Cytoscape.js, and the app is deployed on Vercel.",
        live_href: 'https://o2c-graph-agent.vercel.app/',
        github_href: 'https://github.com/ArunRawat404/Dodge-Ai-Graph-Data-Modeling-System',
        texture: '/textures/project/o2c_graph_agent_demo.mp4',
        logo: '/assets/project-o2c-graph_logo.png',
        logoStyle: {
            backgroundColor: '#0E1F38',
            border: '0.2px solid #0E2D58',
            boxShadow: '0px 0px 60px 0px #2F67B64D',
        },
        spotlight: '/assets/spotlight4.png',
        tags: [
            {
                id: 1,
                name: 'Python',
                path: '/assets/python.png',
            },
            {
                id: 2,
                name: 'FastAPI',
                path: '/assets/fastapi.svg',
            },
            {
                id: 3,
                name: 'Gemini',
                path: '/assets/gemini.svg',
            },
            {
                id: 4,
                name: 'SQLite',
                path: '/assets/sqlite.svg',
            },
        ],
    },
    {
        title: "forms-launcher: Oracle EBS Forms on Linux",
        desc: "An open-source tool that opens Oracle E-Business Suite Forms natively on Linux with a single command, with no Windows machine or remote desktop needed. It opens the EBS login page, waits for the Forms download and starts it automatically.",
        subdesc:
            "Built with shell scripting and OpenWebStart, it fixes the five issues that break Forms on Linux: the failing browser check, windows closing after a few seconds, dialog freezes, reused single-use downloads and leftover Java processes. One-command install for Debian/Ubuntu/Mint, Arch and Fedora.",
        live_href: 'https://github.com/ArunRawat404/forms-launcher',
        github_href: 'https://github.com/ArunRawat404/forms-launcher',
        texture: '/textures/project/forms_launcher_demo.mp4',
        logo: '/assets/project-forms-launcher_logo.png',
        logoStyle: {
            backgroundColor: '#2A1816',
            border: '0.2px solid #36201D',
            boxShadow: '0px 0px 60px 0px #AA3C304D',
        },
        spotlight: '/assets/spotlight1.png',
        tags: [
            {
                id: 1,
                name: 'Oracle EBS',
                path: '/assets/oracle.svg',
            },
            {
                id: 2,
                name: 'Linux',
                path: '/assets/linux.svg',
            },
            {
                id: 3,
                name: 'Bash',
                path: '/assets/bash.svg',
            },
        ],
    },
    {
        title: "3D T-shirt customizer",
        desc: "A visually captivating web app that allows users to design 3D shirts in real-time. Built with React.js, Three.js, TailwindCSS, and Framer Motion, it provides an interactive platform for customizing t-shirt designs with rotating models and real-time color changes.",
        subdesc:
            "Leveraging Three.js for 3D rendering and Framer Motion for fluid animations, the design tool guarantees an engaging experience while being responsive across various devices.",
        live_href: 'https://3-d-t-shirt-customizer.vercel.app/',
        github_href: 'https://github.com/ArunRawat404/3D-T-Shirt-Customization',
        texture: '/textures/project/3d-tshirt-customizer_demo.mp4',
        logo: '/assets/project-customizer_logo.png',
        logoStyle: {
            backgroundColor: '#13202F',
            border: '0.2px solid #17293E',
            boxShadow: '0px 0px 60px 0px #2F6DB54D',
        },
        spotlight: '/assets/spotlight2.png',
        tags: [
            {
                id: 1,
                name: 'React.js',
                path: '/assets/react.svg',
            },
            {
                id: 2,
                name: 'ThreeJS',
                path: '/assets/threejs.png',
            },
            {
                id: 3,
                name: 'Nodejs',
                path: '/assets/node.png',
            }, {
                id: 4,
                name: 'TailwindCSS',
                path: 'assets/tailwindcss.png',
            }
        ],
    },
    {
        title: "ThreeJS Portfolio Website",
        desc: "A cutting-edge web portfolio showcasing dynamic 3D elements, including an immersive hacker-themed hero section and an interactive 3D globe pinpointing the user’s location. This portfolio features live project demos within a 3D computer model.",
        subdesc:
            "Built using React Three Fiber for efficient 3D rendering and GSAP for smooth animations, the website ensures a seamless, fully responsive browsing experience across all devices.",
        live_href: 'https://arunrawat404.vercel.app/',
        github_href: 'https://github.com/ArunRawat404/Portfolio-Website',
        texture: '/textures/project/portfolio_demo.mp4',
        logo: '/assets/project-portfolio_logo.png',
        logoStyle: {
            backgroundColor: '#60f5a1',
            background:
                'linear-gradient(0deg, #60F5A150, #60F5A150), linear-gradient(180deg, rgba(255, 255, 255, 0.9) 0%, rgba(208, 213, 221, 0.8) 100%)',
            border: '0.2px solid rgba(208, 213, 221, 1)',
            boxShadow: '0px 0px 60px 0px rgba(35, 131, 96, 0.3)',
        },
        spotlight: '/assets/spotlight3.png',
        tags: [
            {
                id: 1,
                name: 'React.js',
                path: '/assets/react.svg',
            },
            {
                id: 2,
                name: 'ThreeJS',
                path: '/assets/threejs.png',
            },
            {
                id: 3,
                name: 'TailwindCSS',
                path: 'assets/tailwindcss.png',
            },
        ],
    },
    {
        title: "Airline Management System",
        desc: "A microservice-based backend system for flight bookings, built with Node.js, Express, MySQL, and RabbitMQ. This system handles flight bookings through RESTful APIs and incorporates a messaging queue system for efficient communication between microservices.",
        subdesc:
            "Designed with a microservice architecture, it provides CRUD operations, authentication, and cron jobs to manage flight bookings and related services, ensuring scalability and reliability.",
        live_href: 'https://github.com/ArunRawat404/Flight-Booking-Backend',
        github_href: 'https://github.com/ArunRawat404/Flight-Booking-Backend',
        texture: '/textures/project/coming_soon.mp4',
        logo: '/assets/project-ams_logo.png',
        logoStyle: {
            backgroundColor: '#0E1F38',
            border: '0.2px solid #0E2D58',
            boxShadow: '0px 0px 60px 0px #2F67B64D',
        },
        spotlight: '/assets/spotlight4.png',
        tags: [
            {
                id: 1,
                name: 'Node.js',
                path: '/assets/node.png',
            },
            {
                id: 2,
                name: 'Express.js',
                path: 'assets/express.png',
            },
            {
                id: 3,
                name: 'MySQL',
                path: '/assets/mysql.png',
            },
            {
                id: 4,
                name: 'RabbitMQ',
                path: '/assets/rabbitmq.svg',
            },
        ],
    },
    {
        title: "2048 Game - A Python Game",
        desc: "A simple yet addictive version of the popular 2048 game, created using Python’s Tkinter library. The game features a clean and intuitive UI, allowing users to navigate using keyboard keys to combine tiles and achieve the 2048 tile.",
        subdesc:
            "Built with Python Tkinter and the random module, this game delivers smooth gameplay and an interactive experience, deployed on Replit for easy access and play.",
        live_href: 'https://replit.com/@ArunRawat/2048-Game',
        github_href: 'https://github.com/ArunRawat404/2048-Game',
        texture: '/textures/project/2048_demo.mp4',
        logo: '/assets/project-2048_logo.png',
        logoStyle: {
            backgroundColor: '#2A1816',
            border: '0.2px solid #36201D',
            boxShadow: '0px 0px 60px 0px #AA3C304D',
        },
        spotlight: '/assets/spotlight1.png',
        tags: [
            {
                id: 1,
                name: 'Python',
                path: '/assets/python.png',
            },
            {
                id: 2,
                name: 'Tkinter',
                path: 'assets/tkinter.png',
            },
            {
                id: 3,
                name: 'Replit',
                path: '/assets/replit.png',
            },
        ],
    },
    {
        title: "Crypto Wallet Browser Extension",
        desc: "A browser-based crypto wallet built using React and Moralis APIs. This extension allows users to manage wallets, view token and NFT holdings, and perform native token transfers seamlessly.",
        subdesc:
            "Developed with React, Moralis APIs, and Web3.js, this wallet provides a simple yet secure interface for interacting with blockchain networks. Features include wallet connection, balance fetching, NFT display, and token transfers, packaged as a browser extension for quick access.",
        live_href: 'https://github.com/ArunRawat404/crypto-wallet',
        github_href: 'https://github.com/ArunRawat404/crypto-wallet',
        texture: '/textures/project/crypto_wallet_demo.webm',
        logo: '/assets/crypto_wallet_logo.jpg',
        logoStyle: {
            backgroundColor: '#60f5a1',
            background:
                'linear-gradient(0deg, #60F5A150, #60F5A150), linear-gradient(180deg, rgba(255, 255, 255, 0.9) 0%, rgba(208, 213, 221, 0.8) 100%)',
            border: '0.2px solid rgba(208, 213, 221, 1)',
            boxShadow: '0px 0px 60px 0px rgba(35, 131, 96, 0.3)',
        },
        spotlight: '/assets/spotlight3.png',
        tags: [
            {
                id: 1,
                name: 'React.js',
                path: '/assets/react.svg',
            },
            {
                id: 2,
                name: 'Nodejs',
                path: '/assets/node.png',
            },
            {
                id: 3,
                name: 'Moralis',
                path: 'assets/moralis_logo.jpeg',
            },
        ],
    },
];

export const clientReviews = [
    {
        id: 1,
        name: 'Emily Johnson',
        position: 'Marketing Director at GreenLeaf',
        img: 'assets/review1.png',
        review:
            'Working with Adrian was a fantastic experience. He transformed our outdated website into a modern, user-friendly platform. His attention to detail and commitment to quality are unmatched. Highly recommend him for any web dev projects.',
    },
    {
        id: 2,
        name: 'Mark Rogers',
        position: 'Founder of TechGear Shop',
        img: 'assets/review2.png',
        review:
            'Adrian’s expertise in web development is truly impressive. He delivered a robust and scalable solution for our e-commerce site, and our online sales have significantly increased since the launch. He’s a true professional! Fantastic work.',
    },
    {
        id: 3,
        name: 'John Dohsas',
        position: 'Project Manager at UrbanTech ',
        img: 'assets/review3.png',
        review:
            'I can’t say enough good things about Adrian. He was able to take our complex project requirements and turn them into a seamless, functional website. His problem-solving abilities are outstanding.',
    },
    {
        id: 4,
        name: 'Ether Smith',
        position: 'CEO of BrightStar Enterprises',
        img: 'assets/review4.png',
        review:
            'Adrian was a pleasure to work with. He understood our requirements perfectly and delivered a website that exceeded our expectations. His skills in both frontend backend dev are top-notch.',
    },
];

export const workExperiences = [
    {
        id: 1,
        name: 'Cumulations Technologies',
        pos: 'Software Engineer',
        duration: 'April 2026 - Present',
        icon: '/assets/cumulations.png',
        points: [
            "Worked on Oracle EBS migration for a large dairy cooperative, developing and deploying custom integrations for Order Management, Accounts Receivable, General Ledger, and GST E-Invoice modules.",
            "Built an end-to-end GST e-invoicing pipeline in Oracle EBS, processing 89,368 API calls across 69,859 invoices; developed bulk-generation, retry, and error-reporting workflows for 30,226 failed transactions.",
            "Automated GST portal extraction and bulk credit memo submission using Python and Selenium, recovering 2,874 missing IRN records across 225 GSTINs and processing approximately ₹40 crore in invoices within 2 days.",
            "Optimized invoice PDF generation from ~2 minutes to under 5 seconds through SQL optimization and caching, while reducing daily email bursting from 6+ hours to under 20 minutes for ~6,000 invoices delivered to 2,000+ customers.",
            "Engineered parallel Oracle EBS OM-to-AR migration using wrapper programs and concurrent requests, reducing one month's processing time from ~7 days to 6–8 hours.",
            "Developed a Node.js SCADA dashboard integrating MySQL and OCI data for 110,558+ farmers and 2,349 DCS societies.",
        ],
        animation: 'victory',
    },
    {
        id: 2,
        name: 'Aximox',
        pos: 'Backend Developer',
        duration: 'July 2025 - August 2025',
        icon: '/assets/aximox.jpeg',
        points: [
            "Architected backend using Nest.js, TypeScript, Neon Postgres; built fully protected REST APIs documented via Swagger UI, secured with Clerk JWT for HTTP and web socket connections.",
            "Built real-time chat using socket.io for a prompt-to-code SaaS, load tested to handle 600 concurrent users, 51 msg/sec, p95 under 0.4s, and 0% connection failures using Artillery load testing.",
            "Integrated Inngest-powered AI agents with Gemini, Claude, and OpenAI, and utilized E2B sandboxes for secure code execution, enabling scalable and resilient code-generation workflows.",
        ],
        animation: 'victory',
    },
    {
        id: 3,
        name: 'Freelancer',
        pos: 'Junior Software Engineer',
        duration: 'May 2024 - March 2026',
        icon: '/assets/freelancer.png',
        points: [
            "Configured and Dockerized a RYOD blockchain node, integrating it with a mining pool for one-command deployment, reducing setup time by 90%.",
            "Automated gameplay tasks in Metin2 using Python, OCR, and AutoHotkey, improving performance and saving 10 hours/week of manual effort.",
            "Automated Microsoft Xbox Game Pass redemptions with Selenium and proxy rotation, eliminating 4 hours/week of manual work.",
        ],
        animation: 'victory',
    },
    {
        id: 4,
        name: 'Fabstir',
        pos: 'Frontend Developer Intern',
        duration: 'June 2022 - August 2022',
        icon: '/assets/fabstir_logo.png',
        points: [
            "Developed the primary landing page for a blockchain-based startup website using HTML, Tailwind CSS, and JavaScript, aligning with design specifications provided on Figma",
            "Remotely managed Git for streamlined version control, facilitating an organized and collaborative development environment, ensuring the integrity of the project's codebase",
        ],
        animation: 'victory',
    },
];