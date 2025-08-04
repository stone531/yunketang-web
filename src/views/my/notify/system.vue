<template>
  <div class="system">
    <my-tabs :tab-list="tabList">
      <template v-slot="{ row }">
        <li
          class="item pointer"
          :class="{ active: status === row.type }"
          @click="handleClickMenu(row)"
        >
          {{ row.title }}
        </li>
      </template>
      <el-link slot="right" type="info" :underline="false" @click="handleReadAll">一键已读</el-link>
    </my-tabs>
    <div class="system-list" v-if="systemMessageList.length">
      <el-row class="item" type="flex" v-for="item in systemMessageList" :key="item.id">
        <span class="badge" v-if="!item.is_read"></span>
        <div class="content">
          <div class="title">{{ item.title }}</div>
          <div class="text" @click="handleRead(item)">
            {{ item.content }}
            <!-- <el-link :underline="false" type="primary" href="">点击这里去观看</el-link> -->
          </div>
          <div class="time">
            {{ item.create_time | parseTime('{y}-{m}-{d} {h}:{i}:{s}') }}
          </div>
        </div>
      </el-row>
    </div>
    <edu-no-data :image="false" text="暂时没有系统消息哦~" v-else></edu-no-data>
    <edu-pagination @handleCurrentChange="handleCurrentChange"></edu-pagination>
  </div>
</template>

<script>
import MyTabs from '../components/myTab.vue'
import EduNoData from '@/components/EduNoData'
import EduPagination from '@/components/EduPagination'
export default {
  components: {
    MyTabs,
    EduNoData,
    EduPagination
  },
  inject: ['reload'],
  data() {
    return {
      tabList: [
        {
          type: '2',
          title: '全部'
        },
        {
          type: '1',
          title: '已读'
        },
        {
          type: '0',
          title: '未读'
        }
      ],
      systemMessageList: [],
      status: '2'
    }
  },
  computed: {
    notifyState() {
      let state = false
      for (let item of this.systemMessageList) {
        if (item.is_read == 0) {
          state = true
        }
      }
      return state
    }
  },
  mounted() {
    this.handleSystemMessageInfo()
  },
  methods: {
    handleSystemMessageInfo() {
      this.$api.getSystemMessage(
        {
          status: this.status,
          page: this.$store.getters['paginate/page'],
          count: 20
        },
        res => {
          let data = res.data
          this.systemMessageList = data.data
          this.$store.dispatch('paginate/setPaginate', {
            listRows: 20,
            total: data.total
          })
        }
      )
    },
    // 分页
    handleCurrentChange() {
      this.handleSystemMessageInfo()
    },
    // 点击读取消息
    handleRead(item) {
      if (item.is_read == 0) {
        this.$api.createMessageRead(
          {
            operate: 1,
            object: 1,
            id: item.id
          },
          res => {
            this.$message.success(res.msg, res => {
              this.handleSystemMessageInfo()
            })
          }
        )
      }
    },
    // 一键读取
    handleReadAll() {
      if (this.notifyState) {
        this.$api.createMessageRead(
          {
            operate: 2,
            object: 1
          },
          res => {
            this.$message.success(res.msg, res => {
              this.handleSystemMessageInfo()
            })
          }
        )
      }
    },
    handleClickMenu(data) {
      this.status = data.type
      this.$store.dispatch('paginate/setPaginate', {
        currentPage: 1
      })
      this.handleSystemMessageInfo()
    }
  },
  destroyed() {
    this.$store.commit('paginate/SET_PAGINATE_DEFAULT')
  }
}
</script>

<style lang="scss" scoped>
.system {
  .system-list {
    .item {
      padding: 15px 0;
      border-bottom: 1px solid $border-color-divider;
      .badge {
        margin-top: 6px;
        margin-right: 8px;
        width: 8px;
        height: 8px;
        background: $color-danger;
        border-radius: 50%;
      }
      .content {
        flex: 1;
      }
      .title {
        color: $text-color-import;
        font-size: 14px;
      }
      .text {
        margin-top: 8px;
        color: $text-color-import;
        font-size: 14px;
        line-height: 21px;
        cursor: pointer;
      }
      .time {
        margin-top: 5px;
        color: $text-color-secondary;
        font-size: 12px;
      }
    }
  }
}
</style>
