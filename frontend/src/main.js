import LoginView from './views/LoginView.js';
import DashboardView from './views/DashboardView.js';
import BukuView from './views/BukuView.js';
import AnggotaView from './views/AnggotaView.js';
import AuthorView from './views/AuthorView.js';

const { createApp } = window.Vue;
const { createRouter, createWebHashHistory } = window.VueRouter;

const routes = [
    { path: '/', redirect: '/login' },
    { path: '/login', component: LoginView },
    { path: '/dashboard', component: DashboardView },
    { path: '/buku', component: BukuView },
    { path: '/anggota', component: AnggotaView },
    { path: '/author', component: AuthorView }
];

const router = createRouter({
    history: createWebHashHistory(),
    routes
});

const app = createApp({
    name: 'PerpustakaanApp',
    template: `<router-view></router-view>`
});

app.use(router);
app.mount('#app');