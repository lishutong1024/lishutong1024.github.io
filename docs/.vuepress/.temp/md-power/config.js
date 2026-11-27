import { defineClientConfig } from 'vuepress/client'
import { setupMarkHighlight } from '/Users/lishutong/Documents/lishutong1024.github.io/node_modules/.pnpm/vuepress-plugin-md-power@1.0.0-rc.219_@vuepress+bundler-vite@2.0.0-rc.32_@types+node@24.9.2_@_qynr72kvu2ww4ncybqi32h54ii/node_modules/vuepress-plugin-md-power/dist/client/composables/mark.js'

import '/Users/lishutong/Documents/lishutong1024.github.io/node_modules/.pnpm/vuepress-plugin-md-power@1.0.0-rc.219_@vuepress+bundler-vite@2.0.0-rc.32_@types+node@24.9.2_@_qynr72kvu2ww4ncybqi32h54ii/node_modules/vuepress-plugin-md-power/dist/client/styles/index.css'

export default defineClientConfig({
  enhance({ router, app }) {

  },
  setup() {
        setupMarkHighlight("eager")

  }
})
