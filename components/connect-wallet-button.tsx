'use client';

import { useAccount, useConnect, useDisconnect, useSwitchChain } from 'wagmi';
import { injected } from 'wagmi/connectors';
import { bsc } from 'wagmi/chains';
import { Button } from './ui/button';
import { useLanguage } from '@/lib/i18n';
import { useTokenHolder } from '@/lib/use-token-holder';
import { useState } from 'react';

export function ConnectWalletButton() {
  const { isConnected, chainId } = useAccount();
  const { connect } = useConnect();
  const { disconnect } = useDisconnect();
  const { switchChain } = useSwitchChain();
  const { t } = useLanguage();
  const { address, isHolder } = useTokenHolder();
  const [isConnecting, setIsConnecting] = useState(false);

  const handleConnect = async () => {
    try {
      setIsConnecting(true);
      connect({ connector: injected() });
    } catch (error) {
      console.error('[DouyinVault] Error connecting wallet:', error);
    } finally {
      setIsConnecting(false);
    }
  };

  if (isConnected && chainId !== bsc.id) {
    return (
      <Button
        variant="outline"
        className="border-amber-500/50 text-amber-400 hover:bg-amber-500/10"
        onClick={() => switchChain({ chainId: bsc.id })}
      >
        {t('wrongNetwork')}
      </Button>
    );
  }

  if (isConnected && address) {
    return (
      <Button
        variant="outline"
        onClick={() => disconnect()}
        className={
          isHolder
            ? 'border-emerald-500/50 text-emerald-400 hover:bg-emerald-500/10'
            : 'bg-transparent'
        }
      >
        {isHolder && <span className="mr-1.5">✓</span>}
        {`${address.slice(0, 6)}...${address.slice(-4)}`}
      </Button>
    );
  }

  return (
    <Button
      className="bg-primary text-primary-foreground hover:bg-primary/90"
      onClick={handleConnect}
      disabled={isConnecting}
    >
      {isConnecting ? t('connecting') : t('connectWallet')}
    </Button>
  );
}
