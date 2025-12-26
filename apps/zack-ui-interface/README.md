# @zack/ui-interface

Storybook interface for showcasing and documenting the [@zack/ui](../../packages/zack-ui) component library.

## Purpose

This package provides the Storybook development environment for the `@zack/ui` component library. It keeps the component library clean and focused on production code while providing a rich development and documentation environment.

## Development

Start Storybook development server:

```bash
pnpm storybook
```

The Storybook will be available at http://localhost:6006

## Build

Build Storybook static site:

```bash
pnpm build-storybook
```

The built Storybook will be in the `storybook-static` directory.

## Structure

```
apps/zack-ui-interface/
├── .storybook/          # Storybook configuration
│   ├── main.ts         # Main config
│   └── preview.ts      # Preview config
├── stories/            # All component stories
│   ├── Button.stories.tsx
│   ├── Input.stories.tsx
│   └── ...
└── package.json
```

## Adding New Stories

When adding new components to `@zack/ui`, create corresponding stories in the `stories/` directory:

```tsx
import type { Meta, StoryObj } from '@storybook/react';
import { YourComponent } from '@zack/ui';

const meta = {
  title: 'Components/YourComponent',
  component: YourComponent,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof YourComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    // your props
  },
};
```

## Dependencies

This package imports components from `@zack/ui` using workspace protocol, ensuring it always uses the local version during development.
