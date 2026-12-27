import bcrypt from 'bcryptjs';
import { Admin, Profile, Skill, Project, Experience, Education, Blog, Testimonial, Service, WebsiteSetting } from './models';

export async function seedDatabase() {
  try {
    // 1. Seed Admin
    const adminCount = await Admin.countDocuments();
    if (adminCount === 0) {
      const passwordHash = await bcrypt.hash('admin123', 10);
      await Admin.create({
        username: 'admin',
        email: 'admin@emondas.com',
        passwordHash
      });
      console.log('[Seed] Default admin created (username: admin, password: admin123)');
    }

    // 2. Seed Profile
    const profileCount = await Profile.countDocuments();
    if (profileCount === 0) {
      await Profile.create({
        name: "Emon Das",
        title: "Full Stack Web Developer & Software Engineer",
        tagline: "I design and code beautifully simple things, and I love what I do.",
        bio: "Hi! My name is Emon Das. I'm a web developer with almost 2 years of experience in web design and development. I can develop custom websites and full responsive web applications as per your requirements.",
        email: "emondasofficial01@gmail.com",
        phone: "+880 1700000000",
        location: "Dhaka, Bangladesh",
        stats: [
          { label: "Years Experience", value: "2+" },
          { label: "Completed Projects", value: "25+" },
          { label: "Satisfied Clients", value: "20+" },
          { label: "Code Commits", value: "1,200+" }
        ]
      });
    }

    // 3. Seed Skills
    const skillCount = await Skill.countDocuments();
    if (skillCount === 0) {
      await Skill.insertMany([
        { name: "HTML5", category: "Frontend", icon: "src/png/htmllogo.png", proficiency: 95 },
        { name: "CSS3", category: "Frontend", icon: "src/png/csslogo.png", proficiency: 90 },
        { name: "JavaScript", category: "Frontend", icon: "src/png/jslogo.png", proficiency: 90 },
        { name: "React.js", category: "Frontend", icon: "src/png/reactlogo.png", proficiency: 88 },
        { name: "Bootstrap", category: "Frontend", icon: "src/png/bootstraplogo.png", proficiency: 90 },
        { name: "GitHub", category: "Tools", icon: "src/png/githublogo.png", proficiency: 85 },
        { name: "Git", category: "Tools", icon: "src/png/gitlogo.png", proficiency: 85 },
        { name: "Figma", category: "Tools", icon: "src/png/figmalogo.png", proficiency: 80 }
      ]);
    }

    // 4. Seed Projects
    const projectCount = await Project.countDocuments();
    if (projectCount === 0) {
      await Project.insertMany([
        {
          title: "Netflix Clone",
          category: "Full Stack Web App",
          description: "Fully responsive movie streaming dashboard with dynamic category carousels, trailer modals, and user authentication simulation.",
          longDescription: "A feature-rich Netflix replica built with modern web technologies. Features smooth horizontal carousels, video preview modals, dark-themed cinematic UI, search filtering, and responsive design across all devices.",
          image: "src/webp/NetflixCloneProject.webp",
          tags: ["React", "Tailwind CSS", "JavaScript", "REST API"],
          liveUrl: "#",
          githubUrl: "https://github.com/Shabazdev",
          featured: true
        },
        {
          title: "Spotify Web Player Clone",
          category: "Frontend Application",
          description: "Interactive music streaming client with custom audio controls, playlist management, and dynamic track navigation.",
          longDescription: "An immersive music streaming dashboard replicating Spotify's core interface. Includes audio playback controls, sidebar playlist navigation, volume sliders, and dynamic song progress tracking.",
          image: "src/webp/Spotify-Clone-img.webp",
          tags: ["HTML5", "CSS3", "JavaScript", "Audio API"],
          liveUrl: "#",
          githubUrl: "https://github.com/Shabazdev",
          featured: true
        },
        {
          title: "AXOCEAN E-Commerce Platform",
          category: "E-Commerce",
          description: "High-end e-commerce web application with product catalog filtering, cart management, and seamless checkout flow.",
          longDescription: "A sophisticated e-commerce platform offering advanced product filtering, interactive shopping cart, wishlist functionality, and a modern minimal aesthetic.",
          image: "src/webp/AXOCEAN-project.webp",
          tags: ["React", "JavaScript", "CSS Grid", "Responsive Design"],
          liveUrl: "#",
          githubUrl: "https://github.com/Shabazdev",
          featured: true
        }
      ]);
    }

    // 5. Seed Services
    const serviceCount = await Service.countDocuments();
    if (serviceCount === 0) {
      await Service.insertMany([
        { title: "Website Development", description: "High-performance, responsive websites crafted with clean code and optimal speed.", iconName: "Globe" },
        { title: "Full Stack Development", description: "End-to-end web applications featuring robust backends, secure APIs, and responsive frontends.", iconName: "Layers" },
        { title: "Software Engineering", description: "Custom software solutions, problem solving, and scalable architecture for complex needs.", iconName: "Cpu" }
      ]);
    }

    console.log('[Seed] Database initialization complete.');
  } catch (err) {
    console.error('[Seed Error]', err);
  }
}
