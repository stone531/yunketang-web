<template>
  <div class="exam-container">
    <div class="exam-main">
      <div class="exam-major">
        <div class="exam-major__text">{{ specialtyTitle }}</div>
        <el-button type="primary" size="mini" round @click="dialogVisible = true"
          >切换专业</el-button
        >
      </div>
      <div class="exam-screen">
        <div class="exam-screen__item">
          <div class="exam-screen__item-lebal">分类：</div>
          <div class="exam-screen__item-ategory">
            <EduCategory @patch="handleCategory" :list="categoryList"></EduCategory>
          </div>
        </div>
        <div class="exam-screen__item">
          <div class="exam-screen__item-lebal">类型：</div>
          <div class="exam-screen__item-module">
            <div
              class="exam-screen__item-btn"
              :class="[{ active: routeName == item.id }]"
              v-for="item in moduleList"
              :key="item.id"
              @click="clickModuleItem(item.id, item.module_type)"
            >
              {{ item.title }}
            </div>
          </div>
        </div>
      </div>
      <slot></slot>
    </div>
    <div class="sidebar-wrap">
      <div class="sidebar-top">
        <div
          class="sidebar-top__item"
          v-for="item in sideList"
          :key="item.path"
          @click="clickSideItem(item.path)"
        >
          <div class="bitmap"><img :src="item.img" alt="" /></div>
          <div class="field">{{ item.title }}</div>
        </div>
      </div>
      <!-- 广告位 -->
      <!-- <div class="sidebar-advertising">
        <edu-image src=""></edu-image>
      </div> -->
    </div>

    <el-dialog title="切换专业" :visible.sync="dialogVisible" top="30vh" width="500px">
      <el-row type="flex" :gutter="14" class="dialog-major">
        <div class="dialog-major-item" v-for="item in categoryTopList" :key="item.id">
          <span
            class="text"
            :class="[{ active: specialtyId === item.id }]"
            @click="clickCategoryItem(item)"
            >{{ item.title }}</span
          >
        </div>
      </el-row>
    </el-dialog>
  </div>
</template>

<script>
import EduCategory from '@/components/EduCategory'
export default {
  components: {
    EduCategory
  },
  data() {
    return {
      moduleList: [],
      categoryList: [],
      categoryTopList: [],
      dialogVisible: false,
      tabList: [
        {
          title: '专项练习',
          name: 'exam_special'
        },
        {
          title: '公开考试',
          name: 'exam_paper'
        },
        {
          title: '知识点练习',
          name: 'exam_point'
        },
        {
          title: '套卷练习',
          name: 'exam_rollup'
        }
      ],
      sideList: [
        {
          title: '考试记录',
          img: require('@/assets/images/exam/exam_record.png'),
          path: '/my/exam/my_exams'
        },
        {
          title: '题目收藏',
          img: require('@/assets/images/exam/exam_topic.png'),
          path: '/my/exam/collected_topics'
        },
        {
          title: '错题本',
          img: require('@/assets/images/exam/exma_wrongtopic.png'),
          path: '/my/exam/wrong'
        }
      ],
      specialtyTitle: '',
      specialtyId: 0, // 专业id
      categoryId: 0, // 分类id
      moduleId: 0, // 板块
      moduleType: 0
    }
  },
  computed: {
    routeName() {
      return this.$route.query.id
    },
    routeCategory() {
      return this.$route.query.vid
    }
  },
  methods: {
    // 板块列表
    getModuleList() {
      this.$api.getExamModuleList(res => {
        this.moduleList = res.data
        this.moduleId = this.routeName
        if (this.$util.isEmpty(this.moduleId)) {
          let item = this.moduleList.find((item, index) => index == 0)
          if (item) {
            this.moduleId = item.id
          }
        }
        let module_type = this.moduleList.find(item => item.id == this.moduleId)
        if (module_type) {
          this.moduleType = module_type.module_type
        }
        this.getCategoryInfo()
      })
    },
    // 获取分类数据
    getCategoryInfo() {
      this.$api.getExamCategoryTop(res => {
        const { data } = res
        if (data.length > 0) {
          if (this.routeCategory) {
            let { id, title } = data.find(item => item.id == this.routeCategory)
            this.specialtyId = id
            this.specialtyTitle = title
          } else {
            let { id, title } = data[0]
            this.specialtyId = id
            this.specialtyTitle = title
          }
          this.categoryTopList = data
          this.getCategorySecond(this.specialtyId)
          this.handleCategory(this.specialtyId)
        }
      })
    },
    getCategorySecond(id) {
      this.$api.getExamCategoryTree({ pid: id }, res => {
        const { data: tree } = res
        this.categoryList = tree
      })
    },
    // 分类
    handleCategory(val) {
      this.$emit('change', {
        cid: val,
        mid: this.moduleId,
        vid: this.specialtyId
      })
      this.categoryId = val
      let router = {
        1: '/exam/point',
        2: '/exam/special',
        3: '/exam/paper',
        4: '/exam/rollup'
      }
      this.$router.push({
        path: router[this.moduleType],
        query: {
          id: this.moduleId,
          vid: this.specialtyId,
          category: val
        }
      })
    },
    // 切换专业
    clickCategoryItem(data) {
      const { id, title } = data
      this.dialogVisible = false
      this.specialtyId = id
      this.specialtyTitle = title
      this.getCategorySecond(id)
      this.handleCategory(id)
      this.$router.push({
        query: {
          id: this.moduleId,
          vid: id,
          category: this.categoryId
        }
      })
    },
    // 点击tab菜单
    clickModuleItem(id, type) {
      this.moduleId = id
      let router = {
        1: '/exam/point',
        2: '/exam/special',
        3: '/exam/paper',
        4: '/exam/rollup'
      }
      this.$router.push({
        path: router[type],
        query: {
          id: id,
          vid: this.specialtyId,
          category: this.specialtyId
        }
      })
    },
    // 点击侧边栏菜单
    clickSideItem(name) {
      this.$globalToLogin(() => {
        this.$router.push({ path: name })
      })
    }
  },
  created() {
    this.getModuleList()
  }
}
</script>

<style lang="scss" scoped>
.exam-container {
  width: 1200px;
  margin: 10px auto 0;
  display: flex;
  align-items: flex-start;
  .exam-main {
    width: 926px;
    .exam-major {
      background-color: #ffffff;
      display: flex;
      align-items: center;
      padding: 16px 30px;
      .exam-major__text {
        color: $text-color-import;
        font-size: 16px;
        margin-right: 15px;
      }
    }
    .exam-screen {
      margin-top: 10px;
      background-color: #ffffff;
      padding: 20px 30px;
      .exam-screen__item {
        display: flex;
        align-items: flex-start;
      }
      .exam-screen__item-lebal {
        margin-right: 10px;
        font-size: 14px;
        font-weight: 400;
        white-space: nowrap;
        color: $text-color-auxiliary;
        padding: 6px 0;
        line-height: 1;
      }
      .exam-screen__item-ategory {
        flex: 1;
      }
      .exam-screen__item-module {
        flex: 1;
        display: flex;
        flex-wrap: wrap;
      }
      .exam-screen__item-btn {
        margin-right: 10px;
        font-size: 14px;
        font-weight: 400;
        line-height: 1;
        color: #303133;
        padding: 6px 11px;
        cursor: pointer;
        &:hover {
          @include edu-color-auxiliary;
        }
        &.active {
          @include edu-color-auxiliary;
          background: #f7f7f7;
          border-radius: 13px;
        }
      }
    }
  }
  .sidebar-wrap {
    width: 260px;
    margin-left: auto;
    .sidebar-top {
      padding: 20px 24px;
      background-color: #ffffff;
      display: flex;
      justify-content: space-between;
      .sidebar-top__item {
        display: flex;
        flex-direction: column;
        align-items: center;
        cursor: pointer;
        .bitmap {
          width: 45px;
          height: 45px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .field {
          margin-top: 10px;
          font-size: 13px;
          font-weight: 400;
          color: $text-color-import;
        }
      }
      .sidebar-top__item:nth-child(1) .bitmap {
        background-color: #edf3ff;
      }
      .sidebar-top__item:nth-child(2) .bitmap {
        background-color: #f9ebe5;
      }
      .sidebar-top__item:nth-child(3) .bitmap {
        background-color: #e4e5ff;
      }
    }
    .sidebar-advertising {
      padding: 20px 13px;
      display: flex;
      background-color: #ffffff;
      margin-top: 10px;
      .el-image {
        width: 100%;
        height: 130px;
      }
    }
  }
  .dialog-major {
    flex-wrap: wrap;
    .dialog-major-item {
      padding: 10px;
      display: flex;
      .text {
        font-size: 13px;
        font-weight: 400;
        color: $text-color-secondary;
        line-height: 1;
        padding: 7px 13px;
        cursor: pointer;
        border-radius: 15px;
        border: 1px solid $border-color-wireframe;
      }
      .active {
        color: #ffffff;
        @include edu-color-primary(border-color);
        @include edu-color-primary(background-color);
      }
    }
  }
}
</style>
