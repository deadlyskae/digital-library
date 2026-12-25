import AppHeader from '../components/AppHeader.js';

export default {
    name: 'BukuView',
    components: { AppHeader },
    template: `
    <div class="dashboard-page">
        <AppHeader />
        <main class="content">
            <h1>Data Buku</h1>
            <p class="welcome">Halaman pengelolaan data buku.</p>
            <section class="panel">
                <h2>Daftar Buku</h2>
                <p>Data buku akan diambil dari Laravel API pada Bagian B.</p>
            </section>
        </main>
    </div>
    `
};