import { createRouter, createWebHistory } from 'vue-router';
import { layouts } from './layouts/index';
import HomePage from './pages/Home.page.vue';
import NotFound from './pages/404.page.vue';
import { tools } from './tools';
import { config } from './config';
import { i18n } from './plugins/i18n.plugin';
import { routes as demoRoutes } from './ui/demo/demo.routes';

const toolsRoutes = tools.map(({ path, name, component, ...config }) => ({
  path,
  name,
  component,
  meta: { isTool: true, layout: layouts.toolLayout, name, ...config },
}));
const enToolsRoutes = tools.map(({ path, name, component, ...config }) => ({
  path: `/en${path}`,
  name: `en-${name}`,
  component,
  meta: { isTool: true, layout: layouts.toolLayout, name, ...config },
}));
const toolsRedirectRoutes = tools
  .filter(({ redirectFrom }) => redirectFrom && redirectFrom.length > 0)
  .flatMap(
    ({ path, redirectFrom }) => redirectFrom?.map(redirectSource => ({ path: redirectSource, redirect: path })) ?? [],
  );

const router = createRouter({
  history: createWebHistory(config.app.baseUrl),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomePage,
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('./pages/About.vue'),
    },
    {
      path: '/en',
      name: 'en-home',
      component: HomePage,
    },
    {
      path: '/en/about',
      name: 'en-about',
      component: () => import('./pages/About.vue'),
    },
    ...enToolsRoutes,
    ...toolsRoutes,
    ...toolsRedirectRoutes,
    ...(config.app.env === 'development' ? demoRoutes : []),
    { path: '/:pathMatch(.*)*', name: 'NotFound', component: NotFound },
  ],
});

router.beforeEach((to, from) => {
  const toEn = to.path === '/en' || to.path.startsWith('/en/');
  const fromEn = from.path === '/en' || from.path.startsWith('/en/');
  if (toEn) {
    i18n.global.locale.value = 'en';
  }
  else if (fromEn) {
    i18n.global.locale.value = 'zh';
  }
});

export default router;
