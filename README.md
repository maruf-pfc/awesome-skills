# awesome-skills

A curated, deeply researched, category-organized collection of **108 best-of-the-best AI agent skills** (`SKILL.md` packages) for **Claude Code, Codex, Antigravity, Cursor**, and any agent supporting the open `SKILL.md` standard.

> **Interactive Skill Picker Website:** Open [`index.html`](./index.html) locally or enable GitHub Pages on `main` (root) to launch the interactive Decision Picker, comparison table, search filters, copyable install commands, starter prompts, and live `SKILL.md` previewer.

## Sources Merged

- [GetKeyframes — Claude Video Editing Skill Guide](https://getkeyframes.com/blogs/guides/claude-video-editing-skill)
- [Higgsfield — 5 Claude Video Editing Skills: Links, Setup & Prompts](http://higgsfield.ai/@davidho/blogs/5-claude-video-editing-skills-links-setup-prompts)
- [Charlie Hills — Claude Skills Library](https://charliehills.ai/skills)
- [Skills Dojo — Agent Skills Directory](https://skillsdojo.com/skills)
- Standout GitHub community skills (`ponytail`, `caveman`, `unslop`, `impeccable`, `hallmark`, `stop-slop`, `karpathy-guidelines`, `archify`, `graphify`, `last30days`, `karpathy-llm-wiki`, `autoresearch`, `unslop-dashboard`)
- Pre-installed local Neon Lakebase backend skills (`neondatabase/agent-skills`)

## Quick Install

### Windows (PowerShell)
```powershell
# Install a single skill
.\scripts\install.ps1 -Skill ffmpeg-skill

# Install an entire category across Antigravity, Claude Code & Codex
.\scripts\install.ps1 -Category 01-video-editing

# Prerequisites for local video editing
winget install Gyan.FFmpeg astral-sh.uv
```

### macOS / Linux
```bash
./scripts/install.sh --skill ffmpeg-skill
./scripts/install.sh --category 01-video-editing
```

## Categories Overview

| Category | Skills | Focus |
| :--- | :---: | :--- |
| [Video Editing & Cutting](#01-video-editing) | 17 | Raw footage cutting, talking-head reels, multi-take interviews, screen recordings, podcasts, Shorts/Reels, and FFmpeg workflows. |
| [Animation & Motion Graphics](#02-animation-motion) | 10 | HTML-to-video, Remotion, Manim math videos, 3D cartoon & anime shorts, kinetic typography, and explainers. |
| [Image, Visual Design & UI](#03-image-design-ui) | 14 | Frontend aesthetics, visual design, brand marks, banners, algorithmic art, diagrams, and Blender art direction. |
| [Writing, Editing & Copy](#04-writing-copy) | 7 | De-AI humanizing, conversion copywriting, long-form articles, brand discovery, viral hooks, and repurposing. |
| [Marketing, SEO & Ads](#05-marketing-seo) | 9 | Technical/content/GEO SEO audits, launch plans, campaigns, ad creative, and lifecycle email sequences. |
| [Social Media & YouTube](#06-social-media-youtube) | 5 | LinkedIn content, Instagram & cuboid carousels, YouTube competitive analysis, and platform automation. |
| [Sales, Support & PR](#07-sales-support-pr) | 3 | Cold email outreach, tough customer support replies, and PR newsworthiness scoring. |
| [Coding & Engineering](#08-coding-engineering) | 8 | Systematic debugging, bug diagnosis, accessibility, UI motion engineering, code audits, and agent handoffs. |
| [Documents, Slides & Data](#09-documents-data) | 8 | Executive decks, slideshows, designed PDFs/reports, Excel audits, data cleaning, KPI dashboards, and Obsidian. |
| [Research & Learning](#10-research-learning) | 6 | Multi-source deep research, academic literature reviews, Socratic tutoring, and video understanding. |
| [Business, Legal & Ops](#11-business-legal-ops) | 5 | Contract review, SOP writing, meeting minutes, hiring scorecards, and project budget planning. |
| [Agent Meta & Security](#12-meta-security) | 9 | Skill creation, NVIDIA skill safety inspection, brainstorming, plan grilling, token compression, and critique. |
| [Cloud, Backend & Database](#13-cloud-database) | 7 | Neon Lakebase Postgres, Auth, Object Storage, Functions, Realtime live queries, and AI Gateway. |

## Full Skill Index

<a id="01-video-editing"></a>
### Video Editing & Cutting (`categories/01-video-editing/`)

Raw footage cutting, talking-head reels, multi-take interviews, screen recordings, podcasts, Shorts/Reels, and FFmpeg workflows.

| Skill | Best For | API Key | License | Source |
| :--- | :--- | :--- | :--- | :--- |
| [`ffmpeg-skill`](./categories/01-video-editing/ffmpeg-skill/SKILL.md) | Private local edits: cut pauses, vertical 9:16 face crop, captions, noise removal & loudness with self-checks. | No | MIT | [Upstream](https://github.com/kajisho5/ffmpeg-skill) |
| [`video-use`](./categories/01-video-editing/video-use/SKILL.md) | Editing interviews, multi-take shoots, launch videos, grading, and speaker-aware cuts by conversation. | Yes (ElevenLabs) | MIT | [Upstream](https://github.com/browser-use/video-use) |
| [`edit-video`](./categories/01-video-editing/edit-video/SKILL.md) | Screen recordings and tutorials with optional facecam bubble/panel, synced by audio, plus transitions and SRT. | Optional (offline default) | MIT | [Upstream](https://github.com/coleam00/skills/tree/main/.claude/skills/edit-video) |
| [`claude-shorts`](./categories/01-video-editing/claude-shorts/SKILL.md) | Turning long podcasts, webinars, or streams into 8–12 scored viral vertical Shorts with Remotion animated captions. | No | MIT | [Upstream](https://github.com/AgriciDaniel/claude-shorts) |
| [`ghost-editor`](./categories/01-video-editing/ghost-editor/SKILL.md) | Polishing talking-head phone takes into finished vertical reels in 21 named styles with face-aware captions & SFX. | Optional (Gemini for ref analysis) | MIT | [Upstream](https://github.com/kurbaitaev/ghost-editor) |
| [`contentskills-make-video`](./categories/01-video-editing/contentskills-make-video/SKILL.md) | Storyboard-approved short vertical talking-head videos with interactive scene cards before final rendering. | Optional | MIT | [Upstream](https://github.com/blotato/contentskills) |
| [`contentskills-edit-first-draft`](./categories/01-video-editing/contentskills-edit-first-draft/SKILL.md) | First-draft cleanup: cuts mistakes, false starts, repeated words, fillers, coughs, breaths, and pauses. | No | MIT | [Upstream](https://github.com/blotato/contentskills) |
| [`contentskills-apply-graphics`](./categories/01-video-editing/contentskills-apply-graphics/SKILL.md) | Adding planned visual overlays, real clips, and framework callouts to a locked long-form video cut. | Optional | MIT | [Upstream](https://github.com/blotato/contentskills) |
| [`contentskills-sound-design`](./categories/01-video-editing/contentskills-sound-design/SKILL.md) | Level-shaped music beds, section-based story arc tracks, and layered SFX cues on locked edits. | Optional (music library) | MIT | [Upstream](https://github.com/blotato/contentskills) |
| [`video-studio-clip-miner-pro`](./categories/01-video-editing/video-studio-clip-miner-pro/SKILL.md) | Mining 5–15 strongest standalone viral clips from podcasts, interviews, webinars, or talks. | No | MIT | [Upstream](https://github.com/Viprasol-Tech/claude-video-editing-skills) |
| [`video-studio-finishing-pro`](./categories/01-video-editing/video-studio-finishing-pro/SKILL.md) | Finishing department pass: color correction, shot matching, audio loudness polish, and export QC. | No | MIT | [Upstream](https://github.com/Viprasol-Tech/claude-video-editing-skills) |
| [`video-studio-faceless-explainer`](./categories/01-video-editing/video-studio-faceless-explainer/SKILL.md) | Turning a script or recorded VO into a complete faceless explainer using offline TTS (Kokoro / Windows). | No | MIT | [Upstream](https://github.com/Viprasol-Tech/claude-video-editing-skills) |
| [`open-montage`](./categories/01-video-editing/open-montage/SKILL.md) | Analyzing a reference Reel/Short's pacing and structure to plan & produce original videos end-to-end. | Depends on connected tools | AGPL-3.0 | [Upstream](https://github.com/calesthio/OpenMontage) |
| [`ecc-video-editing`](./categories/01-video-editing/ecc-video-editing/SKILL.md) | Step-by-step workflow to cut, structure, and finish real footage cleanly. | No | MIT | [Upstream](https://github.com/affaan-m/ECC/tree/88e768f5966094ce7ee163d205ce61c0a566ae31/plugins/devin/skills/video-editing) |
| [`video-editing-skill`](./categories/01-video-editing/video-editing-skill/SKILL.md) | Edits talking-head YouTube videos, course lessons, demos, or vlogs with word-timestamped transcripts. | Optional (Groq/OpenAI) | MIT | [Upstream](https://github.com/social-media-skills/video-editing-skill/tree/main/skills/video-editing-skill) |
| [`podcast-edit`](./categories/01-video-editing/podcast-edit/SKILL.md) | Trims pre/post-show chat, removes fillers & silences, enhances audio, and cuts matching video podcasts. | No | MIT | [Upstream](https://github.com/OpenClaudia/openclaudia-skills/tree/main/skills/podcast-edit) |
| [`video-clip-pipeline`](./categories/01-video-editing/video-clip-pipeline/SKILL.md) | Extract, score, and batch-package short viral clips from long-form video recordings. | Optional | MIT | [Upstream](https://github.com/ericosiu/ai-marketing-skills/tree/main/video-clip-pipeline) |

<a id="02-animation-motion"></a>
### Animation & Motion Graphics (`categories/02-animation-motion/`)

HTML-to-video, Remotion, Manim math videos, 3D cartoon & anime shorts, kinetic typography, and explainers.

| Skill | Best For | API Key | License | Source |
| :--- | :--- | :--- | :--- | :--- |
| [`higgsfield-editorial-motion-graphics`](./categories/02-animation-motion/higgsfield-editorial-motion-graphics/SKILL.md) | Prompt-to-video editorial motion graphics explainers with voiceover & subtitles via Higgsfield MCP connector. | Yes (Higgsfield account) | Proprietary (Hosted MCP) | [Upstream](https://higgsfield.ai/skills/editorial-motion-graphics) |
| [`manim-video`](./categories/02-animation-motion/manim-video/SKILL.md) | 3Blue1Brown-style mathematical, scientific, and algorithm explainer animations using Manim CE. | No | MIT | [Upstream](https://github.com/browser-use/video-use/tree/main/skills/manim-video) |
| [`hyperframes`](./categories/02-animation-motion/hyperframes/SKILL.md) | Render HTML/CSS/JS directly into crisp MP4 launch films, explainers, charts, vertical clips, and captions. | No | MIT | [Upstream](https://github.com/heygen-com/hyperframes/tree/main/skills/hyperframes) |
| [`remotion-to-hyperframes`](./categories/02-animation-motion/remotion-to-hyperframes/SKILL.md) | Migrate Remotion, Motion Canvas, Lottie, Three.js, or p5.js videos into HyperFrames with frame-by-frame checks. | No | MIT | [Upstream](https://github.com/heygen-com/hyperframes/tree/main/skills/remotion-to-hyperframes) |
| [`remotion-best-practices`](./categories/02-animation-motion/remotion-best-practices/SKILL.md) | Official router & best-practice guide for programmatic React video creation with Remotion. | No | MIT | [Upstream](https://github.com/remotion-dev/skills/tree/main/skills/remotion-best-practices) |
| [`huashu-motion`](./categories/02-animation-motion/huashu-motion/SKILL.md) | Generate motion graphics you can refine accurately by pointing directly at specific frames. | Optional | MIT | [Upstream](https://github.com/alchaincyf/huashu-motion/tree/eae3d7ff7195b03eba2c386e9c5f163696abc28e/skills/huashu-motion) |
| [`explainer-video`](./categories/02-animation-motion/explainer-video/SKILL.md) | Create polished explainer videos modeled on top educational YouTube channels. | Optional | MIT | [Upstream](https://github.com/doorlessai/explainer-video/tree/204b6bec0b8b6e8050a1fccdfd36e2de9a115537/skills/explainer-video) |
| [`cartoon-3d-short`](./categories/02-animation-motion/cartoon-3d-short/SKILL.md) | Make 55–70s vertical shorts mixing flat 2D ink-outlined characters inside colorful 3D painted worlds. | Optional | MIT | [Upstream](https://github.com/mromidev/claude-animated-shorts) |
| [`anime-series-maker`](./categories/02-animation-motion/anime-series-maker/SKILL.md) | Turn 2–3 character sheets and a story line into a consistent 15–90s 2D anime episode with dialogue. | Yes | MIT | [Upstream](https://github.com/Mayzmei/anime-series-maker/tree/main/skills/anime-series-maker) |
| [`chat-launch-film`](./categories/02-animation-motion/chat-launch-film/SKILL.md) | Produce product launch films styled around crisp animated chat/UI storytelling. | No | MIT | [Upstream](https://github.com/SingleGrain-Team/video-skills/tree/main/skills/chat-launch-film) |

<a id="03-image-design-ui"></a>
### Image, Visual Design & UI (`categories/03-image-design-ui/`)

Frontend aesthetics, visual design, brand marks, banners, algorithmic art, diagrams, and Blender art direction.

| Skill | Best For | API Key | License | Source |
| :--- | :--- | :--- | :--- | :--- |
| [`frontend-design`](./categories/03-image-design-ui/frontend-design/SKILL.md) | Official Anthropic skill for distinctive, subject-tailored web UIs instead of generic AI templates. | No | Apache-2.0 | [Upstream](https://github.com/anthropics/skills/tree/719bc4d770751e89b8937629f83a2f87bcdef070/skills/frontend-design) |
| [`design-taste-frontend`](./categories/03-image-design-ui/design-taste-frontend/SKILL.md) | High-taste art direction and layout discipline for sharp, modern frontend interfaces. | No | MIT | [Upstream](https://github.com/Leonxlnx/taste-skill/tree/main/skills/taste-skill) |
| [`visual-design`](./categories/03-image-design-ui/visual-design/SKILL.md) | Original posters, covers, and social graphics with strong composition, hierarchy, and color theory. | No | MIT | [Upstream](https://github.com/nimadorostkar/Claude-Skills-collection/tree/main/skills/design/visual-design) |
| [`banner-design`](./categories/03-image-design-ui/banner-design/SKILL.md) | Design clean banners, hero graphics, and promo visuals across social and web sizes. | No | MIT | [Upstream](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/tree/6ee57c6a2942d0ab868b022229f5a20c306e9f9a/cli/assets/skills/banner-design) |
| [`taste-brand-mark`](./categories/03-image-design-ui/taste-brand-mark/SKILL.md) | Craft memorable minimalist SVG logos and geometric brand marks with strong taste. | No | MIT | [Upstream](https://github.com/Leonxlnx/taste-skill/tree/033b4aa63209158a6a8dd90c8a20bc2e782efbca/skills/taste-skill/subskills/brand-mark) |
| [`diagram-maker`](./categories/03-image-design-ui/diagram-maker/SKILL.md) | Draw clean architecture, flowchart, process, and concept diagrams effortlessly. | No | MIT | [Upstream](https://github.com/openclaw/openclaw/tree/0cafb70cd4504ed44b72feb1b3979053b96c0353/skills/diagram-maker) |
| [`algorithmic-art`](./categories/03-image-design-ui/algorithmic-art/SKILL.md) | Generative & mathematical visual art via p5.js/canvas with reproducible seeded beauty. | No | Apache-2.0 | [Upstream](https://github.com/anthropics/skills/tree/719bc4d770751e89b8937629f83a2f87bcdef070/skills/algorithmic-art) |
| [`blender-realistic-style`](./categories/03-image-design-ui/blender-realistic-style/SKILL.md) | Photorealistic AAA art direction in Blender: PBR accuracy, photogrammetry cleanup, real-world scale. | No | MIT | [Upstream](https://github.com/arjun988/blender-skills/tree/main/.cursor/skills/realistic-style) |
| [`blender-horror-style`](./categories/03-image-design-ui/blender-horror-style/SKILL.md) | Psychological horror art direction for Blender environments and analog tension lighting. | No | MIT | [Upstream](https://github.com/arjun988/blender-skills/tree/main/.cursor/skills/horror-style) |
| [`papermorph`](./categories/03-image-design-ui/papermorph/SKILL.md) | Visual document/paper transformation and editorial layout aesthetics. | No | MIT | [Upstream](https://github.com/DozenTwelve/Papermorph/tree/main/.claude/skills/papermorph) |
| [`unslop`](./categories/03-image-design-ui/unslop/SKILL.md) | Turns AI-looking UI into a deliberate, designed interface across 9 passes: spacing, color, icons, copy, type, layout, details, visuals, and motion. | No | CC-BY-4.0 | [Upstream](https://github.com/heydamir/unslop) |
| [`impeccable`](./categories/03-image-design-ui/impeccable/SKILL.md) | Design vocabulary for coding agents: steer with polish, bolder, quieter, distill, and audit with critique. | No | Apache-2.0 | [Upstream](https://github.com/pbakaus/impeccable/blob/main/.agents/skills/impeccable/SKILL.md) |
| [`hallmark`](./categories/03-image-design-ui/hallmark/SKILL.md) | Anti-AI-slop design discipline for Claude Code, Cursor, and Codex to break out of generic templates. | No | MIT | [Upstream](https://github.com/Nutlope/hallmark/blob/main/skills/hallmark/SKILL.md) |
| [`unslop-dashboard`](./categories/03-image-design-ui/unslop-dashboard/SKILL.md) | Turns vibecoded dashboards into calm, legible, deliberately designed analytics interfaces. | No | MIT | [Upstream](https://github.com/yasirnoori/unslop-dashboard/blob/main/unslop-dashboard/SKILL.md) |

<a id="04-writing-copy"></a>
### Writing, Editing & Copy (`categories/04-writing-copy/`)

De-AI humanizing, conversion copywriting, long-form articles, brand discovery, viral hooks, and repurposing.

| Skill | Best For | API Key | License | Source |
| :--- | :--- | :--- | :--- | :--- |
| [`contentskills-viral-hooks`](./categories/04-writing-copy/contentskills-viral-hooks/SKILL.md) | 100 proven viral hook frameworks across 13 categories (Receipts, Contrarian, Curiosity Gap, Negative Frame). | No | MIT | [Upstream](https://github.com/blotato/contentskills/tree/main/skills/viral-hooks) |
| [`humanizer`](./categories/04-writing-copy/humanizer/SKILL.md) | Strips AI writing tells (forced triads, staged openers, dash overload) without losing your meaning. | No | MIT | [Upstream](https://github.com/blader/humanizer/tree/4440bf266fc1958ed52729e830c0c9139f6dbfc3) |
| [`copywriting`](./categories/04-writing-copy/copywriting/SKILL.md) | High-converting landing page, headline, CTA, and product copywriting framework. | No | MIT | [Upstream](https://github.com/OpenClaudia/openclaudia-skills/tree/main/skills/copywriting) |
| [`article-writing`](./categories/04-writing-copy/article-writing/SKILL.md) | Structured research-backed article & blog post writing with clear flow and voice. | No | MIT | [Upstream](https://github.com/affaan-m/ECC/tree/88e768f5966094ce7ee163d205ce61c0a566ae31/plugins/devin/skills/article-writing) |
| [`brand-discovery`](./categories/04-writing-copy/brand-discovery/SKILL.md) | Extract positioning, voice, audience truths, and messaging pillars for any brand. | No | MIT | [Upstream](https://github.com/affaan-m/ECC/tree/88e768f5966094ce7ee163d205ce61c0a566ae31/plugins/devin/skills/brand-discovery) |
| [`first-reader`](./categories/04-writing-copy/first-reader/SKILL.md) | Honest developmental reader critique identifying confusion, drag, and weak hooks in drafts. | No | MIT | [Upstream](https://github.com/Shubhamsaboo/awesome-llm-apps/tree/920ea3bbd91ae1ca4536aad2553bad95d513925d/agent_skills/first-reader) |
| [`stop-slop`](./categories/04-writing-copy/stop-slop/SKILL.md) | Heuristic engine removing AI prose tells, filler adverbs, staged binary contrasts, and flat cadence. | No | MIT | [Upstream](https://github.com/hardikpandya/stop-slop/blob/main/SKILL.md) |

<a id="05-marketing-seo"></a>
### Marketing, SEO & Ads (`categories/05-marketing-seo/`)

Technical/content/GEO SEO audits, launch plans, campaigns, ad creative, and lifecycle email sequences.

| Skill | Best For | API Key | License | Source |
| :--- | :--- | :--- | :--- | :--- |
| [`seo-audit`](./categories/05-marketing-seo/seo-audit/SKILL.md) | Diagnose why pages don't rank or why organic traffic dropped with prioritized fixes. | No | MIT | [Upstream](https://github.com/coreyhaines31/marketingskills/tree/52e78c716af775e50b80f72025413872aa0b09b5/skills/seo-audit) |
| [`seo-technical`](./categories/05-marketing-seo/seo-technical/SKILL.md) | Deep audit across crawlability, indexability, Core Web Vitals, schema, rendering, and IndexNow. | No | MIT | [Upstream](https://github.com/AgriciDaniel/claude-seo/tree/main/skills/seo-technical) |
| [`seo-content`](./categories/05-marketing-seo/seo-content/SKILL.md) | Plan and optimize search-intent content, clusters, headings, E-E-A-T, and on-page depth. | No | MIT | [Upstream](https://github.com/AgriciDaniel/claude-seo/tree/main/skills/seo-content) |
| [`seo-geo`](./categories/05-marketing-seo/seo-geo/SKILL.md) | Generative Engine Optimization so your content gets cited by ChatGPT, Perplexity, and AI Overviews. | No | MIT | [Upstream](https://github.com/AgriciDaniel/claude-seo/tree/main/skills/seo-geo) |
| [`marketing-plan`](./categories/05-marketing-seo/marketing-plan/SKILL.md) | Builds a realistic 12-month marketing plan tailored to your team size, channels, and budget. | No | MIT | [Upstream](https://github.com/coreyhaines31/marketingskills/tree/52e78c716af775e50b80f72025413872aa0b09b5/skills/marketing-plan) |
| [`marketing-campaign`](./categories/05-marketing-seo/marketing-campaign/SKILL.md) | Turns one product brief into a multi-channel launch campaign with messaging and timeline. | No | MIT | [Upstream](https://github.com/affaan-m/ECC/tree/88e768f5966094ce7ee163d205ce61c0a566ae31/skills/marketing-campaign) |
| [`launch`](./categories/05-marketing-seo/launch/SKILL.md) | Five-stage launch playbook from beta cohort to launch day amplification. | No | MIT | [Upstream](https://github.com/coreyhaines31/marketingskills/tree/52e78c716af775e50b80f72025413872aa0b09b5/skills/launch) |
| [`ad-creative`](./categories/05-marketing-seo/ad-creative/SKILL.md) | Writes and tests ad headlines, hooks, and copy angles for Google, Meta, LinkedIn, and TikTok. | No | MIT | [Upstream](https://github.com/coreyhaines31/marketingskills/tree/52e78c716af775e50b80f72025413872aa0b09b5/skills/ad-creative) |
| [`emails`](./categories/05-marketing-seo/emails/SKILL.md) | Plans and writes welcome, onboarding, nurture, follow-up, and win-back email sequences. | No | MIT | [Upstream](https://github.com/coreyhaines31/marketingskills/tree/52e78c716af775e50b80f72025413872aa0b09b5/skills/emails) |

<a id="06-social-media-youtube"></a>
### Social Media & YouTube (`categories/06-social-media-youtube/`)

LinkedIn content, Instagram & cuboid carousels, YouTube competitive analysis, and platform automation.

| Skill | Best For | API Key | License | Source |
| :--- | :--- | :--- | :--- | :--- |
| [`contentskills-repurpose`](./categories/06-social-media-youtube/contentskills-repurpose/SKILL.md) | Turns one blog post, newsletter, or YouTube transcript into 3 LinkedIn posts, 5 X threads, and 2 short video scripts. | No | MIT | [Upstream](https://github.com/blotato/contentskills/tree/main/skills/repurpose) |
| [`linkedin-content`](./categories/06-social-media-youtube/linkedin-content/SKILL.md) | Writes, edits, and critiques engaging LinkedIn posts built for reach and authority. | No | MIT | [Upstream](https://github.com/alirezarezvani/claude-skills/tree/7c0ac67af0f9f4043685519f9913c84b31fc658e/marketing/linkedin/skills/linkedin-content) |
| [`ig-carousel`](./categories/06-social-media-youtube/ig-carousel/SKILL.md) | Scripts and structures swipe-worthy Instagram carousels slide by slide. | No | MIT | [Upstream](https://github.com/Jakeschincariol/instagram-agent-skill/tree/d03c56bb598be770c60b201f94237e5d1a4268a6/skills/ig-carousel) |
| [`cuboid-carousel`](./categories/06-social-media-youtube/cuboid-carousel/SKILL.md) | Interactive 3D rotating cuboid carousel block for HyperFrames social videos. | No | MIT | [Upstream](https://github.com/heygen-com/hyperframes/tree/e68763828aa7d7dfb61085fba90cb3f6c4a4d063/registry/blocks/cuboid-carousel) |
| [`yt-competitive-analysis`](./categories/06-social-media-youtube/yt-competitive-analysis/SKILL.md) | Benchmark competitor YouTube channels, outlier videos, thumbnails, hooks, and topic gaps. | Optional | MIT | [Upstream](https://github.com/ericosiu/ai-marketing-skills/tree/main/yt-competitive-analysis) |

<a id="07-sales-support-pr"></a>
### Sales, Support & PR (`categories/07-sales-support-pr/`)

Cold email outreach, tough customer support replies, and PR newsworthiness scoring.

| Skill | Best For | API Key | License | Source |
| :--- | :--- | :--- | :--- | :--- |
| [`cold-email`](./categories/07-sales-support-pr/cold-email/SKILL.md) | Outbound cold emails and follow-ups that read like a thoughtful human, not spam. | No | MIT | [Upstream](https://github.com/coreyhaines31/marketingskills/tree/47035bbd89c1b472dc54c011189d234d68e9c234/skills/cold-email) |
| [`draft-response`](./categories/07-sales-support-pr/draft-response/SKILL.md) | Calm, empathetic replies to escalated or delicate customer support tickets. | No | Apache-2.0 | [Upstream](https://github.com/anthropics/knowledge-work-plugins/tree/cda82fc853026cda5cfac488ea6d931cf5c89859/customer-support/skills/draft-response) |
| [`newsworthiness-check`](./categories/07-sales-support-pr/newsworthiness-check/SKILL.md) | Scores whether an announcement or story angle will actually earn journalist coverage. | No | MIT | [Upstream](https://github.com/elvisun/newsjack/tree/48e6e82083657ef140d86a1e276e58d541c42bfe/plugins/newsjack/skills/newsworthiness-check) |

<a id="08-coding-engineering"></a>
### Coding & Engineering (`categories/08-coding-engineering/`)

Systematic debugging, bug diagnosis, accessibility, UI motion engineering, code audits, and agent handoffs.

| Skill | Best For | API Key | License | Source |
| :--- | :--- | :--- | :--- | :--- |
| [`emil-design-eng`](./categories/08-coding-engineering/emil-design-eng/SKILL.md) | Tasteful UI motion physics, easing, durations, exit transitions, and invisible interaction polish. | No | MIT | [Upstream](https://github.com/emilkowalski/skills/tree/main/skills/emil-design-eng) |
| [`accessibility-engineering`](./categories/08-coding-engineering/accessibility-engineering/SKILL.md) | WCAG compliance, keyboard navigation, ARIA semantics, contrast, and screen-reader testing. | No | MIT | [Upstream](https://github.com/addyosmani/agent-skills/tree/abeb209c43eb9fff62ab078d48c16d8d11d6257c/skills/accessibility-engineering) |
| [`systematic-debugging`](./categories/08-coding-engineering/systematic-debugging/SKILL.md) | Disciplined root-cause investigation before writing fixes — stops guess-and-check loops. | No | MIT | [Upstream](https://github.com/obra/superpowers/tree/522986dabe61efd8bee711a6ffe30df679cf6195/skills/systematic-debugging) |
| [`diagnosing-bugs`](./categories/08-coding-engineering/diagnosing-bugs/SKILL.md) | Structured bug reproduction, hypothesis narrowing, and targeted diagnostic instrumentation. | No | MIT | [Upstream](https://github.com/mattpocock/skills/tree/688f28b1fffc493a91d0d92f4a41ec1a8a853194/skills/engineering/diagnosing-bugs) |
| [`claude-handoff`](./categories/08-coding-engineering/claude-handoff/SKILL.md) | Write lossless context handoffs so fresh agent sessions resume complex work seamlessly. | No | MIT | [Upstream](https://github.com/mattpocock/skills/tree/688f28b1fffc493a91d0d92f4a41ec1a8a853194/skills/in-progress/claude-handoff) |
| [`karpathy-guidelines`](./categories/08-coding-engineering/karpathy-guidelines/SKILL.md) | Derived from Andrej Karpathy's observations: think before coding, simplicity first, surgical edits, and goal-driven checks. | No | No license stated (attribution) | [Upstream](https://github.com/multica-ai/andrej-karpathy-skills/blob/main/skills/karpathy-guidelines/SKILL.md) |
| [`archify`](./categories/08-coding-engineering/archify/SKILL.md) | Turns any idea, plan, or codebase into an interactive diagram or one-page visual explainer (10 diagram types). | No | Apache-2.0 | [Upstream](https://github.com/tt-a1i/archify/blob/main/archify/SKILL.md) |
| [`graphify`](./categories/08-coding-engineering/graphify/SKILL.md) | Turns any codebase, docs, SQL schemas, configs, and PDFs into a queryable knowledge graph. | No | Apache-2.0 | [Upstream](https://github.com/Graphify-Labs/graphify/blob/v8/skills/graphify/SKILL.md) |

<a id="09-documents-data"></a>
### Documents, Slides & Data (`categories/09-documents-data/`)

Executive decks, slideshows, designed PDFs/reports, Excel audits, data cleaning, KPI dashboards, and Obsidian.

| Skill | Best For | API Key | License | Source |
| :--- | :--- | :--- | :--- | :--- |
| [`executive-deck`](./categories/09-documents-data/executive-deck/SKILL.md) | Action-titled slide decks where reading the slide headlines alone tells the complete story. | No | MIT | [Upstream](https://github.com/genspark-ai/genoffice/tree/2fe04a9e3ec7568f3bf1e4a31a35702b47e47e02/skills/recommended/executive-deck) |
| [`hyperframes-slideshow`](./categories/09-documents-data/hyperframes-slideshow/SKILL.md) | Smooth HTML/video slideshow presentations built for screen sharing or export. | No | MIT | [Upstream](https://github.com/heygen-com/hyperframes/tree/main/skills/slideshow) |
| [`kami`](./categories/09-documents-data/kami/SKILL.md) | Typography-first layout for CVs, letters, reports, and one-pagers that look professionally designed. | No | MIT | [Upstream](https://github.com/tw93/Kami/tree/6cafcbccc200dc0bed295219915a3c8034150501/plugins/kami/skills/kami) |
| [`nano-pdf`](./categories/09-documents-data/nano-pdf/SKILL.md) | Fast, clean PDF editing, generation, extraction, and manipulation workflows. | No | MIT | [Upstream](https://github.com/openclaw/openclaw/tree/0cafb70cd4504ed44b72feb1b3979053b96c0353/skills/nano-pdf) |
| [`audit-xls`](./categories/09-documents-data/audit-xls/SKILL.md) | Audits Excel spreadsheets for broken formulas, hard-coded errors, circular refs, and anomalies. | No | Apache-2.0 | [Upstream](https://github.com/anthropics/financial-services/tree/18162e3e891fc005e5e44523e392e73a1a202da8/plugins/agent-plugins/earnings-reviewer/skills/audit-xls) |
| [`data-cleaning`](./categories/09-documents-data/data-cleaning/SKILL.md) | Cleans messy CSV/Excel tables while logging every single transformation for reproducibility. | No | MIT | [Upstream](https://github.com/genspark-ai/genoffice/tree/2fe04a9e3ec7568f3bf1e4a31a35702b47e47e02/skills/recommended/data-cleaning) |
| [`kpi-dashboard`](./categories/09-documents-data/kpi-dashboard/SKILL.md) | Builds structured executive KPI dashboards with trends, variances, and clean visual hierarchy. | No | MIT | [Upstream](https://github.com/genspark-ai/genoffice/tree/main/skills/recommended/kpi-dashboard) |
| [`obsidian-markdown`](./categories/09-documents-data/obsidian-markdown/SKILL.md) | Author valid Obsidian Flavored Markdown with wikilinks, embeds, callouts, and YAML properties. | No | MIT | [Upstream](https://github.com/kepano/obsidian-skills/tree/main/plugins/obsidian/skills/obsidian-markdown) |

<a id="10-research-learning"></a>
### Research & Learning (`categories/10-research-learning/`)

Multi-source deep research, academic literature reviews, Socratic tutoring, and video understanding.

| Skill | Best For | API Key | License | Source |
| :--- | :--- | :--- | :--- | :--- |
| [`deep-research`](./categories/10-research-learning/deep-research/SKILL.md) | Multi-source, structured deep research synthesis instead of shallow single-search summaries. | Optional | MIT | [Upstream](https://github.com/bytedance/deer-flow/tree/399b0f1881f0317c8a08b7831021b670cdf57bc7/skills/public/deep-research) |
| [`literature-review`](./categories/10-research-learning/literature-review/SKILL.md) | Systematic academic literature reviews with documented search methodology and citations. | No | MIT | [Upstream](https://github.com/K-Dense-AI/scientific-agent-skills/tree/e4e38c16181e688f379e7fbe287a9fae882b447d/skills/literature-review) |
| [`socratic-tutor`](./categories/10-research-learning/socratic-tutor/SKILL.md) | Teaches concepts through probing questions, withholding answers until you reason it out. | No | MIT | [Upstream](https://github.com/HKUDS/DeepTutor/tree/37d9d984683e014a17c01751baf391dbe2933eec/eduhub/skills/registry.official.deeptutor/socratic-tutor) |
| [`video-analysis`](./categories/10-research-learning/video-analysis/SKILL.md) | Analyze video pacing, hooks, structure, retention beats, and visual storytelling cues. | Optional | MIT | [Upstream](https://github.com/ericosiu/ai-marketing-skills/tree/main/video-analysis) |
| [`last30days`](./categories/10-research-learning/last30days/SKILL.md) | Researches any topic across Reddit, X, YouTube, TikTok, and the web focused on the last 30 days. | No | MIT | [Upstream](https://github.com/mvanhorn/last30days-skill/blob/main/skills/last30days/SKILL.md) |
| [`karpathy-llm-wiki`](./categories/10-research-learning/karpathy-llm-wiki/SKILL.md) | Implements Andrej Karpathy's LLM-maintained personal knowledge wiki pattern across Markdown files. | No | MIT | [Upstream](https://github.com/Astro-Han/karpathy-llm-wiki/blob/main/SKILL.md) |

<a id="11-business-legal-ops"></a>
### Business, Legal & Ops (`categories/11-business-legal-ops/`)

Contract review, SOP writing, meeting minutes, hiring scorecards, and project budget planning.

| Skill | Best For | API Key | License | Source |
| :--- | :--- | :--- | :--- | :--- |
| [`contract-review`](./categories/11-business-legal-ops/contract-review/SKILL.md) | Reads contracts and explains obligations, red flags, and negotiation points in plain English. | No | Apache-2.0 | [Upstream](https://github.com/anthropics/knowledge-work-plugins/tree/cda82fc853026cda5cfac488ea6d931cf5c89859/small-business/skills/contract-review) |
| [`sop-writer`](./categories/11-business-legal-ops/sop-writer/SKILL.md) | Converts messy informal workflows into crystal-clear, repeatable Standard Operating Procedures. | No | MIT | [Upstream](https://github.com/genspark-ai/genoffice/tree/2fe04a9e3ec7568f3bf1e4a31a35702b47e47e02/skills/recommended/sop-writer) |
| [`meeting-minutes`](./categories/11-business-legal-ops/meeting-minutes/SKILL.md) | Turns raw meeting transcripts into structured decisions, owners, deadlines, and Word docs. | No | MIT | [Upstream](https://github.com/genspark-ai/genoffice/tree/2fe04a9e3ec7568f3bf1e4a31a35702b47e47e02/skills/recommended/meeting-minutes) |
| [`hiring-scorecard`](./categories/11-business-legal-ops/hiring-scorecard/SKILL.md) | Creates objective candidate scorecards so every interviewer evaluates the same competencies. | No | MIT | [Upstream](https://github.com/OneWave-AI/claude-skills/tree/57e9c62bc97c0e941c79811f2a460bcb109bfa72/hiring-scorecard) |
| [`budget-planner`](./categories/11-business-legal-ops/budget-planner/SKILL.md) | Builds yearly, departmental, or project budgets exported cleanly as Excel spreadsheets. | No | MIT | [Upstream](https://github.com/genspark-ai/genoffice/tree/2fe04a9e3ec7568f3bf1e4a31a35702b47e47e02/skills/recommended/budget-planner) |

<a id="12-meta-security"></a>
### Agent Meta & Security (`categories/12-meta-security/`)

Skill creation, NVIDIA skill safety inspection, brainstorming, plan grilling, token compression, and critique.

| Skill | Best For | API Key | License | Source |
| :--- | :--- | :--- | :--- | :--- |
| [`skill-creator`](./categories/12-meta-security/skill-creator/SKILL.md) | Official Anthropic skill for designing, authoring, structuring, and testing new SKILL.md packages. | No | Apache-2.0 | [Upstream](https://github.com/anthropics/skills/tree/719bc4d770751e89b8937629f83a2f87bcdef070/skills/skill-creator) |
| [`skill-inspector`](./categories/12-meta-security/skill-inspector/SKILL.md) | Security audit before installing any third-party skill: checks permissions, exfiltration, and unsafe commands. | No | Apache-2.0 | [Upstream](https://github.com/NVIDIA/SkillSpector/tree/7a8c3264ea5d240b564176ea1024aad6e1f00950/skills/skill-inspector) |
| [`brainstorming`](./categories/12-meta-security/brainstorming/SKILL.md) | Structured divergent-to-convergent design exploration before committing to implementation. | No | MIT | [Upstream](https://github.com/obra/superpowers/tree/522986dabe61efd8bee711a6ffe30df679cf6195/skills/brainstorming) |
| [`grilling`](./categories/12-meta-security/grilling/SKILL.md) | Relentlessly questions your assumptions and edge cases until your plan is airtight. | No | MIT | [Upstream](https://github.com/mattpocock/skills/tree/688f28b1fffc493a91d0d92f4a41ec1a8a853194/skills/productivity/grilling) |
| [`design-critique`](./categories/12-meta-security/design-critique/SKILL.md) | Sharp product & visual design critique covering hierarchy, friction, and missed states. | No | MIT | [Upstream](https://github.com/paperclipai/paperclip/tree/50ddda90425bd35891692cb0fc9b3decbc788810/packages/skills-catalog/catalog/optional/product/design-critique) |
| [`caveman`](./categories/12-meta-security/caveman/SKILL.md) | Ultra-concise terse agent responses that cut output tokens dramatically without losing substance. | No | MIT | [Upstream](https://github.com/JuliusBrussee/caveman/tree/95227c7c981aa64e97c2398cb3d704e2612fe4b7/plugins/caveman/skills/caveman) |
| [`ponytail`](./categories/12-meta-security/ponytail/SKILL.md) | Lazy senior dev mode for any coding task: the smallest change that fully solves it, and a reply a busy human understands in one read. | No | MIT | [Upstream](https://github.com/DietrichGebert/ponytail/tree/c01848810e995f356b91dfcf5d1d24fa8c5dda67/.openclaw/skills/ponytail) |
| [`ponytail-audit`](./categories/12-meta-security/ponytail-audit/SKILL.md) | Quality audit of a whole repo: bugs, security, real load, missing tests, speed, and dead code to delete — most important first. | No | MIT | [Upstream](https://github.com/DietrichGebert/ponytail/tree/c01848810e995f356b91dfcf5d1d24fa8c5dda67/.openclaw/skills/ponytail-audit) |
| [`autoresearch`](./categories/12-meta-security/autoresearch/SKILL.md) | Karpathy-inspired autonomous goal-directed iteration loop: measure, hypothesize, change, keep or revert. | No | MIT | [Upstream](https://github.com/uditgoenka/autoresearch/blob/master/.agents/skills/autoresearch/SKILL.md) |

<a id="13-cloud-database"></a>
### Cloud, Backend & Database (`categories/13-cloud-database/`)

Neon Lakebase Postgres, Auth, Object Storage, Functions, Realtime live queries, and AI Gateway.

| Skill | Best For | API Key | License | Source |
| :--- | :--- | :--- | :--- | :--- |
| [`neon`](./categories/13-cloud-database/neon/SKILL.md) | Full backend primitive router for Lakebase Postgres, Auth, Storage, Functions, Realtime, and AI Gateway. | Yes (Neon account) | Apache-2.0 | [Upstream](https://github.com/neondatabase/agent-skills) |
| [`neon-postgres`](./categories/13-cloud-database/neon-postgres/SKILL.md) | Connections, pooled vs direct URLs, migrations, branching, autoscaling, roles, and hybrid/vector search. | Yes (Neon account) | Apache-2.0 | [Upstream](https://github.com/neondatabase/agent-skills) |
| [`neon-auth`](./categories/13-cloud-database/neon-auth/SKILL.md) | Sign-up, sign-in, OAuth, magic links, organizations, MFA, passkeys, and trusted domains. | Yes (Neon account) | Apache-2.0 | [Upstream](https://github.com/neondatabase/agent-skills) |
| [`neon-functions`](./categories/13-cloud-database/neon-functions/SKILL.md) | Deploy JS/TS APIs, webhooks, SSE/WebSockets, bots, MCP servers, and cron/upload triggers. | Yes (Neon account) | Apache-2.0 | [Upstream](https://github.com/neondatabase/agent-skills) |
| [`neon-object-storage`](./categories/13-cloud-database/neon-object-storage/SKILL.md) | S3-compatible object storage that branches right alongside your Postgres database. | Yes (Neon account) | Apache-2.0 | [Upstream](https://github.com/neondatabase/agent-skills) |
| [`neon-realtime`](./categories/13-cloud-database/neon-realtime/SKILL.md) | Live reactive SQL queries, subscriptions, optimistic mutations, and realtime UIs/agents. | Yes (Neon account) | Apache-2.0 | [Upstream](https://github.com/neondatabase/agent-skills) |
| [`neon-ai-gateway`](./categories/13-cloud-database/neon-ai-gateway/SKILL.md) | Unified LLM & embedding gateway with branching credentials across OpenAI, Anthropic, Gemini & OSS models. | Yes (Neon account) | Apache-2.0 | [Upstream](https://github.com/neondatabase/agent-skills) |

## Important Notes & License Compliance

- **Attribution:** Every skill folder includes its authentic upstream `SKILL.md` plus a `SOURCE.md` file listing the author, upstream URL, license, and install command.
- **OpenMontage (`AGPL-3.0`):** Included as a curated reference (`AGENT_GUIDE.md`) and clearly marked as copyleft `AGPL-3.0`.
- **Higgsfield Editorial Motion Graphics:** Hosted MCP skill (`https://mcp.higgsfield.ai/mcp`) requiring a Higgsfield account; documented with setup instructions and starter prompts.
- **Platform Compatibility:** `ghost-editor` is built for Apple-silicon Macs; `claude-shorts` runs via WSL 2 on Windows (use `ffmpeg-skill` or `video-studio-clip-miner-pro` natively on Windows).
- **Safety First:** Always review third-party skills with [`skill-inspector`](./categories/12-meta-security/skill-inspector/SKILL.md) (NVIDIA) before running them on sensitive workspaces.

---

_Maintained in [maruf-pfc/awesome-skills](https://github.com/maruf-pfc/awesome-skills). Organized with one commit per category. Website UI redesigned using [unslop](https://github.com/heydamir/unslop) (CC BY 4.0, @heydamir)._
