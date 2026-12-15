import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import type { Request, Response } from 'express';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const DATA_DIR = path.resolve(__dirname, 'data');
const CMS_FILE = path.join(DATA_DIR, 'cms-content.json');
const ENQUIRIES_FILE = path.join(DATA_DIR, 'enquiries.json');
const VIDEO_UPLOADS_DIR = path.join(DATA_DIR, 'uploads', 'videos');

interface EnquiryInput {
  studentName: string;
  mobileNumber: string;
  email: string;
  dateOfBirth: string;
  qualification: string;
  courseInterested: string;
  message: string;
}

interface StoredEnquiry extends EnquiryInput {
  id: string;
  createdAt: string;
  webhookStatus: 'not_configured' | 'forwarded' | 'failed';
}

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function ensureVideoUploadsDir(): void {
  if (!fs.existsSync(VIDEO_UPLOADS_DIR)) {
    fs.mkdirSync(VIDEO_UPLOADS_DIR, { recursive: true });
  }
}

function readJsonFile<T>(filePath: string, fallback: T): T {
  try {
    if (!fs.existsSync(filePath)) {
      return fallback;
    }
    const raw = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJsonFile(filePath: string, data: unknown): void {
  ensureDataDir();
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
}

function getConfiguredWebhook(): string {
  const envUrl = (process.env.ENQUIRY_WEBHOOK_URL || '').trim();
  if (envUrl) return envUrl;
  const cms = readJsonFile<Record<string, unknown> | null>(CMS_FILE, null);
  if (cms && typeof cms.webhookUrl === 'string' && cms.webhookUrl.trim()) {
    return cms.webhookUrl.trim();
  }
  return '';
}

async function startServer(): Promise<void> {
  const app = express();
  ensureVideoUploadsDir();
  app.use('/uploads', express.static(path.join(DATA_DIR, 'uploads')));

  app.post(
    '/api/videos/upload',
    express.raw({ type: ['video/*', 'application/octet-stream'], limit: '60mb' }),
    (req: Request, res: Response) => {
      const rawName = String(req.headers['x-filename'] || 'testimonial.mp4');
      const ext = path.extname(rawName).toLowerCase();
      const allowedExts = new Set(['.mp4', '.mov', '.webm', '.m4v']);
      if (!allowedExts.has(ext)) {
        res.status(400).json({
          error: 'Unsupported video format. Please upload an MP4, MOV, WebM, or M4V file.',
        });
        return;
      }

      if (!Buffer.isBuffer(req.body) || req.body.length === 0) {
        res.status(400).json({ error: 'Uploaded video file is empty.' });
        return;
      }

      ensureVideoUploadsDir();
      const safeName = `testimonial-${Date.now()}-${crypto
        .randomBytes(3)
        .toString('hex')}${ext}`;
      const targetPath = path.join(VIDEO_UPLOADS_DIR, safeName);
      fs.writeFileSync(targetPath, req.body);

      res.status(201).json({
        ok: true,
        url: `/uploads/videos/${safeName}`,
      });
    }
  );

  app.use(express.json({ limit: '2mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok', service: 'airways-aviation-hyderabad' });
  });

  app.get('/api/config', (_req: Request, res: Response) => {
    const mapsApiKey =
      process.env.VITE_GOOGLE_MAPS_API_KEY ||
      process.env.GOOGLE_MAPS_API_KEY ||
      '';
    const webhookUrl = getConfiguredWebhook();
    res.json({
      mapsApiKey,
      hasMapsKey: Boolean(mapsApiKey),
      webhookConfigured: Boolean(webhookUrl),
    });
  });

  app.get('/api/cms', (_req: Request, res: Response) => {
    const content = readJsonFile<Record<string, unknown> | null>(CMS_FILE, null);
    res.json({ content });
  });

  app.put('/api/cms', (req: Request, res: Response) => {
    const body = req.body as { content?: Record<string, unknown> } | null;
    if (!body || typeof body !== 'object' || !body.content || typeof body.content !== 'object') {
      res.status(400).json({ error: 'Invalid CMS content payload.' });
      return;
    }
    writeJsonFile(CMS_FILE, body.content);
    res.json({ ok: true, content: body.content });
  });

  app.post('/api/cms/reset', (_req: Request, res: Response) => {
    if (fs.existsSync(CMS_FILE)) {
      fs.unlinkSync(CMS_FILE);
    }
    res.json({ ok: true });
  });

  app.get('/api/enquiries', (_req: Request, res: Response) => {
    const enquiries = readJsonFile<StoredEnquiry[]>(ENQUIRIES_FILE, []);
    res.json({ enquiries });
  });

  app.post('/api/enquiries', async (req: Request, res: Response) => {
    const body = (req.body || {}) as Partial<EnquiryInput>;
    const studentName = String(body.studentName || '').trim();
    const mobileNumber = String(body.mobileNumber || '').trim();
    const email = String(body.email || '').trim();
    const dateOfBirth = String(body.dateOfBirth || '').trim();
    const qualification = String(body.qualification || '').trim();
    const courseInterested = String(body.courseInterested || '').trim();
    const message = String(body.message || '').trim();

    if (studentName.length < 2) {
      res.status(400).json({ error: 'Please enter the student full name.' });
      return;
    }
    if (!/^[+\d\s()-]{8,20}$/.test(mobileNumber)) {
      res.status(400).json({ error: 'Please enter a valid mobile number.' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }
    if (!qualification) {
      res.status(400).json({ error: 'Please specify educational qualification.' });
      return;
    }
    if (!courseInterested) {
      res.status(400).json({ error: 'Please select a course of interest.' });
      return;
    }

    const webhookUrl = getConfiguredWebhook();
    let webhookStatus: StoredEnquiry['webhookStatus'] = 'not_configured';

    const record: StoredEnquiry = {
      id: `ENQ-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
      studentName,
      mobileNumber,
      email,
      dateOfBirth,
      qualification,
      courseInterested,
      message,
      createdAt: new Date().toISOString(),
      webhookStatus,
    };

    if (webhookUrl && /^https?:\/\//i.test(webhookUrl)) {
      try {
        const forwardRes = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            source: 'Airways Aviation Academy – Hyderabad Website',
            ...record,
          }),
          signal: AbortSignal.timeout(5000),
        });
        webhookStatus = forwardRes.ok ? 'forwarded' : 'failed';
      } catch {
        webhookStatus = 'failed';
      }
      record.webhookStatus = webhookStatus;
    }

    const existing = readJsonFile<StoredEnquiry[]>(ENQUIRIES_FILE, []);
    existing.unshift(record);
    writeJsonFile(ENQUIRIES_FILE, existing);

    res.status(201).json({
      ok: true,
      enquiry: record,
    });
  });

  app.get('/robots.txt', (_req: Request, res: Response) => {
    const baseUrl = (process.env.APP_URL || '').replace(/\/$/, '');
    const sitemapLine = baseUrl ? `Sitemap: ${baseUrl}/sitemap.xml` : 'Sitemap: /sitemap.xml';
    res.type('text/plain').send(`User-agent: *\nAllow: /\n\n${sitemapLine}\n`);
  });

  app.get('/sitemap.xml', (_req: Request, res: Response) => {
    const baseUrl = (process.env.APP_URL || 'https://airwaysaviation.com/country/india').replace(/\/$/, '');
    res.type('application/xml').send(
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${baseUrl}/</loc>\n    <changefreq>weekly</changefreq>\n    <priority>1.0</priority>\n  </url>\n</urlset>\n`
    );
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Airways Aviation Academy server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
