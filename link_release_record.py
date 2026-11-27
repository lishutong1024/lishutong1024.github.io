#!/usr/bin/env python3
"""给发布记录表格的『问题』列加上网站文章链接"""
import os, re, glob, unicodedata

SITE_DIR = "/Users/lishutong/Documents/lishutong1024.github.io/docs/notes/tech/rtos100"
RECORD = "/Users/lishutong/SynologyDrive/【02】项目/【2026】课程推广/【01】嵌入式操作系统100问/嵌入式操作系统100问-发布记录.md"
BASE = "https://lishutong1024.cn"

# 1. 收集 qXX -> permalink
link_map = {}
for f in glob.glob(os.path.join(SITE_DIR, "*", "q*.md")):
    name = os.path.basename(f)           # q52.md
    num = int(re.search(r"q(\d+)", name).group(1))
    with open(f, encoding="utf-8") as fp:
        head = fp.read(2000)
    m = re.search(r"^permalink:\s*(/\S+)", head, re.M)
    if m:
        link_map[num] = BASE + m.group(1).rstrip("/") + "/"

print(f"收集到 {len(link_map)} 个链接")

# 2. 处理表格
with open(RECORD, encoding="utf-8") as fp:
    lines = fp.read().split("\n")

def w(s):
    """按中文全角算2列宽"""
    return sum(2 if unicodedata.east_asian_width(c) in "WF" else 1 for c in s)

def pad(s, width):
    return s + " " * max(0, width - w(s))

rows = []          # (行索引, 编号, 问题文本, 其余列)
for i, line in enumerate(lines):
    m = re.match(r"\|\s*(\d+)\s*\|\s*(.*?)\s*\|(.+)\|\s*$", line)
    if not m:
        continue
    num = int(m.group(1))
    question = m.group(2)
    rest = m.group(3)
    # 拆分其余列
    cols = [c.strip() for c in rest.split("|")]
    rows.append((i, num, question, cols))

# 3. 重建表格，重新计算各列宽度
col_widths = [2, 0] + [0] * 6
data = []
for i, num, question, cols in rows:
    qtext = question
    if num in link_map:
        qtext = f"[{question}]({link_map[num]})"
    else:
        qtext = question
    data.append((i, num, qtext, cols))

for _, num, qtext, cols in data:
    col_widths[0] = max(col_widths[0], w(f"{num:02d}"))
    col_widths[1] = max(col_widths[1], w(qtext))
    for j, c in enumerate(cols[:6]):
        col_widths[2 + j] = max(col_widths[2 + j], w(c))

# 表头文字也参与列宽计算
for j, title in enumerate(["编号", "问题", "公众号文章", "B站视频", "抖音", "视频号", "知乎", "CSDN"]):
    col_widths[j] = max(col_widths[j], w(title))

# 表头/分隔行也要重排
header_idx = None
for i, line in enumerate(lines):
    if line.strip().startswith("| 编号"):
        header_idx = i
        break

missing = []
for i, num, qtext, cols in data:
    if num not in link_map:
        missing.append(num)
    num_s = pad(f"{num:02d}", col_widths[0])
    parts = [num_s, pad(qtext, col_widths[1])]
    for j in range(6):
        c = cols[j] if j < len(cols) else "☐"
        parts.append(pad(c, col_widths[2 + j]))
    lines[i] = "| " + " | ".join(parts) + " |"

# 重排表头两行
if header_idx is not None:
    h1 = [pad("编号", col_widths[0]), pad("问题", col_widths[1])] + \
         [pad(x, col_widths[2 + k]) for k, x in enumerate(["公众号文章", "B站视频", "抖音", "视频号", "知乎", "CSDN"])]
    lines[header_idx] = "| " + " | ".join(h1) + " |"
    sep = [ "-" * col_widths[0], "-" * col_widths[1], ":---:"] + \
          [":--:"] + [":-:"] * 3 + [":--:"]
    # 分隔行按原样式重写
    cells = ["-" * col_widths[0], "-" * col_widths[1], ":---:", ":--:", ":-:", ":-:", ":-:", ":--:"]
    lines[header_idx + 1] = "| " + " | ".join(cells) + " |"

with open(RECORD, "w", encoding="utf-8") as fp:
    fp.write("\n".join(lines))

print(f"已处理 {len(data)} 行；无链接的编号：{missing}")
