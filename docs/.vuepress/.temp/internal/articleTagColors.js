import './articleTagColors.css'
export const articleTagColors = {"工作经验":"z966gw","计算机网络":"euwm0r","大小端":"1cbxx9j","操作系统":"14ojure","模拟器":"yp9dyq","bochs":"1kefqh1","qemu":"131noro","RTOS":"3c24m5"}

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
