import api from './api.js';

// Sesuaikan dengan route di Postman / php artisan route:list --path=api
const ENDPOINT = '/books';

export async function getBuku() { return (await api.get(ENDPOINT)).data; }
export async function getBukuById(id) { return (await api.get(`${ENDPOINT}/${id}`)).data; }
export async function createBuku(data) { return (await api.post(ENDPOINT, data)).data; }
export async function updateBuku(id, data) { return (await api.put(`${ENDPOINT}/${id}`, data)).data; }
export async function deleteBuku(id) { return (await api.delete(`${ENDPOINT}/${id}`)).data; }