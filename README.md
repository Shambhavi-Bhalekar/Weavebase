# Weavebase

Weavebase is a knowledge management tool for teams. It gives your workplace a visual corkboard where you can capture ideas, documents, and decisions as sticky notes, pin them anywhere, and connect related notes with strings so knowledge stays linked and easy to find.

## Features

- **Sticky notes on a corkboard:** Create, drag, resize, and color notes freely on a shared board.
- **Connected knowledge:** Link related notes with strings to show how ideas, projects, and decisions relate.
- **Multiple boards:** Organize work by project, team, or topic.
- **Search and tags:** Find any note across all boards quickly.
- **Team collaboration:** Share boards with teammates and see changes in real time.
- **Export and import:** Save boards as JSON or images.

## Tech Stack

- Next.js, React, and TypeScript
- Tailwind CSS
- Zustand for state management
- Supabase for database, authentication, and storage

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm, yarn, or pnpm
- A Supabase project

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/your-username/weavebase.git
   cd weavebase
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env.local` file in the root directory:

   ```env
   NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
weavebase/
├── app/          # Next.js pages and routes
├── components/   # Board, notes, strings, and toolbar UI
├── lib/          # Supabase client and helpers
├── store/        # Zustand state stores
└── types/        # TypeScript types for boards, notes, and connections
```

## Usage

1. Sign in and create a new board.
2. Click **New Note** or double-click empty space to add a note.
3. Drag notes anywhere on the board.
4. Connect two notes by dragging from one pin to another.
5. Use tags and search to find related work.

## Roadmap

- [ ] Real-time collaboration and presence
- [ ] Attachments (files, images, links)
- [ ] AI-assisted knowledge import and auto-linking
- [ ] Role-based permissions for teams
- [ ] Mobile and touch improvements

## Contributing

Contributions are welcome. Please open an issue first to discuss what you'd like to change, then submit a pull request.

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
