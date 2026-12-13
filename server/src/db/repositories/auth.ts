import { queryOne } from "../pool.js";
import type { AuthUser, UserRole } from "../../auth/jwt.js";

interface CredentialRow {
  id: string;
  password_hash: string;
  user_type: UserRole;
  gym_id: string | null;
  is_super_admin: boolean;
  full_name: string;
  phone: string | null;
  avatar_url: string | null;
  email: string | null;
  gym_name: string | null;
}

/** Resolve the effective role (super admins always route to /management). */
function toAuthUser(row: {
  id: string;
  user_type: UserRole;
  gym_id: string | null;
  is_super_admin: boolean;
  full_name: string;
  phone: string | null;
  avatar_url: string | null;
  email: string | null;
  gym_name: string | null;
}): AuthUser {
  return {
    id: row.id,
    role: row.is_super_admin ? "super_admin" : row.user_type,
    gymId: row.gym_id,
    isSuperAdmin: row.is_super_admin,
    fullName: row.full_name ?? "",
    phone: row.phone ?? null,
    avatarUrl: row.avatar_url ?? null,
    email: row.email ?? null,
    gymName: row.gym_name ?? null,
  };
}

export async function findCredentialByEmail(email: string) {
  const row = await queryOne<CredentialRow>(
    `SELECT u.id, u.password_hash, u.user_type, u.gym_id, u.is_super_admin,
            u.full_name, u.phone, u.avatar_url, u.email, g.name AS gym_name
       FROM user_credentials u
       LEFT JOIN gyms g ON g.id = u.gym_id
      WHERE lower(u.email) = lower($1)`,
    [email]
  );
  if (!row) return null;
  return { passwordHash: row.password_hash, user: toAuthUser(row) };
}

export async function findAuthUserById(profileId: string): Promise<AuthUser | null> {
  const row = await queryOne<Omit<CredentialRow, "password_hash">>(
    `SELECT u.id, u.user_type, u.gym_id, u.is_super_admin,
            u.full_name, u.phone, u.avatar_url, u.email, g.name AS gym_name
       FROM user_credentials u
       LEFT JOIN gyms g ON g.id = u.gym_id
      WHERE u.id = $1`,
    [profileId]
  );
  return row ? toAuthUser(row) : null;
}

export async function emailExists(email: string): Promise<boolean> {
  const row = await queryOne(
    "SELECT 1 FROM user_credentials WHERE lower(email) = lower($1)",
    [email]
  );
  return !!row;
}

/** Create a user (identity + credentials) in the single users table. */
export async function createUser(input: {
  email: string;
  passwordHash: string;
  fullName: string;
  userType: UserRole;
}): Promise<AuthUser> {
  const row = await queryOne<CredentialRow>(
    `INSERT INTO user_credentials (user_type, full_name, email, password_hash)
     VALUES ($1, $2, $3, $4)
     RETURNING id, user_type, gym_id, is_super_admin,
               full_name, phone, avatar_url, email, NULL::TEXT AS gym_name`,
    [input.userType, input.fullName, input.email, input.passwordHash]
  );
  return toAuthUser(row!);
}
