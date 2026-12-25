import AppHeader from '../components/AppHeader.js';
import { getAuthor } from '../services/authorService.js';

export default {
    name: 'AuthorView',
    components: { AppHeader },
    data() { return { items: [], loading: false, error: '' }; },
    methods: {
        async fetchData() {
            this.loading = true;
            this.error = '';
            try {
                const res = await getAuthor();
                this.items = Array.isArray(res) ? res : (Array.isArray(res.data) ? res.data : []);
            } catch (error) {
                console.error('Error mengambil author:', error);
                this.error = 'Gagal mengambil data author. Periksa koneksi API.';
            } finally {
                this.loading = false;
            }
        }
    },
    mounted() { this.fetchData(); },
    template: `
    <div class="dashboard-page">
        <AppHeader />
        <main class="content">
            <h1>Data Author</h1>
            <p class="welcome">Data author diperoleh dari Laravel REST API.</p>
            <section class="panel">
                <div class="table-header">
                    <h2>Daftar Author</h2>
                    <button class="btn-refresh" @click="fetchData" :disabled="loading">{{ loading ? 'Memuat...' : 'Refresh Data' }}</button>
                </div>
                <div v-if="loading" class="loading">Sedang mengambil data author...</div>
                <div v-else-if="error" class="error-message">{{ error }}</div>
                <div v-else-if="items.length === 0" class="empty-message">Belum ada data author.</div>
                <div v-else class="table-responsive">
                    <table class="data-table">
                        <thead><tr><th>No</th><th>Nama Author</th><th>Dibuat</th></tr></thead>
                        <tbody>
                            <tr v-for="(item, index) in items" :key="item.id ?? index">
                                <td>{{ index + 1 }}</td>
                                <td>{{ item.name ?? '-' }}</td>
                                <td>{{ item.created_at ? item.created_at.slice(0, 10) : '-' }}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>
        </main>
    </div>
    `
};