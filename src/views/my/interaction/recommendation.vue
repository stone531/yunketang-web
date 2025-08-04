<template>
  <div class="recommendation">
    <my-tabs :tab-list="tabList"></my-tabs>
    <el-row type="flex" justify="center">
      <div class="recommendation-bg"></div>
    </el-row>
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

<style lang="scss" scoped>
.recommendation {
  .recommendation-bg {
    width: 299px;
    height: 494px;
    background-image: url('../../../assets/images/public/erweima.png');
  }
}
</style>
