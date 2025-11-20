export function validateEnv(): void {
  const missing: string[] = [];
  if (!process.env.MONGO_URL) missing.push('MONGO_URI');
  if (!process.env.PORT) process.env.PORT = '4000';
  if (missing.length > 0) {
    console.error('Missing required environment variables:', missing.join(', '));
    process.exit(1);
  }
}
