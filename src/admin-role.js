export function hasAdminRole(roles) {
  return Array.isArray(roles) && roles.some(role => typeof role === 'string' && role.trim().toLowerCase() === 'admin');
}
