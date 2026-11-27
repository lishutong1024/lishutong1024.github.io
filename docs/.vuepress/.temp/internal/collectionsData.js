export const collections = {"/":[{"type":"post","dir":"blog","title":"博客","link":"/blog/","linkPrefix":"/blog/","tags":true,"tagsLink":"/blog/tags/","archives":true,"archivesLink":"/blog/archives/","categories":true,"categoriesLink":"/blog/categories/"},{"type":"doc","dir":"/notes/tech/osswitch/","linkPrefix":"/tech/osswitch/","title":"osswitch"},{"type":"doc","dir":"/notes/tech/fatfs/","linkPrefix":"/tech/fatfs/","title":"fatfs"},{"type":"doc","dir":"/notes/tech/rtthread/","linkPrefix":"/tech/rtthread/","title":"rtthread"},{"type":"doc","dir":"/notes/tech/rtos100/","title":"嵌入式操作系统100问","linkPrefix":"/tech/rtos100/"}]}

if (import.meta.webpackHot) {
  import.meta.webpackHot.accept()
  if (__VUE_HMR_RUNTIME__.updateCollections) {
    __VUE_HMR_RUNTIME__.updateCollections(collections)
  }
}

if (import.meta.hot) {
  import.meta.hot.accept(({ collections }) => {
    __VUE_HMR_RUNTIME__.updateCollections(collections)
  })
}
