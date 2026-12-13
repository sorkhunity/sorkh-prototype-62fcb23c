// Global DB & Auth simulator using localStorage + React listeners
export interface DBRecord {
  id: string;
  created_at: string;
  updated_at: string;
  [key: string]: any;
}

const STORAGE_PREFIX = "barvin_academy_db_";

function getCollection(name: string): DBRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_PREFIX + name);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveCollection(name: string, data: DBRecord[]) {
  try {
    localStorage.setItem(STORAGE_PREFIX + name, JSON.stringify(data));
    // Dispatch storage event for multi-tab/component reactivity
    window.dispatchEvent(new Event("barvin_db_change"));
  } catch (err) {
    console.error("Error saving DB collection:", err);
  }
}

export const db = {
  async list(collection: string, opts?: { order?: { field: string; dir: "asc" | "desc" } }): Promise<DBRecord[]> {
    let rows = getCollection(collection);
    if (opts?.order) {
      const { field, dir } = opts.order;
      rows.sort((a, b) => {
        if (a[field] < b[field]) return dir === "asc" ? -1 : 1;
        if (a[field] > b[field]) return dir === "asc" ? 1 : -1;
        return 0;
      });
    }
    return rows;
  },

  async query(collection: string, opts?: {
    limit?: number;
    offset?: number;
    where?: Record<string, any>;
    search?: { q: string; fields: string[] };
    order?: { field: string; dir: "asc" | "desc" };
  }): Promise<{ rows: DBRecord[]; total: number; limit: number; offset: number }> {
    let rows = getCollection(collection);

    if (opts?.where) {
      rows = rows.filter(row => {
        return Object.entries(opts.where!).every(([key, val]) => row[key] === val);
      });
    }

    if (opts?.search && opts.search.q) {
      const q = opts.search.q.toLowerCase().trim();
      const fields = opts.search.fields;
      rows = rows.filter(row => {
        return fields.some(f => {
          const val = row[f];
          return val && String(val).toLowerCase().includes(q);
        });
      });
    }

    if (opts?.order) {
      const { field, dir } = opts.order;
      rows.sort((a, b) => {
        if (a[field] < b[field]) return dir === "asc" ? -1 : 1;
        if (a[field] > b[field]) return dir === "asc" ? 1 : -1;
        return 0;
      });
    }

    const total = rows.length;
    const limit = opts?.limit || 50;
    const offset = opts?.offset || 0;
    const sliced = rows.slice(offset, offset + limit);

    return { rows: sliced, total, limit, offset };
  },

  async get(collection: string, id: string): Promise<DBRecord | null> {
    const rows = getCollection(collection);
    return rows.find(r => r.id === id) || null;
  },

  async insert(collection: string, data: Record<string, any>): Promise<DBRecord> {
    const rows = getCollection(collection);
    const now = new Date().toISOString();
    const newRecord: DBRecord = {
      id: "rec_" + Math.random().toString(36).substring(2, 9),
      created_at: now,
      updated_at: now,
      ...data,
    };
    rows.unshift(newRecord);
    saveCollection(collection, rows);
    return newRecord;
  },

  async update(collection: string, id: string, patch: Record<string, any>): Promise<DBRecord | null> {
    const rows = getCollection(collection);
    let updated: DBRecord | null = null;
    const nextRows = rows.map(row => {
      if (row.id === id) {
        updated = {
          ...row,
          ...patch,
          updated_at: new Date().toISOString(),
        };
        return updated;
      }
      return row;
    });
    if (updated) {
      saveCollection(collection, nextRows);
    }
    return updated;
  },

  async remove(collection: string, id: string): Promise<boolean> {
    const rows = getCollection(collection);
    const filtered = rows.filter(r => r.id !== id);
    if (filtered.length !== rows.length) {
      saveCollection(collection, filtered);
      return true;
    }
    return false;
  },

  subscribe(collection: string, cb: () => void) {
    const handler = () => cb();
    window.addEventListener("barvin_db_change", handler);
    return () => {
      window.removeEventListener("barvin_db_change", handler);
    };
  }
};

// Auth system simulator
const AUTH_USER_KEY = "barvin_current_auth_user";

export const auth = {
  async me(): Promise<{ actorId: string | null; role: "owner" | "admin" | "member"; user: any | null }> {
    try {
      const raw = localStorage.getItem(AUTH_USER_KEY);
      if (!raw) return { actorId: null, role: "member", user: null };
      const user = JSON.parse(raw);
      return { actorId: user.id, role: user.role || "member", user };
    } catch {
      return { actorId: null, role: "member", user: null };
    }
  },

  async register(data: { name: string; email: string; password: string; profile?: any }): Promise<any> {
    const users = getCollection("users");
    const existing = users.find(u => u.email === data.email);
    if (existing) {
      throw new Error("این ایمیل قبلاً ثبت‌نام کرده است.");
    }

    const now = new Date().toISOString();
    const newUser = {
      id: "usr_" + Math.random().toString(36).substring(2, 9),
      name: data.name,
      email: data.email,
      role: users.length === 0 ? "owner" : "member", // First user is owner
      status: "active",
      profile: data.profile || { occupation: "", idea: "" },
      created_at: now,
      updated_at: now,
    };

    users.push(newUser);
    saveCollection("users", users);
    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(newUser));
    window.dispatchEvent(new Event("barvin_auth_change"));
    return newUser;
  },

  async login(credentials: { email: string; password: string }): Promise<any> {
    const users = getCollection("users");
    
    // Seed default demo accounts if not present
    if (users.length === 0) {
      const { seedDatabase } = await import("./seed");
      await seedDatabase();
      // Add default Sarah and Ali accounts
      const defaultUsers = [
        {
          id: "usr_sarah",
          name: "سارا رضایی",
          email: "sarah@market.com",
          role: "member",
          status: "active",
          profile: { occupation: "مدیر بازاریابی", idea: "پلتفرم رزرو آنلاین خدمات زیبایی و سالن‌ها" },
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        },
        {
          id: "usr_ali",
          name: "علی احمدی",
          email: "ali@design.ir",
          role: "member",
          status: "active",
          profile: { occupation: "طراح گرافیک", idea: "اپلیکیشن موبایل فروشگاهی صنایع دستی" },
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        },
        {
          id: "usr_admin",
          name: "مدیر باروین",
          email: "admin@barvin.academy",
          role: "owner",
          status: "active",
          profile: { occupation: "مدرس ارشد هوش مصنوعی", idea: "مدیریت آکادمی" },
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        }
      ];
      saveCollection("users", defaultUsers);
    }

    const allUsers = getCollection("users");
    const found = allUsers.find(u => u.email === credentials.email);
    if (!found) {
      throw new Error("کاربری با این ایمیل یافت نشد. لطفاً ثبت‌نام کنید.");
    }
    if (found.status === "suspended") {
      throw new Error("حساب کاربری شما معلق شده است. لطفاً با پشتیبانی تماس بگیرید.");
    }

    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(found));
    window.dispatchEvent(new Event("barvin_auth_change"));
    return found;
  },

  async logout(): Promise<void> {
    localStorage.removeItem(AUTH_USER_KEY);
    window.dispatchEvent(new Event("barvin_auth_change"));
  },

  async purchasePlan(data: { planId: string; planName: string; amount: number; currency: string }): Promise<any> {
    const current = await auth.me();
    if (!current.user) {
      throw new Error("لطفاً ابتدا وارد حساب کاربری خود شوید.");
    }

    const purchase = await db.insert("purchase_requests", {
      user_id: current.user.id,
      user_name: current.user.name,
      user_email: current.user.email,
      plan_id: data.planId,
      plan_name: data.planName,
      amount: data.amount,
      currency: data.currency || "تومان",
      status: "pending", // pending, approved, rejected
      admin_note: "",
    });

    return purchase;
  },

  async listPurchases(): Promise<any[]> {
    return db.list("purchase_requests", { order: { field: "created_at", dir: "desc" } });
  },

  async listUsers(search?: string): Promise<any[]> {
    const users = getCollection("users");
    if (!search) return users;
    const q = search.toLowerCase();
    return users.filter(u => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q));
  },

  async setUserStatus(userId: string, status: "active" | "suspended"): Promise<any> {
    const users = getCollection("users");
    let target: any = null;
    const updated = users.map(u => {
      if (u.id === userId) {
        target = { ...u, status, updated_at: new Date().toISOString() };
        return target;
      }
      return u;
    });
    if (target) {
      saveCollection("users", updated);
    }
    return target;
  },

  async setUserRole(userId: string, role: "owner" | "admin" | "member"): Promise<any> {
    const users = getCollection("users");
    let target: any = null;
    const updated = users.map(u => {
      if (u.id === userId) {
        target = { ...u, role, updated_at: new Date().toISOString() };
        return target;
      }
      return u;
    });
    if (target) {
      saveCollection("users", updated);
    }
    return target;
  },

  async reviewPurchase(purchaseId: string, status: "approved" | "rejected", note: string): Promise<any> {
    return db.update("purchase_requests", purchaseId, { status, admin_note: note });
  },

  subscribe(cb: () => void) {
    const handler = () => cb();
    window.addEventListener("barvin_auth_change", handler);
    return () => {
      window.removeEventListener("barvin_auth_change", handler);
    };
  }
};
