/**
 * Servicio para la API de Rick and Morty con Axios
 * https://rickandmortyapi.com/documentation
 */

import axios from 'axios';

const BASE_URL = 'https://rickandmortyapi.com/api';

export const rymClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const rymApi = {
  getCharacters: (page = 1) =>
    rymClient.get('/character', { params: { page } }).then((res) => res.data),

  getCharacter: (id) =>
    rymClient.get(`/character/${id}`).then((res) => res.data),

  getLocations: (page = 1) =>
    rymClient.get('/location', { params: { page } }).then((res) => res.data),

  getEpisodes: (page = 1) =>
    rymClient.get('/episode', { params: { page } }).then((res) => res.data),

  /** Obtiene todas las ubicaciones (todas las páginas de la API). */
  async getAllLocations() {
    const all = [];
    let page = 1;
    let hasMore = true;
    while (hasMore) {
      const { results, info } = await rymClient.get('/location', { params: { page } }).then((r) => r.data);
      all.push(...(results || []));
      hasMore = info?.next != null;
      page += 1;
    }
    return all;
  },

  /** Obtiene todos los episodios (todas las páginas de la API). */
  async getAllEpisodes() {
    const all = [];
    let page = 1;
    let hasMore = true;
    while (hasMore) {
      const { results, info } = await rymClient.get('/episode', { params: { page } }).then((r) => r.data);
      all.push(...(results || []));
      hasMore = info?.next != null;
      page += 1;
    }
    return all;
  },
};
