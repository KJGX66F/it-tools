<script setup lang="ts">
import { IconDragDrop, IconExternalLink, IconFileTypePdf, IconHeart } from '@tabler/icons-vue';
import { useHead } from '@vueuse/head';
import { computed } from 'vue';
import Draggable from 'vuedraggable';
import ColoredCard from '../components/ColoredCard.vue';
import ToolCard from '../components/ToolCard.vue';
import { useToolStore } from '@/tools/tools.store';
import { config } from '@/config';

const toolStore = useToolStore();

const { t, locale } = useI18n();
useHead(computed(() => {
  const isEn = locale.value === 'en';
  return {
    title: isEn ? 'IT Tools - Free Online Tools, No Sign-up' : 'IT 工具_免费在线工具不用注册手机电脑都能用',
    meta: [
      {
        name: 'description',
        content: isEn
          ? '86 free online tools: Base64 encode/decode, UUID generator, token generator, hash, QR code and more. No sign-up, works on phone and computer.'
          : 'IT 工具：86 个免费在线工具，Base64编码解码、UUID生成、Token生成、哈希计算、二维码生成等，不用注册，手机电脑都能用。',
      },
    ],
    link: [
      { rel: 'canonical', href: isEn ? 'https://99688988.xyz/en' : 'https://99688988.xyz/' },
      { rel: 'alternate', hreflang: 'zh-CN', href: 'https://99688988.xyz/' },
      { rel: 'alternate', hreflang: 'en', href: 'https://99688988.xyz/en' },
      { rel: 'alternate', hreflang: 'x-default', href: 'https://99688988.xyz/' },
    ],
  };
}));

const favoriteTools = computed(() => toolStore.favoriteTools);

// External PDF工具 card, inserted right after the PDF signature checker in the all-tools grid.
const allToolsWithPdf = computed(() => {
  const tools = [...toolStore.tools];
  const index = tools.findIndex(tool => tool.path === '/pdf-signature-checker');
  const pdfCard = { externalPdf: true as const, name: 'PDF' };
  if (index >= 0) {
    tools.splice(index + 1, 0, pdfCard as never);
  }
  else {
    tools.unshift(pdfCard as never);
  }
  return tools as Array<(typeof tools)[number] | typeof pdfCard>;
});

// Update favorite tools order when drag is finished
function onUpdateFavoriteTools() {
  toolStore.updateFavoriteTools(favoriteTools.value); // Update the store with the new order
}
</script>

<template>
  <div class="pt-50px">
    <div class="grid-wrapper">
      <div class="grid grid-cols-1 gap-12px lg:grid-cols-3 md:grid-cols-3 sm:grid-cols-2 xl:grid-cols-4">
        <ColoredCard v-if="config.showBanner" :title="$t('home.follow.title')" :icon="IconHeart">
          {{ $t('home.follow.p1') }}
          <a
            href="https://github.com/KJGX66F/it-tools"
            rel="noopener"
            target="_blank"
            :aria-label="$t('home.follow.githubRepository')"
          >GitHub</a>
          {{ $t('home.follow.p2') }}
          <a
            href="https://www.youtube.com/@kejigongxiang"
            rel="noopener"
            target="_blank"
            :aria-label="$t('home.follow.twitterXAccount')"
          >X</a>.
          {{ $t('home.follow.thankYou') }}
          <n-icon :component="IconHeart" />
        </ColoredCard>
      </div>

      <transition name="height">
        <div v-if="toolStore.favoriteTools.length > 0">
          <h3 class="mb-5px mt-25px text-neutral-400 font-500">
            {{ $t('home.categories.favoriteTools') }}
            <c-tooltip :tooltip="$t('home.categories.favoritesDndToolTip')">
              <n-icon :component="IconDragDrop" size="18" />
            </c-tooltip>
          </h3>
          <Draggable
            :list="favoriteTools"
            class="grid grid-cols-1 gap-12px lg:grid-cols-3 md:grid-cols-3 sm:grid-cols-2 xl:grid-cols-4"
            ghost-class="ghost-favorites-draggable"
            item-key="name"
            @end="onUpdateFavoriteTools"
          >
            <template #item="{ element: tool }">
              <ToolCard :tool="tool" />
            </template>
          </Draggable>
        </div>
      </transition>

      <div v-if="toolStore.newTools.length > 0">
        <h3 class="mb-5px mt-25px text-neutral-400 font-500">
          {{ t('home.categories.newestTools') }}
        </h3>
        <div class="grid grid-cols-1 gap-12px lg:grid-cols-3 md:grid-cols-3 sm:grid-cols-2 xl:grid-cols-4">
          <ToolCard v-for="tool in toolStore.newTools" :key="tool.name" :tool="tool" />
        </div>
      </div>

      <h3 class="mb-5px mt-25px text-neutral-400 font-500">
        {{ $t('home.categories.allTools') }}
      </h3>
      <div class="grid grid-cols-1 gap-12px lg:grid-cols-3 md:grid-cols-3 sm:grid-cols-2 xl:grid-cols-4">
        <template v-for="tool in allToolsWithPdf" :key="tool.name">
          <a
            v-if="'externalPdf' in tool"
            :href="locale === 'en' ? 'https://pdf.99688988.xyz/en/' : 'https://pdf.99688988.xyz/zh/'"
            target="_blank"
            rel="noopener"
            class="decoration-none"
          >
            <c-card class="h-full transition transition-duration-0.5s !border-2px !hover:border-primary">
              <div flex items-center justify-between>
                <n-icon class="text-neutral-400 dark:text-neutral-600" size="40" :component="IconFileTypePdf" />
                <div class="flex items-center gap-4px rounded-full bg-neutral-100 px-8px py-3px text-xs text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400">
                  外链
                  <n-icon :component="IconExternalLink" size="14" />
                </div>
              </div>
              <div class="truncat my-5px text-lg text-black dark:text-white">
                PDF工具
              </div>
              <div class="line-clamp-2 text-neutral-500 dark:text-neutral-400">
                {{ locale === 'en' ? 'Merge, split, compress and convert 132+ PDF tools, processed locally in your browser' : '合并、拆分、压缩、转换 132+ PDF 工具，文件在浏览器本地处理、不上传' }}
              </div>
            </c-card>
          </a>
          <ToolCard v-else :tool="tool" />
        </template>
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.height-enter-active,
.height-leave-active {
  transition: all 0.5s ease-in-out;
  overflow: hidden;
  max-height: 500px;
}

.height-enter-from,
.height-leave-to {
  max-height: 42px;
  overflow: hidden;
  opacity: 0;
  margin-bottom: 0;
}

.ghost-favorites-draggable {
  opacity: 0.4;
  background-color: #ccc;
  border: 2px dashed #666;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.2);
  transform: scale(1.1);
  animation: ghost-favorites-draggable-animation 0.2s ease-out;
}

@keyframes ghost-favorites-draggable-animation {
  0% {
    opacity: 0;
    transform: scale(0.9);
  }
  100% {
    opacity: 0.4;
    transform: scale(1.0);
  }
}
</style>
