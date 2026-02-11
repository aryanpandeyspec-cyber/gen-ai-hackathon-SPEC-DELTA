import { v4 as uuidv4 } from 'uuid';
import bcrypt from 'bcryptjs';

export interface UserData {
  id: string;
  email: string;
  password: string;
  name: string;
  createdAt: Date;
}

class UserStore {
  private users: Map<string, UserData> = new Map();
  private emailIndex: Map<string, string> = new Map();

  constructor() {
    // Add demo user
    this.createUser('demo@vidyamitra.com', 'demo123', 'Demo User');
  }

  async createUser(email: string, password: string, name: string): Promise<UserData> {
    if (this.emailIndex.has(email)) {
      throw new Error('User already exists');
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user: UserData = {
      id: uuidv4(),
      email,
      password: hashedPassword,
      name,
      createdAt: new Date(),
    };

    this.users.set(user.id, user);
    this.emailIndex.set(email, user.id);
    return user;
  }

  async findByEmail(email: string): Promise<UserData | null> {
    const userId = this.emailIndex.get(email);
    return userId ? this.users.get(userId) || null : null;
  }

  async findById(id: string): Promise<UserData | null> {
    return this.users.get(id) || null;
  }

  async validatePassword(email: string, password: string): Promise<UserData | null> {
    const user = await this.findByEmail(email);
    if (!user) return null;

    const isValid = await bcrypt.compare(password, user.password);
    return isValid ? user : null;
  }
}

export const userStore = new UserStore();
