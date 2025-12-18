<template>
  <a-modal
    destroyOnClose
    v-model:open="showValue"
    :title="status === 'add' ? $t('opts.add') : $t('opts.edit')"
    width="500px"
    :cancelText="$t('opts.cancel')"
    :okText="$t('opts.sure')"
    :afterClose="afterClose"
    @ok="handleOk"
  >
    <watermark>
      <a-form class="w100" ref="formRef" :model="formData" labelWrap :labelCol="{ style: { width: '110px' } }">
        <a-form-item :label="$t('background.columns.name')" name="name" :rules="rulesRef.name">
          <a-input allowClear :placeholder="$t('inputTips')" v-model:value.trim="formData.name" />
        </a-form-item>
        <a-form-item :label="$t('background.columns.type')">
          <a-radio-group v-model:value="formData.type" name="type">
            <a-radio v-for="dict in sysBackgroundType" :key="dict.value" :value="dict.value">{{ dict.label }}</a-radio>
          </a-radio-group>
        </a-form-item>
        <a-form-item
          v-if="formData.type === '0'"
          :label="$t('background.columns.code')"
          name="code"
          :rules="rulesRef.code"
        >
          <a-input allowClear :placeholder="$t('inputTips')" v-model:value.trim="formData.code" />
        </a-form-item>
        <a-form-item v-else :label="$t('background.columns.code')" name="code" :rules="rulesRef.code">
          <a-input type="color" allowClear :placeholder="$t('inputTips')" v-model:value.trim="formData.code" />
        </a-form-item>
        <a-form-item :label="$t('background.columns.remark')">
          <a-textarea allowClear :placeholder="$t('inputTips')" v-model:value.trim="formData.remark" />
        </a-form-item>
      </a-form>
    </watermark>
  </a-modal>
</template>

<script setup lang="ts">
import { ref, computed, reactive, watchEffect } from 'vue'
import { message } from 'ant-design-vue'
import { $t } from '@/i18n'
import { saveDataProp } from './type'
import { add, edit } from './server'
const emit = defineEmits(['update:show', 'success'])

const props = defineProps({
  show: {
    type: Boolean,
    default: false
  },
  status: {
    type: String,
    default: 'add'
  },
  curData: {
    type: Object,
    default: () => {}
  },
  sysNormalDisable: {
    type: Array,
    default: () => []
  },
  sysBackgroundType: {
    type: Array,
    default: () => []
  }
})
const formRef = ref()
const formData = reactive<saveDataProp>({
  backgroundId: '',
  name: '',
  code: '',
  type: '0',
  remark: ''
})
const resetForm = () => {
  formData.backgroundId = ''
  formData.name = ''
  formData.code = ''
  formData.remark = ''
  formData.type = '0'
}
const rulesRef = reactive({
  name: [{ required: true, message: $t('inputTips'), trigger: 'blur' }],
  code: [{ required: true, message: $t('inputTips'), trigger: 'blur' }]
})
watchEffect(() => {
  if (props.show) {
    if (props.status === 'edit') {
      formData.backgroundId = props.curData.backgroundId
      formData.name = props.curData.name
      formData.code = props.curData.code
      formData.remark = props.curData.remark
      formData.type = props.curData.type
    }
  }
})
const showValue = computed({
  get() {
    return props.show
  },
  set(value: boolean) {
    emit('update:show', value)
  }
})
const afterClose = () => {
  resetForm()
}

const handleOk = async () => {
  formRef.value
    .validate()
    .then(async () => {
      const params: saveDataProp = {
        name: formData.name,
        code: formData.code,
        remark: formData.remark,
        type: formData.type
      }
      if (props.status === 'edit') {
        params.backgroundId = props?.curData?.backgroundId
        const reponse = await edit(params)
        if (reponse?.code === 200) {
          showValue.value = false
          message.success($t('opeateSuccess'))
          emit('success')
        }
      } else {
        const reponse = await add(params)
        if (reponse?.code === 200) {
          showValue.value = false
          message.success($t('opeateSuccess'))
          emit('success')
        }
      }
    })
    .catch((error: any) => {
      console.log(error, 'error')
    })
}
</script>

<style lang="scss" scoped>
.select-box {
  position: relative;
  display: inline-flex;
  width: 100%;
  min-width: 0;
  padding: 4px 11px;
  color: rgba(0, 0, 0, 0.2);
  font-size: 14px;
  line-height: 1.5714285714285714;
  background-color: #ffffff;
  background-image: none;
  border-width: 1px;
  border-style: solid;
  border-color: #d9d9d9;
  border-radius: 6px;
  transition: all 0.2s;
  cursor: pointer;
}
</style>
