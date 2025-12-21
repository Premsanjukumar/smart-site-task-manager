# Smart Site Task Manager

A Node.js + Express backend for managing tasks with smart classification.

## Features

- RESTful API for task management
- Zod validation for input data
- Intelligent auto-classification (scheduling, finance, technical, safety, general)
- Priority detection (high, medium, low)
- Entity extraction (dates, persons, locations)
- Suggested actions per category
- Supabase database integration
- Health check endpoint
- Error handling middleware
- Environment variable support
- Unit tests with Jest

## Installation

1. Clone the repository
2. Run `npm install` to install dependencies
3. Set up Supabase:
   - Create a new project at https://supabase.com
   - Go to Settings > API to get your project URL and anon key
   - Create a table named `tasks` with the following SQL:

```sql
CREATE TABLE tasks (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  priority TEXT CHECK (priority IN ('low', 'medium', 'high')),
  status TEXT CHECK (status IN ('pending', 'in-progress', 'completed')),
  category TEXT,
  extracted_entities JSONB,
  suggested_actions JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

4. Update `.env` with your Supabase credentials

## Running the Application

- `npm start` - Start the server in production mode
- `npm run dev` - Start the server in development mode with nodemon

The server will run on port 3000 by default, or the port specified in the `PORT` environment variable.

## API Endpoints

### Health Check
- `GET /health` - Check if the server is running

### Tasks
- `GET /api/tasks` - Get all tasks
- `POST /api/tasks` - Create a new task
- `GET /api/tasks/:id` - Get a task by ID
- `PUT /api/tasks/:id` - Update a task
- `DELETE /api/tasks/:id` - Delete a task

### Task Schema
```json
{
  "title": "string (required)",
  "description": "string (optional)",
  "priority": "low|medium|high (auto-detected or default: medium)",
  "status": "pending|in-progress|completed (default: pending)",
  "category": "scheduling|finance|technical|safety|general (auto-detected)",
  "extracted_entities": {
    "dates": ["array of detected dates"],
    "persons": ["array of detected person names"],
    "locations": ["array of detected locations"]
  },
  "suggested_actions": ["array of suggested actions based on category"]
}
```

Tasks are automatically classified with intelligent logic that detects categories, priorities, and extracts entities from the title and description.

## Testing

Run the unit tests with:
```
npm test
```

Tests cover the intelligent classification logic, including category detection, priority detection, entity extraction, and suggested actions.

## Environment Variables

Create a `.env` file in the root directory:

```
PORT=3000
NODE_ENV=development
SUPABASE_URL=your_supabase_project_url
SUPABASE_ANON_KEY=your_supabase_anon_key
```

## Project Structure

```
src/
├── app.js          # Express app setup
├── server.js       # Server startup
├── routes/
│   └── taskRoutes.js
├── controllers/
│   └── taskController.js
├── utils/
│   ├── classifier.js
│   ├── classifier.test.js  # Unit tests
│   └── supabase.js         # Database client
└── middleware/
    └── errorHandler.js
```