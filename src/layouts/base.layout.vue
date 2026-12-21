<script lang="ts" setup>
import { NIcon, useThemeVars } from 'naive-ui';

import { RouterLink, useRoute } from 'vue-router';
import { BrandYoutube, Compass, FileText, Gauge, Heart, Home2, Menu2, Notebook } from '@vicons/tabler';

import { storeToRefs } from 'pinia';
import HeroGradient from '../assets/hero-gradient.svg?component';
import MenuLayout from '../components/MenuLayout.vue';
import NavbarButtons from '../components/NavbarButtons.vue';
import { useStyleStore } from '@/stores/style.store';
import { config } from '@/config';
import type { ToolCategory } from '@/tools/tools.types';
import { useToolStore } from '@/tools/tools.store';
import { useTracker } from '@/modules/tracker/tracker.services';
import CollapsibleToolMenu from '@/components/CollapsibleToolMenu.vue';

const themeVars = useThemeVars();
const styleStore = useStyleStore();
const version = config.app.version;
const commitSha = config.app.lastCommitSha.slice(0, 7);

const { tracker } = useTracker();
const { t } = useI18n();

const toolStore = useToolStore();
const route = useRoute();
const homePath = computed(() => (route.path === '/en' || route.path.startsWith('/en/') ? '/en' : '/'));
const { locale } = useI18n();
const en = computed(() => locale.value === 'en');
const nav = computed(() => en.value ? { ip: 'IP Check', nav: 'Nav', yt: 'YouTube', blog: 'Blog', pdf: 'PDF Tools', brand: 'IT Tools' } : { ip: 'IP检测', nav: '导航站', yt: '科技共享', blog: '博客', pdf: 'PDF工具', brand: 'IT 工具' });
const { favoriteTools, toolsByCategory } = storeToRefs(toolStore);

const tools = computed<ToolCategory[]>(() => [
  ...(favoriteTools.value.length > 0 ? [{ name: t('tools.categories.favorite-tools'), components: favoriteTools.value }] : []),
  ...toolsByCategory.value,
]);
</script>

<template>
  <MenuLayout class="menu-layout" :class="{ isSmallScreen: styleStore.isSmallScreen }">
    <template #sider>
      <RouterLink :to="homePath" class="hero-wrapper">
        <HeroGradient class="gradient" />
        <div class="text-wrapper">
          <div class="title">
            {{ nav.brand }}
          </div>
          <div class="divider" />
          <div class="subtitle">
            {{ $t('home.subtitle') }}
          </div>
        </div>
      </RouterLink>

      <div class="sider-content">
        <div v-if="styleStore.isSmallScreen" flex flex-col items-center>
          <locale-selector w="90%" />

          <div flex justify-center>
            <NavbarButtons />
          </div>

          <nav class="project-links-mobile">
            <a href="https://ip-go.com" target="_blank" rel="noopener"><NIcon size="24" :component="Gauge" /><span>{{ nav.ip }}</span></a>
            <a href="https://kjgx.168668520.xyz" target="_blank" rel="noopener"><NIcon size="24" :component="Compass" /><span>{{ nav.nav }}</span></a>
            <a href="https://www.youtube.com/@kejigongxiang" target="_blank" rel="noopener"><NIcon size="24" :component="BrandYoutube" /><span>{{ nav.yt }}</span></a>
            <a href="https://kjgx668.blogspot.com" target="_blank" rel="noopener"><NIcon size="24" :component="Notebook" /><span>{{ nav.blog }}</span></a>
            <a :href="en ? 'https://pdf.99688988.xyz/en/' : 'https://pdf.99688988.xyz/zh/'" target="_blank" rel="noopener"><NIcon size="24" :component="FileText" /><span>{{ nav.pdf }}</span></a>
          </nav>
        </div>

        <CollapsibleToolMenu :tools-by-category="tools" />

        <div class="footer">
          <div>
            {{ nav.brand }}

            <c-link target="_blank" rel="noopener" :href="`https://github.com/KJGX66F/it-tools`">
              v{{ version }}
            </c-link>

            <template v-if="commitSha && commitSha.length > 0">
              -
              <c-link
                target="_blank"
                rel="noopener"
                type="primary"
                :href="`https://github.com/KJGX66F/it-tools`"
              >
                {{ commitSha }}
              </c-link>
            </template>
          </div>
          <div>
            © {{ new Date().getFullYear() }}
            <c-link target="_blank" rel="noopener" href="https://www.youtube.com/@kejigongxiang">
              科技共享
            </c-link>
          </div>
        </div>
      </div>
    </template>

    <template #content>
      <div flex items-center justify-center gap-2>
        <c-button
          circle
          variant="text"
          :aria-label="$t('home.toggleMenu')"
          @click="styleStore.isMenuCollapsed = !styleStore.isMenuCollapsed"
        >
          <NIcon size="25" :component="Menu2" />
        </c-button>

        <c-tooltip :tooltip="$t('home.home')" position="bottom">
          <c-button :to="homePath" circle variant="text" :aria-label="$t('home.home')">
            <NIcon size="25" :component="Home2" />
          </c-button>
        </c-tooltip>

        <c-tooltip :tooltip="$t('home.uiLib')" position="bottom">
          <c-button v-if="config.app.env === 'development'" to="/c-lib" circle variant="text" :aria-label="$t('home.uiLib')">
            <icon-mdi:brush-variant text-20px />
          </c-button>
        </c-tooltip>

        <div class="search-box">
          <command-palette />
        </div>

        <nav v-if="!styleStore.isSmallScreen" class="project-links">
          <c-tooltip :tooltip="nav.ip" position="bottom">
            <a href="https://ip-go.com" target="_blank" rel="noopener" :aria-label="nav.ip"><NIcon size="25" :component="Gauge" /></a>
          </c-tooltip>
          <c-tooltip :tooltip="nav.nav" position="bottom">
            <a href="https://kjgx.168668520.xyz" target="_blank" rel="noopener" :aria-label="nav.nav"><NIcon size="25" :component="Compass" /></a>
          </c-tooltip>
          <c-tooltip :tooltip="nav.yt" position="bottom">
            <a href="https://www.youtube.com/@kejigongxiang" target="_blank" rel="noopener" :aria-label="nav.yt"><NIcon size="25" :component="BrandYoutube" /></a>
          </c-tooltip>
          <c-tooltip :tooltip="nav.blog" position="bottom">
            <a href="https://kjgx668.blogspot.com" target="_blank" rel="noopener" :aria-label="nav.blog"><NIcon size="25" :component="Notebook" /></a>
          </c-tooltip>
          <c-tooltip :tooltip="nav.pdf" position="bottom">
            <a :href="en ? 'https://pdf.99688988.xyz/en/' : 'https://pdf.99688988.xyz/zh/'" target="_blank" rel="noopener" :aria-label="nav.pdf"><NIcon size="25" :component="FileText" /></a>
          </c-tooltip>
        </nav>

        <locale-selector v-if="!styleStore.isSmallScreen" />

        <div>
          <NavbarButtons v-if="!styleStore.isSmallScreen" />
        </div>

        <c-tooltip position="bottom" :tooltip="$t('home.support')">
          <c-button
            round
            href="/sponsor/"
            class="support-button"
            :bordered="false"
            @click="() => tracker.trackEvent({ eventName: 'Support button clicked' })"
          >
            {{ $t('home.buyMeACoffee') }}
            <NIcon v-if="!styleStore.isSmallScreen" :component="Heart" ml-2 />
          </c-button>
        </c-tooltip>
      </div>
      <slot />
    </template>
  </MenuLayout>
</template>

<style lang="less" scoped>
// ::v-deep(.n-layout-scroll-container) {
//     @percent: 4%;
//     @position: 25px;
//     @size: 50px;
//     @color: #eeeeee25;
//     background-image: radial-gradient(@color @percent, transparent @percent),
//         radial-gradient(@color @percent, transparent @percent);
//     background-position: 0 0, @position @position;
//     background-size: @size @size;
// }


.search-box {
  flex: 0 1 420px;
  min-width: 180px;
}

.project-links {
  display: flex;
  align-items: center;
  gap: 4px;
  white-space: nowrap;

  a {
    display: inline-flex;
    padding: 8px;
    border-radius: 999px;
    color: inherit;
    font-size: 15px;
    text-decoration: none;

    &:hover {
      background: rgba(24, 160, 88, 0.12);
      color: #18a058;
    }
  }
}

.support-button {
  white-space: nowrap;
  background: rgb(37, 99, 108);
  background: linear-gradient(48deg, rgba(37, 99, 108, 1) 0%, rgba(59, 149, 111, 1) 60%, rgba(20, 160, 88, 1) 100%);
  color: #fff !important;
  transition: padding ease 0.2s !important;

  &:hover {
    color: #fff;
    padding-left: 30px;
    padding-right: 30px;
  }
}

.footer {
  text-align: center;
  color: #838587;
  margin-top: 20px;
  padding: 20px 0;
}

.sider-content {
  padding-top: 160px;
  padding-bottom: 200px;
}

.hero-wrapper {
  position: absolute;
  display: block;
  left: 0;
  width: 100%;
  z-index: 10;
  overflow: hidden;

  .gradient {
    margin-top: -65px;
  }

  .text-wrapper {
    position: absolute;
    left: 0;
    width: 100%;
    text-align: center;
    top: 16px;
    color: #fff;

    .title {
      font-size: 25px;
      font-weight: 600;
    }

    .divider {
      width: 50px;
      height: 2px;
      border-radius: 4px;
      background-color: v-bind('themeVars.primaryColor');
      margin: 0 auto 5px;
    }

    .subtitle {
      font-size: 15px;
      line-height: 1.5;
      white-space: pre-line;
      padding: 0 8px;
    }
  }
}

.project-links-mobile {
  display: flex;
  justify-content: center;
  gap: 14px;
  flex-wrap: wrap;
  padding: 10px 0 4px;
}
.project-links-mobile a {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  color: inherit;
  text-decoration: none;
  font-size: 12px;
}
</style>
