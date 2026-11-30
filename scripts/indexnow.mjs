// IndexNow 主动推送
// 作用：把 sitemap 里的本站 URL 通知 IndexNow 支持的搜索引擎（Bing / Yandex / Seznam 等）。
// 用法：
//   本地手动推送：  pnpm indexnow
//   CI：部署上线后自动执行（见 .github/workflows/deploy.yml 的 notify 任务）
//
// 说明：
//   - host / origin 一律使用裸域 https://lishutong1024.cn，与 canonical、CNAME 保持一致；
//   - www.lishutong1024.cn 会 301 跳裸域，推送和验证都走裸域即可；
//   - IndexNow Key 本身会以公开 txt 文件形式放在站点根目录，不属于保密凭据。

import { existsSync, readFileSync } from 'node:fs'

const HOST = process.env.INDEXNOW_HOST || 'lishutong1024.cn'
const SITE_ORIGIN = process.env.INDEXNOW_ORIGIN || 'https://lishutong1024.cn'
const KEY = process.env.INDEXNOW_KEY || '715877cd15f67e13ad3558883e898a32'
const KEY_LOCATION = `${SITE_ORIGIN}/${KEY}.txt`
const ENDPOINT = process.env.INDEXNOW_ENDPOINT || 'https://api.indexnow.org/indexnow'

async function fetchSitemapUrls() {
  const candidates = [`${SITE_ORIGIN}/sitemap.xml`, 'docs/.vuepress/dist/sitemap.xml']
  const origin = new URL(SITE_ORIGIN).origin

  for (const src of candidates) {
    try {
      let text
      if (src.startsWith('http')) {
        const res = await fetch(src)
        if (!res.ok) continue
        text = await res.text()
      } else {
        if (!existsSync(src)) continue
        text = readFileSync(src, 'utf8')
      }
      const urls = [...text.matchAll(/<loc>([^<]+)<\/loc>/g)]
        .map((m) => m[1].trim())
        .filter((u) => {
          try {
            return new URL(u).origin === origin
          } catch {
            return false
          }
        })
      if (urls.length) return urls
    } catch (err) {
      console.warn(`读取 sitemap 失败 [${src}]:`, err.message)
    }
  }
  return []
}

async function main() {
  const urlList = await fetchSitemapUrls()
  if (!urlList.length) {
    console.warn('未从 sitemap 提取到任何本站 URL，跳过推送。')
    process.exit(0)
  }

  const body = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  }

  console.log(`准备推送 ${urlList.length} 条 URL 到 IndexNow ...`)
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(body),
  })
  const text = await res.text()
  console.log(`IndexNow 返回 ${res.status}: ${text}`)

  // 200 OK / 202 Accepted：成功接收
  if (res.status === 200 || res.status === 202) {
    console.log('IndexNow 推送成功。')
    return
  }

  // 403 站点验证尚未完成、429 限流：属于暂时性状态，不让 CI 标红，
  // 等搜索引擎侧验证通过后，下次部署会自动重试成功。
  if (res.status === 403 || res.status === 429) {
    console.warn(`IndexNow 暂未接收（${res.status}），属暂时性状态，跳过本次，下次部署自动重试。`)
    process.exit(0)
  }

  // 400 参数错误 / 422 URL 与站点不符：真实配置错误，需要排查
  console.error('IndexNow 推送被拒绝，需检查 host / key / URL 配置。')
  process.exit(1)
}

main().catch((err) => {
  console.error('IndexNow 推送异常:', err)
  process.exit(1)
})
