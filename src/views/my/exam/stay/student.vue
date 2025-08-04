<template>
  <div>
    <div class="exam-list">
      <el-table :data="examList" size="mini" header-row-class-name="table-header">
        <el-table-column label="试卷名称" width="260">
          <template slot-scope="scope">
            <div class="ellipsis">{{ scope.row.paper.title }}</div>
          </template>
        </el-table-column>
        <el-table-column label="考试时间" width="240">
          <template slot-scope="scope">
            {{ getFormateDate(scope.row.exam_stime, scope.row.exam_etime) }}
          </template>
        </el-table-column>
        <el-table-column label="已作答次数">
          <template slot-scope="scope">
            {{ scope.row.answer_count }}
          </template>
        </el-table-column>
        <el-table-column label="可作答次数">
          <template slot-scope="scope">
            {{ scope.row.exam_number || '无限制' }}
          </template>
        </el-table-column>
        <el-table-column label="状态">
          <template slot-scope="scope">
            <span v-if="scope.row.answer_count" class="correct">已作答</span>
            <span v-else>未作答</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="80">
          <template slot-scope="scope">
            <el-button @click="onExam(scope.row)" type="text" size="small">去考试</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
    <EduPagination @handleCurrentChange="handleCurrentChange" align="right"></EduPagination>
    <!-- 人脸验证 -->
    <EduFaceVerify
      v-if="faceVisible"
      :visible.sync="faceVisible"
      scene_key="exam"
      :scene_id="paperId"
      scene_type="1"
      @cancel="handleFaceSuccess"
    ></EduFaceVerify>
  </div>
</template>

<script>
import { parseTime } from '@/utils/filters.js'
import EduPagination from '@/components/EduPagination'
import EduFaceVerify from '@/components/EduFaceVerify'
import { mapGetters } from 'vuex'
export default {
  components: {
    EduPagination,
    EduFaceVerify
  },
  data() {
    return {
      examList: [],
      paperId: 0, // 考试id
      faceVisible: false
    }
  },
  computed: {
    ...mapGetters({
      faceStatus: 'projectSetting/getGlobFaceStatus'
    })
  },
  methods: {
    getUserExamStudentList() {
      this.$api.getUserExamRecordStudent(
        {
          page: this.$store.getters['paginate/page'],
          count: 12
        },
        res => {
          const { data } = res
          this.examList = data.data
          this.$store.dispatch('paginate/setPaginate', {
            listRows: 12,
            total: data.total
          })
        }
      )
    },
    // 分页
    handleCurrentChange() {
      this.getUserExamStudentList()
    },
    onExam(item) {
      if (item.exam_open == 1) {
        if (item.face_verification == 1) {
          this.paperId = item.paper.id
          this.faceEntrance()
        } else {
          this.$router.push({
            path: '/exam/paper/topic',
            query: {
              id: item.paper.id,
              type: 1
            }
          })
        }
      } else {
        this.$message.info('暂未开放')
      }
    },
    // 人脸验证成功
    handleFaceSuccess() {
      this.$router.push({
        path: '/exam/paper/topic',
        query: {
          id: this.paperId,
          type: 1
        }
      })
    },
    // 窗口
    faceEntrance() {
      // 已认证
      if (this.faceStatus) {
        this.$messageBox
          .confirm('请进行人脸验证', {
            type: 'none',
            center: true,
            confirmButtonText: '去验证'
          })
          .then(() => {
            this.faceVisible = true
          })
          .catch(() => {})
      } else {
        this.$messageBox
          .confirm('未完成人脸认证，请先去认证', {
            type: 'none',
            center: true,
            confirmButtonText: '去认证'
          })
          .then(() => {
            this.$router.push({
              path: '/my/profile/face_verify',
              query: {
                back: 1
              }
            })
          })
          .catch(() => {})
      }
    },
    getFormateDate(stime, etime) {
      if (this.$util.isUndef(stime) || this.$util.isUndef(etime)) return '永久有效'
      if (stime.toString().length === 10) stime *= 1000
      if (etime.toString().length === 10) etime *= 1000
      const now = new Date()
      const sdate = new Date(stime)
      const edate = new Date(etime)

      // 同一年
      const isSameYear = (timestamp1, timestamp2) => {
        return timestamp1.getFullYear() === timestamp2.getFullYear()
      }

      // 同一天
      const isSameDay = (timestamp1, timestamp2) => {
        return (
          timestamp1.getFullYear() === timestamp2.getFullYear() &&
          timestamp1.getMonth() === timestamp2.getMonth() &&
          timestamp1.getDate() === timestamp2.getDate()
        )
      }

      const cFormat = '{y}-{m}-{d} {h}:{i}'
      const mFormat = '{m}-{d} {h}:{i}'
      const hFormat = '{h}:{i}'

      // 今年
      if (isSameYear(now, sdate)) {
        if (isSameDay(sdate, edate)) {
          return parseTime(stime, mFormat) + '-' + parseTime(edate, hFormat)
        } else {
          return parseTime(stime, mFormat) + ' 至 ' + parseTime(edate, mFormat)
        }
      } else {
        if (isSameDay(sdate, edate)) {
          return parseTime(stime, cFormat) + '-' + parseTime(edate, hFormat)
        } else {
          return parseTime(stime, cFormat) + ' 至 ' + parseTime(edate, mFormat)
        }
      }
    }
  },
  mounted() {
    this.getUserExamStudentList()
  },
  destroyed() {
    this.$store.commit('paginate/SET_PAGINATE_DEFAULT')
  }
}
</script>

<style lang="scss" scoped>
.exam-list {
  margin-top: 16px;
  .el-table {
    ::v-deep .table-header th {
      background-color: #f6f9ff;
    }
  }
  .ellipsis {
    @include ellipsis();
  }
  .correct {
    color: $text-color-free;
  }
  .error {
    color: $text-color-error;
  }
}
</style>
