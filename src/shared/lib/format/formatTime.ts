export function formatHour(timestampSeconds: number) {
  const date = new Date(timestampSeconds * 1000);
  return date.toLocaleTimeString("ko-KR", {
    hour: "2-digit",
    minute: "2-digit",
  });
}
