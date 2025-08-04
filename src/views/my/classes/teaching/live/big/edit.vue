<template>
  <div class="live-section-edit">
    <my-tabs :tab-list="tabList"></my-tabs>
    <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="92px" size="mini">
      <el-form-item label="课时名称" prop="title">
        <el-input
          v-model="ruleForm.title"
          placeholder="请输入课时名称"
          :disabled="liveEnd"
        ></el-input>
      </el-form-item>
      <el-form-item label="课时价格" prop="price">
        <el-input-number
          v-model="ruleForm.price"
          :precision="2"
          :step="1"
          :max="10000"
          :disabled="liveEnd"
        ></el-input-number>
      </el-form-item>
      <el-form-item label="开课日期" prop="date">
        <el-date-picker
          :disabled="liveEnd"
          v-model="ruleForm.date"
          type="date"
          placeholder="开课日期"
        >
        </el-date-picker>
      </el-form-item>
      <el-form-item label="开课时间" prop="time">
        <el-time-picker
          :disabled="liveEnd"
          is-range
          v-model="ruleForm.time"
          range-separator="至"
          start-placeholder="开始时间"
          end-placeholder="结束时间"
          placeholder="选择时间范围"
          format="HH:mm"
        >
        </el-time-picker>
      </el-form-item>
      <el-form-item label="学时" prop="title">
        <el-input-number
          v-model="ruleForm.class_hour"
          :step="1"
          :max="1000"
          :disabled="liveEnd"
        ></el-input-number>
      </el-form-item>
      <el-form-item label="回放视频" v-if="liveEnd && live_provider === 2">
        <edu-upload
          :args="argsMaterial"
          :value.sync="ruleForm.playback_id"
          :fileList="playbackFileList"
        ></edu-upload>
      </el-form-item>
      <el-form-item>
        <el-button @click="handleSubmitForm('ruleForm')" size="mini" type="primary">保存</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script>
import { parseTime } from '@/utils/filters.js'
import MyTabs from '../../../../components/myTab.vue'
import EduUpload from '@/components/EduUpload'
export default {
  components: {
    MyTabs,
    EduUpload
  },
  data() {
    return {
      tabList: [
        {
          title: '编辑课时'
        }
      ],
      rules: {
        title: [{ required: true, message: '请输入名称', trigger: 'blur' }],
        price: [{ required: true, message: '请输入价格', trigger: 'blur' }],
        class_hour: [{ required: true, message: '请输入学时', trigger: 'blur' }],
        date: [
          {
            required: true,
            message: '请选择日期',
            trigger: 'change'
          }
        ],
        time: [
          {
            required: true,
            message: '请选择时间',
            trigger: 'change'
          }
        ]
      },
      ruleForm: {
        title: '',
        price: '',
        date: '',
        time: ['', ''],
        class_hour: '',
        playback_id: 0
      },
      argsMaterial: {
        limit: 1,
        upload_type: 'textList',
        placeholder: '',
        accept: 'video/*'
      },
      playbackFileList: [],
      liveEnd: false,
      live_provider: 0
    }
  },
  created() {
    this.handlerCourseSectionData()
  },
  methods: {
    switchTime(date, time) {
      let ndata = parseTime(date, '{y}-{m}-{d}')
      let stime = parseTime(time, '{h}:{i}')
      let stamp = new Date(ndata + ' ' + stime)
      return stamp / 1000
    },
    // 课时编辑
    handleSubmitForm(formName) {
      this.$refs[formName].validate(valid => {
        if (valid) {
          this.$api.updateTeacherCourseSectionData(
            this.$route.params.id,
            this.$route.query.id,
            {
              title: this.ruleForm.title,
              price: this.ruleForm.price,
              start_time: this.switchTime(this.ruleForm.date, this.ruleForm.time[0]),
              end_time: this.switchTime(this.ruleForm.date, this.ruleForm.time[1]),
              class_hour: this.ruleForm.class_hour,
              playback_id: this.ruleForm.playback_id
            },
            res => {
              this.$message.success(res.msg)
              this.$router.push({
                path: '/my/classes/teach/live/big/' + this.$route.params.id
              })
            }
          )
        }
      })
    },
    handlerCourseSectionData() {
      this.$api.getTeacherCourseSectionData(this.$route.params.id, this.$route.query.id, res => {
        let data = res.data
        this.ruleForm.title = data.title
        this.ruleForm.price = data.price
        this.ruleForm.class_hour = data.class_hour
        this.ruleForm.date = new Date(data.start_time * 1000)
        this.ruleForm.time = [new Date(data.start_time * 1000), new Date(data.end_time * 1000)]
        this.liveEnd = Boolean(data.is_end)
        this.live_provider = data.live_provider
        if (!this.$util.isEmpty(data.playback_data)) {
          this.ruleForm.playback_id = data.playback_data.attach_id
          this.playbackFileList = [
            {
              name: data.playback_data.savename,
              url: data.playback_data.fileurl
            }
          ]
        }
      })
    }
  }
}
</script>

<style lang="scss">
.live-section-edit {
  .el-form {
    .el-form-item {
      .el-input {
        width: 224px;
      }
      .el-input-number--mini {
        width: 160px;
      }
      .el-input-number .el-input {
        width: auto;
      }
      .el-form-item__label {
        font-size: 12px;
      }
    }
  }
}
</style>
