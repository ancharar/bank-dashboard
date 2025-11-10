export interface User {
  id: number;
  name: string;
  email: string;
}

let mockToken: string | null = null;

export async function login(email: string, password: string): Promise<{ user: User; token: string }> {
  // имитация задержки
  await new Promise((resolve) => setTimeout(resolve, 500));

  if (email === "user@example.com" && password === "password") {
    mockToken = "mock-jwt-token-123";
    return {
      user: { id: 1, name: "John Doe", email },
      token: mockToken,
    };
  } else {
    throw new Error("Invalid email or password");
  }
}

export async function logout(): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 200));
  mockToken = null;
}

export function getToken(): string | null {
  return mockToken;
}