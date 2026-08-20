// Local user identity management (no auth)
// Generates a persistent UUID stored in localStorage

const USER_ID_KEY = 'nutrivision_user_id';

export function getOrCreateUserId(): string {
  let id = localStorage.getItem(USER_ID_KEY);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(USER_ID_KEY, id);
  }
  return id;
}

export function getUserId(): string | null {
  return localStorage.getItem(USER_ID_KEY);
}
