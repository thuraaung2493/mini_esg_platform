# ESG Management Platform

A full-stack application for tracking, analyzing, and reporting environmental, social, and governance (ESG) data.

## Tech Stack

### Frontend

- Next.js 15.5
- React 19.1
- TailwindCSS
- Recharts for data visualization

### Backend

- Node.js with Express
- Prisma ORM
- SQLite database
- Google Gemini AI API for natural language processing

## Project Structure

```
├── frontend/         # Next.js frontend application
├── backend/         # Express backend API
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Backend Setup

1. Navigate to backend directory:

```bash
cd backend
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file with:

```
DATABASE_URL="file:./src/database/dev.db"
GEMINI_API_KEY="your_gemini_api_key"
PORT=3001
```

4. Run database migrations:

```bash
npm run migrate
```

5. Start the development server:

```bash
npm run dev
```

The backend will be running on http://localhost:3001

### Frontend Setup

1. Navigate to frontend directory:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

The frontend will be running on http://localhost:3000

## Features

- Real-time ESG data entry and tracking
- Interactive dashboard with charts and statistics
- AI-powered performance summaries using Google Gemini
- Natural language search functionality
- Data visualization using Recharts
- Responsive design for all screen sizes

## API Endpoints

The backend provides the following API endpoints:

- `POST /api/transactions` - Add new ESG transaction
- `GET /api/transactions` - Retrieve transactions with optional filters
- `POST /api/summary` - Generate AI summary of transactions
- `POST /api/filter` - Convert natural language

## ESG goals:

- Real-time Tracking: The system allows companies to track key metrics like waste, recycling, and emissions in real time.

- Data-Driven Decisions: It enables managers to see trends and make informed decisions to reduce their environmental impact.

- Targeted Analysis: The natural language search and filtering feature lets users instantly identify specific data, like all plastic waste from a specific factory.

- Goal Setting: By visualizing current performance, the company can set and measure progress against specific ESG targets.

- Compliance and Reporting: The structured data makes it easier to generate reports required for regulatory compliance and public-facing ESG initiatives.

- Accountability: The system provides a centralized record of all actions, increasing transparency and accountability across the organization.

- Identify Waste Hotspots: The location filter helps pinpoint which sites or departments are generating the most waste, allowing for targeted interventions.

- Operational Efficiency: Understanding where waste and emissions occur can lead to process improvements and cost savings.

- Simplified Auditing: The organized and filterable data streamlines internal and external audits of ESG performance.
