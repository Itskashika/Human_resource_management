import { ID } from "appwrite";
import { account } from "./config";

class AuthService {
 async login(email, password) {
  try {
    // Remove any existing session first
    await account.deleteSession("current");
  } catch (error) {
    // Ignore if no session exists
  }

  return await account.createEmailPasswordSession(email, password);
}
  async logout() {
    return await account.deleteSession("current");
  }

  async getCurrentUser() {
    try {
      return await account.get();
    } catch (error) {
      return null;
    }
  }

  // ✅ Correct order
  async createAccount(email, password, name) {
    return await account.create(
      ID.unique(),
      email,
      password,
      name
    );
  }
}

const authService = new AuthService();
export default authService;