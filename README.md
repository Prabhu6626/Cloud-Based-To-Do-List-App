# Task Management App

A modern, full-stack task management application built with **Next.js 16**, **React 19**, and **TypeScript**. This app helps users organize and manage their tasks with an intuitive interface and seamless user experience.

## Features

- **User Authentication**: Sign up and sign in with email and password
- **Task Management**: Create, edit, delete, and track tasks
- **Task Status Tracking**: Mark tasks as complete or incomplete
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Modern UI**: Built with shadcn/ui components and Tailwind CSS
- **Real-time Updates**: Instant task list updates with local storage persistence
- **Dark Mode Support**: Full theme switching capability

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **UI Library**: React 19 with TypeScript
- **Styling**: Tailwind CSS v4
- **Components**: shadcn/ui
- **State Management**: React Hooks + Local Storage
- **Authentication**: Server Actions (Cookie-based sessions)
- **Build Tool**: Turbopack

## Project Structure

\`\`\`
├── app/
│   ├── layout.tsx              # Root layout with theme provider
│   ├── page.tsx                # Home page (redirects to sign-in)
│   ├── actions/
│   │   ├── auth.ts             # Authentication server actions
│   │   └── tasks.ts            # Task management server actions
│   ├── sign-in/                # Sign in page
│   ├── sign-up/                # Sign up page
│   └── dashboard/              # Main task dashboard
├── components/
│   ├── tasks/                  # Task-related components
│   │   ├── task-dashboard.tsx
│   │   ├── task-list.tsx
│   │   ├── task-item.tsx
│   │   └── add-task-form.tsx
│   ├── auth/                   # Authentication components
│   │   ├── sign-in-form.tsx
│   │   └── sign-up-form.tsx
│   ├── ui/                     # shadcn/ui components (70+ components)
│   └── theme-provider.tsx      # Theme provider component
├── lib/
│   ├── hooks/
│   │   ├── use-tasks.ts        # Custom hook for task management
│   │   └── use-mobile.ts       # Mobile detection hook
│   └── utils.ts                # Utility functions
├── public/                     # Static assets
└── globals.css                 # Global styles and theme tokens
\`\`\`

## Getting Started

### Prerequisites

- Node.js 18+ (LTS recommended)
- npm or yarn package manager

### Installation

1. **Clone or download the project**
   \`\`\`bash
   git clone <repository-url>
   cd task-management-app
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Run the development server**
   \`\`\`bash
   npm run dev
   \`\`\`

4. **Open in browser**
   \`\`\`
   http://localhost:3000
   \`\`\`

The app will automatically redirect to the sign-in page.

## Usage

### Creating an Account

1. Click "Sign Up" on the sign-in page
2. Enter your name, email, and password
3. Click "Create Account" to register

### Signing In

1. Enter your email and password
2. Click "Sign In"
3. You'll be redirected to your task dashboard

### Managing Tasks

#### Creating a Task
1. In the dashboard, enter a task title in the input field
2. Optionally add a description
3. Click "Add Task" to create

#### Completing a Task
- Click the checkbox next to a task to mark it as complete/incomplete
- Completed tasks will appear with a strikethrough

#### Editing a Task
1. Click the edit icon on a task
2. Modify the title or description
3. Click "Save" to apply changes

#### Deleting a Task
- Click the delete icon on a task to remove it permanently

### Signing Out
- Click the "Sign Out" button in the dashboard header

## Authentication

The app uses server-based authentication with the following features:

- **Secure Cookie Sessions**: User sessions are stored in HTTP-only cookies
- **Client-Side Forms**: Sign up and sign in forms with validation
- **Session Persistence**: Sessions remain active until explicitly signed out
- **Password Validation**: Passwords must be at least 6 characters

**Note**: This is a demonstration app. In production, you should:
- Use services like Supabase Auth or NextAuth.js
- Implement proper password hashing (bcrypt, argon2)
- Use secure JWT tokens instead of cookies
- Add email verification
- Implement password reset functionality

## Data Storage

Currently, the app uses:
- **User Sessions**: HTTP-only cookies
- **Tasks**: Client-side localStorage (persists across browser sessions)

**For Production**:
- Replace localStorage with a real database (PostgreSQL, Supabase, Firebase)
- Implement proper data validation and sanitization
- Add Row-Level Security (RLS) policies
- Use migrations for schema management

## Customization

### Changing the Theme

Edit `globals.css` to modify:
- Primary colors
- Font families
- Border radius
- Spacing scale

### Adding New Features

The app is structured to make it easy to add:
- Task categories/tags
- Due dates and reminders
- Collaboration features
- Task priorities

## Performance Optimizations

- **Server-Side Rendering**: Pages are rendered on the server for better performance
- **Dynamic Imports**: Components are code-split for faster initial load
- **Image Optimization**: Using Next.js Image component for responsive images
- **CSS-in-JS**: Tailwind CSS for minimal CSS bundle size

## Development

### Available Scripts

\`\`\`bash
# Run development server with hot reload
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run type checking
npm run typecheck

# Format code (if prettier is configured)
npm run format
\`\`\`

### Code Structure Best Practices

- **Server Actions** (`/app/actions`): Handle backend operations and mutations
- **Components** (`/components`): Reusable React components
- **Hooks** (`/lib/hooks`): Custom React hooks for state logic
- **Utils** (`/lib/utils`): Helper functions and utilities
- **Styling**: Tailwind CSS with shadcn/ui components

## Deployment

### Deploying to Vercel

1. **Push to GitHub**
   \`\`\`bash
   git push origin main
   \`\`\`

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New Project"
   - Select your GitHub repository
   - Click "Deploy"

3. **Configure Environment Variables** (if needed)
   - Add any required environment variables in Vercel dashboard
   - Redeploy after adding variables

### Deploying to Other Platforms

The app can be deployed to any platform supporting Next.js:
- Netlify
- AWS Amplify
- DigitalOcean App Platform
- Railway
- Render

## Troubleshooting

### Tasks not persisting
- Ensure localStorage is enabled in your browser
- Check browser console for errors
- Clear browser cache and try again

### Sign in not working
- Verify email and password are correct
- Ensure cookies are enabled
- Check browser console for error messages

### Styling issues
- Clear `.next` folder: `rm -rf .next`
- Rebuild: `npm run dev`
- Hard refresh browser (Ctrl+Shift+R or Cmd+Shift+R)

## Future Enhancements

- [ ] Database integration (Supabase/Neon)
- [ ] Real user authentication with OAuth
- [ ] Task categories and tags
- [ ] Due dates and reminders
- [ ] Recurring tasks
- [ ] Task sharing and collaboration
- [ ] Advanced filtering and search
- [ ] Data export (CSV, JSON)
- [ ] Mobile app (React Native)
- [ ] API documentation

## Contributing

Contributions are welcome! Please feel free to:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## License

This project is open source and available under the MIT License.

## Support

For issues, questions, or suggestions:
- Open an issue on GitHub
- Check the troubleshooting section above
- Review the code comments for additional context

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [shadcn/ui Components](https://ui.shadcn.com)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)

---

**Made with ❤️ using Next.js and React**
