import './articleTagColors.css'
export const articleTagColors = {"工作经验":"53y4","计算机网络":"vmgd","大小端":"vmgd","操作系统":"jmc3","模拟器":"ypzp","bochs":"y9bv","qemu":"ypzp","RTOS":"e9o8"}

if (import.meta.webpackHot) {
  import.meta.webpackHot.accept()
  if (__VUE_HMR_RUNTIME__.updateArticleTagColors) {
    __VUE_HMR_RUNTIME__.updateArticleTagColors(articleTagColors)
  }
}

if (import.meta.hot) {
  import.meta.hot.accept(({ articleTagColors }) => {
    __VUE_HMR_RUNTIME__.updateArticleTagColors(articleTagColors)
  })
}
