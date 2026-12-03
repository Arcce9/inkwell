// Only the fields safe to show anyone — an allowlist, not a denylist,
// so a new User column can't leak by default.
export function toPublicUser(user) {
  return {
    id: user.id,
    displayName: user.displayName,
  };
}
