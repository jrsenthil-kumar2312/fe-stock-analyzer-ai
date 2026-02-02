import { AuthResult, User, AuthMethod } from '../types/auth';

// In-memory "database" for simulated auth
const registeredUsers = new Map<string, { password: string; authMethod: AuthMethod }>();

// Counter for generating fake IDs
let userIdCounter = 1;

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Create a simulated user with all required fields
 */
function createSimulatedUser(email: string, authMethod: AuthMethod): User {
  const now = new Date();
  return {
    id: userIdCounter++,
    email,
    username: email.split('@')[0],
    firstName: null,
    lastName: null,
    timezone: 'UTC',
    isActive: true,
    createdAt: now,
    updatedAt: now,
    authMethod,
  };
}

export async function simulateSignUp(email: string, password: string): Promise<AuthResult> {
  await delay(1000); // Simulate network delay

  if (registeredUsers.has(email)) {
    return { success: false, error: 'An account with this email already exists' };
  }

  registeredUsers.set(email, { password, authMethod: 'email' });

  const user = createSimulatedUser(email, 'email');

  return { success: true, user };
}

export async function simulateSignIn(email: string, password: string): Promise<AuthResult> {
  await delay(1000); // Simulate network delay

  const stored = registeredUsers.get(email);

  if (!stored || stored.password !== password) {
    return { success: false, error: 'Invalid email or password' };
  }

  const user = createSimulatedUser(email, stored.authMethod);

  return { success: true, user };
}

export async function simulateSocialAuth(provider: 'google' | 'apple'): Promise<AuthResult> {
  await delay(1500); // Simulate OAuth flow delay

  const email = `user@${provider}.example.com`;

  if (!registeredUsers.has(email)) {
    registeredUsers.set(email, { password: '', authMethod: provider });
  }

  const user = createSimulatedUser(email, provider);

  return { success: true, user };
}
