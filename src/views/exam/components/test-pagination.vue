<template>
  <div class="pagination-wrapper">
    <div>
      <el-button plain size="small" @click="prev" v-if="topicIndex > 0">上一题</el-button>
    </div>
    <div>
      <el-button type="primary" size="small" @click="next" v-if="topicIndex + 1 < testCount"
        >下一题</el-button
      >
    </div>
  </div>
</template>

<script>
import { mapState } from 'vuex'
export default {
  computed: {
    ...mapState({
      testCount: state => state.exam.test_count,
      topicIndex: state => state.exam.topic_index
    })
  },
  methods: {
    // 下一题
    next() {
      this.$emit('next')
    },
    // 上一题
    prev() {
      this.$emit('prev')
    }
  }
}
</script>

<style lang="scss" scoped>
.pagination-wrapper {
  border-top: 1px solid #f7f7f7;
  padding: 24px 20px;
  display: flex;
  justify-content: space-between;
  .el-button {
    width: 140px;
  }
}
</style>
