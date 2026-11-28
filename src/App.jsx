import React, { useState, useEffect, useMemo } from 'react';
import {
Sparkles,
Rocket,
Calendar,
Bookmark,
History,
BarChart3,
CreditCard,
LogOut,
Menu,
X,
Copy,
Check,
ArrowRight,
Zap,
Globe,
MessageSquare,
Video,
Hash,
TrendingUp,
ShoppingBag,
Megaphone,
Mail,
UserCheck,
Flame,
Lightbulb,
CheckCircle2,
AlertCircle,
Lock,
ChevronRight,
Gift,
Crown,
Image as ImageIcon,
Film,
UploadCloud,
Settings,
Download,
PieChart
} from 'lucide-react';

// ============================================================================
// CUSTOM IG-INSPIRED GLOWING GRADIENT BRAND LOGO ("CP" MONOGRAM + SPARKLE)
// ============================================================================
function BrandLogo({ size = 'md', showTagline = false }) {
const dims =
size === 'sm'
? 'w-9 h-9 rounded-xl'
: size === 'lg'
? 'w-14 h-14 rounded-2xl'
: 'w-11 h-11 rounded-xl';

const iconDims = size === 'sm' ? 'w-5 h-5' : size === 'lg' ? 'w-8 h-8' : 'w-6 h-6';

return (

<svg
viewBox="0 0 36 36"
fill="none"
xmlns="http://www.w3.org/2000/svg"
className={${iconDims} relative z-10}
aria-hidden="true"

<span
className={font-extrabold tracking-tight text-white ${ size === 'lg' ? 'text-2xl' : 'text-lg' }}

ContentPilot{' '}

AI

{showTagline && (

Create. Plan. Grow.

)}

);
}

// ============================================================================
// SUBSCRIPTION PLANS DEFINITION (PHASE 5)
// ============================================================================
const SUBSCRIPTION_PLANS = 

$${ id: 'free', name: 'Free', priceLabel: '\$0', period: '/month', credits: 15, unlimited: false, badge: 'Starter Trial', description: 'Test real AI generation across core tools with 15 free trial credits.', features: \[ '15 AI generation credits', 'Access to all 10 AI tools + image/video input', 'Generation history & saved library', 'Basic content calendar planner'$$

 }, { id: 'creator', name: 'Creator', priceLabel: '$4.99', period: '/month', credits: 150, unlimited: false, badge: 'Popular', description: 'Built for Instagram & TikTok creators publishing consistently every week.', features: 

$$'150 AI generation credits / month', 'All 10 AI tools + multimodal media analysis', 'Unlimited saved content & calendar slots', 'Priority AI response speed'$$

 }, { id: 'professional', name: 'Professional', priceLabel: '$9.99', period: '/month', credits: 500, unlimited: false, badge: 'Best Value', description: 'For freelancers, agencies & growing brands managing multi-channel campaigns.', features: 

$$'500 AI generation credits / month', 'Full marketing strategy & ad copy suite', 'Extended content history & analytics', 'Custom brand voice & niche presets'$$

 }, { id: 'business', name: 'Business', priceLabel: '$19.99', period: '/month', credits: 9999, unlimited: true, badge: 'Scale', description: 'High-volume content engine for businesses, e-commerce stores & teams.', features: 

$$'Unlimited AI generations', 'All 10 tools + high-volume media prompts', 'Full campaign calendar & export tools', 'Dedicated commercial workflow support'$$

 } ];

// ============================================================================
// 10 CORE AI TOOLS CONFIGURATION
// ============================================================================
const AI_TOOLS = 

$${ id: 'caption', name: 'AI Caption Generator', shortName: 'Captions', icon: MessageSquare, accent: 'from-blue-500 to-cyan-400', description: 'Craft scroll-stopping social captions tailored to your audience and call-to-action.', topicLabel: 'What is your post or photo/video about?', topicPlaceholder: 'e.g., Launching a minimal skincare serum for busy remote workers...', extraFieldLabel: 'Call to Action (CTA)', extraFieldPlaceholder: 'e.g., Comment "GLOW" for the link or tap shop in bio', platforms: \['Instagram', 'TikTok', 'LinkedIn', 'Facebook'$$

, tones: 

$$'Engaging & Punchy', 'Witty & Playful', 'Inspirational', 'Direct & Sales-Focused'$$

, systemPrompt: 'You are ContentPilot AI, an expert social media copywriter. Generate 3 distinct, high-performing caption options (Short & Punchy, Storytelling, and Conversion/CTA-focused) with clean spacing and clear formatting.' }, { id: 'reel-script', name: 'TikTok & Instagram Reel Script Generator', shortName: 'Reel Scripts', icon: Video, accent: 'from-purple-500 to-pink-500', description: 'Generate hook-first short video scripts with visual cues, spoken lines, and pacing.', topicLabel: 'Video concept, niche, or product', topicPlaceholder: 'e.g., 3 mistakes small business owners make when running Instagram ads...', extraFieldLabel: 'Target Video Length', extraFieldPlaceholder: 'e.g., 30 seconds fast-paced', platforms: 

$$'Instagram Reels', 'TikTok', 'YouTube Shorts'$$

, tones: 

$$'Fast & energetic', 'Educational authority', 'Relatable creator', 'Bold contrarian'$$

, systemPrompt: 'You are ContentPilot AI, a viral short-form video director and scriptwriter. Write a structured script with 

$$0-3s Visual & Spoken Hook$$

, 

$$Body Beats with On-Screen Text & Camera/Visual Cues$$

, and 

$$Strong Closing CTA$$

.' }, { id: 'hashtags', name: 'Hashtag Generator', shortName: 'Hashtags', icon: Hash, accent: 'from-cyan-500 to-blue-600', description: 'Build tiered hashtag sets mixing broad reach, niche community, and intent tags.', topicLabel: 'Post topic, industry, or visual theme', topicPlaceholder: 'e.g., Specialty iced coffee shop in Colombo, aesthetic morning routine...', extraFieldLabel: 'Target Region / Language Focus', extraFieldPlaceholder: 'e.g., Global English + South Asia / Creative lifestyle', platforms: 

$$'Instagram', 'TikTok', 'LinkedIn'$$

, tones: 

$$'Trending & discoverable', 'Niche targeted', 'Brand & community'$$

, systemPrompt: 'You are ContentPilot AI, a social discovery strategist. Group relevant hashtags into 3 tiers: High-Reach Broad Tags, Niche Community Tags, and Specific Topic/Intent Tags, plus 2 quick tips on how to rotate them.' }, { id: 'strategy', name: 'Business Marketing Strategy Generator', shortName: 'Marketing Strategy', icon: TrendingUp, accent: 'from-indigo-500 to-purple-600', description: 'Create actionable growth roadmaps, positioning angles, and weekly campaign plans.', topicLabel: 'Business, offer, or growth objective', topicPlaceholder: 'e.g., Growing a B2B freelance design studio to $5k/month recurring clients...', extraFieldLabel: 'Main Growth Channel / Constraint', extraFieldPlaceholder: 'e.g., Organic LinkedIn + cold outreach, lean budget', platforms: 

$$'Multi-Channel', 'Instagram + TikTok', 'LinkedIn + Email', 'E-Commerce'$$

, tones: 

$$'Strategic & executive', 'Actionable growth hacker', 'Startup scrappy'$$

, systemPrompt: 'You are ContentPilot AI, a senior growth marketer. Provide a structured marketing strategy covering Target Positioning, Content Pillars, Acquisition Funnel, a 7-Day Action Sprint, and Key Metrics to track.' }, { id: 'product-desc', name: 'Product Description Generator', shortName: 'Product Copy', icon: ShoppingBag, accent: 'from-pink-500 to-rose-500', description: 'Turn product features into benefit-driven descriptions that convert browsers into buyers.', topicLabel: 'Product name, key features & price point', topicPlaceholder: 'e.g., Ergonomic magnetic desk lamp with warm/cool dimming, $39...', extraFieldLabel: 'Top Customer Pain Point Solved', extraFieldPlaceholder: 'e.g., Eye strain during late-night laptop work', platforms: 

$$'Shopify / E-Commerce', 'Amazon / Marketplace', 'Instagram Shop'$$

, tones: 

$$'Persuasive & benefit-led', 'Luxury & minimalist', 'Clear & practical'$$

, systemPrompt: 'You are ContentPilot AI, a conversion e-commerce copywriter. Write a compelling product title, an emotional opening hook, scannable benefit bullet points, and a concise spec/fit summary.' }, { id: 'ad-copy', name: 'Advertising Copy Generator', shortName: 'Ad Copy', icon: Megaphone, accent: 'from-amber-500 to-pink-500', description: 'Generate high-CTR paid ad variations with headlines, primary text, and CTAs.', topicLabel: 'Offer, landing page goal & target customer', topicPlaceholder: 'e.g., Free 14-day meal prep plan for busy gym-goers...', extraFieldLabel: 'Offer / Risk Reversal', extraFieldPlaceholder: 'e.g., Cancel anytime, no credit card required', platforms: 

$$'Meta Ads (FB/IG)', 'TikTok Ads', 'Google / Search Ads', 'LinkedIn Ads'$$

, tones: 

$$'Direct response', 'Social proof driven', 'Curiosity & urgency'$$

, systemPrompt: 'You are ContentPilot AI, a performance ad copywriter. Deliver 3 distinct ad variations with Primary Text, Catchy Headline (under 40 chars where applicable), and CTA button copy.' }, { id: 'email-writer', name: 'Professional Email Writer', shortName: 'Email Writer', icon: Mail, accent: 'from-sky-500 to-indigo-500', description: 'Draft outreach, client follow-ups, launch announcements, and partnership emails.', topicLabel: 'Email purpose, recipient & desired outcome', topicPlaceholder: 'e.g., Following up with a brand after sending a UGC video proposal...', extraFieldLabel: 'Key Detail or Next Step', extraFieldPlaceholder: 'e.g., Offer a 10-minute call on Thursday or send 2 sample hooks', platforms: 

$$'Cold Outreach', 'Client / Freelance', 'Newsletter / Launch', 'Partnership'$$

, tones: 

$$'Polite & confident', 'Crisp & executive', 'Warm & collaborative'$$

, systemPrompt: 'You are ContentPilot AI, an executive communications specialist. Provide 2 subject line options and a clear, concise, high-reply email body with a low-friction call to action.' }, { id: 'bio', name: 'Instagram Bio Generator', shortName: 'IG Bio', icon: UserCheck, accent: 'from-fuchsia-500 to-purple-600', description: 'Craft crisp, high-converting profile bios that explain who you help and why follow.', topicLabel: 'Who you are, who you help & your signature result', topicPlaceholder: 'e.g., Helping solo founders automate client onboarding using AI systems...', extraFieldLabel: 'Link / Lead Magnet Focus', extraFieldPlaceholder: 'e.g., Free Notion SOP kit in bio', platforms: 

$$'Instagram', 'TikTok', 'Threads / X'$$

, tones: 

$$'Clean & authoritative', 'Witty & creator-led', 'Minimalist aesthetic'$$

, systemPrompt: 'You are ContentPilot AI, a personal brand positioning strategist. Create 4 distinct bio variations (under 150 characters each) with clear value propositions and link-in-bio hooks.' }, { id: 'viral-hooks', name: 'Viral Hook Generator', shortName: 'Viral Hooks', icon: Flame, accent: 'from-orange-500 to-rose-500', description: 'Generate thumb-stopping opening lines to boost retention in the first 3 seconds.', topicLabel: 'Topic, story, or insight you want to share', topicPlaceholder: 'e.g., Why posting every day without a content angle kills small accounts...', extraFieldLabel: 'Hook Style Preference', extraFieldPlaceholder: 'e.g., Bold truths, mistakes, case studies, curiosity gaps', platforms: 

$$'TikTok / Reels', 'Captions & Threads', 'YouTube Shorts', 'LinkedIn'$$

, tones: 

$$'Bold & scroll-stopping', 'Curiosity-driven', 'Story & confession'$$

, systemPrompt: 'You are ContentPilot AI, a retention and hook specialist. Generate 8 high-impact hooks categorized by angle (Contrarian/Bold, Curiosity Gap, Mistake/Warning, and Proof/Result).' }, { id: 'content-ideas', name: 'Social Media Content Idea Generator', shortName: 'Content Ideas', icon: Lightbulb, accent: 'from-emerald-400 to-cyan-500', description: 'Never run out of ideas—get themed post concepts, formats, and angles on demand.', topicLabel: 'Niche, brand pillars, or upcoming campaign', topicPlaceholder: 'e.g., Personal finance & side hustles for Gen-Z and young professionals...', extraFieldLabel: 'Preferred Formats', extraFieldPlaceholder: 'e.g., Reels, carousel posts, quick tips, behind-the-scenes', platforms: 

$$'Instagram', 'TikTok', 'YouTube', 'Multi-Platform'$$

, tones: 

$$'Fresh & trend-aware', 'Educational & practical', 'Community & discussion'$$

, systemPrompt: 'You are ContentPilot AI, a content calendar strategist. Generate 7 distinct content ideas complete with Title/Angle, Best Format, Core Takeaway, and Engagement Prompt.' } ];

// ============================================================================
// PER-USER ISOLATED STORAGE HELPERS (PHASE 3, 4, 5 & 6)
// ============================================================================
const DB_KEYS = {
USERS: 'contentpilot_db_users_v1',
SESSION: 'contentpilot_db_session_v1',
PROFILES: 'contentpilot_db_profiles_v1',
GENERATIONS: 'contentpilot_db_generations_v1',
SAVED_CONTENT: 'contentpilot_db_saved_v1',
CALENDAR_EVENTS: 'contentpilot_db_calendar_v1',
SUBSCRIPTIONS: 'contentpilot_db_subscriptions_v1'
};

function readTable(key, fallback) {
try {
const raw = window.localStorage.getItem(key);
return raw ? JSON.parse(raw) : fallback;
} catch {
return fallback;
}
}

function writeTable(key, value) {
try {
window.localStorage.setItem(key, JSON.stringify(value));
} catch {
// Ignore storage quota errors safely
}
}

const DEFAULT_CALENDAR_EVENTS = 

$${ id: 'cal-1', day: 'Mon', dateLabel: 'May 11', title: 'Reel: 3 Hooks That Double Watch Time', platform: 'Instagram Reels', status: 'Scheduled', time: '09:00 AM' }, { id: 'cal-2', day: 'Wed', dateLabel: 'May 13', title: 'Product Launch Carousel + CTA', platform: 'Instagram', status: 'Draft Ready', time: '02:30 PM' }, { id: 'cal-3', day: 'Fri', dateLabel: 'May 15', title: 'Weekly Growth Strategy & Lessons', platform: 'LinkedIn', status: 'Scheduled', time: '11:00 AM' }$$

;

function seedDemoProAccount() {
const users = readTable(DB_KEYS.USERS, 

);
const demoEmail = 'demo@contentpilot.ai';
const existingDemo = users.find((u) => u.email.toLowerCase() === demoEmail);

if (!existingDemo) {
const demoId = 'user-demo-pro';
const demoUser = {
id: demoId,
name: 'Nethmi Perera',
email: demoEmail,
password: 'DemoUser123!',
createdAt: '2026-05-01'
};

writeTable(DB_KEYS.USERS, [...users, demoUser]);

const profiles = readTable(DB_KEYS.PROFILES, {});
profiles[demoId] = {
  fullName: 'Nethmi Perera',
  handle: '@nethmi.creates',
  brandNiche: 'Digital Creators & Modern E-Commerce',
  brandVoice: 'Confident, clear, value-packed, and human—avoid buzzword fluff.',
  timezone: 'Asia/Colombo (GMT+5:30)'
};
writeTable(DB_KEYS.PROFILES, profiles);

const subscriptions = readTable(DB_KEYS.SUBSCRIPTIONS, {});
subscriptions[demoId] = {
  planId: 'professional',
  planName: 'Professional',
  priceLabel: '$9.99',
  creditsRemaining: 500,
  monthlyAllowance: 500,
  unlimited: false,
  status: 'Active'
};
writeTable(DB_KEYS.SUBSCRIPTIONS, subscriptions);

const initialGen = {
  id: 'gen-demo-1',
  userId: demoId,
  toolId: 'viral-hooks',
  toolName: 'Viral Hook Generator',
  platform: 'TikTok / Reels',
  title: 'Why posting daily without a hook stalls growth',
  content:
    '1. "Stop posting every day if nobody finishes your first 2 seconds."\n2. "I audited 40 creator pages this week—here is the #1 pattern killing reach."\n3. "The easiest way to double saves without chasing trending audio."',
  mediaMeta: null,
  createdAt: 'Today, 08:45 AM',
  saved: true
};

const generations = readTable(DB_KEYS.GENERATIONS, {});
generations[demoId] = [initialGen];
writeTable(DB_KEYS.GENERATIONS, generations);

const saved = readTable(DB_KEYS.SAVED_CONTENT, {});
saved[demoId] = [initialGen];
writeTable(DB_KEYS.SAVED_CONTENT, saved);

const calendarMap = readTable(DB_KEYS.CALENDAR_EVENTS, {});
calendarMap[demoId] = DEFAULT_CALENDAR_EVENTS;
writeTable(DB_KEYS.CALENDAR_EVENTS, calendarMap);



}
}

// ============================================================================
// MULTIMODAL MEDIA HELPERS: IMAGE BASE64 & VIDEO FRAME SAMPLING FOR GEMINI
// ============================================================================
const MEDIA_GOALS = 

$$'Write caption/hook for this media', 'Analyze visual mood & subjects', 'Extract key moments & script around this media', 'Highlight product benefits shown in media'$$

;

const ACCEPTED_IMAGE_TYPES = 

$$'image/png', 'image/jpeg', 'image/webp', 'image/gif'$$

;
const ACCEPTED_VIDEO_TYPES = 

$$'video/mp4', 'video/webm', 'video/quicktime'$$

;
const MAX_MEDIA_BYTES = 20 * 1024 * 1024;

function readFileAsBase64Data(file) {
return new Promise((resolve, reject) => {
const reader = new FileReader();
reader.onload = () => {
const result = String(reader.result || '');
const base64 = result.includes(',') ? result.split(',')[1] : result;
resolve(base64);
};
reader.onerror = () => reject(new Error('Failed to read media file.'));
reader.readAsDataURL(file);
});
}

async function sampleVideoFramesAndMetadata(file) {
return new Promise((resolve, reject) => {
const videoUrl = URL.createObjectURL(file);
const video = document.createElement('video');
video.preload = 'metadata';
video.muted = true;
video.playsInline = true;
video.src = videoUrl;

const cleanup = () => {
  URL.revokeObjectURL(videoUrl);
};

video.onerror = () => {
  cleanup();
  reject(new Error('Could not load video metadata or frames.'));
};

video.onloadedmetadata = async () => {
  try {
    const duration = Number.isFinite(video.duration) ? video.duration : 0;
    const width = video.videoWidth || 0;
    const height = video.videoHeight || 0;
    const sampleTimes =
      duration > 1.5
        ? [0.2, Math.min(duration * 0.5, duration - 0.3), Math.max(0.2, duration - 0.2)]
        : [0.1];

    const canvas = document.createElement('canvas');
    const targetWidth = Math.min(640, width || 640);
    const aspect = width && height ? height / width : 9 / 16;
    canvas.width = targetWidth;
    canvas.height = Math.max(180, Math.round(targetWidth * aspect));
    const ctx = canvas.getContext('2d');

    const frames = [];
    for (const t of sampleTimes) {
      await new Promise((res) => {
        const onSeeked = () => {
          video.removeEventListener('seeked', onSeeked);
          res();
        };
        video.addEventListener('seeked', onSeeked);
        video.currentTime = Math.max(0, Math.min(t, Math.max(0, duration - 0.05)));
      });
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.72);
        const base64 = dataUrl.includes(',') ? dataUrl.split(',')[1] : '';
        if (base64) {
          frames.push({ mimeType: 'image/jpeg', data: base64 });
        }
      }
    }

    cleanup();
    resolve({
      durationSec: Math.round(duration * 10) / 10,
      resolution: width && height ? `${width}x${height}` : 'HD',
      sampledFrameCount: frames.length,
      frames
    });
  } catch (err) {
    cleanup();
    reject(err);
  }
};



});
}

async function processUploadedMediaFile(file) {
if (!file) {
throw new Error('No file selected.');
}
const isImage = ACCEPTED_IMAGE_TYPES.includes(file.type);
const isVideo = ACCEPTED_VIDEO_TYPES.includes(file.type);

if (!isImage && !isVideo) {
throw new Error('Unsupported file type. Please upload PNG, JPG, WEBP, GIF, MP4, WEBM, or MOV.');
}
if (file.size > MAX_MEDIA_BYTES) {
throw new Error('File exceeds 20MB limit. Please choose a smaller image or short video clip.');
}

const previewUrl = URL.createObjectURL(file);

if (isImage) {
const base64 = await readFileAsBase64Data(file);
return {
kind: 'image',
name: file.name,
mimeType: file.type,
sizeMb: (file.size / (1024 * 1024)).toFixed(2),
previewUrl,
base64,
frames: 

,
durationSec: null,
resolution: null,
goal: MEDIA_GOALS[0]
};
}

const videoMeta = await sampleVideoFramesAndMetadata(file);
return {
kind: 'video',
name: file.name,
mimeType: file.type,
sizeMb: (file.size / (1024 * 1024)).toFixed(2),
previewUrl,
base64: null,
frames: videoMeta.frames,
durationSec: videoMeta.durationSec,
resolution: videoMeta.resolution,
goal: MEDIA_GOALS[2]
};
}

function MediaAttachmentBox({
media,
error,
onFileChange,
onGoalChange,
onRemove,
compact = false
}) {
const [isDragging, setIsDragging] = useState(false);

const handleDrop = (e) => {
e.preventDefault();
setIsDragging(false);
const droppedFile = e.dataTransfer?.files?.[0];
if (droppedFile) {
onFileChange(droppedFile);
}
};

return (

Attach Image or Video (Optional)

{media && (

Remove

)}

  {!media ? (
    <label
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      className={`flex flex-col items-center justify-center ${
        compact ? 'py-3.5 px-3' : 'py-5 px-4'
      } rounded-xl border border-dashed cursor-pointer transition-all text-center ${
        isDragging
          ? 'border-cyan-400 bg-cyan-500/10'
          : 'border-white/15 hover:border-purple-400/50 bg-white/[0.02]'
      }`}
    >
      <div className="flex items-center gap-2 mb-1.5">
        <ImageIcon className="w-4 h-4 text-purple-400" />
        <Film className="w-4 h-4 text-pink-400" />
      </div>
      <span className="text-xs font-semibold text-slate-200">
        Click to upload or drag & drop Image / Video
      </span>
      <span className="text-[10px] text-slate-400 mt-0.5">
        PNG, JPG, WEBP, GIF • MP4, WEBM, MOV (up to 20MB)
      </span>
      <input
        type="file"
        accept="image/png,image/jpeg,image/webp,image/gif,video/mp4,video/webm,video/quicktime"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) onFileChange(file);
          e.target.value = '';
        }}
        className="hidden"
      />
    </label>
  ) : (
    <div className="space-y-3">
      <div className="flex items-start gap-3 p-2.5 rounded-xl bg-[#0B1120] border border-white/10">
        {media.kind === 'image' ? (
          <img
            src={media.previewUrl}
            alt={media.name}
            className="w-16 h-16 rounded-lg object-cover border border-white/10 shrink-0"
          />
        ) : (
          <video
            src={media.previewUrl}
            controls
            muted
            className="w-24 h-16 rounded-lg object-cover border border-white/10 shrink-0 bg-black"
          />
        )}

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300">
              {media.kind === 'image' ? 'Image' : 'Video'}
            </span>
            <span className="text-[10px] text-slate-400">{media.sizeMb} MB</span>
          </div>
          <p className="text-xs font-bold text-white truncate mt-1">{media.name}</p>
          {media.kind === 'video' && (
            <p className="text-[11px] text-cyan-300 mt-0.5">
              Duration: {media.durationSec}s • {media.resolution} • {media.frames.length} sampled frames
            </p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-[11px] font-semibold text-slate-300 mb-1">
          Media Analysis Goal
        </label>
        <select
          value={media.goal}
          onChange={(e) => onGoalChange(e.target.value)}
          className="w-full px-3 py-2 rounded-xl bg-[#0B1120] border border-white/10 text-xs text-white"
        >
          {MEDIA_GOALS.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
      </div>
    </div>
  )}

  {error && (
    <p className="text-xs text-rose-400 flex items-center gap-1">
      <AlertCircle className="w-3.5 h-3.5 shrink-0" /> {error}
    </p>
  )}
</div>



);
}

// ============================================================================
// SERVERLESS GEMINI MULTIMODAL API CALLER (VERCEL /api/generate)
// ============================================================================
async function callGeminiAI({ systemPrompt, userPrompt, media = null }) {
const mediaParts = 

;

if (media?.kind === 'image' && media.base64) {
mediaParts.push({
inlineData: {
mimeType: media.mimeType,
data: media.base64
}
});
} else if (media?.kind === 'video' && Array.isArray(media.frames) && media.frames.length > 0) {
media.frames.forEach((frame) => {
mediaParts.push({
inlineData: {
mimeType: frame.mimeType,
data: frame.data
}
});
});
}

let attempt = 0;
const maxRetries = 2;

while (attempt <= maxRetries) {
try {
const response = await fetch('/api/generate', {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({
systemPrompt,
userPrompt,
mediaParts
})
});

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data?.error || `AI service returned status ${response.status}`);
  }

  if (!data?.text) {
    throw new Error('No content was returned by the AI model. Please refine your prompt and try again.');
  }

  return data.text;
} catch (err) {
  if (attempt === maxRetries) {
    throw err;
  }
  const delay = Math.pow(2, attempt) * 1000;
  await new Promise((resolve) => setTimeout(resolve, delay));
  attempt += 1;
}



}
}

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
const [viewMode, setViewMode] = useState('website');
const [activeTab, setActiveTab] = useState('dashboard');
const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

const [currentUser, setCurrentUser] = useState(null);
const [authModalOpen, setAuthModalOpen] = useState(false);
const [authMode, setAuthMode] = useState('login');
const [authForm, setAuthForm] = useState({
name: '',
email: '',
password: '',
brandNiche: 'Instagram & TikTok Creators'
});
const [authMessage, setAuthMessage] = useState('');
const [authError, setAuthError] = useState('');

const [userProfile, setUserProfile] = useState({
fullName: 'Guest Creator',
handle: '@creator.studio',
brandNiche: 'Social Media & Digital Growth',
brandVoice: 'Engaging, clear, and audience-focused.',
timezone: 'UTC / International'
});
const [subscription, setSubscription] = useState({
planId: 'free',
planName: 'Free',
priceLabel: '$0',
creditsRemaining: 15,
monthlyAllowance: 15,
unlimited: false,
status: 'Free Trial'
});
const [historyItems, setHistoryItems] = useState(

);
const [savedItems, setSavedItems] = useState(

);
const [calendarEvents, setCalendarEvents] = useState(DEFAULT_CALENDAR_EVENTS);

const [upgradeModalOpen, setUpgradeModalOpen] = useState(false);

const [guestTriesLeft, setGuestTriesLeft] = useState(3);
const [sandboxToolId, setSandboxToolId] = useState('caption');
const [sandboxTopic, setSandboxTopic] = useState('');
const [sandboxPlatform, setSandboxPlatform] = useState('Instagram');
const [sandboxTone, setSandboxTone] = useState('Engaging & Punchy');
const [sandboxLoading, setSandboxLoading] = useState(false);
const [sandboxResult, setSandboxResult] = useState('');
const [sandboxError, setSandboxError] = useState('');
const [sandboxMedia, setSandboxMedia] = useState(null);
const [sandboxMediaError, setSandboxMediaError] = useState('');

const [selectedToolId, setSelectedToolId] = useState(AI_TOOLS[0].id);
const [formState, setFormState] = useState({
topic: '',
audience: 'Social media creators & digital entrepreneurs',
platform: AI_TOOLS[0].platforms[0],
tone: AI_TOOLS[0].tones[0],
extraField: '',
language: 'English (International)'
});
const [isGenerating, setIsGenerating] = useState(false);
const [generatedOutput, setGeneratedOutput] = useState(null);
const [formError, setFormError] = useState('');
const [studioMedia, setStudioMedia] = useState(null);
const [studioMediaError, setStudioMediaError] = useState('');

const [libraryFilter, setLibraryFilter] = useState('all');

const [newPostForm, setNewPostForm] = useState({
day: 'Sat',
dateLabel: 'May 16',
title: '',
platform: 'Instagram Reels',
time: '10:00 AM'
});

const [copiedId, setCopiedId] = useState(null);
const [toastMessage, setToastMessage] = useState('');

const triggerToast = (msg) => {
setToastMessage(msg);
window.clearTimeout(window.__cpToastTimer);
window.__cpToastTimer = window.setTimeout(() => {
setToastMessage('');
}, 3200);
};

const loadUserWorkspace = (user) => {
const profiles = readTable(DB_KEYS.PROFILES, {});
const subs = readTable(DB_KEYS.SUBSCRIPTIONS, {});
const gens = readTable(DB_KEYS.GENERATIONS, {});
const saved = readTable(DB_KEYS.SAVED_CONTENT, {});
const cal = readTable(DB_KEYS.CALENDAR_EVENTS, {});

setCurrentUser(user);
setUserProfile(
  profiles[user.id] || {
    fullName: user.name || 'Creator',
    handle: `@${(user.name || 'creator').toLowerCase().replace(/[^a-z0-9]/g, '')}`,
    brandNiche: 'Social Media & Digital Growth',
    brandVoice: 'Engaging, clear, and audience-focused.',
    timezone: 'UTC / International'
  }
);
setSubscription(
  subs[user.id] || {
    planId: 'free',
    planName: 'Free',
    priceLabel: '$0',
    creditsRemaining: 15,
    monthlyAllowance: 15,
    unlimited: false,
    status: 'Free Trial'
  }
);
setHistoryItems(gens[user.id] || []);
setSavedItems(saved[user.id] || []);
setCalendarEvents(cal[user.id] || DEFAULT_CALENDAR_EVENTS);



};

useEffect(() => {
seedDemoProAccount();
const savedSession = readTable(DB_KEYS.SESSION, null);
if (savedSession && savedSession.id) {
loadUserWorkspace(savedSession);
}
}, 

);

useEffect(() => {
return () => {
if (sandboxMedia?.previewUrl) URL.revokeObjectURL(sandboxMedia.previewUrl);
if (studioMedia?.previewUrl) URL.revokeObjectURL(studioMedia.previewUrl);
};
}, [sandboxMedia, studioMedia]);

const handleAttachMedia = async (file, target = 'studio') => {
const setErr = target === 'sandbox' ? setSandboxMediaError : setStudioMediaError;
const setMedia = target === 'sandbox' ? setSandboxMedia : setStudioMedia;
setErr('');
try {
const processed = await processUploadedMediaFile(file);
setMedia((prev) => {
if (prev?.previewUrl) URL.revokeObjectURL(prev.previewUrl);
return processed;
});
triggerToast(
${processed.kind === 'image' ? 'Image' : 'Video'} "${processed.name}" ready for AI analysis
);
} catch (err) {
setErr(err.message || 'Failed to process attached file.');
}
};

const handleRemoveMedia = (target = 'studio') => {
if (target === 'sandbox') {
if (sandboxMedia?.previewUrl) URL.revokeObjectURL(sandboxMedia.previewUrl);
setSandboxMedia(null);
setSandboxMediaError('');
} else {
if (studioMedia?.previewUrl) URL.revokeObjectURL(studioMedia.previewUrl);
setStudioMedia(null);
setStudioMediaError('');
}
};

const persistUserRecord = (userId, patch) => {
if (!userId) return;
if (patch.generations !== undefined) {
const allGens = readTable(DB_KEYS.GENERATIONS, {});
allGens[userId] = patch.generations;
writeTable(DB_KEYS.GENERATIONS, allGens);
}
if (patch.saved !== undefined) {
const allSaved = readTable(DB_KEYS.SAVED_CONTENT, {});
allSaved[userId] = patch.saved;
writeTable(DB_KEYS.SAVED_CONTENT, allSaved);
}
if (patch.calendar !== undefined) {
const allCal = readTable(DB_KEYS.CALENDAR_EVENTS, {});
allCal[userId] = patch.calendar;
writeTable(DB_KEYS.CALENDAR_EVENTS, allCal);
}
if (patch.subscription !== undefined) {
const allSubs = readTable(DB_KEYS.SUBSCRIPTIONS, {});
allSubs[userId] = patch.subscription;
writeTable(DB_KEYS.SUBSCRIPTIONS, allSubs);
}
if (patch.profile !== undefined) {
const allProfiles = readTable(DB_KEYS.PROFILES, {});
allProfiles[userId] = patch.profile;
writeTable(DB_KEYS.PROFILES, allProfiles);
}
};

const openAuth = (mode = 'login') => {
setAuthMode(mode);
setAuthError('');
setAuthMessage('');
setAuthModalOpen(true);
};

const handleAuthSubmit = (e) => {
e.preventDefault();
setAuthError('');
setAuthMessage('');

const emailClean = authForm.email.trim().toLowerCase();
const users = readTable(DB_KEYS.USERS, []);

if (authMode === 'forgot') {
  if (!emailClean || !emailClean.includes('@')) {
    setAuthError('Please enter a valid email address to recover your account.');
    return;
  }
  const found = users.find((u) => u.email.toLowerCase() === emailClean);
  if (!found) {
    setAuthError('No account found with that email address.');
    return;
  }
  setAuthMessage(`Recovery instructions sent to ${found.email}. (Demo Hint: ${found.password})`);
  return;
}

if (authMode === 'register') {
  if (!authForm.name.trim()) {
    setAuthError('Please enter your full name.');
    return;
  }
  if (!emailClean || !emailClean.includes('@')) {
    setAuthError('Please enter a valid email address.');
    return;
  }
  if (authForm.password.length < 6) {
    setAuthError('Password must be at least 6 characters.');
    return;
  }
  if (users.some((u) => u.email.toLowerCase() === emailClean)) {
    setAuthError('An account with this email already exists. Please sign in.');
    return;
  }

  const newUser = {
    id: `user-${Date.now()}`,
    name: authForm.name.trim(),
    email: emailClean,
    password: authForm.password,
    createdAt: new Date().toISOString().slice(0, 10)
  };

  writeTable(DB_KEYS.USERS, [...users, newUser]);

  const newProfile = {
    fullName: newUser.name,
    handle: `@${newUser.name.toLowerCase().replace(/[^a-z0-9]/g, '') || 'creator'}`,
    brandNiche: authForm.brandNiche || 'Social Media & Digital Growth',
    brandVoice: 'Engaging, clear, and audience-focused.',
    timezone: 'UTC / International'
  };

  const newSub = {
    planId: 'free',
    planName: 'Free',
    priceLabel: '$0',
    creditsRemaining: 15,
    monthlyAllowance: 15,
    unlimited: false,
    status: 'Free Trial'
  };

  persistUserRecord(newUser.id, {
    profile: newProfile,
    subscription: newSub,
    generations: [],
    saved: [],
    calendar: DEFAULT_CALENDAR_EVENTS
  });

  writeTable(DB_KEYS.SESSION, newUser);
  loadUserWorkspace(newUser);
  setAuthModalOpen(false);
  setViewMode('app');
  setActiveTab('dashboard');
  triggerToast(`Welcome ${newUser.name}! 15 Free AI Credits added to your account.`);
  return;
}

const matchedUser = users.find(
  (u) => u.email.toLowerCase() === emailClean && u.password === authForm.password
);
if (!matchedUser) {
  setAuthError('Invalid email or password. Try the 1-click Demo Pro Account or create a free account.');
  return;
}

writeTable(DB_KEYS.SESSION, matchedUser);
loadUserWorkspace(matchedUser);
setAuthModalOpen(false);
setViewMode('app');
setActiveTab('dashboard');
triggerToast(`Signed in as ${matchedUser.name}`);



};

const handleDemoProLogin = () => {
seedDemoProAccount();
const users = readTable(DB_KEYS.USERS, 

);
const demoUser = users.find((u) => u.email === 'demo@contentpilot.ai');
if (demoUser) {
writeTable(DB_KEYS.SESSION, demoUser);
loadUserWorkspace(demoUser);
setAuthModalOpen(false);
setViewMode('app');
setActiveTab('dashboard');
triggerToast('Logged into Demo Pro Account (500 Credits)');
}
};

const handleLogout = () => {
writeTable(DB_KEYS.SESSION, null);
setCurrentUser(null);
setUserProfile({
fullName: 'Guest Creator',
handle: '@creator.studio',
brandNiche: 'Social Media & Digital Growth',
brandVoice: 'Engaging, clear, and audience-focused.',
timezone: 'UTC / International'
});
setSubscription({
planId: 'free',
planName: 'Free',
priceLabel: '$0',
creditsRemaining: 15,
monthlyAllowance: 15,
unlimited: false,
status: 'Guest Trial'
});
setHistoryItems(

);
setSavedItems(

);
setCalendarEvents(DEFAULT_CALENDAR_EVENTS);
setGeneratedOutput(null);
setViewMode('website');
triggerToast('Signed out safely');
};

const handleSelectPlan = (plan) => {
const updatedSub = {
planId: plan.id,
planName: plan.name,
priceLabel: plan.priceLabel,
creditsRemaining: plan.credits,
monthlyAllowance: plan.credits,
unlimited: Boolean(plan.unlimited),
status: plan.id === 'free' ? 'Free Trial' : 'Active (Preview)'
};

setSubscription(updatedSub);
if (currentUser?.id) {
  persistUserRecord(currentUser.id, { subscription: updatedSub });
}
setUpgradeModalOpen(false);
triggerToast(
  plan.unlimited
    ? `Switched to ${plan.name} Plan — Unlimited AI Generations!`
    : `Switched to ${plan.name} Plan (${plan.credits} AI Credits)`
);



};

const handleClaimBonusCredits = () => {
if (subscription.unlimited) {
triggerToast('Your Business Plan already includes unlimited AI generations!');
return;
}
const updatedSub = {
...subscription,
creditsRemaining: subscription.creditsRemaining + 5
};
setSubscription(updatedSub);
if (currentUser?.id) {
persistUserRecord(currentUser.id, { subscription: updatedSub });
}
triggerToast('+5 Bonus AI Credits added!');
};

const handleSaveProfileSettings = (e) => {
e.preventDefault();
if (currentUser?.id) {
persistUserRecord(currentUser.id, { profile: userProfile });
}
triggerToast('Profile & Brand Voice saved!');
};

const handleExportSavedContent = (format = 'txt') => {
if (savedItems.length === 0) {
triggerToast('No saved content to export yet');
return;
}

let blobContent = '';
let mimeType = 'text/plain;charset=utf-8';
let filename = `contentpilot-saved-${new Date().toISOString().slice(0, 10)}.txt`;

if (format === 'csv') {
  const escapeCsv = (val) => `"${String(val || '').replace(/"/g, '""')}"`;
  const header = ['Tool', 'Platform', 'Title', 'Created At', 'Content'].join(',');
  const rows = savedItems.map((item) =>
    [
      escapeCsv(item.toolName),
      escapeCsv(item.platform),
      escapeCsv(item.title),
      escapeCsv(item.createdAt),
      escapeCsv(item.content)
    ].join(',')
  );
  blobContent = [header, ...rows].join('\n');
  mimeType = 'text/csv;charset=utf-8';
  filename = `contentpilot-saved-${new Date().toISOString().slice(0, 10)}.csv`;
} else {
  blobContent = savedItems
    .map(
      (item, idx) =>
        `=== #${idx + 1}: ${item.toolName} (${item.platform}) — ${item.createdAt} ===\nTopic: ${
          item.title
        }\n\n${item.content}\n`
    )
    .join('\n------------------------------------------------------------\n\n');
}

const blob = new Blob([blobContent], { type: mimeType });
const url = URL.createObjectURL(blob);
const link = document.createElement('a');
link.href = url;
link.download = filename;
document.body.appendChild(link);
link.click();
document.body.removeChild(link);
URL.revokeObjectURL(url);
triggerToast(`Exported ${savedItems.length} saved items as ${format.toUpperCase()}`);



};

const analyticsData = useMemo(() => {
const toolCounts = AI_TOOLS.map((tool) => {
const count = historyItems.filter((h) => h.toolId === tool.id).length;
return { id: tool.id, name: tool.shortName, fullName: tool.name, count };
}).sort((a, b) => b.count - a.count);

const maxToolCount = Math.max(1, ...toolCounts.map((t) => t.count));

const platformMap = {};
historyItems.forEach((h) => {
  const key = h.platform || 'General';
  platformMap[key] = (platformMap[key] || 0) + 1;
});
const platformBreakdown = Object.entries(platformMap)
  .map(([platform, count]) => ({ platform, count }))
  .sort((a, b) => b.count - a.count);

const multimodalRuns = historyItems.filter((h) => Boolean(h.mediaMeta)).length;
const saveRate =
  historyItems.length > 0 ? Math.round((savedItems.length / historyItems.length) * 100) : 0;

return {
  toolCounts,
  maxToolCount,
  platformBreakdown,
  multimodalRuns,
  saveRate
};



}, [historyItems, savedItems]);

const sandboxTool = useMemo(
() => AI_TOOLS.find((t) => t.id === sandboxToolId) || AI_TOOLS[0],
[sandboxToolId]
);

const handleSandboxGenerate = async (e) => {
e.preventDefault();
if (!sandboxTopic.trim() && !sandboxMedia) {
setSandboxError('Please enter a topic or attach an image/video to try the AI.');
return;
}
if (guestTriesLeft <= 0) {
setSandboxError(
'Free guest tries used! Create a free account or open the workspace for 15 more free credits.'
);
return;
}

setSandboxError('');
setSandboxLoading(true);
setSandboxResult('');

try {
  const mediaContext = sandboxMedia
    ? sandboxMedia.kind === 'image'
      ? `Attached Image: ${sandboxMedia.name} (${sandboxMedia.mimeType}) | Goal: ${sandboxMedia.goal}`
      : `Attached Video: ${sandboxMedia.name} (${sandboxMedia.durationSec}s, ${sandboxMedia.resolution}, ${sandboxMedia.frames.length} sampled frames) | Goal: ${sandboxMedia.goal}`
    : null;

  const userPrompt = [
    `Tool: ${sandboxTool.name}`,
    `Platform: ${sandboxPlatform}`,
    `Tone: ${sandboxTone}`,
    `Topic / Brief: ${sandboxTopic.trim() || 'Analyze the attached media and generate matching content.'}`,
    mediaContext,
    'Provide clean, ready-to-publish output grounded in both the text prompt and attached media.'
  ]
    .filter(Boolean)
    .join('\n');

  const aiText = await callGeminiAI({
    systemPrompt: sandboxTool.systemPrompt,
    userPrompt,
    media: sandboxMedia
  });

  setSandboxResult(aiText);
  setGuestTriesLeft((prev) => Math.max(0, prev - 1));
  triggerToast('Generated live with ContentPilot AI!');
} catch (err) {
  setSandboxError(err.message || 'Unable to generate content right now. Please try again.');
} finally {
  setSandboxLoading(false);
}



};

const selectedTool = useMemo(
() => AI_TOOLS.find((t) => t.id === selectedToolId) || AI_TOOLS[0],
[selectedToolId]
);

const handleSelectTool = (toolId) => {
const tool = AI_TOOLS.find((t) => t.id === toolId) || AI_TOOLS[0];
setSelectedToolId(tool.id);
setFormState((prev) => ({
...prev,
platform: tool.platforms[0] || prev.platform,
tone: tool.tones[0] || prev.tone,
extraField: ''
}));
setFormError('');
setViewMode('app');
setActiveTab('studio');
setMobileMenuOpen(false);
};

const handleStudioGenerate = async (e) => {
e.preventDefault();
if (!formState.topic.trim() && !studioMedia) {
setFormError('Please describe your topic/goal or attach an image/video first.');
return;
}

if (!subscription.unlimited && subscription.creditsRemaining <= 0) {
  setUpgradeModalOpen(true);
  return;
}

setFormError('');
setIsGenerating(true);

try {
  const mediaSummary = studioMedia
    ? studioMedia.kind === 'image'
      ? `Attached Image: ${studioMedia.name} | Goal: ${studioMedia.goal}`
      : `Attached Video: ${studioMedia.name} (${studioMedia.durationSec}s, ${studioMedia.resolution}, ${studioMedia.frames.length} sampled frames) | Goal: ${studioMedia.goal}`
    : null;

  const userPrompt = [
    `Tool: ${selectedTool.name}`,
    `Target Platform: ${formState.platform}`,
    `Target Audience: ${formState.audience || 'International social media audience'}`,
    `Brand Niche: ${userProfile.brandNiche}`,
    userProfile.brandVoice ? `Brand Voice Guidelines: ${userProfile.brandVoice}` : null,
    `Tone of Voice: ${formState.tone}`,
    `Language: ${formState.language}`,
    `Core Topic / Context: ${
      formState.topic.trim() ||
      `Create output based on attached ${studioMedia?.kind || 'media'} and goal "${studioMedia?.goal}".`
    }`,
    mediaSummary,
    formState.extraField.trim()
      ? `${selectedTool.extraFieldLabel}: ${formState.extraField.trim()}`
      : null,
    'Deliver polished, high-converting, ready-to-use content directly referencing what is visible in any attached media.'
  ]
    .filter(Boolean)
    .join('\n');

  const aiText = await callGeminiAI({
    systemPrompt: selectedTool.systemPrompt,
    userPrompt,
    media: studioMedia
  });

  const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const baseTitle =
    formState.topic.trim() ||
    `${studioMedia?.kind === 'video' ? 'Video' : 'Image'}: ${studioMedia?.name || 'Media'}`;

  const record = {
    id: `gen-${Date.now()}`,
    userId: currentUser?.id || 'guest',
    toolId: selectedTool.id,
    toolName: selectedTool.name,
    platform: formState.platform,
    title: baseTitle.slice(0, 52) + (baseTitle.length > 52 ? '...' : ''),
    content: aiText,
    mediaMeta: studioMedia
      ? {
          kind: studioMedia.kind,
          name: studioMedia.name,
          goal: studioMedia.goal,
          durationSec: studioMedia.durationSec
        }
      : null,
    createdAt: `Today, ${timestamp}`,
    saved: false
  };

  const updatedHistory = [record, ...historyItems];
  const updatedSub = {
    ...subscription,
    creditsRemaining: subscription.unlimited
      ? subscription.creditsRemaining
      : Math.max(0, subscription.creditsRemaining - 1)
  };

  setGeneratedOutput(record);
  setHistoryItems(updatedHistory);
  setSubscription(updatedSub);

  if (currentUser?.id) {
    persistUserRecord(currentUser.id, {
      generations: updatedHistory,
      subscription: updatedSub
    });
  }

  triggerToast(
    subscription.unlimited
      ? 'Content generated! (Unlimited Business Plan)'
      : 'Content generated! (1 AI Credit used)'
  );
} catch (err) {
  setFormError(err.message || 'AI generation failed. Please check your connection and try again.');
} finally {
  setIsGenerating(false);
}



};

const handleSaveToLibrary = (item) => {
if (!item) return;
const alreadySaved = savedItems.some((s) => s.id === item.id);
const updatedSaved = alreadySaved
? savedItems
: 

$${ ...item, saved: true, savedAt: 'Saved just now' }, ...savedItems$$

;

const updatedHistory = historyItems.map((h) =>
  h.id === item.id ? { ...h, saved: true } : h
);

setSavedItems(updatedSaved);
setHistoryItems(updatedHistory);

if (currentUser?.id) {
  persistUserRecord(currentUser.id, {
    saved: updatedSaved,
    generations: updatedHistory
  });
}

triggerToast(alreadySaved ? 'Already in your Saved Library' : 'Saved to Content Library!');



};

const handleCopyText = async (text, id) => {
try {
await navigator.clipboard.writeText(text);
setCopiedId(id);
triggerToast('Copied to clipboard');
window.setTimeout(() => setCopiedId(null), 1800);
} catch {
triggerToast('Select text to copy');
}
};

const handleAddCalendarPost = (e) => {
e.preventDefault();
if (!newPostForm.title.trim()) return;
const entry = {
id: cal-${Date.now()},
day: newPostForm.day,
dateLabel: newPostForm.dateLabel || 'Upcoming',
title: newPostForm.title.trim(),
platform: newPostForm.platform,
status: 'Scheduled',
time: newPostForm.time || '10:00 AM'
};
const updatedCal = [...calendarEvents, entry];
setCalendarEvents(updatedCal);
if (currentUser?.id) {
persistUserRecord(currentUser.id, { calendar: updatedCal });
}
setNewPostForm((prev) => ({ ...prev, title: '' }));
triggerToast('Post added to Content Calendar');
};

const filteredLibraryItems = useMemo(() => {
if (libraryFilter === 'all') return savedItems;
return savedItems.filter((item) => item.toolId === libraryFilter);
}, [savedItems, libraryFilter]);

const navItems = 

$${ id: 'dashboard', label: 'Dashboard', icon: BarChart3 }, { id: 'studio', label: 'AI Studio (10 Tools)', icon: Sparkles }, { id: 'calendar', label: 'Content Calendar', icon: Calendar }, { id: 'saved', label: 'Saved Library', icon: Bookmark }, { id: 'history', label: 'Generation History', icon: History }, { id: 'analytics', label: 'Analytics & Insights', icon: PieChart }, { id: 'billing', label: 'Plans & Credits', icon: CreditCard }, { id: 'settings', label: 'Profile & Brand Voice', icon: Settings }$$

;

const renderWebsite = () => (

  <header className="sticky top-0 z-40 backdrop-blur-xl bg-[#060918]/80 border-b border-white/10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
      <BrandLogo size="md" showTagline />

      <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
        <a href="#free-try" className="hover:text-white transition">
          Free Try
        </a>
        <a href="#tools" className="hover:text-white transition">
          10 AI Tools
        </a>
        <a href="#pricing" className="hover:text-white transition">
          Pricing
        </a>
      </nav>

      <div className="flex items-center gap-2.5">
        {currentUser ? (
          <button
            type="button"
            onClick={() => {
              setViewMode('app');
              setActiveTab('dashboard');
            }}
            className="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 hover:opacity-95 transition shadow-lg shadow-purple-600/25 flex items-center gap-1.5"
          >
            <span>Open Dashboard</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <>
            <button
              type="button"
              onClick={() => openAuth('login')}
              className="hidden sm:inline-flex px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold text-slate-200 hover:bg-white/5 border border-white/10 transition"
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setViewMode('app');
                setActiveTab('studio');
              }}
              className="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 hover:opacity-95 transition shadow-lg shadow-purple-600/25 flex items-center gap-1.5"
            >
              <Rocket className="w-4 h-4" />
              <span>Launch App</span>
            </button>
          </>
        )}
      </div>
    </div>
  </header>

  <section className="relative pt-14 pb-12 sm:pt-20 sm:pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
    <div className="text-center max-w-4xl mx-auto space-y-6">
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-semibold text-cyan-300">
        <Sparkles className="w-3.5 h-3.5 text-pink-400" />
        <span>AI Content Engine for Creators, Brands & Agencies • Create. Plan. Grow.</span>
      </div>

      <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-[1.08] text-white">
        Create High-Converting Content{' '}
        <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
          10x Faster with AI
        </span>
      </h1>

      <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
        Generate viral captions, TikTok &amp; Instagram Reel scripts, hooks, hashtags, product
        descriptions, ad copy, and marketing strategies—complete with a content calendar and
        15 free credits to start.
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
        <a
          href="#free-try"
          className="w-full sm:w-auto px-6 py-3.5 rounded-2xl text-sm font-bold text-white bg-gradient-to-r from-cyan-500 via-purple-600 to-pink-500 hover:brightness-110 transition shadow-xl shadow-purple-600/30 flex items-center justify-center gap-2"
        >
          <Zap className="w-4 h-4" />
          <span>Try Free Now ({guestTriesLeft} Guest Tries Left)</span>
        </a>

        <button
          type="button"
          onClick={() => {
            setViewMode('app');
            setActiveTab('dashboard');
          }}
          className="w-full sm:w-auto px-6 py-3.5 rounded-2xl text-sm font-bold text-white bg-[#0B1120] hover:bg-white/[0.07] border border-white/15 transition flex items-center justify-center gap-2"
        >
          <span>Explore Full Dashboard</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  </section>

  <section id="free-try" className="relative py-10 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
    <div className="rounded-3xl bg-[#0B1120]/90 backdrop-blur-xl border border-white/10 p-5 sm:p-8 shadow-2xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-white/10">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-pink-400">
            Live Interactive Demo • No Account Required
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            Free AI Try Sandbox
          </h2>
        </div>
        <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-xs font-bold text-cyan-300 self-start sm:self-auto">
          <Gift className="w-4 h-4" />
          <span>{guestTriesLeft} Free Guest Generations Remaining</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6">
        <form onSubmit={handleSandboxGenerate} className="lg:col-span-5 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              1. Choose an AI Tool
            </label>
            <select
              value={sandboxToolId}
              onChange={(e) => {
                const nextTool = AI_TOOLS.find((t) => t.id === e.target.value) || AI_TOOLS[0];
                setSandboxToolId(nextTool.id);
                setSandboxPlatform(nextTool.platforms[0]);
                setSandboxTone(nextTool.tones[0]);
              }}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#060918] border border-white/10 text-sm text-white focus:outline-none focus:border-purple-500"
            >
              {AI_TOOLS.map((tool) => (
                <option key={tool.id} value={tool.id}>
                  {tool.name}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Platform
              </label>
              <select
                value={sandboxPlatform}
                onChange={(e) => setSandboxPlatform(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-[#060918] border border-white/10 text-xs sm:text-sm text-white focus:outline-none focus:border-purple-500"
              >
                {sandboxTool.platforms.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Tone</label>
              <select
                value={sandboxTone}
                onChange={(e) => setSandboxTone(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-[#060918] border border-white/10 text-xs sm:text-sm text-white focus:outline-none focus:border-purple-500"
              >
                {sandboxTool.tones.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              2. Enter Your Topic or Product
            </label>
            <textarea
              rows={3}
              value={sandboxTopic}
              onChange={(e) => setSandboxTopic(e.target.value)}
              placeholder={sandboxTool.topicPlaceholder}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#060918] border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
            />
            {sandboxError && (
              <p className="text-xs text-rose-400 mt-1.5 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" /> {sandboxError}
              </p>
            )}
          </div>

          <MediaAttachmentBox
            compact
            media={sandboxMedia}
            error={sandboxMediaError}
            onFileChange={(file) => handleAttachMedia(file, 'sandbox')}
            onGoalChange={(goal) =>
              setSandboxMedia((prev) => (prev ? { ...prev, goal } : null))
            }
            onRemove={() => handleRemoveMedia('sandbox')}
          />

          <button
            type="submit"
            disabled={sandboxLoading}
            className="w-full py-3 px-4 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 hover:opacity-95 disabled:opacity-60 transition flex items-center justify-center gap-2 shadow-lg shadow-purple-600/20"
          >
            <Sparkles className="w-4 h-4" />
            <span>{sandboxLoading ? 'Generating with AI...' : 'Generate Free Sample'}</span>
          </button>
        </form>

        <div className="lg:col-span-7 rounded-2xl bg-[#060918] border border-white/10 p-5 flex flex-col justify-between min-h-[290px]">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Real-Time AI Result
              </span>
              {sandboxMedia && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                  {sandboxMedia.kind === 'video' ? 'Video Attached' : 'Image Attached'}
                </span>
              )}
            </div>
            {sandboxResult && (
              <button
                type="button"
                onClick={() => handleCopyText(sandboxResult, 'sandbox-out')}
                className="px-3 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-semibold text-slate-200 flex items-center gap-1.5 transition"
              >
                {copiedId === 'sandbox-out' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" /> Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" /> Copy
                  </>
                )}
              </button>
            )}
          </div>

          <div className="py-4 flex-1 flex items-center">
            {sandboxLoading ? (
              <div className="w-full space-y-3 animate-pulse">
                <div className="h-3.5 bg-white/10 rounded w-3/4" />
                <div className="h-3.5 bg-white/10 rounded w-full" />
                <div className="h-3.5 bg-white/10 rounded w-5/6" />
                <div className="h-3.5 bg-white/10 rounded w-2/3" />
              </div>
            ) : sandboxResult ? (
              <pre className="whitespace-pre-wrap font-sans text-sm text-slate-100 leading-relaxed w-full">
                {sandboxResult}
              </pre>
            ) : (
              <div className="text-center w-full py-8 space-y-2">
                <Sparkles className="w-8 h-8 text-purple-400 mx-auto opacity-80" />
                <p className="text-sm font-semibold text-slate-300">
                  Your generated content will appear here
                </p>
                <p className="text-xs text-slate-500 max-w-md mx-auto">
                  Pick a tool, enter a topic or upload an image/video on the left, and click
                  Generate Free Sample.
                </p>
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-400">
            <span>Want 15 free workspace credits + calendar &amp; saved library?</span>
            <button
              type="button"
              onClick={() => {
                setViewMode('app');
                setActiveTab('studio');
              }}
              className="text-cyan-400 hover:text-cyan-300 font-bold inline-flex items-center gap-1"
            >
              <span>Open AI Studio</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section id="tools" className="relative py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
    <div className="text-center max-w-2xl mx-auto mb-10">
      <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
        Complete Creation Suite
      </span>
      <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">
        10 Specialized AI Tools in One Workspace
      </h2>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      {AI_TOOLS.map((tool) => {
        const Icon = tool.icon;
        return (
          <div
            key={tool.id}
            onClick={() => handleSelectTool(tool.id)}
            className="group cursor-pointer rounded-2xl bg-[#0B1120]/80 hover:bg-[#111936] border border-white/10 hover:border-purple-400/40 p-4 transition flex flex-col justify-between"
          >
            <div>
              <div
                className={`w-10 h-10 rounded-xl bg-gradient-to-br ${tool.accent} flex items-center justify-center text-white shadow-lg mb-3`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-white group-hover:text-cyan-300 transition">
                {tool.name}
              </h3>
              <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{tool.description}</p>
            </div>
            <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-xs font-semibold text-purple-300">
              <span>Use Tool</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition" />
            </div>
          </div>
        );
      })}
    </div>
  </section>

  <section id="pricing" className="relative py-14 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
    <div className="text-center max-w-2xl mx-auto mb-10">
      <span className="text-xs font-bold uppercase tracking-wider text-pink-400">
        Freemium SaaS Plans
      </span>
      <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">
        Start Free, Scale As You Grow
      </h2>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
      {SUBSCRIPTION_PLANS.map((plan) => {
        const isPopular = plan.id === 'creator';
        return (
          <div
            key={plan.id}
            className={`rounded-3xl p-6 flex flex-col justify-between border transition ${
              isPopular
                ? 'bg-gradient-to-b from-purple-950/60 to-[#0B1120] border-purple-400/50 shadow-xl shadow-purple-600/15'
                : 'bg-[#0B1120]/85 border-white/10'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-sm font-bold text-white">{plan.name}</span>
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white/10 text-cyan-300">
                  {plan.badge}
                </span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-black text-white">{plan.priceLabel}</span>
                <span className="text-xs text-slate-400">{plan.period}</span>
              </div>
              <p className="text-xs text-slate-400 mt-2.5 leading-relaxed">{plan.description}</p>

              <ul className="mt-5 space-y-2.5 text-xs text-slate-200">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => {
                handleSelectPlan(plan);
                setViewMode('app');
                setActiveTab('dashboard');
              }}
              className={`mt-6 w-full py-2.5 px-4 rounded-xl text-xs font-bold transition ${
                isPopular
                  ? 'bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 text-white hover:opacity-95'
                  : 'bg-white/10 hover:bg-white/15 text-white'
              }`}
            >
              {plan.id === 'free' ? 'Start with 15 Free Credits' : `Select ${plan.name}`}
            </button>
          </div>
        );
      })}
    </div>
  </section>

  <footer className="border-t border-white/10 bg-[#040712] py-8 px-4 sm:px-6 lg:px-8">
    <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
      <BrandLogo size="sm" />
      <p>© {new Date().getFullYear()} ContentPilot AI. Create. Plan. Grow.</p>
    </div>
  </footer>
</div>



);

const renderAppWorkspace = () => (

    <div className="p-4">
      <div className="p-4 rounded-2xl bg-gradient-to-br from-blue-600/20 via-purple-600/20 to-pink-500/20 border border-purple-400/30">
        <div className="flex items-center justify-between text-xs font-bold text-slate-300">
          <span>{subscription.planName} Plan</span>
          <span className="px-2 py-0.5 rounded-full bg-white/10 text-cyan-300 text-[10px]">
            {subscription.status}
          </span>
        </div>
        <div className="mt-2 flex items-baseline justify-between">
          <span className="text-2xl font-black text-white">
            {subscription.unlimited ? 'Unlimited' : `${subscription.creditsRemaining} Credits`}
          </span>
          {!subscription.unlimited && (
            <button
              type="button"
              onClick={handleClaimBonusCredits}
              className="text-[11px] font-bold text-cyan-300 hover:text-cyan-200 underline"
            >
              +5 Bonus
            </button>
          )}
        </div>
      </div>
    </div>

    <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
      {navItems.map((item) => {
        const Icon = item.icon;
        const active = activeTab === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition ${
              active
                ? 'bg-gradient-to-r from-blue-600/30 via-purple-600/30 to-pink-500/20 text-white border border-purple-400/30'
                : 'text-slate-400 hover:text-white hover:bg-white/[0.04]'
            }`}
          >
            <Icon className={`w-4 h-4 ${active ? 'text-cyan-400' : ''}`} />
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>

    <div className="p-4 border-t border-white/10 space-y-2">
      <button
        type="button"
        onClick={() => setViewMode('website')}
        className="w-full py-2 px-3 rounded-xl text-xs font-semibold text-slate-300 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 transition flex items-center justify-center gap-2"
      >
        <Globe className="w-3.5 h-3.5 text-cyan-400" />
        <span>Back to Website</span>
      </button>

      {currentUser ? (
        <button
          type="button"
          onClick={handleLogout}
          className="w-full py-2 px-3 rounded-xl text-xs font-semibold text-rose-300 hover:bg-rose-500/10 border border-rose-500/20 transition flex items-center justify-center gap-2"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign Out ({currentUser.name.split(' ')[0]})</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={() => openAuth('login')}
          className="w-full py-2 px-3 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 hover:opacity-95 transition flex items-center justify-center gap-2"
        >
          <Lock className="w-3.5 h-3.5" />
          <span>Sign In / Save Account</span>
        </button>
      )}
    </div>
  </aside>

  <div className="flex-1 lg:pl-72 flex flex-col min-w-0">
    <header className="sticky top-0 z-20 h-16 bg-[#060918]/85 backdrop-blur-xl border-b border-white/10 px-4 sm:px-6 flex items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="lg:hidden p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-200"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
        <div>
          <h1 className="text-base sm:text-lg font-extrabold text-white capitalize">
            {navItems.find((n) => n.id === activeTab)?.label || 'Dashboard'}
          </h1>
          <p className="text-[11px] text-slate-400 hidden sm:block">
            {userProfile.fullName} ({userProfile.handle}) • {userProfile.brandNiche}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <span className="px-3 py-1.5 rounded-xl bg-white/[0.05] border border-white/10 text-xs font-bold text-cyan-300">
          {subscription.unlimited ? '∞ Credits' : `${subscription.creditsRemaining} Credits`}
        </span>
        <button
          type="button"
          onClick={() => setUpgradeModalOpen(true)}
          className="px-3.5 py-1.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 hover:opacity-95 transition flex items-center gap-1.5"
        >
          <Crown className="w-3.5 h-3.5" />
          <span>Upgrade</span>
        </button>
      </div>
    </header>

    {mobileMenuOpen && (
      <div className="lg:hidden bg-[#0B1120] border-b border-white/10 p-4 space-y-1.5">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActiveTab(item.id);
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold ${
                active ? 'bg-purple-600/30 text-white' : 'text-slate-300 hover:bg-white/5'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{item.label}</span>
            </button>
          );
        })}
        <div className="pt-2 flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              setViewMode('website');
            }}
            className="flex-1 py-2 rounded-xl bg-white/5 text-xs font-semibold text-slate-200"
          >
            Website
          </button>
          {currentUser ? (
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                handleLogout();
              }}
              className="flex-1 py-2 rounded-xl bg-rose-500/15 text-xs font-semibold text-rose-300"
            >
              Sign Out
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                openAuth('login');
              }}
              className="flex-1 py-2 rounded-xl bg-purple-600 text-xs font-bold text-white"
            >
              Sign In
            </button>
          )}
        </div>
      </div>
    )}

    <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6">
      {activeTab === 'dashboard' && (
        <>
          <div className="rounded-3xl bg-gradient-to-r from-[#111836] via-[#1a1338] to-[#261133] border border-white/10 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-cyan-300">
                <Sparkles className="w-3.5 h-3.5" /> ContentPilot AI Workspace
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white">
                Welcome back, {userProfile.fullName}
              </h2>
              <p className="text-sm text-slate-300">
                Generate captions, video scripts, hooks, hashtags, marketing strategies, and ad
                copy—with optional image or video attachments.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setActiveTab('studio')}
                className="px-5 py-3 rounded-2xl text-sm font-bold text-white bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 hover:opacity-95 transition shadow-lg shadow-purple-600/25 flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>Open AI Studio</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('settings')}
                className="px-4 py-3 rounded-2xl text-sm font-bold text-slate-200 bg-white/5 hover:bg-white/10 border border-white/10 transition flex items-center gap-2"
              >
                <Settings className="w-4 h-4 text-cyan-300" />
                <span>Brand Voice</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <div className="rounded-2xl bg-[#0B1120]/90 border border-white/10 p-5">
              <p className="text-xs font-semibold text-slate-400">AI Credit Balance</p>
              <p className="text-2xl font-black text-white mt-1">
                {subscription.unlimited ? 'Unlimited' : subscription.creditsRemaining}
              </p>
              <p className="text-[11px] text-cyan-300 mt-1">{subscription.planName} Plan</p>
            </div>

            <div className="rounded-2xl bg-[#0B1120]/90 border border-white/10 p-5">
              <p className="text-xs font-semibold text-slate-400">Content Generated</p>
              <p className="text-2xl font-black text-white mt-1">{historyItems.length}</p>
              <p className="text-[11px] text-purple-300 mt-1">Total AI runs</p>
            </div>

            <div className="rounded-2xl bg-[#0B1120]/90 border border-white/10 p-5">
              <p className="text-xs font-semibold text-slate-400">Saved Items</p>
              <p className="text-2xl font-black text-white mt-1">{savedItems.length}</p>
              <p className="text-[11px] text-pink-300 mt-1">In your content library</p>
            </div>

            <div className="rounded-2xl bg-[#0B1120]/90 border border-white/10 p-5">
              <p className="text-xs font-semibold text-slate-400">Scheduled Posts</p>
              <p className="text-2xl font-black text-white mt-1">{calendarEvents.length}</p>
              <p className="text-[11px] text-emerald-300 mt-1">On content calendar</p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-white">Quick Access AI Tools</h3>
              <button
                type="button"
                onClick={() => setActiveTab('studio')}
                className="text-xs font-bold text-cyan-400 hover:text-cyan-300"
              >
                View all 10 →
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
              {AI_TOOLS.slice(0, 5).map((tool) => {
                const Icon = tool.icon;
                return (
                  <button
                    key={tool.id}
                    type="button"
                    onClick={() => handleSelectTool(tool.id)}
                    className="text-left rounded-2xl bg-[#0B1120]/90 hover:bg-[#111936] border border-white/10 hover:border-purple-400/40 p-4 transition"
                  >
                    <div
                      className={`w-9 h-9 rounded-xl bg-gradient-to-br ${tool.accent} flex items-center justify-center text-white mb-3`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <p className="text-xs font-bold text-white">{tool.name}</p>
                    <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">
                      {tool.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl bg-[#0B1120]/90 border border-white/10 p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-extrabold text-white">Recent Generations</h3>
              <button
                type="button"
                onClick={() => setActiveTab('history')}
                className="text-xs font-semibold text-purple-300 hover:text-purple-200"
              >
                Full History
              </button>
            </div>
            {historyItems.length === 0 ? (
              <p className="text-xs text-slate-400 py-4">
                No generations yet. Open AI Studio to create your first post, script, or hook.
              </p>
            ) : (
              <div className="space-y-2.5">
                {historyItems.slice(0, 4).map((item) => (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-xl bg-[#060918] border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[11px] font-bold text-cyan-300">
                          {item.toolName}
                        </span>
                        <span className="text-[11px] text-slate-500">• {item.platform}</span>
                        {item.mediaMeta && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300">
                            {item.mediaMeta.kind === 'video' ? 'Video' : 'Image'}
                          </span>
                        )}
                      </div>
                      <p className="text-sm font-bold text-white truncate mt-0.5">{item.title}</p>
                    </div>
                    <span className="text-[11px] text-slate-400 shrink-0">{item.createdAt}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}

      {activeTab === 'studio' && (
        <div className="space-y-6">
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            {AI_TOOLS.map((tool) => {
              const active = tool.id === selectedTool.id;
              return (
                <button
                  key={tool.id}
                  type="button"
                  onClick={() => handleSelectTool(tool.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition border ${
                    active
                      ? 'bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 text-white border-transparent'
                      : 'bg-[#0B1120] text-slate-300 hover:text-white border-white/10'
                  }`}
                >
                  {tool.shortName}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 rounded-2xl bg-[#0B1120]/95 border border-white/10 p-5 sm:p-6 space-y-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="text-xl font-extrabold text-white">{selectedTool.name}</h2>
                  <p className="text-xs text-slate-400 mt-1">{selectedTool.description}</p>
                </div>
                <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 shrink-0">
                  Brand Voice Active
                </span>
              </div>

              <form onSubmit={handleStudioGenerate} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-200 mb-1.5">
                    {selectedTool.topicLabel}{' '}
                    {!studioMedia && <span className="text-rose-400">*</span>}
                  </label>
                  <textarea
                    rows={4}
                    value={formState.topic}
                    onChange={(e) => setFormState({ ...formState, topic: e.target.value })}
                    placeholder={selectedTool.topicPlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#060918] border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
                  />
                  {formError && (
                    <p className="text-xs text-rose-400 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" /> {formError}
                    </p>
                  )}
                </div>

                <MediaAttachmentBox
                  media={studioMedia}
                  error={studioMediaError}
                  onFileChange={(file) => handleAttachMedia(file, 'studio')}
                  onGoalChange={(goal) =>
                    setStudioMedia((prev) => (prev ? { ...prev, goal } : null))
                  }
                  onRemove={() => handleRemoveMedia('studio')}
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Platform
                    </label>
                    <select
                      value={formState.platform}
                      onChange={(e) => setFormState({ ...formState, platform: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl bg-[#060918] border border-white/10 text-xs sm:text-sm text-white"
                    >
                      {selectedTool.platforms.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Tone of Voice
                    </label>
                    <select
                      value={formState.tone}
                      onChange={(e) => setFormState({ ...formState, tone: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl bg-[#060918] border border-white/10 text-xs sm:text-sm text-white"
                    >
                      {selectedTool.tones.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Target Audience
                    </label>
                    <input
                      type="text"
                      value={formState.audience}
                      onChange={(e) => setFormState({ ...formState, audience: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl bg-[#060918] border border-white/10 text-xs sm:text-sm text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      {selectedTool.extraFieldLabel}
                    </label>
                    <input
                      type="text"
                      value={formState.extraField}
                      onChange={(e) =>
                        setFormState({ ...formState, extraField: e.target.value })
                      }
                      placeholder={selectedTool.extraFieldPlaceholder}
                      className="w-full px-3 py-2.5 rounded-xl bg-[#060918] border border-white/10 text-xs sm:text-sm text-white placeholder-slate-500"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isGenerating}
                  className="w-full py-3.5 px-5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 hover:opacity-95 disabled:opacity-60 transition shadow-lg shadow-purple-600/25 flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>
                    {isGenerating
                      ? 'Generating Content...'
                      : subscription.unlimited
                      ? 'Generate Content (Unlimited)'
                      : 'Generate Content (1 Credit)'}
                  </span>
                </button>
              </form>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="p-5 sm:p-6 rounded-2xl bg-[#0B1120]/95 border border-white/10 min-h-[380px] flex flex-col justify-between">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                      AI Generated Output
                    </span>
                    {generatedOutput?.mediaMeta && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-pink-500/15 text-pink-300 border border-pink-500/30 flex items-center gap-1">
                        {generatedOutput.mediaMeta.kind === 'video' ? (
                          <Film className="w-3 h-3" />
                        ) : (
                          <ImageIcon className="w-3 h-3" />
                        )}
                        {generatedOutput.mediaMeta.kind === 'video'
                          ? `Video (${generatedOutput.mediaMeta.durationSec}s)`
                          : 'Image'}
                      </span>
                    )}
                  </div>

                  {generatedOutput && (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleSaveToLibrary(generatedOutput)}
                        className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-semibold text-slate-200 flex items-center gap-1"
                      >
                        <Bookmark className="w-3.5 h-3.5 text-pink-400" />
                        <span>{generatedOutput.saved ? 'Saved' : 'Save'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCopyText(generatedOutput.content, generatedOutput.id)}
                        className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-semibold text-slate-200 flex items-center gap-1"
                      >
                        {copiedId === generatedOutput.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>

                <div className="py-4 flex-1 flex items-center">
                  {isGenerating ? (
                    <div className="w-full space-y-3 animate-pulse">
                      <div className="h-3.5 bg-white/10 rounded w-4/5" />
                      <div className="h-3.5 bg-white/10 rounded w-full" />
                      <div className="h-3.5 bg-white/10 rounded w-5/6" />
                      <div className="h-3.5 bg-white/10 rounded w-3/4" />
                    </div>
                  ) : generatedOutput ? (
                    <pre className="whitespace-pre-wrap font-sans text-sm text-slate-100 leading-relaxed w-full">
                      {generatedOutput.content}
                    </pre>
                  ) : (
                    <div className="text-center w-full py-8 space-y-2">
                      <Sparkles className="w-8 h-8 text-cyan-400 mx-auto opacity-80" />
                      <p className="text-sm font-semibold text-slate-300">
                        Ready to generate tailored content
                      </p>
                      <p className="text-xs text-slate-500 max-w-xs mx-auto">
                        Fill out the form or upload an image/video on the left to generate real
                        AI output.
                      </p>
                    </div>
                  )}
                </div>

                {generatedOutput && (
                  <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400">
                    <span>{generatedOutput.toolName}</span>
                    <span>{generatedOutput.createdAt}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'calendar' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleAddCalendarPost}
            className="lg:col-span-4 rounded-2xl bg-[#0B1120]/90 border border-white/10 p-5 space-y-3.5 h-fit"
          >
            <h2 className="text-base font-extrabold text-white">Schedule Content</h2>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Post Title / Idea
              </label>
              <input
                type="text"
                value={newPostForm.title}
                onChange={(e) => setNewPostForm({ ...newPostForm, title: e.target.value })}
                placeholder="e.g., Launch Reel with 3 Hooks"
                className="w-full px-3 py-2 rounded-xl bg-[#060918] border border-white/10 text-sm text-white"
              />
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Day</label>
                <select
                  value={newPostForm.day}
                  onChange={(e) => setNewPostForm({ ...newPostForm, day: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-[#060918] border border-white/10 text-xs text-white"
                >
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Platform
                </label>
                <select
                  value={newPostForm.platform}
                  onChange={(e) => setNewPostForm({ ...newPostForm, platform: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-[#060918] border border-white/10 text-xs text-white"
                >
                  {['Instagram Reels', 'Instagram', 'TikTok', 'LinkedIn', 'YouTube'].map(
                    (p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    )
                  )}
                </select>
              </div>
            </div>
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 hover:opacity-95 transition"
            >
              Add to Calendar
            </button>
          </form>

          <div className="lg:col-span-8 rounded-2xl bg-[#0B1120]/90 border border-white/10 p-5 space-y-3">
            <h2 className="text-base font-extrabold text-white">Planned Content Schedule</h2>
            {calendarEvents.length === 0 ? (
              <p className="text-xs text-slate-400 py-6">No scheduled items yet.</p>
            ) : (
              <div className="space-y-2.5">
                {calendarEvents.map((ev) => (
                  <div
                    key={ev.id}
                    className="p-4 rounded-xl bg-[#060918] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300">
                          {ev.day} • {ev.time}
                        </span>
                        <span className="text-xs text-cyan-300 font-semibold">
                          {ev.platform}
                        </span>
                      </div>
                      <p className="text-sm font-bold text-white mt-1">{ev.title}</p>
                    </div>
                    <span className="text-xs font-semibold text-emerald-400 self-start sm:self-center">
                      {ev.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'saved' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              <button
                type="button"
                onClick={() => setLibraryFilter('all')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap ${
                  libraryFilter === 'all'
                    ? 'bg-purple-600 text-white'
                    : 'bg-[#0B1120] text-slate-300 border border-white/10'
                }`}
              >
                All Saved ({savedItems.length})
              </button>
              {AI_TOOLS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setLibraryFilter(t.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap ${
                    libraryFilter === t.id
                      ? 'bg-purple-600 text-white'
                      : 'bg-[#0B1120] text-slate-300 border border-white/10'
                  }`}
                >
                  {t.shortName}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleExportSavedContent('txt')}
                className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-slate-200 flex items-center gap-1.5 transition"
              >
                <Download className="w-3.5 h-3.5 text-cyan-400" />
                <span>Export TXT</span>
              </button>
              <button
                type="button"
                onClick={() => handleExportSavedContent('csv')}
                className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-slate-200 flex items-center gap-1.5 transition"
              >
                <Download className="w-3.5 h-3.5 text-pink-400" />
                <span>Export CSV</span>
              </button>
            </div>
          </div>

          {filteredLibraryItems.length === 0 ? (
            <div className="rounded-2xl bg-[#0B1120]/90 border border-white/10 p-8 text-center text-xs text-slate-400">
              No saved items in this filter yet. Generate content in AI Studio and click Save.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredLibraryItems.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl bg-[#0B1120]/90 border border-white/10 p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-purple-500/15 text-purple-300">
                          {item.toolName}
                        </span>
                        {item.mediaMeta && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                            {item.mediaMeta.kind === 'video'
                              ? 'Video + Prompt'
                              : 'Image + Prompt'}
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] text-slate-400">{item.createdAt}</span>
                    </div>
                    <h3 className="text-sm font-bold text-white">{item.title}</h3>
                    <pre className="whitespace-pre-wrap font-sans text-xs text-slate-300 leading-relaxed max-h-48 overflow-y-auto">
                      {item.content}
                    </pre>
                  </div>

                  <div className="pt-3 border-t border-white/10 flex justify-end">
                    <button
                      type="button"
                      onClick={() => handleCopyText(item.content, item.id)}
                      className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-semibold text-white flex items-center gap-1.5"
                    >
                      {copiedId === item.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'history' && (
        <div className="space-y-3">
          {historyItems.length === 0 ? (
            <div className="rounded-2xl bg-[#0B1120]/90 border border-white/10 p-8 text-center text-xs text-slate-400">
              No generation history yet.
            </div>
          ) : (
            historyItems.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl bg-[#0B1120]/90 border border-white/10 p-5 space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-bold text-cyan-300">{item.toolName}</span>
                    <span className="text-xs text-slate-500">• {item.platform}</span>
                    {item.mediaMeta && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300">
                        {item.mediaMeta.kind === 'video' ? 'Video Attached' : 'Image Attached'}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-400">{item.createdAt}</span>
                    <button
                      type="button"
                      onClick={() => handleSaveToLibrary(item)}
                      className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-semibold text-slate-200"
                    >
                      {item.saved ? 'Saved' : 'Save'}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCopyText(item.content, item.id)}
                      className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-semibold text-slate-200"
                    >
                      Copy
                    </button>
                  </div>
                </div>
                <h3 className="text-sm font-bold text-white">{item.title}</h3>
                <pre className="whitespace-pre-wrap font-sans text-xs text-slate-300 leading-relaxed">
                  {item.content}
                </pre>
              </div>
            ))
          )}
        </div>
      )}

      {activeTab === 'analytics' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-2xl bg-[#0B1120]/90 border border-white/10 p-5">
              <p className="text-xs font-semibold text-slate-400">Total AI Generations</p>
              <p className="text-3xl font-black text-white mt-1">{historyItems.length}</p>
              <p className="text-xs text-cyan-300 mt-1">Across all 10 specialized tools</p>
            </div>
            <div className="rounded-2xl bg-[#0B1120]/90 border border-white/10 p-5">
              <p className="text-xs font-semibold text-slate-400">Library Save Rate</p>
              <p className="text-3xl font-black text-white mt-1">{analyticsData.saveRate}%</p>
              <p className="text-xs text-purple-300 mt-1">
                {savedItems.length} of {historyItems.length} outputs bookmarked
              </p>
            </div>
            <div className="rounded-2xl bg-[#0B1120]/90 border border-white/10 p-5">
              <p className="text-xs font-semibold text-slate-400">Multimodal Runs</p>
              <p className="text-3xl font-black text-white mt-1">
                {analyticsData.multimodalRuns}
              </p>
              <p className="text-xs text-pink-300 mt-1">Prompts with Image or Video input</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 rounded-2xl bg-[#0B1120]/90 border border-white/10 p-5 sm:p-6 space-y-4">
              <div>
                <h2 className="text-base font-extrabold text-white">Tool Utilization</h2>
                <p className="text-xs text-slate-400">
                  Breakdown of AI generations across your 10 ContentPilot tools
                </p>
              </div>

              <div className="space-y-3">
                {analyticsData.toolCounts.map((item) => {
                  const pct = Math.round((item.count / analyticsData.maxToolCount) * 100);
                  return (
                    <div key={item.id} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-slate-200">{item.fullName}</span>
                        <span className="font-bold text-cyan-300">{item.count} runs</span>
                      </div>
                      <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 transition-all duration-300"
                          style={{ width: `${item.count > 0 ? Math.max(8, pct) : 0}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-[#0B1120]/90 border border-white/10 p-5 sm:p-6 space-y-4 h-fit">
              <div>
                <h2 className="text-base font-extrabold text-white">Platform Focus</h2>
                <p className="text-xs text-slate-400">
                  Where your generated content is targeted
                </p>
              </div>

              {analyticsData.platformBreakdown.length === 0 ? (
                <p className="text-xs text-slate-400 py-6">
                  Generate content in AI Studio to see platform insights here.
                </p>
              ) : (
                <div className="space-y-3">
                  {analyticsData.platformBreakdown.map((p) => (
                    <div
                      key={p.platform}
                      className="p-3 rounded-xl bg-[#060918] border border-white/10 flex items-center justify-between"
                    >
                      <span className="text-xs font-bold text-white">{p.platform}</span>
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300">
                        {p.count} {p.count === 1 ? 'post' : 'posts'}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'billing' && (
        <div className="space-y-6">
          <div className="rounded-2xl bg-[#0B1120]/90 border border-white/10 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                Current Subscription
              </span>
              <h2 className="text-2xl font-black text-white mt-1">
                {subscription.planName} Plan ({subscription.priceLabel}
                {subscription.planId !== 'free' ? '/month' : ''})
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Available Balance:{' '}
                <strong className="text-white">
                  {subscription.unlimited
                    ? 'Unlimited Generations'
                    : `${subscription.creditsRemaining} AI Credits`}
                </strong>
              </p>
            </div>
            {!subscription.unlimited && (
              <button
                type="button"
                onClick={handleClaimBonusCredits}
                className="px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-white/10 hover:bg-white/15 border border-white/15 transition self-start sm:self-auto"
              >
                + Claim 5 Bonus Credits
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            {SUBSCRIPTION_PLANS.map((plan) => {
              const isCurrent = subscription.planId === plan.id;
              return (
                <div
                  key={plan.id}
                  className={`rounded-2xl p-5 border flex flex-col justify-between ${
                    isCurrent
                      ? 'bg-purple-950/40 border-purple-400/60'
                      : 'bg-[#0B1120]/90 border-white/10'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-white">{plan.name}</span>
                      <span className="text-[11px] font-bold text-cyan-300">{plan.badge}</span>
                    </div>
                    <p className="text-2xl font-black text-white mt-2">
                      {plan.priceLabel}
                      <span className="text-xs font-normal text-slate-400">{plan.period}</span>
                    </p>
                    <p className="text-xs text-slate-400 mt-2">{plan.description}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSelectPlan(plan)}
                    className={`mt-5 w-full py-2.5 rounded-xl text-xs font-bold transition ${
                      isCurrent
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                        : 'bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 text-white hover:opacity-95'
                    }`}
                  >
                    {isCurrent ? 'Active Plan' : `Switch to ${plan.name}`}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {activeTab === 'settings' && (
        <div className="max-w-3xl rounded-2xl bg-[#0B1120]/90 border border-white/10 p-6 space-y-5">
          <div>
            <h2 className="text-xl font-extrabold text-white">Profile &amp; Brand Voice</h2>
            <p className="text-xs text-slate-400 mt-1">
              Customize your creator/business identity. Your Brand Niche and Brand Voice are
              automatically injected into every AI Studio generation.
            </p>
          </div>

          <form onSubmit={handleSaveProfileSettings} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Full Name / Brand Name
                </label>
                <input
                  type="text"
                  value={userProfile.fullName}
                  onChange={(e) =>
                    setUserProfile({ ...userProfile, fullName: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#060918] border border-white/10 text-sm text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Social Handle
                </label>
                <input
                  type="text"
                  value={userProfile.handle}
                  onChange={(e) => setUserProfile({ ...userProfile, handle: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#060918] border border-white/10 text-sm text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Primary Brand Niche
                </label>
                <input
                  type="text"
                  value={userProfile.brandNiche}
                  onChange={(e) =>
                    setUserProfile({ ...userProfile, brandNiche: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#060918] border border-white/10 text-sm text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Timezone
                </label>
                <input
                  type="text"
                  value={userProfile.timezone}
                  onChange={(e) =>
                    setUserProfile({ ...userProfile, timezone: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#060918] border border-white/10 text-sm text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Custom Brand Voice Prompt (Applied Automatically in AI Studio)
              </label>
              <textarea
                rows={3}
                value={userProfile.brandVoice || ''}
                onChange={(e) =>
                  setUserProfile({ ...userProfile, brandVoice: e.target.value })
                }
                placeholder="e.g., Friendly, crisp, actionable advice for busy entrepreneurs. Never use robotic clichés."
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#060918] border border-white/10 text-sm text-white placeholder-slate-500"
              />
            </div>

            <div className="pt-2 flex items-center justify-between gap-3">
              <span className="text-[11px] text-slate-400">
                {currentUser
                  ? `Synced to account: ${currentUser.email}`
                  : 'Sign in to persist across sessions'}
              </span>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 hover:opacity-95 transition"
              >
                Save Profile &amp; Brand Voice
              </button>
            </div>
          </form>
        </div>
      )}
    </main>
  </div>
</div>



);

return (

{viewMode === 'website' ? renderWebsite() : renderAppWorkspace()}

  {authModalOpen && (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-3xl bg-[#0B1120] border border-white/15 p-6 space-y-5 shadow-2xl">
        <div className="flex items-center justify-between">
          <BrandLogo size="sm" />
          <button
            type="button"
            onClick={() => setAuthModalOpen(false)}
            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300"
            aria-label="Close Auth Modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex gap-2 p-1 rounded-xl bg-[#060918] border border-white/10 text-xs font-bold">
          <button
            type="button"
            onClick={() => {
              setAuthMode('login');
              setAuthError('');
              setAuthMessage('');
            }}
            className={`flex-1 py-2 rounded-lg transition ${
              authMode === 'login' ? 'bg-purple-600 text-white' : 'text-slate-400'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setAuthMode('register');
              setAuthError('');
              setAuthMessage('');
            }}
            className={`flex-1 py-2 rounded-lg transition ${
              authMode === 'register' ? 'bg-purple-600 text-white' : 'text-slate-400'
            }`}
          >
            Create Account
          </button>
        </div>

        <form onSubmit={handleAuthSubmit} className="space-y-3.5">
          {authMode === 'register' && (
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Full Name
              </label>
              <input
                type="text"
                value={authForm.name}
                onChange={(e) => setAuthForm({ ...authForm, name: e.target.value })}
                placeholder="Your name"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#060918] border border-white/10 text-sm text-white"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Email</label>
            <input
              type="email"
              value={authForm.email}
              onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
              placeholder="you@example.com"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#060918] border border-white/10 text-sm text-white"
            />
          </div>

          {authMode !== 'forgot' && (
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Password
              </label>
              <input
                type="password"
                value={authForm.password}
                onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
                placeholder="At least 6 characters"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#060918] border border-white/10 text-sm text-white"
              />
            </div>
          )}

          {authError && (
            <p className="text-xs text-rose-400 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" /> {authError}
            </p>
          )}
          {authMessage && (
            <p className="text-xs text-emerald-400 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" /> {authMessage}
            </p>
          )}

          <button
            type="submit"
            className="w-full py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 hover:opacity-95 transition"
          >
            {authMode === 'register'
              ? 'Create Account (15 Free Credits)'
              : authMode === 'forgot'
              ? 'Recover Password'
              : 'Sign In'}
          </button>
        </form>

        <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs">
          <button
            type="button"
            onClick={() => {
              setAuthMode(authMode === 'forgot' ? 'login' : 'forgot');
              setAuthError('');
              setAuthMessage('');
            }}
            className="text-slate-400 hover:text-white"
          >
            {authMode === 'forgot' ? 'Back to Sign In' : 'Forgot password?'}
          </button>

          <button
            type="button"
            onClick={handleDemoProLogin}
            className="font-bold text-cyan-400 hover:text-cyan-300"
          >
            1-Click Demo Pro →
          </button>
        </div>
      </div>
    </div>
  )}

  {upgradeModalOpen && (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-2xl rounded-3xl bg-[#0B1120] border border-white/15 p-6 space-y-5 shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-extrabold text-white">Choose a Plan</h2>
            <p className="text-xs text-slate-400">
              Switch plans or add credits to keep generating content.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setUpgradeModalOpen(false)}
            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300"
            aria-label="Close Plans Modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {SUBSCRIPTION_PLANS.map((plan) => (
            <div
              key={plan.id}
              className="p-4 rounded-2xl bg-[#060918] border border-white/10 flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-white">{plan.name}</span>
                  <span className="text-sm font-black text-cyan-300">
                    {plan.priceLabel}
                    <span className="text-[11px] font-normal text-slate-400">{plan.period}</span>
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-1">{plan.description}</p>
              </div>
              <button
                type="button"
                onClick={() => handleSelectPlan(plan)}
                className="w-full py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 hover:opacity-95 transition"
              >
                Select {plan.name}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )}

  {toastMessage && (
    <div className="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-xl bg-[#0F172A] border border-cyan-500/40 text-xs font-semibold text-white shadow-2xl flex items-center gap-2">
      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
      <span>{toastMessage}</span>
    </div>
  )}
</div>



);
}
