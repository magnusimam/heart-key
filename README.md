# Heart Key 💝

A beautiful Valentine's Day web app that reveals personalized love messages through secret codes.

## What is Heart Key?

Heart Key is an intimate, animated experience where someone special can enter a unique code to unlock a heartfelt message written just for them. Perfect for Valentine's Day surprises or any moment you want to make someone feel loved.

### Features

- **Secret Code System** - Each recipient has a unique code to unlock their message
- **Typewriter Effect** - Messages reveal character by character for emotional impact
- **Floating Hearts Animation** - Beautiful ambient hearts float across the screen
- **Private & Community Messages** - Support for individual or group messages
- **Responsive Design** - Works beautifully on all devices
- **Glassmorphism UI** - Modern, elegant design with frosted glass effects

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool & dev server
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **shadcn/ui** - UI components

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Run tests
npm test
```

## Adding Love Codes

Edit `src/data/codes.json` to add new codes:

```json
{
  "code": "YOURCODE123",
  "recipient_name": "Their Name",
  "message": "Your heartfelt message here...",
  "type": "private"
}
```

## License

MIT
