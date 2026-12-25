import api from './api.js';

const ENDPOINT = '/members';

export async function getAnggota() { return (await api.get(ENDPOINT)).data; }
export async function getAnggotaById(id) { return (await api.get(`${ENDPOINT}/${id}`)).data; }
export async function createAnggota(data) { return (await api.post(ENDPOINT, data)).data; }
export async function updateAnggota(id, data) { return (await api.put(`${ENDPOINT}/${id}`, data)).data; }
export async function deleteAnggota(id) { return (await api.delete(`${ENDPOINT}/${id}`)).data; }