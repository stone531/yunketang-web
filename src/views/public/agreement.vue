<template>
  <div class="single container" v-wechat-title="getGlobalTitle + ' - ' + data.title">
    <h2 class="title">{{ data.title }}</h2>
    <div class="single-wrap" v-html="data.content"></div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
export default {
  data() {
    return {
      data: {
        title: '',
        content: ''
      }
    }
  },
  computed: {
    ...mapGetters({
      getGlobalTitle: 'projectSetting/getGlobTitle'
    })
  },
  created() {
    this.handleGetAgreement()
  },
  methods: {
    handleGetAgreement() {
      this.$api.getAgreementFetch(this.$route.params.key, res => {
        this.data = res.data
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.single {
  margin-top: 10px;
  background-color: #fff;
  .iframe-wrapper {
    height: calc(100vh - 193px);
  }
  .title {
    margin: 0;
    height: 60px;
    line-height: 60px;
    padding: 0 15px;
    font-size: 22px;
    font-weight: 500;
    color: $text-color-import;
    border-bottom: 1px solid #f4f4f4;
  }
  .single-wrap {
    min-height: 500px;
    padding: 20px 15px;
    font-size: 14px;
    font-weight: 400;
    color: #303133;
    line-height: 24px;
    letter-spacing: 1px;
  }
}
</style>
