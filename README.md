# WillCutAI - AI-Powered Animation Platform

An AI-powered, multi-page web platform that generates, edits, previews, and exports professional-grade 2D and 3D animations.

## Features

- **2D & 3D Animation Editor** - Dual-mode editor with timeline, keyframes, and live preview
- **AI-Powered Generation** - Create animations from text prompts with Iman Gadzhi style presets
- **Professional Export** - Export to Adobe After Effects (.aep, .mogrt), DaVinci Resolve (.drp), 3D formats (GLTF/GLB, FBX), and video (MP4)
- **Subscription Tiers** - Free, Pro ($21/month), Team ($49/month) with Stripe integration
- **Template Library** - Searchable gallery with preview modals
- **Real-time Collaboration** - Team features for collaborative editing

## Tech Stack

### Frontend
- **React** with TypeScript
- **Next.js** for SSR and routing
- **Tailwind CSS** for styling
- **Konva.js** for 2D canvas
- **Three.js** for 3D rendering
- **Framer Motion** for animations

### Backend
- **FastAPI** with Python
- **PostgreSQL** for database
- **Redis** for caching and job queues
- **Celery** for background tasks
- **Stripe** for billing
- **AWS S3** for file storage

### Animation & Export
- **Blender** headless rendering
- **After Effects** scripting
- **DaVinci Resolve** integration
- **Three.js GLTFExporter**

## Quick Start

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd willocutai
   ```

2. **Run the development setup**
   ```bash
   chmod +x run-dev.sh
   ./run-dev.sh
   ```

3. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000
   - Admin: http://localhost:3000/admin

## Project Structure

```
willocutai/
├── frontend/                 # React/Next.js frontend
├── backend/                  # FastAPI backend
├── shared/                   # Shared types and utilities
├── docs/                     # Documentation
├── scripts/                  # Build and deployment scripts
└── run-dev.sh               # Development startup script
```

## Environment Variables

Create `.env` files in both `frontend/` and `backend/` directories:

### Backend (.env)
```env
DATABASE_URL=postgresql://user:password@localhost/willocutai
REDIS_URL=redis://localhost:6379
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
AWS_ACCESS_KEY_ID=...
AWS_SECRET_ACCESS_KEY=...
AWS_S3_BUCKET=willocutai-assets
JWT_SECRET=your-secret-key
```

### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
```

## Subscription Tiers

- **Free**: Basic templates, watermarked exports, 720p, 15s max
- **Pro**: All features, up to 4K, no watermark, priority rendering
- **Team**: Pro + 5 members, shared library, real-time collaboration

## License

MIT License - see LICENSE file for details.
