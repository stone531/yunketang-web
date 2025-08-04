import Layout from '@/layouts'
/**
 * @param name 路由名称, 必须设置,且不能重名
 * @param meta 路由元信息（路由附带扩展信息）
 * @param redirect 重定向地址, 访问这个路由时,自定进行重定向
 * @param meta.title 菜单名称
 * @param meta.needLogin 是否需要登录才能访问
 *
 * */
const live = [
  {
    path: '/buy',
    component: Layout,
    children: [
      {
        path: 'cart',
        component: () => import('@/views/buy/cart'),
        meta: { title: '我的购物车', needLogin: true }
      },
      {
        path: 'checkout',
        component: () => import('@/views/buy/checkout'),
        meta: { title: '我的购物车', needLogin: true }
      },
      {
        path: 'confirm',
        component: () => import('@/views/buy/confirm'),
        meta: { title: '提交订单', needLogin: true }
      },
      {
        path: 'course',
        component: () => import('@/views/buy/course'),
        meta: { title: '课程购买', needLogin: true }
      },
      {
        path: 'section',
        component: () => import('@/views/buy/section'),
        meta: { title: '课时购买', needLogin: true }
      },
      {
        path: 'exam',
        component: () => import('@/views/buy/exam'),
        meta: { needLogin: true }
      }
    ]
  }
]
export default live
