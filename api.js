/* Adaptateur réseau : connexion directe, soumise à CORS, sans proxy ni contournement. */
(() => {
  'use strict';
  const base = new URL(window.CHATBOT_API_BASE);
  if (base.protocol !== 'https:' || base.username || base.password) throw new Error('Adresse API HTTPS requise.');
  const endpoint = path => new URL(path, base.origin).href;
  async function request(path, options) {
    try {
      return await fetch(endpoint(path), { ...options, mode: 'cors', credentials: 'omit', cache: 'no-store', redirect: 'error' });
    } catch (error) {
      if (error.name === 'AbortError') throw error;
      throw new Error('Impossible de joindre le serveur externe. Vérifiez la connexion et les autorisations CORS.');
    }
  }
  async function configuration() {
    const response = await request('/api/config', { headers: { Accept: 'application/json' } });
    if (!response.ok) throw new Error(`Configuration indisponible (HTTP ${response.status}).`);
    const config = await response.json();
    if (!config || !Array.isArray(config.models) || !config.temperature || !config.limits) throw new Error('Configuration du serveur incompatible.');
    return { ...config, search: { available: false, reason: 'Recherche web désactivée dans cette interface.' } };
  }
  async function chat(payload, signal) {
    const response = await request('/api/chat', {
      method: 'POST', signal,
      headers: { 'Content-Type': 'application/json', Accept: 'text/event-stream' },
      body: JSON.stringify({ messages: payload.messages, model: payload.model, temperature: payload.temperature, search: false })
    });
    if (response.ok && !response.headers.get('content-type')?.includes('text/event-stream')) throw new Error('Le serveur n’a pas renvoyé un flux de conversation compatible.');
    return response;
  }
  window.MELH_API = Object.freeze({ configuration, chat, endpoint });
})();
