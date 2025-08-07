// main.js - Handles credential generation and UI actions

function generateSecureRandomString(length) {
  const charset = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  const values = new Uint8Array(length);
  window.crypto.getRandomValues(values);
  for (let i = 0; i < length; i++) {
    result += charset[values[i] % charset.length];
  }
  return result;
}

function getSecureRandomInt(min, max) {
  const range = max - min + 1;
  const values = new Uint32Array(1);
  window.crypto.getRandomValues(values);
  return min + (values[0] % range);
}

function getRandomCluster() {
  const clusters = ['mt1', 'us2', 'eu', 'ap1', 'ap2', 'sa1'];
  const index = getSecureRandomInt(0, clusters.length - 1);
  return clusters[index];
}

function generateCredentials() {
  const now = new Date().toISOString();
  const credentials = {
    app_id: getSecureRandomInt(100000, 999999).toString(),
    key: `key-${now}-${generateSecureRandomString(16)}`,
    secret: `sec-${now}-${generateSecureRandomString(32)}`,
    cluster: getRandomCluster(),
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
