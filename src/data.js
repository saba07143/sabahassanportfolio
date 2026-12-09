// All portfolio content lives in this file. Edit here, no need to touch App.jsx.

export const navLinks = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Services", id: "services" },
  { label: "Projects", id: "projects" },
  { label: "Skills", id: "skills" },
  { label: "Contact", id: "contact" },
];

// Roles that the typing effect shows in the hero section
export const roles = ["Frontend Developer", "React JS Developer", "Software Engineering Student"];

// Small tags shown above the hero heading
export const heroTags = ["HTML", "CSS", "JAVASCRIPT", "REACT JS"];

export const stats = [
  { value: "9+", label: "Projects Completed", text: "Websites and applications built with web technologies and Python." },
  { value: "10+", label: "Technologies Used", text: "From HTML and CSS to React JS, Python, Oracle and Firebase." },
  { value: "1", label: "Web Development Certification", text: "Completed the Web Development course at Codes Thinker." },
];

export const aboutHeading = "Building Websites That Work";

export const aboutParagraphs = [
  "I am Saba Hassan, a Software Engineering student at The Islamia University of Bahawalpur. I love building websites that look good, load fast and are simple for people to use.",
  "After completing my Web Development course at Codes Thinker, I moved to React JS and now build complete websites on my own, from planning the layout to publishing it online.",
];

// Light cards on the right side of the About section
export const aboutCards = [
  { label: "Education", title: "BS Software Engineering", color: "#3b82f6" },
  { label: "Certification", title: "Web Development Course", color: "#f59e0b" },
  { label: "Focus", title: "Frontend Development", color: "#22c55e" },
];

export const aboutExpertise = "HTML, CSS, JavaScript, React JS, Bootstrap, Tailwind CSS, Python and Oracle XE.";
export const aboutExecution = "Clean code, responsive layouts, reusable components and well-commented, easy-to-read projects.";

export const aboutQuote = "Good websites are built step by step: a clear plan, clean code and a lot of practice.";

export const education = [
  { title: "Bachelor of Software Engineering", place: "The Islamia University of Bahawalpur, Baghdad campus", detail: "Ongoing" },
  { title: "Web Development Course", place: "Codes Thinker", detail: "Certification in frontend web development" },
  { title: "F.Sc (Pre-Engineering)", place: "The Leaders College, Bahawalpur", detail: "Completed 2024 | 82%" },
  { title: "Matriculation (Science)", place: "Govt. Girls Junior Model High School, Bahawalpur", detail: "Completed 2022 | 85%" },
];

// What I can build (service cards)
export const services = [
  { title: "Frontend Development", color: "#3b82f6", text: "Building clean, modern user interfaces with HTML, CSS, JavaScript and React JS using reusable components." },
  { title: "Responsive Design", color: "#22c55e", text: "Making sure every page looks great and works smoothly on mobile phones, tablets and large desktop screens." },
  { title: "React JS Applications", color: "#f59e0b", text: "Creating interactive single-page applications with components, state and clean folder structure." },
  { title: "Desktop Applications", color: "#ef4444", text: "Developing desktop apps in Python with Tkinter, including login systems and database connections." },
  { title: "Database Integration", color: "#a855f7", text: "Connecting applications with Oracle XE and Firebase for storing, reading and updating data." },
  { title: "Clean and Maintainable Code", color: "#06b6d4", text: "Writing simple, well-commented code that follows good practices and is easy to understand." },
];

// Live projects. To use a real screenshot, put it in public/projects/ and change the image path.
export const projects = [
  { title: "Resume Website", category: "Personal Resume", image: "/projects/resume.jpg", link: "https://resume-fkdy.vercel.app",
    text: "An online resume website that presents skills, education and experience in one clean, easy-to-read page." },
  { title: "Car Rental Booking", category: "Automotive", image: "/projects/car-rental.jpg", link: "https://car-rental-yellow.vercel.app",
    text: "A car rental website where visitors can browse available cars and understand the booking process quickly." },
  { title: "Al Dosari Reserve", category: "Reservation", image: "/projects/reservation.jpg", link: "https://al-dosari-reserve.vercel.app",
    text: "A reservation website with a clear layout that makes it easy for visitors to see the details and book a place." },
  { title: "City Zoo", category: "Zoo Website", image: "/projects/city-zoo.jpg", link: "https://city-zoo-sepia.vercel.app",
    text: "A responsive multi-page website for a zoo with a clean layout, animal information and an easy-to-use menu." },
  { title: "Lawyer Consultancy", category: "Legal Services", image: "/projects/lawyer.jpg", link: "https://lawyer-pi-three.vercel.app",
    text: "A professional website for a law consultancy that presents services and contact details in a simple, trustworthy design." },
  { title: "Hafiz Quran Learning", category: "Online Education", image: "/projects/hafiz-quran.jpg", link: "https://hafiz-quran-one.vercel.app",
    text: "A learning website for Quran classes where students can read about the courses and get in touch easily." },
  { title: "Flowers Boutique", category: "Online Shop", image: "/projects/flowers-boutique.jpg", link: "https://flowers-snowy-two.vercel.app",
    text: "A colourful flower shop website with a clean product layout and a smooth browsing experience." },
  { title: "Ayesha Website", category: "Personal Website", image: "/projects/ayesha-website.jpg", link: "https://ayesha-123.vercel.app",
    text: "A personal website with a simple structure that introduces the person and shares important details clearly." },
  { title: "Life Website", category: "Web Project", image: "/projects/life-website.jpg", link: "https://life-rust-sigma.vercel.app",
    text: "A responsive web project built with a focus on clean design, readable content and easy navigation." },
];

export const skillGroups = [
  { title: "Frontend", color: "#3b82f6", items: ["HTML", "CSS", "Bootstrap", "JavaScript", "React JS", "Tailwind CSS"] },
  { title: "Programming", color: "#22c55e", items: ["Python", "C++", "Java"] },
  { title: "Database and Cloud", color: "#f59e0b", items: ["Oracle XE", "Firebase"] },
  { title: "Tools", color: "#ef4444", items: ["VS Code", "PyCharm", "Git and GitHub"] },
];

export const contact = {
  email: "saba07143@gmail.com",
  phone: "0308 0118930",
  location: "Bahawalpur, Pakistan",
  github: "https://github.com/saba07143",
  linkedin: "https://www.linkedin.com/in/saba-hassan-421320359",
};

// Featured Works: the three highlighted projects (replace the tags with your real tools)
// Featured Works: three highlighted projects (no links). Edit the text and tags as you like.
export const featured = [
  { title: "Job Portal System", category: "Desktop App", image: "/projects/job-portal.jpg",
    text: "A full academic project with role-based login for admin, HR and user. It includes job posting, applications, full CRUD operations and a statistics dashboard.",
    tools: ["Python", "Tkinter", "Oracle XE", "Firebase"] },
  { title: "Restaurant Management System", category: "Web App", image: "/projects/restaurant.jpg",
    text: "A restaurant website with a menu, item details and order handling, built with a responsive layout and dynamic page updates.",
    tools: ["HTML", "CSS", "JavaScript"] },
  { title: "Apple Store Clone", category: "E-Commerce", image: "/projects/apple-store.jpg",
    text: "An e-commerce style website with a hero carousel, product cards, a cart sidebar, search and filter, and an add-product form.",
    tools: ["HTML", "CSS", "JavaScript"] },
];
