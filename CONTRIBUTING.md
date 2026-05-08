# Contributing to Next Shop Ltd

Thank you for considering contributing to Next Shop Ltd!

## Development Setup

1. Fork the repository
2. Clone your fork:
```bash
git clone https://github.com/YOUR_USERNAME/next-shop-ltd.git
cd next-shop-ltd
```

3. Install dependencies:
```bash
npm install
```

4. Create `.env.local`:
```bash
cp .env.example .env.local
```

5. Run development server:
```bash
npm run dev
```

## Making Changes

1. Create a new branch:
```bash
git checkout -b feature/your-feature-name
```

2. Make your changes
3. Test your changes locally
4. Commit with clear message:
```bash
git commit -m "Add: feature description"
```

5. Push to your fork:
```bash
git push origin feature/your-feature-name
```

6. Create a Pull Request

## Code Style

- Use TypeScript
- Follow existing code patterns
- Use Tailwind CSS for styling
- Keep components modular and reusable
- Add comments for complex logic

## Testing

Before submitting PR:
- [ ] Code builds without errors: `npm run build`
- [ ] No TypeScript errors: `npm run lint`
- [ ] Test on mobile and desktop
- [ ] Images load correctly
- [ ] Cart functionality works

## Pull Request Guidelines

- Clear description of changes
- Reference any related issues
- Include screenshots for UI changes
- Keep PRs focused and small
- Update documentation if needed

## Questions?

Open an issue for discussion before making major changes.

Thank you! 🙏
