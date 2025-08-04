<template>
  <el-row type="flex" class="room-container">
    <el-row type="flex" class="live-video">
      <video-player
        role="teacher"
        :domId="`stream-player-${teacher.uid}`"
        :id="teacher.uid"
        :account="teacher.account"
        :streamID="teacher.streamID"
        :stream="teacher.stream"
        :audio="Boolean(teacher.audio)"
        :video="Boolean(teacher.video)"
        :local="teacher.local"
        v-if="!$util.isEmpty(teacher)"
      ></video-player>
      <video-player v-else role="teacher" :account="'teacher'" id="0"></video-player>
      <video-player
        role="student"
        :domId="`stream-player-${students[0].uid}`"
        :id="students[0].uid"
        :account="students[0].account"
        :streamID="students[0].streamID"
        :stream="students[0].stream"
        :audio="Boolean(students[0].audio)"
        :video="Boolean(students[0].video)"
        :local="students[0].local"
        v-if="students[0]"
      ></video-player>
      <video-player v-else role="student" :account="'student'" id="0"></video-player>
    </el-row>
    <el-row type="flex" class="main-container">
      <el-row
        type="flex"
        class="live-container"
        v-loading.lock="roomLoading"
        element-loading-text="拼命加载中"
        element-loading-spinner="el-icon-loading"
      >
        <white-board v-if="whiteBoardStatus"></white-board>
      </el-row>
      <el-row type="flex" class="live-board">
        <el-row type="flex" class="chat-board">
          <el-row type="flex" class="menu">
            <div class="item">聊天</div>
          </el-row>
          <el-row type="flex" class="chat-container">
            <chat-panel></chat-panel>
          </el-row>
        </el-row>
      </el-row>
    </el-row>
  </el-row>
</template>

<script>
import { mapState } from 'vuex'
import { roomStore } from './utils/room'
import VideoPlayer from './components/video-player'
import WhiteBoard from './components/whiteboard'
import ChatPanel from './components/chat-panel'
export default {
  components: { VideoPlayer, WhiteBoard, ChatPanel },
  data() {
    return {
      roomStore: roomStore,
      room: null
    }
  },
  computed: {
    ...mapState('live', ['roomLoading', 'whiteBoardStatus']),
    teacher() {
      const userAttrs = this.roomStore.state.users
      const me = this.roomStore.state.me
      const course = this.roomStore.state.course
      if (!course.teacherId || !me.uid) return
      const teacherUid = course.teacherId
      let teacherInfo = {}
      userAttrs.forEach(item => {
        if (item.uid == teacherUid) {
          teacherInfo = item
        }
      })
      if (this.$util.isEmpty(teacherInfo)) return
      // 当本地流为老师时
      if (me.uid == teacherUid) {
        return {
          ...this.roomStore.state.rtc.localStream,
          account: teacherInfo.account,
          video: teacherInfo.video,
          audio: teacherInfo.audio,
          local: true
        }
      } else {
        // 当远端流为老师时
        let meTeacherUid = ''
        this.roomStore.state.rtc.users.forEach(item => {
          if (item == +course.teacherId) {
            meTeacherUid = item
          }
        })
        if (!meTeacherUid) return null
        // 当找到老师的音视频流时
        let remoteTeacherStream = {}
        let data = null
        this.roomStore.state.rtc.remoteStreams.forEach(item => {
          if (item.uid == +teacherUid) {
            remoteTeacherStream = item
          }
        })
        if (!this.$util.isEmpty(remoteTeacherStream)) {
          data = {
            ...remoteTeacherStream,
            uid: meTeacherUid,
            account: teacherInfo.account,
            video: teacherInfo.video,
            audio: teacherInfo.audio
          }
        }
        return data
      }
    },
    students() {
      const userAttrs = this.roomStore.state.users
      const me = this.roomStore.state.me
      if (!me.uid || userAttrs.length == 0) return []
      const course = this.roomStore.state.course
      const teacherUid = course.teacherId
      const peerUsers = this.roomStore.state.rtc.users
      // 排除老师，屏幕共享，和自己的uid
      let studentIds = []
      peerUsers.forEach(item => {
        if (item !== +teacherUid && item !== +me.uid) {
          studentIds.push(item)
        }
      })
      let studentStreams = []
      // 当自己是学生流时
      if (+me.role == 2) {
        let myAttr = {}
        userAttrs.forEach(item => {
          if (item.uid == +me.uid) {
            myAttr = item
          }
        })
        if (myAttr && this.roomStore.state.rtc.localStream) {
          const _tmpStream = {
            ...this.roomStore.state.rtc.localStream,
            account: myAttr.account,
            video: myAttr.video,
            audio: myAttr.audio,
            local: true
          }
          studentStreams.push(_tmpStream)
        }
      }

      // 所有远端的学生流
      for (let studentId of studentIds) {
        let studentAttr = {}
        let stream = {}
        userAttrs.forEach(item => {
          if (item.uid == studentId) {
            studentAttr = item
          }
        })
        this.roomStore.state.rtc.remoteStreams.forEach(item => {
          if (item.uid == studentId) {
            stream = item
          }
        })
        if (!this.$util.isEmpty(studentAttr) && !this.$util.isEmpty(stream)) {
          let _tmpStream = {
            ...stream,
            uid: studentId,
            account: studentAttr.account,
            video: studentAttr.video,
            audio: studentAttr.audio
          }
          studentStreams.push(_tmpStream)
        }
      }
      return studentStreams
    }
  }
}
</script>

<style lang="scss" scoped>
@import './big-class.scss';
.chat-board {
  flex: 1;
  min-width: 280px;
  max-width: 280px;
  flex-direction: column;
  .menu {
    height: 45px;
    .item {
      flex: 1;
      font-size: 14px;
      color: #fff;
      padding: 14px 16px;
      cursor: pointer;
      min-width: 85px;
      text-align: center;
      border-bottom: 2px solid #606266;
      &.active {
        @include edu-color-auxiliary;
        @include edu-color-primary(border-color);
      }
    }
  }
  .chat-container {
    flex: 1;
    flex-direction: column;
    &.hide {
      display: none;
    }
  }
  .student-container {
    flex: 1;
    flex-direction: column;
    &.hide {
      display: none;
    }
  }
}
</style>
