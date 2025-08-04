<template>
  <div class="question-wrapper" :class="[classType[qType], { 'question-border': is_border }]">
    <div class="question-header">
      <div class="stem">
        <template v-if="question.topic_level == 1">
          <div class="index">{{ ` ${qIndex}、` }}</div>
        </template>
        <template v-else>
          <div class="index" v-if="$util.inArray(qType, [6, 7])">{{ ` ${qIndex}、` }}</div>
          <div class="index" v-else>{{ `(${qIndex})、` }}</div>
        </template>
        <div class="subject">
          <div class="type-text">{{ question.question_type_text }}</div>
          <div class="score">{{ `(${qScore}分)` }}</div>
          <div class="title" v-html="question.title"></div>
        </div>
      </div>
      <template v-if="!$util.isEmpty(question.material)">
        <div class="question-player">
          <div
            class="item"
            :class="material.type"
            v-for="(material, index) in question.material"
            :key="index"
          >
            <BaseAudio
              :fileurl="material.src"
              :index="index"
              :topicIndex="topicIndex"
              :uniIndex="`play_${question.id}_${index}`"
              v-if="material.type === 'audio'"
            ></BaseAudio>
            <BaseVideo
              :index="index"
              :topicIndex="topicIndex"
              :uniIndex="`play_${question.id}_${index}`"
              v-if="material.type === 'video'"
            >
              <source :src="material.src" type="video/mp4" />
            </BaseVideo>
          </div>
        </div>
      </template>
      <div class="collection">
        <i
          v-if="is_collected"
          :class="topicCollected == 1 ? 'edu-icon-shoucang1' : 'edu-icon-collect'"
          @click="changeCollected"
        ></i>
      </div>
    </div>
    <!-- 单选/判断 -->
    <div class="question-body" v-if="$util.inArray(qType, [1, 2])">
      <el-radio-group v-model="current_field.radio" @change="handleChange($event, question)">
        <el-radio :label="`${item.id}`" v-for="item in question.options" :key="item.id">
          <span class="key">{{ `${item.key}.` }}</span>
          <div v-html="item.value" class="content"></div>
        </el-radio>
      </el-radio-group>
    </div>
    <!-- 多选 -->
    <div class="question-body" v-else-if="$util.inArray(qType, [3, 4])">
      <el-checkbox-group v-model="current_field.checkList" @change="handleChange($event, question)">
        <el-checkbox :label="`${item.id}`" v-for="item in question.options" :key="item.id">
          <span class="key">{{ `${item.key}.` }}</span>
          <div v-html="item.value" class="content"></div>
        </el-checkbox>
      </el-checkbox-group>
    </div>
    <!-- 填空 -->
    <el-row type="flex" :gutter="50" class="question-body" v-else-if="qType == 5">
      <el-col :span="12" v-for="item in question.options" :key="item">
        <div class="filling-item">
          <span class="filling-index">{{ `(${item.number})` }}</span>
          <el-input
            v-model="current_field.checkList[item.number - 1]"
            size="small"
            @input="handleChange($event, question)"
            placeholder="请输入内容"
            class="filling-input"
          ></el-input>
        </div>
      </el-col>
    </el-row>
    <!-- 材料 -->
    <div class="question-body" v-else-if="qType == 6">
      <Question
        v-for="(topic, que_index) in question.topics"
        :key="topic.id"
        :question="topic"
        :qIndex="que_index + 1"
        :qType="topic.question_type"
        :qScore="topicInfo.sub_topics ? topicInfo.sub_topics[que_index].score : 0"
        :is_border="true"
        :is_collected="false"
        @change="handleChange($event, topic)"
      ></Question>
    </div>
    <!-- 完形填空 -->
    <div class="question-body" v-else-if="qType == 7">
      <template v-if="!$util.isEmpty(question.topics)">
        <div class="protype-item" v-for="(topic, index) in question.topics" :key="index">
          <span class="protype-index">{{ `${index + 1}.` }}</span>
          <el-radio-group
            v-model="current_field.checkList[index]"
            @change="handleChange($event, topic)"
          >
            <el-radio :label="`${item.id}`" v-for="item in topic.options" :key="item.id">
              <span class="key">{{ `${item.key}.` }}</span>
              <div v-html="item.value" class="content"></div>
            </el-radio>
          </el-radio-group>
        </div>
      </template>
    </div>
    <!-- 解答 -->
    <div class="question-body" v-else-if="qType == 8">
      <el-input
        type="textarea"
        placeholder="请输入内容"
        v-model="current_field.radio"
        :autosize="{ minRows: 2, maxRows: 6 }"
        @input="handleChange($event, question)"
      ></el-input>
    </div>
  </div>
</template>

<script>
import { mapState, mapGetters } from 'vuex'
import BaseAudio from './baseAudio'
import BaseVideo from './baseVideo'
export default {
  name: 'Question',
  components: {
    BaseAudio,
    BaseVideo
  },
  props: {
    // 试题数据
    question: {
      type: Object,
      default: function() {
        return {}
      }
    },
    // 试题的题号
    qIndex: {
      type: Number,
      default: 0
    },
    // 试题的类型
    qType: {
      type: Number,
      default: 0
    },
    // 试题的分数
    qScore: {
      type: Number,
      default: 0
    },
    // 是否显示收藏
    is_collected: {
      type: Boolean,
      default: false
    },
    // 是否显示试题的下边框
    is_border: {
      type: Boolean,
      default: false
    },
    level: {
      type: Number,
      default: 0
    }
  },
  data() {
    return {
      classType: {
        1: 'question-radio',
        2: 'question-radio',
        3: 'question-select',
        4: 'question-select',
        5: 'question-filling',
        6: 'question-material',
        7: 'question-protype',
        8: 'question-answer'
      },
      current_field: { radio: '', checkList: [] }
    }
  },
  computed: {
    ...mapState({
      topicIndex: state => state.exam.topic_index,
      topicId: state => state.exam.topic_id,
      examAnswer: state => state.exam.test_answer,
      topicCollected: state => state.exam.topic_collected
    }),
    ...mapGetters({
      topicInfo: 'exam/topic_info',
      exam_part_id: 'exam/exam_part_id'
    })
  },
  created() {
    this.initOptions()
  },
  methods: {
    // 切换试题初始化试题的模型
    initOptions() {
      const _this = this
      if (_this.qType == 5) {
        // 填空题
        _this.question.options.forEach(topic => {
          this.current_field.checkList[topic.number - 1] = ''
        })
        _this.getTopicAnswer(_this.question.id)
      } else if (_this.qType == 7) {
        let arr = []
        // 完型填空
        _this.question.topics.forEach((topic, index) => {
          this.current_field.checkList[index] = ''
          arr.push(topic.id)
        })
        arr.forEach(id => {
          _this.getTopicAnswer(id)
        })
      } else {
        _this.current_field = { radio: '', checkList: [] }
        _this.getTopicAnswer(_this.question.id)
      }
    },
    // 获取试题的答案
    getTopicAnswer(id) {
      const _this = this
      let parts = _this.examAnswer.find(part => part.part_id == _this.exam_part_id)
      if (parts) {
        let topic = parts.data.find(topic => topic.topic_id == id)
        if (topic) {
          if (_this.$util.inArray(_this.qType, [1, 2, 8])) {
            this.current_field.radio = topic.answer.toString()
          } else {
            this.current_field.checkList = topic.answer
          }
        }
      }
    },
    // 设置答案
    handleChange(value, question) {
      const _this = this
      let query = question
      let answer
      if (_this.$util.inArray(_this.qType, [1, 2, 7, 8])) {
        answer = [value]
      } else if (_this.qType == 5) {
        answer = this.current_field.checkList
      } else {
        answer = value
      }
      let opention = {
        answer: answer,
        topic_id: query.id.toString(),
        topic_level: query.topic_level,
        question_type: query.question_type
      }
      _this.$store.commit('exam/SET_TEST_ANSWER', {
        opention: opention,
        part_id: _this.exam_part_id
      })
    },
    // 切换收藏状态
    changeCollected() {
      let status = this.topicCollected == 1 ? 0 : 1
      this.$api.postExamTopicCollect(
        {
          topic_id: this.topicId.toString(),
          status: status
        },
        res => {
          this.$message.info(res.data)
          this.$store.commit('exam/SET_TOPIC_COLLECTED', status)
        }
      )
    }
  },
  destroyed() {
    // 销毁页面
    this.$store.commit('examPaly/SET_PALY_DEFAULT')
  }
}
</script>

<style lang="scss" scoped>
.question-wrapper {
  padding: 15px 0;
  position: relative;
  .question-border {
    border-bottom: 1px solid $border-color-divider;
  }
  .question-header {
    .stem {
      display: flex;
      align-items: flex-start;
      font-size: 14px;
      font-weight: 500;
      color: $text-color-import;
      line-height: 20px;
      .subject {
        flex: 1;
        @include clearfix();
        .type-text {
          float: left;
          font-size: 12px;
          color: #ffffff;
          padding: 2px 5px;
          border-radius: 2px;
          line-height: 1;
          margin-top: 2px;
          @include edu-color-primary(background-color);
        }
        .score {
          float: left;
          margin: 0 5px;
        }
        .title {
          ::v-deep * {
            padding: 0;
            margin: 0;
          }
          ::v-deep img {
            max-width: 100%;
          }
        }
      }
    }
    .question-player {
      display: flex;
      flex-wrap: wrap;
      .item {
        &.video {
          width: calc(50% - 10px);
          height: 216px;
          margin-top: 15px;
        }
        &.video:nth-child(odd) {
          margin-right: 20px;
        }
        &.audio {
          width: 100%;
          margin-top: 15px;
        }
      }
    }
    .collection {
      font-size: 18px;
      color: $text-color-other;
      position: absolute;
      right: 0;
      top: 15px;
      i {
        cursor: pointer;
      }
    }
  }
}
// 单选
.question-radio {
  padding-right: 60px;
  .question-body {
    margin-top: 3px;
    .el-radio-group {
      display: flex;
      flex-direction: column;
    }
    .el-radio {
      display: flex;
      align-items: flex-start;
      margin-right: 0;
      white-space: normal;
      margin-top: 12px;
      color: $text-color-import;
      ::v-deep .el-radio__input.is-checked + .el-radio__label {
        color: $text-color-import;
      }
      ::v-deep .el-radio__label {
        display: flex;
        align-items: flex-start;
        @include clearfix();
      }
      .key {
        float: left;
      }
      .content ::v-deep * {
        margin: 0;
        padding: 0;
      }
      .content {
        ::v-deep img {
          max-width: 100%;
        }
      }
    }
  }
}
// 多选
.question-select {
  padding-right: 60px;
  .question-body {
    margin-top: 3px;
    .el-checkbox-group {
      display: flex;
      flex-direction: column;
    }
    ::v-deep .el-checkbox__input {
      margin-top: 3px;
    }
    .el-checkbox {
      display: flex;
      align-items: flex-start;
      margin-right: 0;
      white-space: normal;
      margin-top: 12px;
      color: $text-color-import;
      ::v-deep .el-checkbox__input.is-checked + .el-checkbox__label {
        color: $text-color-import;
      }
      ::v-deep .el-checkbox__label {
        display: flex;
        align-items: flex-start;
        @include clearfix();
      }
      .key {
        float: left;
      }
      .content ::v-deep * {
        margin: 0;
        padding: 0;
      }
      .content {
        ::v-deep img {
          max-width: 100%;
        }
      }
    }
  }
}
// 填空
.question-filling {
  padding-right: 60px;
  .question-body {
    margin-top: 5px;
    flex-wrap: wrap;
    .filling-item {
      margin-top: 10px;
      display: flex;
      align-items: center;
      .filling-index {
        font-size: 12px;
        font-weight: 400;
        color: $text-color-import;
        margin-right: 5px;
      }
      .filling-input {
        font-size: 12px;
        font-weight: 400;
        ::v-deep .el-input__inner {
          border-radius: 0;
          border: none;
          color: $text-color-import;
          border-bottom: 1px solid #606266;
          padding: 0;
        }
      }
    }
  }
}
// 解答
.question-answer {
  padding-right: 60px;
  .question-body {
    margin-top: 15px;
    ::v-deep .el-textarea__inner {
      border-radius: 0;
      border: 1px solid #606266;
    }
  }
}
// 完型填空
.question-protype {
  padding-right: 60px;
  & > .question-body {
    padding-left: 20px;
  }
  .question-body {
    margin-top: 5px;
    .protype-item {
      display: flex;
      align-items: flex-start;
      .protype-index {
        font-size: 12px;
        font-weight: 400;
        color: #303133;
        margin-right: 5px;
        margin-top: 11px;
      }
      .el-radio-group {
        display: flex;
        flex-wrap: wrap;
      }
      .el-radio {
        display: flex;
        margin-top: 10px;
        color: $text-color-import;
        ::v-deep .el-radio__input.is-checked + .el-radio__label {
          color: $text-color-import;
        }
        ::v-deep .el-radio__label {
          font-size: 12px;
          display: flex;
          align-items: flex-start;
          @include clearfix();
        }
        .key {
          float: left;
        }
        .content ::v-deep * {
          margin: 0;
          padding: 0;
        }
        .content {
          ::v-deep img {
            max-width: 100%;
          }
        }
      }
    }
  }
}
// 材料
.question-material {
  & > .question-header {
    padding-right: 60px;
  }
  & > .question-body {
    padding-left: 20px;
  }
  .question-radio,
  .question-select,
  .question-filling,
  .question-answer,
  .question-protype {
    .question-header .stem {
      display: block;
    }
    .question-header .stem .index {
      float: left;
    }
  }
}
</style>
