'use client';

import { useReadContract, useAccount } from 'wagmi';
import { TOKEN_ADDRESS, MIN_HOLD_AMOUNT } from './token-config';

const ERC20_ABI = [
  {
    name: 'balanceOf',
    type: 'function' as const,
    inputs: [{ name: 'account', type: 'address' as const }],
    outputs: [{ name: '', type: 'uint256' as const }],
    stateMutability: 'view' as const,
  },
] as const;

const TOKEN_NOT_CONFIGURED =
  TOKEN_ADDRESS === '0x0000000000000000000000000000000000000000';

export function useTokenHolder() {
  const { address, isConnected, chainId } = useAccount();

  const { data: balance, isLoading } = useReadContract({
    address: TOKEN_ADDRESS,
    abi: ERC20_ABI,
    functionName: 'balanceOf',
    args: address ? [address] : undefined,
    query: {
      enabled: isConnected && !!address && !TOKEN_NOT_CONFIGURED,
    },
  });

  const rawBalance = balance as bigint | undefined;

  return {
    balance: rawBalance,
    isHolder: TOKEN_NOT_CONFIGURED
      ? false
      : rawBalance !== undefined && rawBalance >= MIN_HOLD_AMOUNT,
    isLoading,
    address,
    isConnected,
    chainId,
    isTokenConfigured: !TOKEN_NOT_CONFIGURED,
  };
}
