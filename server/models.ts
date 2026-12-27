import mongoose, { Schema, Document } from 'mongoose';

// Admin Schema
export interface IAdmin extends Document {
  username: string;
  passwordHash: string;
  email: string;
}
const AdminSchema = new Schema<IAdmin>({
  username: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  email: { type: String, required: true }
}, { timestamps: true });
export const Admin = mongoose.models.Admin || mongoose.model<IAdmin>('Admin', AdminSchema);

// Profile Schema
export interface IProfile extends Document {
  name: string;
  title: string;
  tagline: string;
  bio: string;
  email: string;
  phone: string;
  location: string;
  resumeUrl: string;
  avatarUrl: string;
  socials: {
    github: string;
    linkedin: string;
    twitter: string;
    email: string;
  };
  stats: { label: string; value: string }[];
}
const ProfileSchema = new Schema<IProfile>({
  name: { type: String, default: "Emon Das" },
  title: { type: String, default: "Full Stack Web Developer & Software Engineer" },
  tagline: { type: String, default: "I design and code beautifully simple things, and I love what I do." },
  bio: { type: String, default: "Hi! My name is Emon Das. I'm a web developer with almost 2 years of experience in web design and development." },
  email: { type: String, default: "emondasofficial01@gmail.com" },
  phone: { type: String, default: "+880 1700000000" },
  location: { type: String, default: "Dhaka, Bangladesh" },
  resumeUrl: { type: String, default: "src/pdf/emon das Resume.pdf" },
  avatarUrl: { type: String, default: "src/png/KING.png" },
  socials: {
    github: { type: String, default: "https://github.com/Shabazdev" },
    linkedin: { type: String, default: "https://linkedin.com" },
    twitter: { type: String, default: "https://twitter.com" },
    email: { type: String, default: "mailto:emondasofficial01@gmail.com" }
  },
  stats: [{ label: String, value: String }]
}, { timestamps: true });
export const Profile = mongoose.models.Profile || mongoose.model<IProfile>('Profile', ProfileSchema);

// Skill Schema
export interface ISkill extends Document {
  name: string;
  category: string;
  icon: string;
  proficiency: number;
}
const SkillSchema = new Schema<ISkill>({
  name: { type: String, required: true },
  category: { type: String, required: true },
  icon: { type: String, required: true },
  proficiency: { type: Number, default: 85 }
}, { timestamps: true });
export const Skill = mongoose.models.Skill || mongoose.model<ISkill>('Skill', SkillSchema);

// Project Schema
export interface IProject extends Document {
  title: string;
  category: string;
  description: string;
  longDescription: string;
  image: string;
  tags: string[];
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
}
const ProjectSchema = new Schema<IProject>({
  title: { type: String, required: true },
  category: { type: String, required: true },
  description: { type: String, required: true },
  longDescription: { type: String },
  image: { type: String, required: true },
  tags: [String],
  liveUrl: { type: String },
  githubUrl: { type: String },
  featured: { type: Boolean, default: false }
}, { timestamps: true });
export const Project = mongoose.models.Project || mongoose.model<IProject>('Project', ProjectSchema);

// Experience Schema
export interface IExperience extends Document {
  company: string;
  role: string;
  period: string;
  description: string;
  technologies: string[];
}
const ExperienceSchema = new Schema<IExperience>({
  company: { type: String, required: true },
  role: { type: String, required: true },
  period: { type: String, required: true },
  description: { type: String, required: true },
  technologies: [String]
}, { timestamps: true });
export const Experience = mongoose.models.Experience || mongoose.model<IExperience>('Experience', ExperienceSchema);

// Education Schema
export interface IEducation extends Document {
  institution: string;
  degree: string;
  period: string;
  description: string;
}
const EducationSchema = new Schema<IEducation>({
  institution: { type: String, required: true },
  degree: { type: String, required: true },
  period: { type: String, required: true },
  description: { type: String }
}, { timestamps: true });
export const Education = mongoose.models.Education || mongoose.model<IEducation>('Education', EducationSchema);

// Blog Schema
export interface IBlog extends Document {
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  date: string;
  readTime: string;
  published: boolean;
  tags: string[];
}
const BlogSchema = new Schema<IBlog>({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  category: { type: String, required: true },
  excerpt: { type: String, required: true },
  content: { type: String, required: true },
  image: { type: String },
  author: { type: String, default: "Emon Das" },
  date: { type: String },
  readTime: { type: String, default: "5 min read" },
  published: { type: Boolean, default: true },
  tags: [String]
}, { timestamps: true });
export const Blog = mongoose.models.Blog || mongoose.model<IBlog>('Blog', BlogSchema);

// Testimonial Schema
export interface ITestimonial extends Document {
  name: string;
  role: string;
  company: string;
  content: string;
  avatar: string;
  rating: number;
}
const TestimonialSchema = new Schema<ITestimonial>({
  name: { type: String, required: true },
  role: { type: String },
  company: { type: String },
  content: { type: String, required: true },
  avatar: { type: String },
  rating: { type: Number, default: 5 }
}, { timestamps: true });
export const Testimonial = mongoose.models.Testimonial || mongoose.model<ITestimonial>('Testimonial', TestimonialSchema);

// Service Schema
export interface IService extends Document {
  title: string;
  description: string;
  iconName: string;
}
const ServiceSchema = new Schema<IService>({
  title: { type: String, required: true },
  description: { type: String, required: true },
  iconName: { type: String, default: "Globe" }
}, { timestamps: true });
export const Service = mongoose.models.Service || mongoose.model<IService>('Service', ServiceSchema);

// Message Schema (Contact Form)
export interface IMessage extends Document {
  name: string;
  email: string;
  subject: string;
  message: string;
  read: boolean;
}
const MessageSchema = new Schema<IMessage>({
  name: { type: String, required: true },
  email: { type: String, required: true },
  subject: { type: String },
  message: { type: String, required: true },
  read: { type: Boolean, default: false }
}, { timestamps: true });
export const Message = mongoose.models.Message || mongoose.model<IMessage>('Message', MessageSchema);

// WebsiteSettings Schema
export interface IWebsiteSetting extends Document {
  siteTitle: string;
  maintenanceMode: boolean;
  announcementBanner: string;
}
const WebsiteSettingSchema = new Schema<IWebsiteSetting>({
  siteTitle: { type: String, default: "Emon Das | Portfolio" },
  maintenanceMode: { type: Boolean, default: false },
  announcementBanner: { type: String, default: "" }
}, { timestamps: true });
export const WebsiteSetting = mongoose.models.WebsiteSetting || mongoose.model<IWebsiteSetting>('WebsiteSetting', WebsiteSettingSchema);
