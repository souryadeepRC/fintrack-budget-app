import { account } from "./appwrite.config";
import { ID } from "appwrite";

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  email: string;
  password: string;
  name: string;
}

export interface AuthUser {
  $id: string;
  email: string;
  name: string;
}

class AuthService {
  /**
   * Register a new user
   */
  async register(credentials: RegisterCredentials): Promise<AuthUser> {
    try {
      // Create user account
      const response = await account.create({
        userId: "unique()",
        email: credentials.email,
        password: credentials.password,
        name: credentials.name,
      });

      // Create email session
      await this.login({
        email: credentials.email,
        password: credentials.password,
      });

      return {
        $id: response.$id,
        email: response.email,
        name: response.name,
      };
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Login user with email and password
   */
  async login(credentials: LoginCredentials): Promise<AuthUser> {
    try {
      // Create email session
      await account.createEmailPasswordSession({
        email: credentials.email,
        password: credentials.password,
      });

      // Get current user
      const user = await this.getCurrentUser();
      if (!user) {
        throw new Error("Failed to retrieve user after login");
      }
      return {
        $id: user.$id,
        email: user.email,
        name: user.name,
      };
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Get current authenticated user
   */
  async getCurrentUser(): Promise<AuthUser | null> {
    try {
      const user = await account.get();

      return {
        $id: user.$id,
        email: user.email,
        name: user.name,
      };
    } catch (error) {
      return null;
    }
  }

  /**
   * Logout current user
   */
  async logout(): Promise<void> {
    try {
      await account.deleteSessions();
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Handle and parse Appwrite errors
   */
  private handleError(error: any): Error {
    let message = "An error occurred";

    if (error.response) {
      message = error.response.message || message;
    } else if (error.message) {
      message = error.message;
    }

    return new Error(message);
  }
}

export default new AuthService();
