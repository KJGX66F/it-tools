<script setup lang="ts">
import type { QRCodeErrorCorrectionLevel } from 'qrcode';
const { locale } = useI18n();
const en = computed(() => locale.value === 'en');
import { useQRCode } from './useQRCode';
import { useDownloadFileFromBase64 } from '@/composable/downloadBase64';

const foreground = ref('#000000ff');
const background = ref('#ffffffff');
const errorCorrectionLevel = ref<QRCodeErrorCorrectionLevel>('medium');

const errorCorrectionLevels = ['low', 'medium', 'quartile', 'high'];

const text = ref('https://99688988.xyz');
const { qrcode } = useQRCode({
  text,
  color: {
    background,
    foreground,
  },
  errorCorrectionLevel,
  options: { width: 1024 },
});

const { download } = useDownloadFileFromBase64({ source: qrcode, filename: 'qr-code.png' });
</script>

<template>
  <c-card>
    <n-grid x-gap="12" y-gap="12" cols="1 600:3">
      <n-gi span="2">
        <c-input-text
          v-model:value="text"
          label-position="left"
          label-width="130px"
          label-align="right"
          :label="en ? 'Content:' : '内容：'"
          multiline
          rows="1"
          autosize
          :placeholder="en ? 'Enter a URL or text…' : '输入网址或文本…'"
          mb-6
        />
        <n-form label-width="130" label-placement="left">
          <n-form-item :label="en ? 'Foreground:' : '前景色：'">
            <n-color-picker v-model:value="foreground" :modes="['hex']" />
          </n-form-item>
          <n-form-item :label="en ? 'Background:' : '背景色：'">
            <n-color-picker v-model:value="background" :modes="['hex']" />
          </n-form-item>
          <c-select
            v-model:value="errorCorrectionLevel"
            :label="en ? 'Error correction:' : '纠错等级：'"
            label-position="left"
            label-width="130px"
            label-align="right"
            :options="errorCorrectionLevels.map((value) => ({ label: value, value }))"
          />
        </n-form>
      </n-gi>
      <n-gi>
        <div flex flex-col items-center gap-3>
          <n-image :src="qrcode" width="200" />
          <c-button @click="download">
            {{ en ? 'Download QR code' : '下载二维码图片' }}
          </c-button>
        </div>
      </n-gi>
    </n-grid>
  </c-card>
</template>
