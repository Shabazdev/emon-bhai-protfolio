import { Router, Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { Admin, Profile, Skill, Project, Experience, Education, Blog, Testimonial, Service, Message, WebsiteSetting } from './models';
import { authenticateToken, AuthRequest, JWT_SECRET } from './auth';

const router = Router();

// ==================== AUTHENTICATION ====================
router.post('/api/auth/login', async (req: Request, res: Response) => {
  try {
    const { username, password } = req.body;
    const admin = await Admin.findOne({ username });
    if (!admin) {
      return res.status(401).json({ error: 'Invalid username or password' });
    }
    const valid = await bcrypt.compare(password, admin.passwordHash);
    if (!valid) {
      return res.status(401).json({ error: 'Invalid username or password' });
    }
    const token = jwt.sign({ id: admin._id, username: admin.username }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, username: admin.username, message: 'Login successful' });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/api/auth/me', authenticateToken, async (req: AuthRequest, res: Response) => {
  res.json({ admin: req.admin });
});

// ==================== PROFILE ====================
router.get('/api/profile', async (req: Request, res: Response) => {
  try {
    let profile = await Profile.findOne();
    if (!profile) {
      profile = await Profile.create({});
    }
    res.json(profile);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/api/profile', authenticateToken, async (req: Request, res: Response) => {
  try {
    let profile = await Profile.findOne();
    if (!profile) {
      profile = new Profile(req.body);
    } else {
      profile.set(req.body);
    }
    await profile.save();
    res.json({ message: 'Profile updated successfully', profile });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// ==================== SKILLS ====================
router.get('/api/skills', async (req: Request, res: Response) => {
  try {
    const skills = await Skill.find().sort({ createdAt: -1 });
    res.json(skills);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/api/skills', authenticateToken, async (req: Request, res: Response) => {
  try {
    const skill = await Skill.create(req.body);
    res.status(201).json(skill);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/api/skills/:id', authenticateToken, async (req: Request, res: Response) => {
  try {
    const skill = await Skill.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(skill);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/api/skills/:id', authenticateToken, async (req: Request, res: Response) => {
  try {
    await Skill.findByIdAndDelete(req.params.id);
    res.json({ message: 'Skill deleted successfully' });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// ==================== PROJECTS ====================
router.get('/api/projects', async (req: Request, res: Response) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json(projects);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/api/projects', authenticateToken, async (req: Request, res: Response) => {
  try {
    const project = await Project.create(req.body);
    res.status(201).json(project);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/api/projects/:id', authenticateToken, async (req: Request, res: Response) => {
  try {
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(project);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/api/projects/:id', authenticateToken, async (req: Request, res: Response) => {
  try {
    await Project.findByIdAndDelete(req.params.id);
    res.json({ message: 'Project deleted successfully' });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// ==================== EXPERIENCE ====================
router.get('/api/experiences', async (req: Request, res: Response) => {
  try {
    const exps = await Experience.find().sort({ createdAt: -1 });
    res.json(exps);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/api/experiences', authenticateToken, async (req: Request, res: Response) => {
  try {
    const exp = await Experience.create(req.body);
    res.status(201).json(exp);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/api/experiences/:id', authenticateToken, async (req: Request, res: Response) => {
  try {
    const exp = await Experience.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(exp);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/api/experiences/:id', authenticateToken, async (req: Request, res: Response) => {
  try {
    await Experience.findByIdAndDelete(req.params.id);
    res.json({ message: 'Experience deleted successfully' });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// ==================== EDUCATION ====================
router.get('/api/educations', async (req: Request, res: Response) => {
  try {
    const edus = await Education.find().sort({ createdAt: -1 });
    res.json(edus);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/api/educations', authenticateToken, async (req: Request, res: Response) => {
  try {
    const edu = await Education.create(req.body);
    res.status(201).json(edu);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/api/educations/:id', authenticateToken, async (req: Request, res: Response) => {
  try {
    const edu = await Education.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(edu);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/api/educations/:id', authenticateToken, async (req: Request, res: Response) => {
  try {
    await Education.findByIdAndDelete(req.params.id);
    res.json({ message: 'Education deleted successfully' });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// ==================== BLOGS ====================
router.get('/api/blogs', async (req: Request, res: Response) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 });
    res.json(blogs);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/api/blogs/:slug', async (req: Request, res: Response) => {
  try {
    const blog = await Blog.findOne({ slug: req.params.slug });
    if (!blog) return res.status(404).json({ error: 'Blog not found' });
    res.json(blog);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/api/blogs', authenticateToken, async (req: Request, res: Response) => {
  try {
    const blog = await Blog.create(req.body);
    res.status(201).json(blog);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/api/blogs/:id', authenticateToken, async (req: Request, res: Response) => {
  try {
    const blog = await Blog.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(blog);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/api/blogs/:id', authenticateToken, async (req: Request, res: Response) => {
  try {
    await Blog.findByIdAndDelete(req.params.id);
    res.json({ message: 'Blog deleted successfully' });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// ==================== TESTIMONIALS ====================
router.get('/api/testimonials', async (req: Request, res: Response) => {
  try {
    const tests = await Testimonial.find().sort({ createdAt: -1 });
    res.json(tests);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/api/testimonials', authenticateToken, async (req: Request, res: Response) => {
  try {
    const test = await Testimonial.create(req.body);
    res.status(201).json(test);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/api/testimonials/:id', authenticateToken, async (req: Request, res: Response) => {
  try {
    const test = await Testimonial.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(test);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/api/testimonials/:id', authenticateToken, async (req: Request, res: Response) => {
  try {
    await Testimonial.findByIdAndDelete(req.params.id);
    res.json({ message: 'Testimonial deleted successfully' });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// ==================== SERVICES ====================
router.get('/api/services', async (req: Request, res: Response) => {
  try {
    const services = await Service.find().sort({ createdAt: -1 });
    res.json(services);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/api/services', authenticateToken, async (req: Request, res: Response) => {
  try {
    const service = await Service.create(req.body);
    res.status(201).json(service);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/api/services/:id', authenticateToken, async (req: Request, res: Response) => {
  try {
    const service = await Service.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(service);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/api/services/:id', authenticateToken, async (req: Request, res: Response) => {
  try {
    await Service.findByIdAndDelete(req.params.id);
    res.json({ message: 'Service deleted successfully' });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// ==================== MESSAGES (CONTACT) ====================
router.get('/api/messages', authenticateToken, async (req: Request, res: Response) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/api/messages', async (req: Request, res: Response) => {
  try {
    const { name, email, subject, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required' });
    }
    const msg = await Message.create({ name, email, subject, message });
    res.status(201).json({ message: 'Message sent successfully', msg });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/api/messages/:id', authenticateToken, async (req: Request, res: Response) => {
  try {
    const msg = await Message.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(msg);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/api/messages/:id', authenticateToken, async (req: Request, res: Response) => {
  try {
    await Message.findByIdAndDelete(req.params.id);
    res.json({ message: 'Message deleted successfully' });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// ==================== DASHBOARD STATS ====================
router.get('/api/admin/stats', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const totalProjects = await Project.countDocuments();
    const totalBlogs = await Blog.countDocuments();
    const totalSkills = await Skill.countDocuments();
    const totalMessages = await Message.countDocuments();
    const unreadMessages = await Message.countDocuments({ read: false });
    const recentMessages = await Message.find().sort({ createdAt: -1 }).limit(5);

    res.json({
      totalProjects,
      totalBlogs,
      totalSkills,
      totalMessages,
      unreadMessages,
      recentMessages
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
