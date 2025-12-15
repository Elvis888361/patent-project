# patents.askreza.ai - Frontend

AI-powered patent research chatbot frontend built with Next.js.

## Features

- Streaming chat interface with AI responses
- Ad banner support (top and bottom)
- PayPal donation integration
- 5-second anti-spam cooldown
- Responsive design
- Backend proxy (never exposes backend directly)

## Environment Variables

Create a `.env.local` file based on `.env.example`:

\`\`\`bash
BACKEND_URL=http://rezamind.zap2.org:8000
API_KEY=your_api_key_here
\`\`\`

## Development

\`\`\`bash
npm install
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Docker Deployment

\`\`\`bash
# Build the image
docker build -t patents-askreza-frontend .

# Run the container
docker run -p 3000:3000 \
  -e BACKEND_URL=http://rezamind.zap2.org:8000 \
  -e API_KEY=your_api_key_here \
  patents-askreza-frontend
\`\`\`

## Production Deployment on VPS

1. Install Docker on your VPS (Ubuntu)
2. Copy the project files to your VPS
3. Build and run the container
4. Configure Nginx/Caddy as reverse proxy to port 3000
5. Point patents.askreza.ai to your VPS IP

## Brand

- Public Brand: **AskReza™ – Patents**
- Domain: **patents.askreza.ai**
- Internal codename: PatentMind (never used in frontend)
