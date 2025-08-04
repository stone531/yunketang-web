import bulletHtml from './index.html'
import './index.scss'
import { parseDom } from '../utils'

/**
 * 跑马灯组件
 */
export default class BulletScreenComponent {
  /**
   * @constructor 跑马灯构造函数
   * @param {String text 跑马灯内容}
   * @param {Object style 跑马灯样式}
   * param {String bulletPosition 跑马灯所在的位置, 可能的值 'top', 'bottom' , 'random, 默认为 'random'}
   * param {String frequency 间隔多少秒跑一次}
   */
  constructor(text, style, bulletPosition = 'random', frequency = 0) {
    this.text = text
    this.style = style || { fontSize: '14px', color: '#fff' }
    this.html = parseDom(bulletHtml)
    this.bulletPosition = bulletPosition
    this.frequency = frequency
    this.html.style.animationDelay = `${frequency}s`
  }

  createEl(el, player) {
    this.html.innerText = this.text
    el.appendChild(this.html)
  }

  ready(player, e) {
    console.log(player.getOptions())
    if (player.getOptions().autoplay === false) {
      this.html.style.animationPlayState = 'paused'
    }
    Object.keys(this.style).forEach(key => (this.html.style[key] = this.style[key]))
    //字体高度
    var bulletHeight = this.html.offsetHeight
    //播放器高度
    var playerHeight = parseInt(player.getOptions().height.replace('px', ''))
    //字体距离播放器底部最大高度
    var maxHeight = playerHeight - bulletHeight

    if (this.bulletPosition === 'bottom') {
      this.html.style.bottom = 0
    } else {
      let top = this.bulletPosition === 'top' ? '50px' : this.randomTop(maxHeight)
      this.html.style.top = top
    }

    if (this.bulletPosition === 'random') {
      this.html.addEventListener('animationiteration', () => {
        this.html.style.top = this.randomTop(maxHeight)
      })
    }

    // 设置间隔
    this.html.addEventListener('animationiteration', () => {
      this.html.style.animationPlayState = 'paused'
      setTimeout(() => {
        this.html.style.animationPlayState = 'running'
      }, this.frequency * 1000)
    })
  }

  playing(player, e) {
    console.log('playering')
    this.html.style.animationPlayState = 'running'
  }

  timeupdate(player, timeStamp) {
    let el = player.el()
    let componentEl = el.querySelector('.bullet-screen')
    if (!componentEl) {
      el.appendChild(this.html)
    } else {
      if (componentEl.className !== 'bullet-screen') {
        componentEl.className = 'bullet-screen'
      }
      let cssStyles = getComputedStyle(componentEl)
      let display = cssStyles.getPropertyValue('display')
      let opacity = cssStyles.getPropertyValue('opacity')
      let visibility = cssStyles.getPropertyValue('visibility')
      let currentwords = this.text
      let modifywords = componentEl.innerText
      if (display === 'none') {
        componentEl.style.setProperty('display', 'block')
      }
      if (opacity !== '1') {
        componentEl.style.setProperty('opacity', '1')
      }
      if (visibility === 'hidden') {
        componentEl.style.setProperty('visibility', 'visible')
      }
      if (currentwords != modifywords) {
        componentEl.innerText = currentwords
      }
    }
  }

  pause(player, e) {
    console.log('pause')
    // this.html.style.animationPlayState = 'paused'
  }

  randomTop(max) {
    return Math.floor(Math.random() * max) + 'px'
  }
}
