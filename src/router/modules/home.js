import Layout from '@/layouts'
const home = [
  {
    path: '/',
    component: Layout,
    children: [
      {
        path: '/',
        name: 'homepage',
        component: () => import('@/views/index/index'),
        meta: { title: '', needLogin: false }
      }
    ]
  }
]
export default home
