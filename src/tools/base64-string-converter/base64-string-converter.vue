<script setup lang="ts">
import { useCopy } from '@/composable/copy';
const { locale } = useI18n();
const en = computed(() => locale.value === 'en');
import { base64ToText, isValidBase64, textToBase64 } from '@/utils/base64';
import { withDefaultOnError } from '@/utils/defaults';

const encodeUrlSafe = useStorage('base64-string-converter--encode-url-safe', false);
const decodeUrlSafe = useStorage('base64-string-converter--decode-url-safe', false);

const textInput = ref('');
const base64Output = computed(() => textToBase64(textInput.value, { makeUrlSafe: encodeUrlSafe.value }));
const { copy: copyTextBase64 } = useCopy({ source: base64Output, text: locale.value === 'en' ? 'Base64 copied to clipboard' : 'Base64 已复制到剪贴板' });

const base64Input = ref('');
const textOutput = computed(() =>
  withDefaultOnError(() => base64ToText(base64Input.value.trim(), { makeUrlSafe: decodeUrlSafe.value }), ''),
);
const { copy: copyText } = useCopy({ source: textOutput, text: locale.value === 'en' ? 'Text copied to clipboard' : '文本已复制到剪贴板' });
const b64ValidationRules = [
  {
    message: locale.value === 'en' ? 'Not a valid Base64 string' : '不是有效的 Base64 字符串',
    validator: (value: string) => isValidBase64(value.trim(), { makeUrlSafe: decodeUrlSafe.value }),
  },
];
const b64ValidationWatch = [decodeUrlSafe];
</script>

<template>
  <c-card :title="en ? 'Text to Base64' : '文本转 Base64'">
    <n-form-item :label="en ? 'URL-safe encoding' : 'URL 安全编码'" label-placement="left">
      <n-switch v-model:value="encodeUrlSafe" />
    </n-form-item>
    <c-input-text
      v-model:value="textInput"
      multiline
      :placeholder="en ? 'Paste the text to encode here…' : '把要编码的文本粘贴到这里…'"
      rows="5"
      :label="en ? 'Text to encode' : '要编码的文本'"
      raw-text
      mb-5
    />

    <c-input-text
      :label="en ? 'Encoded result' : '编码结果'"
      :value="base64Output"
      multiline
      readonly
      :placeholder="en ? 'Base64 result will appear here' : 'Base64 编码结果会显示在这里'"
      rows="5"
      mb-5
    />

    <div flex justify-center>
      <c-button @click="copyTextBase64()">
        {{ en ? 'Copy Base64' : '复制 Base64' }}
      </c-button>
    </div>
  </c-card>

  <c-card :title="en ? 'Base64 to text' : 'Base64 转文本'">
    <n-form-item :label="en ? 'URL-safe decoding' : 'URL 安全解码'" label-placement="left">
      <n-switch v-model:value="decodeUrlSafe" />
    </n-form-item>
    <c-input-text
      v-model:value="base64Input"
      multiline
      placeholder="把 Base64 字符串粘贴到这里…"
      rows="5"
      :validation-rules="b64ValidationRules"
      :validation-watch="b64ValidationWatch"
      label="要解码的 Base64"
      mb-5
    />

    <c-input-text
      v-model:value="textOutput"
      :label="en ? 'Decoded result' : '解码结果'"
      :placeholder="en ? 'Decoded text will appear here' : '解码后的文本会显示在这里'"
      multiline
      rows="5"
      readonly
      mb-5
    />

    <div flex justify-center>
      <c-button @click="copyText()">
        复制解码文本
      </c-button>
    </div>
  </c-card>
</template>
