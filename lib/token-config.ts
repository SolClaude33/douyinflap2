export const TOKEN_ADDRESS = (
  process.env.NEXT_PUBLIC_TOKEN_ADDRESS ?? '0x0000000000000000000000000000000000000000'
) as `0x${string}`;

export const TOKEN_DECIMALS = 18;
export const MIN_HOLD_AMOUNT = 20_000n * 10n ** 18n;
export const REWARD_PER_VIDEO = 0.001; // BNB
export const WATCH_DURATION_SECONDS = 60;
export const VAULT_BASE_BNB = parseFloat(process.env.NEXT_PUBLIC_VAULT_BASE_BNB ?? '0.12');
