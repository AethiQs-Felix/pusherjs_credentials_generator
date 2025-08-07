// main.js - Handles credential generation and UI actions

function generateSecureRandomString(length, seed) {
  const charset = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  let s = seed;
  for (let i = 0; i < length; i++) {
    // Simple LCG for pseudo-randomness
    s = (s * 9301 + 49297) % 233280;
    result += charset[s % charset.length];
  }
  return result;
}

function getSecureRandomInt(min, max, seed) {
  const range = max - min + 1;
  let s = (seed * 9301 + 49297) % 233280;
  return min + (s % range);
}

function getRandomCluster(seed) {
  const clusters = ['mt1', 'us2', 'eu', 'ap1', 'ap2', 'sa1'];
  const index = getSecureRandomInt(0, clusters.length - 1, seed);
  return clusters[index];
}

function generateCredentials() {
  const now = new Date().toISOString();
  const seed = Date.parse(now);
  const credentials = {
    app_id: getSecureRandomInt(100000, 999999, seed).toString(),
    key: `key-${now}-${generateSecureRandomString(16, seed)}`,
    secret: `sec-${now}-${generateSecureRandomString(32, seed + 1)}`,
    cluster: getRandomCluster(seed + 2),
    generated_at: now
  };

  window.currentCredentials = credentials;
  document.getElementById('credentialsOutput').textContent = JSON.stringify(credentials, null, 2);
}

function copyToClipboard() {
  if (!window.currentCredentials) return alert("Generate credentials first.");
  const text = JSON.stringify(window.currentCredentials, null, 2);
  navigator.clipboard.writeText(text).then(() => {
    alert("Copied to clipboard!");
  });
}

function downloadEnv() {
  if (!window.currentCredentials) return alert("Generate credentials first.");
  const c = window.currentCredentials;
  const envContent =
    `PUSHER_APP_ID=${c.app_id}\n` +
    `PUSHER_KEY=${c.key}\n` +
    `PUSHER_SECRET=${c.secret}\n` +
    `PUSHER_CLUSTER=${c.cluster}`;
  downloadFile(envContent, "pusher.env");
}

function downloadJson() {
  if (!window.currentCredentials) return alert("Generate credentials first.");
  const json = JSON.stringify(window.currentCredentials, null, 2);
  downloadFile(json, "pusher_credentials.json");
}

function downloadFile(content, filename) {
  const blob = new Blob([content], { type: 'text/plain' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
}

function copyEnvToClipboard() {
  if (!window.currentCredentials) return alert("Generate credentials first.");
  const c = window.currentCredentials;
  const envContent =
    `PUSHER_APP_ID=${c.app_id}\n` +
    `PUSHER_KEY=${c.key}\n` +
    `PUSHER_SECRET=${c.secret}\n` +
    `PUSHER_CLUSTER=${c.cluster}`;
  navigator.clipboard.writeText(envContent).then(() => {
    alert(".env copied to clipboard!");
  });
}

// Ensure functions are available globally for inline HTML event handlers
window.generateCredentials = generateCredentials;
window.copyToClipboard = copyToClipboard;
window.downloadEnv = downloadEnv;
window.downloadJson = downloadJson;
window.copyEnvToClipboard = copyEnvToClipboard;
