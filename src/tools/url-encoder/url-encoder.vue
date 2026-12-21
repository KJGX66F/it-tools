<script setup lang="ts">
import { useCopy } from '@/composable/copy';
const { locale } = useI18n();
const en = computed(() => locale.value === 'en');
import { useValidation } from '@/composable/validation';
import { isNotThrowing } from '@/utils/boolean';
import { withDefaultOnError } from '@/utils/defaults';

const encodeInput = ref('Hello world :)');
const encodeOutput = computed(() => withDefaultOnError(() => encodeURIComponent(encodeInput.value), ''));

const encodedValidation = useValidation({
  source: encodeInput,
  rules: [
    {
      validator: value => isNotThrowing(() => encodeURIComponent(value)),
      message: locale.value === 'en' ? 'This string cannot be parsed' : '这个字符串无法解析',
    },
  ],
});

const { copy: copyEncoded } = useCopy({ source: encodeOutput, text: locale.value === 'en' ? 'Encoded result copied' : '编码结果已复制到剪贴板' });

const decodeInput = ref('Hello%20world%20%3A)');
const decodeOutput = computed(() => withDefaultOnError(() => decodeURIComponent(decodeInput.value), ''));

const decodeValidation = useValidation({
  source: decodeInput,
  rules: [
    {
      validator: value => isNotThrowing(() => decodeURIComponent(value)),
      message: locale.value === 'en' ? 'This string cannot be parsed' : '这个字符串无法解析',
    },
  ],
});

const { copy: copyDecoded } = useCopy({ source: decodeOutput, text: locale.value === 'en' ? 'Decoded result copied' : '解码结果已复制到剪贴板' });
</script>

<template>
  <c-card :title="en ? 'Encode' : '编码'">
    <c-input-text
      v-model:value="encodeInput"
      :label="en ? 'Original text:' : '原始文本：'"
      :validation="encodedValidation"
      multiline
      autosize
      :placeholder="en ? 'Text to encode' : '要编码的文本'"
      rows="2"
      mb-3
    />

    <c-input-text
      :label="en ? 'Encoded result:' : '编码结果：'"
      :value="encodeOutput"
      multiline
      autosize
      readonly
      :placeholder="en ? 'Encoded text' : '编码后的文本'"
      rows="2"
      mb-3
    />

    <div flex justify-center>
      <c-button @click="copyEncoded()">
        {{ en ? 'Copy' : '复制' }}
      </c-button>
    </div>
  </c-card>
  <c-card :title="en ? 'Decode' : '解码'">
    <c-input-text
      v-model:value="decodeInput"
      :label="en ? 'Encoded text:' : '已编码文本：'"
      :validation="decodeValidation"
      multiline
      autosize
      :placeholder="en ? 'Text to decode' : '要解码的文本'"
      rows="2"
      mb-3
    />

    <c-input-text
      :label="en ? 'Decoded result:' : '解码结果：'"
      :value="decodeOutput"
      multiline
      autosize
      readonly
      :placeholder="en ? 'Decoded text' : '解码后的文本'"
      rows="2"
      mb-3
    />

    <div flex justify-center>
      <c-button @click="copyDecoded()">
        {{ en ? 'Copy' : '复制' }}
      </c-button>
    </div>
  </c-card>
</template>
