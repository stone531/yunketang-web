<template>
  <div>
    <my-tabs :tab-list="tabList">
      <template v-slot="{ row }">
        <li
          class="item pointer"
          :class="{ active: routePath === row.path }"
          @click="handleClickMenu(row)"
        >
          {{ row.title }}
        </li>
      </template>
      <el-button slot="right" type="primary" size="mini" @click="handleAddCourse"
        >添加课程</el-button
      >
    </my-tabs>
    <transition name="fade-transform" mode="out-in">
      <router-view />
    </transition>
  </div>
</template>

<script>
import MyTabs from '../../components/myTab.vue'
export default {
  components: {
    MyTabs
  },
  data() {
    return {
      tabList: [
        {
          path: '/my/classes/teach/list',
          title: '全部'
        },
        {
          path: '/my/classes/teach/video',
          title: '点播'
        },
        {
          path: '/my/classes/teach/live',
          title: '直播'
        }
      ]
    }
  },
  computed: {
    routePath() {
      return this.$route.path
    }
  },
  methods: {
    handleClickMenu(data) {
      this.$router.push({
        path: data.path
      })
    },
    // 添加课程
    handleAddCourse() {
      this.$router.push({
        path: '/my/classes/teach/create'
      })
    }
  }
}
</script>

<style></style>
