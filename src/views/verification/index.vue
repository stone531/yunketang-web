<template>
  <div class="login">
    <div class="tab">
      <el-link type="primary" :underline="false">证书核验</el-link>
    </div>
    <el-form :model="form" :rules="rules" ref="form">
      <el-form-item label="姓名" prop="realname">
        <el-input v-model="form.realname" placeholder="输入您的姓名"></el-input>
      </el-form-item>
      <el-form-item label="证书编号" prop="cert_no">
        <el-input v-model="form.cert_no" placeholder="输入您的证书编号"></el-input>
      </el-form-item>
      <el-form-item>
        <el-button class="login-submit" type="primary" @click="handle('form')">查询</el-button>
      </el-form-item>
    </el-form>
    <user-other></user-other>
  </div>
</template>

<script>
export default {
  components: {

  },
  data() {
    // 姓名的校验
    var testRealname = (rule, value, callback) => {
      if (value === '') {
        callback(new Error('请输入姓名'))
      } else {
        callback()
      }
    }
    // 证书编号的验证
    var testIdcard_no = (rule, value, callback) => {
      if (value === '') {
        callback(new Error('请输入证书编号'))
      } else {
        callback()
      }
    }
    return {
      form: {
        realname: '',
        cert_no: ''
      },
      rules: {
        realname: [{ validator: testRealname, trigger: 'blur' }],
        cert_no: [{ validator: testIdcard_no, trigger: 'blur' }]
      }
    }
  },

  created: function () {
    // 登录回车事件
    document.onkeydown = e => {
      var key = window.event.keyCode
      if (key == 13) {
        this.handle('form')
      }
    }
  },
  methods: {
    handle(formName) {
      var that = this
      that.$refs[formName].validate(valid => {
        if (valid) {
          this.$api.getCert(
            { cert_no: this.form.cert_no, realname: this.form.realname },
            res => {              
                that.$message.success(res.msg)
                that.$router.push({
                  path: '/verification/cert/' + res.data.id
                })
            },
            err=>{
              that.$message.warning(err.msg)
            }
          )

        } else {
          return false
        }
      })
    }
  }
}
</script>
