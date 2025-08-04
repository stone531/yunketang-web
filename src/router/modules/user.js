import Layout from '@/layouts'
const user = [
  {
    path: '/user',
    component: Layout,
    children: [
      {
        path: '',
        component: () => import('@/views/user/index'),
        meta: { title: '用户主页', needLogin: false }
      }
    ]
  }
]

export default user
