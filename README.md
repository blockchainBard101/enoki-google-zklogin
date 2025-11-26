# Enoki Google Login Demo

A clean, minimal React application demonstrating Google authentication using Enoki for Sui blockchain wallets.

## Features

- 🔐 Google OAuth authentication via Enoki
- 💼 Sui wallet integration
- 🎨 Modern, clean UI
- ⚡ Built with Vite and React
- 📱 Responsive design

## Prerequisites

- Node.js 18+ and npm
- Enoki API key from [Enoki Portal](https://portal.enoki.mystenlabs.com/)
- Google OAuth Client ID from [Google Cloud Console](https://console.cloud.google.com/)

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Create a `.env` file in the root directory:**
   ```env
   VITE_ENOKI_API_KEY=your_enoki_api_key_here
   VITE_GOOGLE_CLIENT_ID=your_google_client_id_here
   VITE_SUI_NETWORK=testnet
   ```

3. **Get your Enoki API Key:**
   - Visit [Enoki Portal](https://portal.enoki.mystenlabs.com/)
   - Sign up or log in
   - Create a new API key
   - Copy the public API key to your `.env` file

4. **Get your Google Client ID:**
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project or select an existing one
   - Enable the Google Identity Services API
   - Go to "Credentials" → "Create Credentials" → "OAuth client ID"
   - Configure OAuth consent screen
   - Add authorized JavaScript origins:
     - `http://localhost:5174` (for development)
     - Your production domain (for deployment)
   - Copy the Client ID to your `.env` file

## Running the Application

```bash
npm run dev
```

The application will start on `http://localhost:5174`

## Project Structure

```
enoki-google-login/
├── src/
│   ├── pages/
│   │   ├── Login.tsx          # Login page with Google authentication
│   │   ├── Login.css
│   │   ├── Dashboard.tsx      # Dashboard page after login
│   │   └── Dashboard.css
│   ├── providers/
│   │   └── EnokiProvider.tsx   # Enoki wallet provider setup
│   ├── App.tsx                 # Main app component with routing
│   ├── App.css
│   └── main.tsx                # Application entry point
├── public/
├── .env                        # Environment variables (create this)
├── package.json
├── vite.config.ts
└── README.md
```

## How It Works

1. **EnokiProvider**: Sets up the Sui client and registers Enoki wallets with Google OAuth
2. **Login Page**: Displays a Google sign-in button that connects to Enoki wallet
3. **Dashboard**: Shows the connected wallet address after successful authentication

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_ENOKI_API_KEY` | Your Enoki public API key | Yes |
| `VITE_GOOGLE_CLIENT_ID` | Your Google OAuth Client ID | Yes |
| `VITE_SUI_NETWORK` | Sui network (testnet/mainnet/devnet) | No (defaults to testnet) |

## Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## License

MIT

