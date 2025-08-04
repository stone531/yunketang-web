import Layout from '@/layouts'
const news = [
  {
    path: '/topic',
    component: Layout,
    children: [
      {
        path: '/',
        name: 'topic',
        component: () => import('@/views/topic/home'),
        meta: { title: '资讯', needLogin: false }
      },
      {
        path: '/topic/details',
        component: () => import('@/views/topic/detail'),
        meta: { title: '资讯详情', needLogin: false }
      }
    ]
  }
]
export default news
