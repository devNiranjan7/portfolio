const gh = "https://github.com/devNiranjan7/";
export const email = "devniranjan0111@gmail.com";
export const nav = [
    ["About", "about"],
    ["Skills", "skills"],
    ["Work", "work"],
    ["Contact", "contact"],
];
export const skills = [
    ["Languages", ["Java", "Python", "JavaScript", "C"]],
    ["Frontend", ["React", "Next.js", "Tailwind CSS", "HTML", "CSS"]],
    [
        "Backend and data",
        ["FastAPI", "Node.js", "Express", "MongoDB", "Mongoose", "Firebase"],
    ],
    [
        "Machine learning",
        ["scikit-learn", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
    ],
    [
        "Tools",
        [
            "Git",
            "GitHub",
            "Postman",
            "Pytest",
            "JWT",
            "Clerk",
            "Cloudinary",
            "Cloudflare R2",
            "Vercel",
            "Render",
            "Figma",
        ],
    ],
];
export const projects = [
    {
        name: "ModelForge",
        wash: "#3a2418",
        view: "lab",
        live: "https://model-forge-dusky.vercel.app/",
        code: gh + "model-forge",
        about: "A machine learning workbench. Upload a CSV, check its data quality, train and tune models, compare experiments, then predict or export.",
        detail: "Leakage-safe scikit-learn pipelines, search across 7 models, and 15 authenticated REST APIs with per-user isolation.",
        stack: [
            "Next.js",
            "FastAPI",
            "scikit-learn",
            "Pandas",
            "MongoDB",
            "Cloudflare R2",
            "Clerk",
        ],
    },
    {
        name: "Chat App",
        wash: "#1d2b20",
        view: "chat",
        live: "https://chat-app-sandy-one-18.vercel.app",
        code: gh + "chat-app",
        about: "Real-time messaging with friend search, text and image messages, and a shared media view.",
        detail: "Messages sync live through Firestore listeners. Security rules keep chats to their participants and profile edits to their owner.",
        stack: ["React", "Vite", "Firebase Auth", "Firestore", "Cloudinary"],
    },
    {
        name: "Forever",
        wash: "#3b2a0e",
        view: "shop",
        live: "https://forever-one-alpha.vercel.app",
        code: gh + "forever",
        about: "An online store split into a customer app, an admin app and a backend.",
        detail: "18 REST endpoints, JWT login, admin-only access control, and payments through Stripe and Razorpay.",
        stack: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    },
];
export const github = "https://github.com/devNiranjan7";
export const linkedin = "https://www.linkedin.com/in/dev-niranjan-5810a1337";
// Everything on the /projects page. The three featured ones above also appear on the home page.
export const allProjects = [
    ...projects,
    {
        name: "Anvyr",
        view: "ai",
        wash: "#1c2736",
        stack: ["Next.js", "MongoDB", "Clerk", "Gemini API"],
        about: "AI chat with saved conversations, message editing and regeneration, built on Next.js and the Gemini API.",
        live: "https://anvyr.vercel.app",
        code: gh + "anvyr",
    },
    {
        name: "Prescripto",
        view: "doctor",
        wash: "#143033",
        stack: ["React", "Node.js", "Express", "MongoDB", "Razorpay"],
        about: "Doctor appointment booking for patients, doctors and admins, with Razorpay payments.",
        live: "https://prescripto-ruddy-tau.vercel.app/",
        code: gh + "prescripto",
    },
    {
        name: "Edemy",
        view: "learn",
        wash: "#33202a",
        stack: ["React", "Node.js", "MongoDB", "Clerk", "Stripe", "Cloudinary"],
        about: "Learning platform with student and educator sides, video lectures, progress tracking and Stripe checkout.",
        live: "https://edemy-gilt.vercel.app/",
        code: gh + "edemy",
    },
];
