import {
  StacksKitProvider,
  ConnectButton,
  useWallet,
  AddressDisplay,
  BalanceDisplay,
  NetworkBadge,
} from 'stacks-kit'

function WalletInfo() {
  const { isConnected, address, network } = useWallet()

  if (!isConnected) {
    return (
      <p style={{ color: 'var(--sk-foreground-secondary)' }}>
        Connect your wallet to see your balance
      </p>
    )
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <span style={{ color: 'var(--sk-foreground-secondary)' }}>Network:</span>
        <NetworkBadge network={network} />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <span style={{ color: 'var(--sk-foreground-secondary)' }}>Address:</span>
        <AddressDisplay address={address!} copyable />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <span style={{ color: 'var(--sk-foreground-secondary)' }}>Balance:</span>
        <BalanceDisplay />
      </div>
    </div>
  )
}

function App() {
  return (
    <StacksKitProvider>
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '2rem',
          padding: '2rem',
          backgroundColor: 'var(--sk-background)',
          color: 'var(--sk-foreground)',
        }}
      >
        <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>stacks-kit Example</h1>

        <ConnectButton />

        <WalletInfo />

        <footer style={{ marginTop: '2rem', color: 'var(--sk-foreground-tertiary)', fontSize: '0.875rem' }}>
          Built with{' '}
          <a
            href="https://github.com/karkigrishmin/stacks-react"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'var(--sk-bitcoin)' }}
          >
            stacks-kit
          </a>
        </footer>
      </div>
    </StacksKitProvider>
  )
}

export default App
