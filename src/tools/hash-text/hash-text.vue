<script setup lang="ts">
import type { lib } from 'crypto-js';
const { locale } = useI18n();
const en = computed(() => locale.value === 'en');
import { MD5, RIPEMD160, SHA1, SHA224, SHA256, SHA3, SHA384, SHA512, enc } from 'crypto-js';

import InputCopyable from '../../components/InputCopyable.vue';
import { convertHexToBin } from './hash-text.service';
import { useQueryParam } from '@/composable/queryParams';

const algos = {
  MD5,
  SHA1,
  SHA256,
  SHA224,
  SHA512,
  SHA384,
  SHA3,
  RIPEMD160,
} as const;

type AlgoNames = keyof typeof algos;
type Encoding = keyof typeof enc | 'Bin';
const algoNames = Object.keys(algos) as AlgoNames[];
const encoding = useQueryParam<Encoding>({ defaultValue: 'Hex', name: 'encoding' });
const clearText = ref('');

function formatWithEncoding(words: lib.WordArray, encoding: Encoding) {
  if (encoding === 'Bin') {
    return convertHexToBin(words.toString(enc.Hex));
  }

  return words.toString(enc[encoding]);
}

const hashText = (algo: AlgoNames, value: string) => formatWithEncoding(algos[algo](value), encoding.value);
</script>

<template>
  <div>
    <c-card>
      <c-input-text v-model:value="clearText" multiline raw-text :placeholder="en ? 'Enter text to hash…' : '输入要计算哈希的文本…'" rows="3" autosize autofocus :label="en ? 'Text to hash:' : '要计算哈希的文本：'" />

      <n-divider />

      <c-select
        v-model:value="encoding"
        mb-4
        :label="en ? 'Output encoding' : '输出编码'"
        :options="[
          {
            label: locale.value === 'en' ? 'Binary (base 2)' : '二进制（2 进制）',
            value: 'Bin',
          },
          {
            label: locale.value === 'en' ? 'Hexadecimal (base 16)' : '十六进制（16 进制）',
            value: 'Hex',
          },
          {
            label: locale.value === 'en' ? 'Base64 (base 64)' : 'Base64（64 进制）',
            value: 'Base64',
          },
          {
            label: locale.value === 'en' ? 'Base64url (URL-safe)' : 'Base64url（URL 安全字符）',
            value: 'Base64url',
          },
        ]"
      />

      <div v-for="algo in algoNames" :key="algo" style="margin: 5px 0">
        <n-input-group>
          <n-input-group-label style="flex: 0 0 120px">
            {{ algo }}
          </n-input-group-label>
          <InputCopyable :value="hashText(algo, clearText)" readonly />
        </n-input-group>
      </div>
    </c-card>
  </div>
</template>
