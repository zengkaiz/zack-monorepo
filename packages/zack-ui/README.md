# @zack/ui

UI component library built with React, TypeScript, Tailwind CSS, and Radix UI.

## Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Radix UI** - Accessible component primitives
- **class-variance-authority** - Variant management
- **clsx + tailwind-merge** - Class name utilities

## Development

This package contains only the component library code. For Storybook development and documentation, see [@zack/ui-interface](../../apps/zack-ui-interface).

### Build

Build the TypeScript components:

```bash
pnpm build
```

### Development Mode

Watch mode for development:

```bash
pnpm dev
```

## Components

### Button
A flexible button component built with Radix UI Slot and CVA for variant management.

**Variants:** `default`, `destructive`, `outline`, `secondary`, `ghost`, `link`
**Sizes:** `default`, `sm`, `lg`, `icon`

```tsx
import { Button } from '@zack/ui';
import { ReloadIcon } from '@radix-ui/react-icons';

// Basic usage
<Button variant="default">Click me</Button>

// With icon
<Button>
  <ReloadIcon className="mr-2 h-4 w-4" />
  Refresh
</Button>

// Loading state
<Button disabled>
  <ReloadIcon className="mr-2 h-4 w-4 animate-spin" />
  Please wait
</Button>
```

### Input
A styled input component with multiple variants and sizes.

**Variants:** `default`, `error`, `success`
**Sizes:** `sm`, `md`, `lg`

```tsx
import { Input } from '@zack/ui';

<Input type="email" placeholder="email@example.com" />
<Input variant="error" placeholder="Invalid input" />
<Input size="lg" placeholder="Large input" />
```

### Label
A label component built on Radix UI Label primitive with required field indicator.

```tsx
import { Label, Input } from '@zack/ui';

<div className="space-y-2">
  <Label htmlFor="email" required>Email</Label>
  <Input id="email" type="email" />
</div>
```

## Full Form Example

```tsx
import { Button, Input, Label } from '@zack/ui';

function LoginForm() {
  return (
    <form className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="email" required>Email</Label>
        <Input id="email" type="email" placeholder="email@example.com" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="password" required>Password</Label>
        <Input id="password" type="password" />
      </div>
      <Button type="submit" className="w-full">Sign In</Button>
    </form>
  );
}
```
