import Reveal from "./components/Reveal.jsx";
import Navbar from "./components/Navbar.jsx";
import { Github, Instagram, Linkedin } from "lucide-react";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import ContactForm from "./components/ContactForm.jsx";


/* ---------------------------------------------------------- */
/*                 🔥 ML + DATA SCIENCE PROJECTS               */
/* ---------------------------------------------------------- */
const scrollToSection = (id) => {
  const section = document.getElementById(id);
  if (section) {
    section.scrollIntoView({ behavior: "smooth" });
  }
};
const allSkills = [
  // Java Full Stack
  "devicon-java-plain colored",
  "devicon-spring-plain colored",
  "devicon-springboot-plain colored",
  "devicon-maven-plain colored",
  "devicon-gradle-plain colored",
  "devicon-hibernate-plain colored",

  // Backend APIs
  "devicon-nodejs-plain colored",
  "devicon-fastapi-plain colored",

  // Databases
  "devicon-mysql-plain colored",
  "devicon-postgresql-plain colored",
  "devicon-mongodb-plain colored",
  "devicon-oracle-plain colored",

  // Frontend
  "devicon-react-original colored",
  "devicon-javascript-plain colored",
  "devicon-tailwindcss-original colored",
  "devicon-html5-plain colored",
  "devicon-css3-plain colored",

  
  // Cloud
  "devicon-aws-plain colored",
  "devicon-googlecloud-plain colored",

  // Machine Learning / Data Science
  "devicon-python-plain colored",
  "devicon-numpy-original colored",
  "devicon-pandas-original colored",
  "devicon-tensorflow-original colored",
  "devicon-scikitlearn-plain colored",
  "devicon-jupyter-plain colored",
];




const mlProjects = [
  {
    title: "Customer Segmentation (K-Means)",
    image: "/cust1.png",
    tech: ["Python", "Google Colab", "K-Means", "Streamlit"],
    summary:
      "A K-Means clustering model that segments customers based on income, spending score, recency, and purchase behavior. Includes interactive Streamlit UI for real-time cluster prediction.",
    liveLink:
      "https://customersegmentation-iokdmeakntw4x2mzpvxgzk.streamlit.app/",
  },
  {
    title: "Predictive Maintenance Dashboard",
    image: "/pred1.png",
    tech: ["Python", "FastAPI", "Machine Learning", "LLM (Ollama)", "Render"],
    summary:
      "An intelligent dashboard that predicts machine failures using real sensor data. Includes charts, sensor history, real-time predictions, and LLM-based explanations.",
    liveLink: "https://predictive-maintenance-dashboard-kol8.onrender.com/",
  },
];

export default function App() {
  /* ---------------------------------------------------------- */
  /*                   🔥 STATES HERE (INSIDE)                 */
  /* ---------------------------------------------------------- */

  // ML Carousel State
  const [mlIndex, setMlIndex] = useState(0);

  const nextML = () => setMlIndex((i) => (i + 1) % mlProjects.length);
  const prevML = () =>
    setMlIndex((i) => (i - 1 + mlProjects.length) % mlProjects.length);

  // WEB DEV Carousel State
const [webIndex, setWebIndex] = useState(0);

const nextWeb = () => setWebIndex((i) => (i + 1) % webProjects.length);
const prevWeb = () =>
  setWebIndex((i) => (i - 1 + webProjects.length) % webProjects.length);

  // User name (from backend)
  const [user, setUser] = useState(null);

  // Role typing effect
  const roles = [
    "Full Stack Developer",
    "Machine Learning",
    "Data Analyst",
    "core Java",
  ];

  const [text, setText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  /* ---------------------------------------------------------- */
  /*                      🔥 ROLE TYPING EFFECT                 */
  /* ---------------------------------------------------------- */
  useEffect(() => {
    const currentRole = roles[roleIndex];
    const speed = isDeleting ? 80 : 120;

    const handleTyping = () => {
      if (!isDeleting && charIndex < currentRole.length) {
        setText(currentRole.substring(0, charIndex + 1));
        setCharIndex(charIndex + 1);
      } else if (!isDeleting && charIndex === currentRole.length) {
        setTimeout(() => setIsDeleting(true), 1000);
      } else if (isDeleting && charIndex > 0) {
        setText(currentRole.substring(0, charIndex - 1));
        setCharIndex(charIndex - 1);
      } else if (isDeleting && charIndex === 0) {
        setIsDeleting(false);
        setRoleIndex((i) => (i + 1) % roles.length);
      }
    };

    const timer = setTimeout(handleTyping, speed);
    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, roleIndex]);

  /* ---------------------------------------------------------- */
  /*                    🔥 FETCH USER DETAILS                   */
  /* ---------------------------------------------------------- */
  useEffect(() => {
    fetch("http://localhost:8080/api/user")
      .then((res) => res.json())
      .then((data) => setUser(data));
  }, []);

  /* ---------------------------------------------------------- */
  /*                        🔥 UI / JSX                         */
  /* ---------------------------------------------------------- */
// WEB DEVELOPMENT PROJECTS
const webProjects = [
  {
    title: "School Management System (Java Console App)",
    image: "School2.png",
    tech: [
      "Java", "OOPS", "Collections", "File Handling", "Core Java"
    ],
    summary:
      "A terminal-based school management system built using pure Java core concepts.",
    github: "https://github.com/gundlapally02/console_based_SchoolManagementSystem",
    live: null
  },

  {
    title: "Gym Recommendation System (Flask + ML)",
    image: "gym.png",   // <-- You will add this image in public folder
    tech: [
      "Python", "Flask", "Machine Learning", "HTML/CSS", "Render"
    ],
    summary:
      "A Flask-based recommendation system that predicts the best gym for a user based on their goals, budget, and preferences. Fully deployed on Render.",
    github: "https://github.com/gundlapally02/flask-gym-app",  // if available
    live: "https://flask-gym-app-1.onrender.com"
  }
];


const splitIntoRows = (array, itemsPerRow) => {
  const rows = [];
  for (let i = 0; i < array.length; i += itemsPerRow) {
    rows.push(array.slice(i, i + itemsPerRow));
  }
  return rows;
};

const skillRows = splitIntoRows(allSkills, 8); 



  return (
  <div id="home">

    <div className="min-h-screen bg-black text-white p-0 flex flex-col">
      {/* NAVBAR */}
      <Navbar scrollToSection={scrollToSection} />

      <div className="w-full max-w-6xl mx-auto">
        {/* ---------------------------------------------------------- */}
        {/*                      🔥 HERO SECTION                      */}
        {/* ---------------------------------------------------------- */}
        
        <div className="flex flex-col md:flex-row items-start justify-between mt-10">
          {/* LEFT = Name + Image */}
          <div className="md:w-1/2 flex flex-col items-start">
            <Reveal>
              <h1 className="text-5xl font-semibold text-blue-100 tracking-wide mb-6">
                Gundlapally,
              </h1>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="relative flex justify-center mt-12">
                <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-b from-transparent to-black opacity-90 rounded-b-2xl"></div>

                <img
                  src="/1.png"
                  alt="Your Photo"
                  className="w-[350px] rounded-3xl shadow-[0_2_35px_20px_rgba(0,0,0,1)]"
                />
              </div>
            </Reveal>
          </div>

          {/* RIGHT = Text */}
          <div className="pt-20">
          <div className="mt-10px pt-10 ">
            <Reveal delay={0.2}>
              <div className="md:w-1/2 mt-20 md:mt-10 text-left">
                <h2 className="text-3xl font-bold">Hi! This is</h2>

                <h2 className="text-4xl font-bold mt-3 text-white">
                  {user ? user.name : "SujithKumar,"}
                  
                </h2>

                <h3 className="text-2xl text-blue-200 mt-4 min-h-[30px]">
                  {text}
                  <span className="animate-pulse">|</span>
                </h3>

                
              </div>
              <p className="text-gray-400 mt-6 text-lg max-w-xl">
                  a passionate Web Developer with a deep interest in Data, AI, and Analytics.
I love building clean, functional, and user-centric web applications, and I’m equally driven by the power of data to solve real-world problems.
With hands-on experience in creating dynamic websites, backend systems, and data-driven applications, I enjoy working at the intersection of technology, logic, and creativity.
Whether I’m designing responsive web interfaces, building APIs, or analyzing datasets for insights, I’m always learning, experimenting, and improving.
My goal is to become a well-rounded engineer who can build scalable applications and leverage AI to enhance user experience and decision-making..
                </p>
            </Reveal>
          </div>
          </div>
        </div>
    </div>
        {/* ---------------------------------------------------------- */}
        {/*                🔥 ML + DATA SCIENCE PROJECTS               */}
        {/* ---------------------------------------------------------- */}
    

        <Reveal>
          <div id="projects" className="max-w-5xl mx-auto mt-20">
          <div className="max-w-6xl mx-auto mt-20 grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* LEFT SIDE – CAROUSEL */}
            <div>
              <h2 className="text-4xl font-bold mb-6">
                Data Science & ML Projects
              </h2>

              <div className="bg-neutral-900 p-6 rounded-2xl border border-neutral-700 shadow-lg">
                <img
                  src={mlProjects[mlIndex].image}
                  className="rounded-xl mb-4 h-48 w-full object-cover"
                />

                <h3 className="text-2xl font-semibold">
                  {mlProjects[mlIndex].title}
                </h3>

                <p className="text-purple-400 mt-2 text-sm">
                  {mlProjects[mlIndex].tech.join(" • ")}
                </p>

                <p className="text-gray-400 mt-4 text-sm">
                  {mlProjects[mlIndex].summary}
                </p>

                <a
                  href={mlProjects[mlIndex].liveLink}
                  target="_blank"
                  className="inline-block mt-4 text-purple-400 hover:underline"
                >
                  Live Demo →
                </a>

                <div className="flex justify-between mt-6">
                  <button
                    onClick={prevML}
                    className="px-4 py-2 rounded-xl bg-gray-800 hover:bg-gray-700"
                  >
                    ← Prev
                  </button>
                  <button
                    onClick={nextML}
                    className="px-4 py-2 rounded-xl bg-gray-800 hover:bg-gray-700"
                  >
                    Next →
                  </button>
                </div>
              </div>
            </div>
            
        
        
            
            {/* ================= WEB DEVELOPMENT PROJECTS CAROUSEL ================= */}
{/* ================= WEB DEVELOPMENT PROJECTS CAROUSEL ================= */}
<div>
  <h2 className="text-4xl font-bold mb-6">Web Development Projects</h2>

  <div className="bg-neutral-900 p-6 rounded-2xl border border-neutral-700 shadow-lg">
    <img
      src={webProjects[webIndex].image}
      className="rounded-xl mb-4 h-48 w-full object-cover"
    />

    <h3 className="text-2xl font-semibold text-white">
      {webProjects[webIndex].title}
    </h3>

    <p className="text-blue-300 mt-2 text-sm">
      {webProjects[webIndex].tech.join(" • ")}
    </p>

    <p className="text-gray-400 mt-4 text-sm">
      {webProjects[webIndex].summary}
    </p>

    {webProjects[webIndex].live && (
      <a
        href={webProjects[webIndex].live}
        target="_blank"
        className="inline-block mt-4 text-purple-400 hover:text-purple-200 hover:underline"
      >
        Live Demo →
      </a>
    )}

    {webProjects[webIndex].github && (
      <a
        href={webProjects[webIndex].github}
        target="_blank"
        className="block mt-2 text-purple-400 hover:text-purple-200 hover:underline"
      >
        GitHub Repo →
      </a>
    )}

    {/* Navigation */}
    <div className="flex justify-between mt-6">
      <button
        onClick={prevWeb}
        className="px-4 py-2 rounded-xl bg-gray-800 hover:bg-gray-700"
      >
        ← Prev
      </button>
      <button
        onClick={nextWeb}
        className="px-4 py-2 rounded-xl bg-gray-800 hover:bg-gray-700"
      >
        Next →
      </button>
    </div>
  </div>
</div>
</div>
</div>
        </Reveal>
        
    
{/* ================= UNLIMITED SKILLS SECTION ================= */}
<div id="skills" className="max-w-6xl mx-auto mt-20 text-center">
  <h2 className="text-4xl font-bold mb-10">Skills</h2>

  {skillRows.map((row, index) => (
    <motion.div
      key={index}
      className="flex justify-around text-6xl mb-10 items-center"
      initial={{ x: index % 2 === 0 ? "-100vw" : "100vw" }}
      animate={{ x: index % 2 === 0 ? "100vw" : "-100vw" }}
      transition={{ repeat: Infinity, duration: 14, ease: "linear" }}
    >
      {row.map((icon, i) => (
        <i
          key={i}
          className={`${icon} mx-6 hover:scale-125 transition-transform duration-300`}
        ></i>
      ))}
    </motion.div>
  ))}
</div>



{/* ===== CERTIFICATIONS SECTION (GLASS STYLE) ===== */} 
<div id="certifications" className="max-w-6xl mx-auto mt-20">

<Reveal delay={0.2}> <div className="max-w-6xl mx-auto mt-20">
         <h2 className="text-4xl font-bold mb-10">Certifications</h2> 
         <div className="grid md:grid-cols-3 gap-8"> 
          {/* CARD 1 */} 
          <motion.div whileHover={{ scale: 1.05 }} className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl transition" > 
          <h3 className="text-xl font-semibold text-white"> Java Certification </h3>
           <p className="text-gray-300 mt-2 text-sm"> Completed core & advanced Java with hands-on projects. </p> 
           </motion.div> 
           {/* CARD 2 */} 
           <motion.div whileHover={{ scale: 1.05 }} className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl transition" >
            <h3 className="text-xl font-semibold text-white"> Python Certification </h3> <p className="text-gray-300 mt-2 text-sm"> Completed Python programming fundamentals & libraries. </p> 
            </motion.div> 
            {/* CARD 3 */} 
            <motion.div whileHover={{ scale: 1.05 }} className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl transition" > <h3 className="text-xl font-semibold text-white"> SQL Certification </h3> 
            <p className="text-gray-300 mt-2 text-sm"> Completed SQL queries, joins, triggers, views & functions. </p> 
            </motion.div> 
       </div> </div> 
       </Reveal>
       </div>

       {/* ===== RESUME SECTION ===== */} 
       <div id="resume" className="max-w-4xl mx-auto mt-20 text-center">
       <Reveal delay={0.3}> <div className="max-w-4xl mx-auto mt-20 text-center"> 
        <h2 className="text-4xl font-bold mb-6">Resume</h2> 
        <p className="text-gray-400 mb-6 text-lg"> Download my latest resume to learn more about my experience, skills, and work. </p> 
        <a href="https://drive.google.com/file/d/10Jm24_HSq86WASHQFGrgQdfJnnRUNR1y/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="inline-block bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-xl text-lg transition-all shadow-lg hover:shadow-purple-600/40" > View Resume </a> 
        </div> 
        </Reveal> 
        {/* ===== CONTACT SECTION ===== */} 
        <Reveal delay={0.2}> <div className="max-w-5xl mx-auto mt-20 text-center"> <h2 className="text-4xl font-bold mb-6">Contact Me</h2> <p className="text-gray-400 mb-10 text-lg"> Feel free to reach out for opportunities, collaborations, or any queries. </p>
         <div className="grid md:grid-cols-3 gap-8"> 
          {/* Email */} 
          <motion.div 
  whileHover={{ scale: 1.05 }}
  className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 shadow-lg relative z-50"
>
  <h3 className="text-xl font-semibold text-white">Email</h3>
  <a 
    href="mailto:gundlapally45@gmail.com"
    className="text-purple-400 mt-2 text-sm block hover:underline cursor-pointer"
  >
    gundlapally45@gmail.com
  </a>
</motion.div>

          {/* LinkedIn */} 
          <motion.div whileHover={{ scale: 1.05 }} className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 shadow-lg" > 
          <h3 className="text-xl font-semibold text-white">LinkedIn</h3> 
          <a href="https://www.linkedin.com/in/sujithkumar05/" target="_blank" className="text-purple-400 mt-2 text-sm block hover:underline" > View Profile </a> 
          </motion.div> 
          {/* GitHub */} 
          <motion.div whileHover={{ scale: 1.05 }} className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 shadow-lg" > <h3 className="text-xl font-semibold text-white">GitHub</h3> <a href="https://github.com/gundlapally02" target="_blank" className="text-purple-400 mt-2 text-sm block hover:underline" > View Repositories </a> 
          </motion.div> 
          </div> </div>
          </Reveal> 
          </div>

      {/* ===== CONTACT FORM SECTION ===== */}
<div id="contact" className="max-w-5xl mx-auto mt-20">
  <Reveal delay={0.3}>
    <div className="max-w-4xl mx-auto mt-20 text-center">
      <h2 className="text-4xl font-bold mb-6">Send Me a Message</h2>
      <p className="text-gray-400 mb-10 text-lg">
        I am open to opportunities and collaborations. Feel free to reach out!
      </p>

      <ContactForm />   {/* 👈 NEW FORM HERE */}

    </div>
  </Reveal>
</div>

      </div>

      

    <div className="w-full flex justify-center mt-16 mb-6 relative z-50">
  <div className="flex gap-10 justify-center items-center text-gray-400">

    {/* Instagram */}
    <a
      href="https://www.instagram.com/iam_sujithreddy"
      target="_blank"
      rel="noopener noreferrer"
      className="transition-transform duration-300 hover:scale-125 hover:text-white"
    >
      <Instagram size={38} />
    </a>

    {/* GitHub */}
    <a
      href="https://github.com/gundlapally02"
      target="_blank"
      rel="noopener noreferrer"
      className="transition-transform duration-300 hover:scale-125 hover:text-white"
    >
      <Github size={38} />
    </a>

    {/* LinkedIn */}
    <a
      href="https://www.linkedin.com/in/sujithkumar05/"
      target="_blank"
      rel="noopener noreferrer"
      className="transition-transform duration-300 hover:scale-125 hover:text-white"
    >
      <Linkedin size={38} />
    </a>

  </div>
</div>


      {/* ================= FOOTER ================= */}
<footer className="w-full mt-10 py-4 border-t border-neutral-600 text-left text-gray-500">
  <p className="text-sm">
    © {new Date().getFullYear()} Sujith. All rights reserved.
  </p>
</footer>
    </div>
  );
}
