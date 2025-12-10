import { createRouter, createWebHashHistory } from 'vue-router';
// 路由表：按需懒加载以减少首屏体积
const Home = () => import('../pages/home.vue');
const About = () => import('../pages/about.vue');
const routes = [
    {
        path: '/',
        name: 'home',
        component: Home,
        meta: { title: '首页' },
        // 可选的props配置，如果设置为true，会将路由参数传递给组件props
        // props: true,
    },
    {
        path: '/about',
        name: 'about',
        component: About,
        meta: { title: '关于' },
    },
];

// 路由实例：使用 hash 模式，附带基础滚动行为
const router = createRouter({
    history: createWebHashHistory(),
    routes,
    scrollBehavior: () => ({ top: 0 }),
});

// 可在此添加全局守卫等通用逻辑
// 路由守卫示例（优化点7：添加全局导航守卫）
// router.beforeEach((to, from, next) => {
//     // 动态修改页面标题
//     if (to.meta.title) {
//         document.title = to.meta.title;
//     }

//     // 登录验证示例
//     if (to.meta.requiresAuth && !isAuthenticated()) {
//         // 如果需要登录且未登录，重定向到登录页
//         next({ name: 'login' });
//     } else {
//         // 否则正常跳转
//         next();
//     }
// });
export default router;
