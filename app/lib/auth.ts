// src/lib/auth.ts
import 'server-only';

/**
 * For APIFoundation development, we use this to simulate 
 * the current authenticated user. This ensures Step 5 and 6 
 * have consistent user data to work with.
 */
export async function getSession() {
  return {
    user: {
      id: "user_admin_01", // Change from 1 to a String
      name: "Admin User",
      email: "admin@apifoundation.com",
      role: "ADMIN",
    },
    expires: new Date(Date.now() + 3600 * 1000).toISOString(),
  };
}

/**
 * Middleware-style check to ensure core functionality 
 * only runs for authorized users.
 */
export async function verifySession() {
  const session = await getSession();
  
  if (!session || !session.user) {
    throw new Error("Unauthorized: APIFoundation requires a valid session.");
  }

  return session.user;
}