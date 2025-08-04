<template>
  <div class="force-player-container" @mouseenter="toggleToolbox" @mouseleave="toggleToolbox">
    <div v-if="initial" class="force-player-playbtn el-icon-video-play" @click="startPlay"></div>
    <video class="force-player-video" ref="video" :height="height" :width="width">
      <slot></slot>
    </video>
    <transition name="slide-up-fade">
      <div v-show="showToolbox" class="force-player-toolbox">
        <div
          class="force-player-play-btn"
          :class="[playing ? 'edu-icon-zantingtingzhi' : 'edu-icon-bofang']"
          @click="changePlayState"
        ></div>
        <span class="force-player-progress-display"
          >{{ displayTime(currentTime) }} / {{ displayTime(duration) }}</span
        >
        <div style="flex:1;margin: 0 10px;transform: translateY(-3px);">
          <BaseTrack
            :progress="progress"
            @progressChanging="changeCurrentTime"
            @progressChanged="changeCurrentTime"
          />
        </div>
        <div class="force-player-fullscreen-btn el-icon-full-screen" @click="fullscreen"></div>
      </div>
    </transition>
  </div>
</template>
<script>
import BaseTrack from './baseTrack'
import { mapState } from 'vuex'
export default {
  components: {
    BaseTrack
  },
  props: {
    width: {
      type: String,
      default: '100%'
    },
    height: {
      type: String,
      default: '100%'
    },
    index: Number,
    uniIndex: String,
    topicIndex: [String, Number]
  },
  data() {
    return {
      initial: true,
      showToolbox: false,
      progress: 0,
      playing: false,
      duration: 0,
      currentTime: 0
    }
  },
  computed: {
    ...mapState({
      keyIndex: state => state.examPaly.key
    })
  },
  watch: {
    topicIndex() {
      this.$refs.video.pause()
    },
    keyIndex() {
      if (this.keyIndex != this.uniIndex) {
        this.$refs.video.pause()
      }
    }
  },
  methods: {
    startPlay() {
      this.initial = false
      this.$refs.video.play()
      this.$store.commit('examPaly/SET_PALY_KEY', this.uniIndex)
    },
    changePlayState() {
      if (this.playing) {
        this.$refs.video.pause()
      } else {
        this.$refs.video.play()
        this.$store.commit('examPaly/SET_PALY_KEY', this.uniIndex)
      }
    },
    pause() {
      this.$refs.video.pause()
    },
    toggleToolbox() {
      if (!this.initial) {
        this.showToolbox = !this.showToolbox
      }
    },
    fullscreen() {
      this.$refs.video.requestFullscreen()
    },
    displayTime(time) {
      const minute = parseInt(time / 60)
      const second = parseInt(time % 60)
      return (minute < 10 ? '0' + minute : minute) + ':' + (second < 10 ? '0' + second : second)
    },
    changeCurrentTime(progress) {
      this.progress = progress
      this.currentTime = (progress / 100) * this.duration
      this.$refs.video.currentTime = this.currentTime
    }
  },
  mounted() {
    this.$refs.video.addEventListener('durationchange', e => {
      this.duration = e.target.duration
    })
    this.$refs.video.addEventListener('timeupdate', e => {
      this.currentTime = e.target.currentTime
      this.progress = (e.target.currentTime / this.duration) * 100
    })
    this.$refs.video.addEventListener('playing', e => {
      this.playing = true
    })
    this.$refs.video.addEventListener('pause', e => {
      this.playing = false
    })
    this.$refs.video.addEventListener('ended', e => {
      this.playing = false
    })
  }
}
</script>
<style lang="scss" scoped>
.force-player-container {
  position: relative;
  overflow: hidden;
}
.force-player-video {
  display: block;
}
.force-player-playbtn {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  color: white;
  font-size: 54px;
  z-index: 200;
  border-radius: 50%;
  cursor: pointer;
}
.force-player-toolbox {
  background: rgba(0, 0, 0, 0.5);
  position: absolute;
  height: 30px;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  padding: 10px;
  align-items: center;
}
.slide-down-fade-enter-active {
  transition: all 0.3s linear;
}
.slide-down-fade-leave-active {
  transition: all 0.3s linear;
}
.slide-down-fade-enter,
.slide-down-fade-leave-to {
  transform: translateY(-100%);
  opacity: 0;
}
.slide-up-fade-enter-active {
  transition: all 0.3s linear;
}
.slide-up-fade-leave-active {
  transition: all 0.3s linear;
}
.slide-up-fade-enter,
.slide-up-fade-leave-to {
  transform: translateY(100%);
  opacity: 0;
}
.force-player-play-btn {
  color: #ffffff;
  font-size: 15px;
  margin-right: 5px;
}
.force-player-play-btn:hover {
  cursor: pointer;
}
.force-player-fullscreen-btn {
  color: #ffffff;
  font-size: 15px;
}
.force-player-fullscreen-btn:hover {
  cursor: pointer;
}
.force-player-progress-display {
  font-size: 14px;
  color: #ffffff;
}
</style>
