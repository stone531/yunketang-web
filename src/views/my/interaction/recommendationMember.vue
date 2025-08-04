<template>
  <div>
    <my-tabs :tab-list="tabList"></my-tabs>
    <div>成员</div>
  </div>
</template>

<script>
import MyTabs from '../components/myTab.vue'
export default {
  components: {
    MyTabs
  },
  data() {
    return {
      tabList: [
        {
          url: '/my/interaction/my_recommendation',
          title: '二维码'
        },
        {
          url: '/my/interaction/recommendation_member',
          title: '成员'
        }
      ]
    }
  }
}
</script>

<style lang="scss" scoped></style>
