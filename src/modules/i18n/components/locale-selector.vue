<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router';

const { availableLocales, locale } = useI18n();
const route = useRoute();
const router = useRouter();

function onLocaleChange(value: string) {
  const bare = route.path.replace(/^\/en(?=\/|$)/, '') || '/';
  if (value === 'en') {
    router.push(bare === '/' ? '/en' : `/en${bare}`);
  }
  else if (value === 'zh') {
    router.push(bare);
  }
  else {
    locale.value = value;
  }
}

const localesLong: Record<string, string> = {
  en: 'English',
  de: 'Deutsch',
  es: 'Español',
  fr: 'Français',
  no: 'Norwegian',
  pt: 'Português',
  ru: 'Русский',
  uk: 'Українська',
  zh: '中文',
  vi: 'Tiếng Việt',
};

const localeOptions = computed(() =>
  availableLocales.map(locale => ({
    label: localesLong[locale] ?? locale,
    value: locale,
  })),
);
</script>

<template>
  <c-select
    v-model:value="locale"
    @update:value="onLocaleChange"
    :options="localeOptions"
    placeholder="Select a language"
    w-100px
  />
</template>
