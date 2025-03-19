# SSHTunnelyzer

A modern, interactive SSH tunnel visualization tool built with React and Tailwind CSS. SSHTunnelyzer helps you understand and monitor SSH tunnel connections with a beautiful, real-time visual interface.

## Features

- 🎯 Interactive SSH tunnel visualization
- 🔄 Real-time connection status updates
- 🎨 Modern, responsive UI built with Tailwind CSS
- 🛠️ Troubleshooting tools for common SSH issues
- 📝 Live connection logs
- 🔒 Support for basic SSH tunnel configuration

## Quick Start

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone https://github.com/yourusername/sshtunnelyzer.git
cd sshtunnelyzer
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Usage

1. Configure your SSH tunnel parameters:

   - Local Port: The port on your local machine
   - Remote Host: The target server you want to connect to
   - Remote Port: The port on the remote server
   - SSH Server: Your SSH gateway/bastion host
   - Username: Your SSH username

2. Click "Connect" to establish the tunnel connection

3. Monitor the connection status through the visual interface

4. Use the troubleshooting tools to simulate and understand common SSH connection issues

## Development

### Project Structure

```
sshtunnelyzer/
├── src/
│   ├── App.jsx        # Main application component
│   ├── main.jsx       # Application entry point
│   └── index.css      # Global styles
├── public/            # Static assets
└── package.json       # Project dependencies and scripts
```

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### Tech Stack

- React 18
- Vite
- Tailwind CSS
- Lucide React (for icons)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Built with [React](https://reactjs.org/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Icons from [Lucide](https://lucide.dev/)
