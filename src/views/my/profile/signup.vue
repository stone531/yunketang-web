<template>
  <div class="">
    <my-tabs :tab-list="tabList">
      <template v-slot="{ row }">
        <li class="item pointer" :class="{ active: routePath === row.path }" @click="handleClickMenu(row)">
          {{ row.title }}
        </li>
      </template>
    </my-tabs>
    <template>
      <el-form class="certification-form" ref="form" :model="form" :rules="rules" label-width="120px" size="small">
        <el-form-item label="免冠1寸照" prop="OneInchImage">
          <el-upload class="avatar-uploader" accept="image/*" ref="upload" action="" list-type="picture-card"
            :show-file-list="false" :http-request="fileUpload" :on-success="handleOneInchImageSuccess"
            :before-upload="beforeAvatarUpload" :auto-upload="true">
            <img v-if="file.OneInchImageUrl" :src="file.OneInchImageUrl" class="avatar">
            <i v-else class="el-icon-plus avatar-uploader-icon"></i>
            <div class="el-upload__tip" slot="tip">
              建议选择清晰，尺寸1寸免冠蓝色背景照片上传<br />支持JPG，JPEG,PNG格式，大小限制在2M以内
            </div>
          </el-upload>
        </el-form-item>
        <el-form-item label="身份证" prop="IDcardFrontImage">
          <el-upload class="avatar-uploader" accept="image/*" ref="upload" action="" list-type="picture-card"
            :show-file-list="false" :http-request="fileUpload" :on-success="handleIDCardSuccess"
            :before-upload="beforeAvatarUpload" :auto-upload="true">
            <img v-if="file.IDcardFrontImageUrl" :src="file.IDcardFrontImageUrl" class="avatar">
            <i v-else class="el-icon-plus avatar-uploader-icon"></i>
            <div class="el-upload__tip" slot="tip">
              建议选择清晰的身份证照片上传<br />支持JPG，JPEG,PNG格式，大小限制在2M以内
            </div>
          </el-upload>
        </el-form-item>
        <el-form-item label="姓名" prop="IDcardRealname">
          <el-row>
            <el-col :span="8">
              <el-input v-model="form.IDcardRealname" :minlength="1" :maxlength="20" :showWordLimit="true"
                placeholder="请输入姓名"></el-input>
            </el-col>
          </el-row>
        </el-form-item>
        <el-form-item label="身份证号" prop="IDcardNO">
          <el-row>
            <el-col :span="8">
              <el-input v-model="form.IDcardNO" placeholder="请输入身份证号"></el-input>
            </el-col>
          </el-row>
        </el-form-item>
        <el-form-item label="性别" prop="gender">
          <el-radio-group v-model="form.gender">
            <el-radio label="1">男</el-radio>
            <el-radio label="2">女</el-radio>
            <el-radio label="0">保密</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="学历" prop="education">
          <el-row>
            <el-col :span="8">
              <el-select v-model="form.education" placeholder="请选择">
                <el-option :label="item.label" :value="item.value" v-for="(item, index) in education"
                  :key="index"></el-option>
              </el-select>
            </el-col>
          </el-row>
        </el-form-item>

        <el-form-item label="工作单位" prop="WorkUnit">
          <el-row>
            <el-col :span="8">
              <el-input v-model="form.WorkUnit" :minlength="1" :maxlength="100" :showWordLimit="true"
                placeholder="请输入工作单位"></el-input>
            </el-col>
          </el-row>
        </el-form-item>


        <el-divider></el-divider>
        <el-form-item>
          <el-button type="primary" @click="submitForm('form')">提交</el-button>
        </el-form-item>
      </el-form>
    </template>
  </div>
</template>

<script>

import MyTabs from '../components/myTab.vue'
export default {
  components: {

    MyTabs
  },
  inject: ['reload'],
  props: ['data'],
  data() {
    // 上传文件
    var checkCard = (rule, value, callback) => {
      if (value == 0) {
        callback(new Error('请上传身份证'))
      } else {
        callback()
      }
    }
    // 上传文件
    var checkOneInch = (rule, value, callback) => {
      console.log(value)
      if (value == '') {
        callback(new Error('请上传一寸照片'))
      } else {
        callback()
      }
    }
    // 身份证
    var checkIDcard = (rule, value, callback) => {
      if (value === '') {
        callback(new Error('请输入身份证号'))
      } else {
        if (!this.$util.idCard(value)) {
          callback(new Error('身份证号输入错误'))
        } else {
          callback()
        }
      }
    }
    return {
      tabList: [
        {
          path: '/my/profile/my_profile',
          title: '基本信息'
        },
        {
          path: '/my/profile/my_photo',
          title: '头像设置'
        },
        {
          path: '/my/profile/my_signup',
          title: '报名资料'
        }
      ],
      rules: {
     
        IDcardNO: [{ required: true, validator: checkIDcard, trigger: 'blur' }],
        IDcardFrontImage: [{ required: true, validator: checkCard, trigger: 'blur' }],
        gender: [{ required: true, message: '请选择性别', trigger: 'blur' }],
        IDcardRealname: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
        OneInchImage: [{ required: true, validator: checkOneInch, trigger: 'blur' }],
        education: [{ required: true, message: '请选择学历', trigger: 'blur' }],
        data: { school: [] }
      },
      education: [],
      cardInfo: {},
      file: {
        IDcardFrontImageUrl: this.cardInfo ? this.cardInfo.id_card_front_image_url : '',
        OneInchImageUrl: this.cardInfo ? this.cardInfo.one_inch_image_url : '',
      },
      form: {
        IDcardNO: this.cardInfo ? this.cardInfo.idcard_no : '', // 身份证号
        IDcardFrontImage: this.cardInfo ? this.cardInfo.idcard_front_image : '', // 身份证正面照附件ID
        IDcardRealname: this.cardInfo ? this.cardInfo.idcard_realname : '',
        WorkUnit: this.cardInfo ? this.cardInfo.work_unit : '',
        OneInchImage: this.cardInfo ? this.cardInfo.one_inch_image : '',
        education: this.cardInfo ? this.cardInfo.education.toString() : '',// 学历
        gender: this.$store.getters['user/accountInfo'].gender.toString(),
      }
    }
  },
  computed: {
    routePath() {
      return this.$route.path
    }
  },
  beforeCreate() {
    this.$api.getConfigEducation().then(res => {
          console.log(res)
          this.education = res.data
        }
      )
    this.cardInfo = this.$store.getters['user/accountInfo'].card ?? '';

  },
  mounted(){
    
  },
  methods: {
    beforeAvatarUpload(file) {
      const isJPG = file.type === 'image/jpeg' || file.type === 'image/png';
      const isLt2M = file.size / 1024 / 1024 < 2;

      if (!isJPG) {
        this.$message.error('上传图片只能是 JPG 格式!');
      }
      if (!isLt2M) {
        this.$message.error('上传头像图片大小不能超过 2MB!');
      }
      return isJPG && isLt2M;
    },
    handleOneInchImageSuccess(res, file) {
      this.form.OneInchImage = res.data.id
      this.file.OneInchImageUrl = URL.createObjectURL(file.raw);
    },
    handleIDCardSuccess(res, file) {
      
      this.form.IDcardFrontImage = res.data.id

      this.$api.getOcr(
        { url: res.data.fileurl },
        res => {
          console.log(res)
          this.form.IDcardNO = res.data.IdNum
          this.form.IDcardRealname = res.data.Name
          this.form.gender = res.data.Sex == '女' ? '2' : '1'

        }
      )


      this.file.IDcardFrontImageUrl = URL.createObjectURL(file.raw);
    },
    /** 自定义文件上传方法,采用分片上传 */
    fileUpload: function (params) {
      console.log(params)
      // 分片上传 每4M为一片
      this.$upload.submit(params, true, 2)
    },

    // 提交
    submitForm(formName) {
      this.$refs[formName].validate(valid => {
        if (valid) {

          this.$api.editAccountSignup(
            {
              ...this.form
            },
            res => {
              this.$message.success(res.msg, res => {
                this.$store.dispatch('user/userInfo') // 更新用户信息   
                if(this.$route.query.redirect){                  
                  this.$router.push({
                  path: this.$route.query.redirect
                })
                }           
              })
            }
          )

        }
      })
    },

    handleClickMenu(data) {
      this.$router.push({
        path: data.path
      })
    }
  }
}
</script>


<style lang="scss" scoped>
.avatar-uploader .el-upload {
  border: 1px dashed #d9d9d9;
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
}

.avatar-uploader .el-upload:hover {
  border-color: #409EFF;
}

.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 148px;
  height: 148px;
  line-height: 148px;
  text-align: center;
}

.avatar {
  width: 145px;
  height: 145px;
  display: block;
}

.certification-form {
  ::v-deep .el-form-item__label {
    font-size: 12px;
  }

  .text {
    font-size: 13px;
    color: $text-color-import;
  }

  .error {
    font-size: 13px;
    color: $text-color-error;
  }

  .el-cascader,
  .el-input,
  .el-select {
    width: 100%;
  }
}
</style>
