# stacks-kit Example

A minimal example app demonstrating [stacks-kit](https://github.com/karkigrishmin/stacks-react) - the React toolkit for Stacks blockchain.

## Quick Start

```bash
# Clone and install
git clone https://github.com/karkigrishmin/stacks-kit-example.git
cd stacks-kit-example
npm install

# Run dev server
npm run dev
```

Open http://localhost:5173 in your browser.

## What This Example Shows

- Setting up `StacksKitProvider`
- Using `ConnectButton` for wallet connection
- Displaying wallet info with `AddressDisplay`, `BalanceDisplay`, `NetworkBadge`
- Using `useWallet` hook for wallet state

## Key Files

- `src/main.tsx` - Imports `stacks-kit/styles.css`
- `src/App.tsx` - Uses stacks-kit components and hooks

## Create Your Own

```bash
# 1. Create a React project
npm create vite@latest my-stacks-app -- --template react-ts
cd my-stacks-app

# 2. Install stacks-kit
npm install stacks-kit @stacks/connect @stacks/transactions @stacks/network

# 3. Import styles in main.tsx
# import 'stacks-kit/styles.css'

# 4. Use components
```

```tsx
import { StacksKitProvider, ConnectButton } from 'stacks-kit'

function App() {
  return (
    <StacksKitProvider>
      <ConnectButton />
    </StacksKitProvider>
  )
}
```

## Learn More

- [stacks-kit Documentation](https://stacks-kit.vercel.app/docs)
- [stacks-kit GitHub](https://github.com/karkigrishmin/stacks-react)
- [Stacks Documentation](https://docs.stacks.co)

## License

MIT
