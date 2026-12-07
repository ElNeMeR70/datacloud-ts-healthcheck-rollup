export function aggregateHealth(checks) {
  const degraded = Object.values(checks).some(s => s !== 'healthy');
  return { status: degraded ? 'degraded' : 'healthy', httpCode: degraded ? 503 : 200, checks };
}
