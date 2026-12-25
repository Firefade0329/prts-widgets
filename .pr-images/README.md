# 要做的两件事

代码都已经推到 PR 里了，下面只剩网页上的操作：换六段说明，提两条 issue，顺序随意。

这个分支存着 PR 里的截图，PR 都处理完之前不要删。

## 一、替换六个 PR 的说明

打开 PR，点第一条内容右上角的 **⋯ → Edit**，全选删掉，贴上对应的说明，点 **Update comment**。说明块右上角有复制按钮。标题不用改。

### [#558 一览页](https://github.com/MooncellWiki/prts-widgets/pull/558)

<details>
<summary>最新说明（点开后复制）</summary>

```markdown
<!-- claude-projects-attribution: {"github_login":"Firefade0329"} -->

统一一览页和已接入设计系统的小部件的边距、字号和响应式，配色不变。

**看得到的变化**

- 干员密录、干员模组：去掉和皮肤重复的页边距，左右边缘跟标题对齐。
- 干员密录：按小部件自己的宽度排一栏或两栏。
- 剧情资源：360px 宽的手机上整页不再横向滚动。
- 光荣之路的蚀刻章统计：换成设计系统组件，数字滚动动画去掉了。
- 蚀刻章：圆角标签和发光去掉，改成直角；能点的标签和图标按钮可以用键盘操作，也有读屏名称。绝版章的标题和其他章一样，靠「绝版」标签区分。
- 道具一览：筛选按钮去掉英文「Filter」。
- 光荣之路和干员密录不再加载 naive-ui，JS（gzip）分别从 270、255KB 降到 125、110KB。

**其余改动**

- 边距换成 `--ak-space-*`，字号换成 `--ak-fs-*`，数值基本不变。
- 各写各的测宽代码合成 `useWidgetLayout.ts`，手机断点统一到 639px。
- Minerva 手机版会改掉小部件里的段落、表格和标题样式，这次一并修正。
- 约定写进 CONTRIBUTING.md。

**检查**：类型检查、lint、测试、构建通过。

- 皮肤：Arknights 看过 390、768、1280px；旧版 Vector、Vector 2022、Minerva 用线上的皮肤样式逐个元素和 Arknights 对比过，后两个也比了暗色。
- 浏览器：Chromium、Firefox 162、WebKitGTK 2.48，390 和 1280px，没有横向溢出。

以上都是用线上数据在本地拼的页面，**没在线上试过**，也没在真的 Safari 和 iPhone 上试过。剧情播放器只改了断点，没截图核对。

`useWidgetLayout.ts` 在这一批的四个小部件 PR 里内容相同，合并顺序随意，不会冲突。

![干员密录](https://raw.githubusercontent.com/Firefade0329/prts-widgets/8d2f1731c17e8ec8e1454084ca8e0933c25e7385/.pr-images/memory-list-1280.webp)
![蚀刻章](https://raw.githubusercontent.com/Firefade0329/prts-widgets/8d2f1731c17e8ec8e1454084ca8e0933c25e7385/.pr-images/medal-list.webp)
![干员模组](https://raw.githubusercontent.com/Firefade0329/prts-widgets/8d2f1731c17e8ec8e1454084ca8e0933c25e7385/.pr-images/equip-list-1280.webp)
![剧情资源 360px](https://raw.githubusercontent.com/Firefade0329/prts-widgets/8d2f1731c17e8ec8e1454084ca8e0933c25e7385/.pr-images/story-asset-360.webp)

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01P8FKN8M8TDSuFoA6R9MBy8
```

</details>

### [#559 干员需求](https://github.com/MooncellWiki/prts-widgets/pull/559)

<details>
<summary>最新说明（点开后复制）</summary>

```markdown
<!-- claude-projects-attribution: {"github_login":"Firefade0329"} -->

道具页的「干员需求」按 PRTS Design 的 [item-demand 设计稿](https://github.com/MooncellWiki/prts-design/blob/master/site/patterns/item-demand.md)重做。

- 按每人用量从多到少分档，只列用得到的用途，不再满屏的 0。
- 可以按用途、星级筛选，也可以搜索干员。
- 读取中、读取失败、没有干员需要，各有对应的显示。
- 不再依赖 naive-ui，JS（gzip）从 260KB 降到 107KB。

**数字会变**：阿米娅的「技能 1→7」三种形态共用，原来医疗形态多算了一次，现在只算一次。例如全新装置的合计从 838 变成 836。

**检查**：类型检查、lint、测试（新增 7 个）、构建通过。

- 皮肤：Arknights 看过 320 到 1280px 和暗色；旧版 Vector、Vector 2022、Minerva 用线上的皮肤样式逐个元素和 Arknights 对比过，后两个也比了暗色。
- 浏览器：Chromium、Firefox 162、WebKitGTK 2.48，手机和桌面宽度，没有横向溢出。

以上都是用线上数据在本地拼的页面，**没在线上试过**，也没在真的 Safari 和 iPhone 上试过。

`useWidgetLayout.ts` 在这一批的四个小部件 PR 里内容相同，合并顺序随意，不会冲突。

![桌面](https://raw.githubusercontent.com/Firefade0329/prts-widgets/8d2f1731c17e8ec8e1454084ca8e0933c25e7385/.pr-images/item-demand-1280.webp)
![手机](https://raw.githubusercontent.com/Firefade0329/prts-widgets/8d2f1731c17e8ec8e1454084ca8e0933c25e7385/.pr-images/item-demand-390.webp)

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01P8FKN8M8TDSuFoA6R9MBy8
```

</details>

### [#560 展示类小部件](https://github.com/MooncellWiki/prts-widgets/pull/560)

<details>
<summary>最新说明（点开后复制）</summary>

```markdown
<!-- claude-projects-attribution: {"github_login":"Firefade0329"} -->

ArkSign、AudioPlayerV2、CVList、SkinGallery、XbMapViewer、PenguinWidget 换成设计系统组件。先是一个小部件一个提交，后面又对照文档各补了一个提交，可以逐个看。

- ArkSign：手机和桌面合成一套布局。原来新皮肤的手机上「数据获取」整块被隐藏，没法导入数据，现在可以了。导入失败的原因写在输入框下面，不再一闪而过。
- AudioPlayerV2：工具区随宽度换行，wav / mp3 从下拉改成并排的两个按钮。
- CVList：一位声优一行。
- SkinGallery：手机上一排三张。加载时先占好位置，切换宣传图时页面不再跳动。
- XbMapViewer：手机上也能放大查看，加载时按地图比例占位。
- PenguinWidget：服务器按钮换成设计系统按钮组。

除 SkinGallery 外（它原来就没用），另外五个都不再加载 naive-ui，JS（gzip）各少约 150KB。

**检查**：类型检查、lint、测试、构建通过。

- 皮肤：Arknights（320 到 1280px）、Vector 2022（390、1280px）、Minerva（320 到 1000px）都看过亮色和暗色，旧版 Vector 只看了 1280px，没有横向溢出。
- 浏览器：Chromium、Firefox 162、WebKitGTK 2.52 都跑过画面和主要操作。

以上是用线上的皮肤样式在本地拼的页面，**没在线上试过**，也没在真的 Safari 和 iOS 上试过。签名的账号数据、音频和企鹅物流页面是占位内容，没有连真实服务。

`useWidgetLayout.ts` 在这一批的四个小部件 PR 里内容相同，合并顺序随意，不会冲突。

![手机 1](https://raw.githubusercontent.com/Firefade0329/prts-widgets/8d2f1731c17e8ec8e1454084ca8e0933c25e7385/.pr-images/media-390-1.webp)
![手机 2](https://raw.githubusercontent.com/Firefade0329/prts-widgets/8d2f1731c17e8ec8e1454084ca8e0933c25e7385/.pr-images/media-390-2.webp)

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01P8FKN8M8TDSuFoA6R9MBy8
```

</details>

### [#561 计算类小部件](https://github.com/MooncellWiki/prts-widgets/pull/561)

<details>
<summary>最新说明（点开后复制）</summary>

```markdown
<!-- claude-projects-attribution: {"github_login":"Firefade0329"} -->

GachaSimulatorV2、ISEvents、SOExpCalc 换成设计系统组件，SkinShop 和 HighShop 的边距、字号、颜色改用令牌。一个小部件一个提交。

**操作上的变化**

- 集成战略事件：面包屑的下拉从悬停展开改成点 ▾ 展开。
- 特勤经验：弹窗跟随页面明暗，原来固定暗色；经验环改成进度条；精英化等级用设计系统的阶段选择器，文字从「精英0/1/2」变成「E0/E1/E2」。
- 寻访模拟：数据读取失败时，按钮文字改成「重新读取」；次数、合成玉和源石加了千分位。
- 系统开了「减弱动效」时，特勤经验的数字和集成战略事件的滚动直接到位，不播动画。

事件卡仍固定暗色，因为正文里写死的强调色在白底上看不清。前三个不再加载 naive-ui，JS（gzip）各少约 150KB。

**检查**：类型检查、lint、测试、构建通过。以下都在本地页面里检查过，没有横向溢出：

- Arknights 皮肤：390、768、1440px 亮色，390、1440px 暗色。
- Vector 旧版、Vector 2022、Minerva：用 prts.wiki 的线上皮肤样式，亮色。Vector 旧版没有手机排布，只算 768px 以上。
- 浏览器：Chromium、Firefox 162、WebKitGTK 2.52，390 和 1440px。没在 Safari 真机上试过。

商店商品和寻访概率用的是测试样本，不是线上数据。没在线上试过。

`useWidgetLayout.ts` 在这一批的四个小部件 PR 里内容相同，合并顺序随意，不会冲突。

![寻访模拟](https://raw.githubusercontent.com/Firefade0329/prts-widgets/8d2f1731c17e8ec8e1454084ca8e0933c25e7385/.pr-images/gacha.webp)
![集成战略事件](https://raw.githubusercontent.com/Firefade0329/prts-widgets/8d2f1731c17e8ec8e1454084ca8e0933c25e7385/.pr-images/isevent.webp)
![特勤经验](https://raw.githubusercontent.com/Firefade0329/prts-widgets/8d2f1731c17e8ec8e1454084ca8e0933c25e7385/.pr-images/soexp.webp)
![时装商店](https://raw.githubusercontent.com/Firefade0329/prts-widgets/8d2f1731c17e8ec8e1454084ca8e0933c25e7385/.pr-images/skin-shop.webp)
![高级凭证区](https://raw.githubusercontent.com/Firefade0329/prts-widgets/8d2f1731c17e8ec8e1454084ca8e0933c25e7385/.pr-images/high-shop.webp)

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01P8FKN8M8TDSuFoA6R9MBy8
```

</details>

### [#562 模板方案](https://github.com/MooncellWiki/prts-widgets/pull/562)

<details>
<summary>最新说明（点开后复制）</summary>

```markdown
<!-- claude-projects-attribution: {"github_login":"Firefade0329"} -->

调用量超过 500 的模板在 Arknights 皮肤里的排版方案。只加文档，不影响小部件和部署。

**合并后还要在 wiki 上操作才会生效**：把 `docs/wiki/templates/arknights-templates.css` 的全部内容贴到 `MediaWiki:Arknights.css` 末尾，需要界面管理员权限。不用改任何模板源码，删掉这一段就能回退。

- 用公开 API 统计出 101 个（92 个模板、9 个模块），43 个需要适配，都由这一段 CSS 处理，逐个对照见 `usage.md`。
- 信息表原来有七种固定宽度，统一到正文宽，间距统一为 16px。
- 敌方情报的表头不再一字一行，手机上横滑时名称列固定。
- 道具页、敌人页的「上一个 / 下一个」在手机上恢复显示。
- 手机上，导航框的三层分组改成上下排，关卡名不再一字一行。
- 道具稀有度标题、敌人能力栏等几处写死的配色看不清，改成看得清的配色；Navbox 的蓝色和技能类型的游戏配色没动。

怎么先试再贴、看哪些页面、会顺带影响什么，都写在 `docs/wiki/templates/README.md`，里面有对比图。`docs/wiki/README.md` 是边距、字号、模块和断点的统一规则。

**检查**：在 Chromium、Firefox 153、WebKitGTK 2.52 里看了 14 个页面、4 种宽度，排版一致，没有横向溢出。样式只对 Arknights 皮肤生效，加到 Vector、Vector 2022、Minerva 下前后逐像素相同。

**还没在线上试过**，也没有在真的 Safari 和 iPhone 上看过。对比图是用线上页面的 HTML 在本地皮肤里渲染的，折叠和排序是模拟的。

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01P8FKN8M8TDSuFoA6R9MBy8
```

</details>

### [#563 首页方案](https://github.com/MooncellWiki/prts-widgets/pull/563)

<details>
<summary>最新说明（点开后复制）</summary>

```markdown
<!-- claude-projects-attribution: {"github_login":"Firefade0329"} -->

新皮肤首页的边距、字号、模块和响应式方案。只加文档，不影响小部件和部署。

**合并后还要在 wiki 上操作才会生效**：把 `docs/wiki/home/mpstyle-newskin.append.css` 贴到 `微件:Mpstyle/newskin` 唯一的 `</style>` 前一行，需要 `editwidgets` 权限。首页和模板的 wikitext 不用改。

那个微件是从 prts-design 生成的，所以还要把 `prts-design-home.patch` 合进 prts-design，否则下次生成会盖掉。

- 写死的边距和字号从 74 处降到 15 处，模块间距、列数集中成一组变量。
- 768px 平板的首页高度从 2646px 降到 2169px，360px 手机从 2955px 降到 2736px，桌面布局基本不变。

步骤、试用办法和回退写在 `docs/wiki/home/README.md`。

**还没在线上试过**。本地用 Chromium、Firefox 和 WebKitGTK（Safari 的同源内核）测过 320 到 1920px 的 14 个宽度，真正的 Safari 没测。对比图是用线上首页的 HTML 在本地渲染的，部分图片是素材代替。

![手机](https://raw.githubusercontent.com/Firefade0329/prts-widgets/8d2f1731c17e8ec8e1454084ca8e0933c25e7385/.pr-images/home-360.webp)
![平板](https://raw.githubusercontent.com/Firefade0329/prts-widgets/8d2f1731c17e8ec8e1454084ca8e0933c25e7385/.pr-images/home-768.webp)
![桌面](https://raw.githubusercontent.com/Firefade0329/prts-widgets/8d2f1731c17e8ec8e1454084ca8e0933c25e7385/.pr-images/home-1440.webp)

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01P8FKN8M8TDSuFoA6R9MBy8
```

</details>

## 二、提交两条 issue

点开后标题和内容已经填好，核对后点 **Create**。这些是还没改的差距，只记录，不动代码。

- **[剧情导航和 Spine 查看器的 768px 断点和 PRTS Design 不一致](https://github.com/MooncellWiki/prts-widgets/issues/new?title=%E5%89%A7%E6%83%85%E5%AF%BC%E8%88%AA%E5%92%8C%20Spine%20%E6%9F%A5%E7%9C%8B%E5%99%A8%E7%9A%84%20768px%20%E6%96%AD%E7%82%B9%E5%92%8C%20PRTS%20Design%20%E4%B8%8D%E4%B8%80%E8%87%B4&body=PRTS%20Design%20%5B%E5%B0%BA%E5%AF%B8%E6%96%87%E6%A1%A3%5D%28https://github.com/MooncellWiki/prts-design/blob/27db086/site/foundations/size.md%29%E7%9A%84%E6%96%AD%E7%82%B9%E6%98%AF%20320%20/%20640%20/%201120%20/%201680px%EF%BC%8C%E8%BF%99%E4%B8%A4%E4%B8%AA%E5%B0%8F%E9%83%A8%E4%BB%B6%E7%94%A8%E7%9A%84%E6%98%AF%20767px%EF%BC%9A%0A%0A-%20%E5%89%A7%E6%83%85%E5%AF%BC%E8%88%AA%EF%BC%9A%5B%60Navigation.vue%60%5D%28https://github.com/MooncellWiki/prts-widgets/blob/a655b5c/src/widgets/StoryNavigation/Navigation.vue%23L539%29%20%E7%AC%AC%2020%E3%80%81539%20%E8%A1%8C%0A-%20Spine%20%E6%9F%A5%E7%9C%8B%E5%99%A8%EF%BC%9A%5B%60SpineViewer.vue%60%5D%28https://github.com/MooncellWiki/prts-widgets/blob/a655b5c/src/widgets/SpineViewer/SpineViewer.vue%23L1340%29%20%E7%AC%AC%201340%E3%80%811370%20%E8%A1%8C%EF%BC%8C%60AnimList.vue%60%20%E7%AC%AC%20297%E3%80%81313%20%E8%A1%8C%EF%BC%8C%60Transport.vue%60%20%E7%AC%AC%20423%20%E8%A1%8C%0A%0A%E5%89%A7%E6%83%85%E5%AF%BC%E8%88%AA%E6%98%AF%E7%85%A7%5B%E5%89%A7%E6%83%85%E9%A1%B5%E6%96%87%E6%A1%A3%5D%28https://github.com/MooncellWiki/prts-design/blob/27db086/site/patterns/story.md%29%E5%86%99%E7%9A%84%EF%BC%8C%E9%82%A3%E4%B8%80%E9%A1%B5%E5%86%99%E7%9A%84%E5%B0%B1%E6%98%AF%E3%80%8C%E5%B0%8F%E4%BA%8E%20768px%E3%80%8D%EF%BC%8C%E6%89%80%E4%BB%A5%E4%B8%A4%E4%BB%BD%E6%96%87%E6%A1%A3%E6%9C%AC%E8%BA%AB%E5%AF%B9%E4%B8%8D%E4%B8%8A%EF%BC%8C%E9%9C%80%E8%A6%81%E5%85%88%E5%AE%9A%E7%94%A8%E5%93%AA%E4%B8%AA%E3%80%82%0A%0A%2A%2A%E5%8F%AF%E9%80%89%E7%9A%84%E6%94%B9%E6%B3%95%2A%2A%0A%0A1.%20%E6%8C%89%E5%B0%8F%E9%83%A8%E4%BB%B6%E8%87%AA%E8%BA%AB%E5%AE%BD%E5%BA%A6%E5%88%87%E6%8D%A2%EF%BC%88%E5%BB%BA%E8%AE%AE%EF%BC%89%E3%80%82%E7%94%A8%20%60useWidgetLayout%60%EF%BC%8C%E5%85%B3%E5%8D%A1%E5%9C%B0%E5%9B%BE%E5%B7%B2%E7%BB%8F%E8%BF%99%E6%A0%B7%E5%81%9A%EF%BC%8C%E6%94%BE%E5%9C%A8%E7%AA%84%E6%A0%8F%E9%87%8C%E4%B9%9F%E8%83%BD%E6%AD%A3%E7%A1%AE%E6%8E%92%E5%B8%83%E3%80%82%E5%89%A7%E6%83%85%E9%A1%B5%E6%96%87%E6%A1%A3%E8%B7%9F%E7%9D%80%E6%94%B9%E3%80%82%0A2.%20%E4%BF%9D%E7%95%99%20768px%EF%BC%8C%E5%9C%A8%E5%B0%BA%E5%AF%B8%E6%96%87%E6%A1%A3%E9%87%8C%E8%A1%A5%E4%B8%8A%E8%BF%99%E4%B8%80%E6%A1%A3%EF%BC%8C%E5%86%99%E6%98%8E%E4%BB%80%E4%B9%88%E6%97%B6%E5%80%99%E7%94%A8%E3%80%82%0A%0A%E7%8E%B0%E5%9C%A8%E7%9A%84%E6%98%BE%E7%A4%BA%E6%B2%A1%E6%9C%89%E9%94%99%E4%BD%8D%EF%BC%8C%E4%B8%8D%E6%80%A5%E3%80%82%E5%85%B6%E4%BB%96%E5%B0%8F%E9%83%A8%E4%BB%B6%E7%9A%84%E6%96%AD%E7%82%B9%E5%9C%A8%20%23558%E3%80%81%23560%E3%80%81%23561%20%E9%87%8C%E5%A4%84%E7%90%86%E3%80%82%0A%0A---%0A_Generated%20by%20%5BClaude%20Code%5D%28https://claude.ai/code%29_%0A)**

- **[手机上的小按钮、小字和 PRTS Design 的要求有差距](https://github.com/MooncellWiki/prts-widgets/issues/new?title=%E6%89%8B%E6%9C%BA%E4%B8%8A%E7%9A%84%E5%B0%8F%E6%8C%89%E9%92%AE%E3%80%81%E5%B0%8F%E5%AD%97%E5%92%8C%20PRTS%20Design%20%E7%9A%84%E8%A6%81%E6%B1%82%E6%9C%89%E5%B7%AE%E8%B7%9D&body=%E5%9C%A8%E6%9C%AC%E5%9C%B0%20Arknights%20%E7%9A%AE%E8%82%A4%E9%87%8C%E7%94%A8%20390px%20%E5%92%8C%201280px%20%E9%87%8F%E4%BA%86%E5%89%A7%E6%83%85%E5%AF%BC%E8%88%AA%E3%80%81%E5%89%A7%E6%83%85%E8%B5%84%E6%BA%90%E3%80%81Spine%20%E6%9F%A5%E7%9C%8B%E5%99%A8%E5%92%8C%E5%85%B3%E5%8D%A1%E5%9C%B0%E5%9B%BE%E3%80%82%E5%B8%83%E5%B1%80%E5%92%8C%E8%AE%BE%E8%AE%A1%E7%A8%BF%E4%B8%80%E8%87%B4%EF%BC%8C%E5%89%A9%E4%B8%8B%E8%BF%99%E4%BA%9B%E5%B0%8F%E9%97%AE%E9%A2%98%EF%BC%8C%E8%A1%8C%E5%8F%B7%E6%8C%89%20%60main%60%20%E7%9A%84%20a655b5c%E3%80%82%0A%0A%2A%2A1.%20%E5%85%B3%E5%8D%A1%E5%9C%B0%E5%9B%BE%E7%9A%84%E5%9D%90%E6%A0%87%E6%95%B0%E5%AD%97%E5%A4%AA%E5%B0%8F%2A%2A%0A%5B%60MapBoard.vue%60%5D%28https://github.com/MooncellWiki/prts-widgets/blob/a655b5c/src/widgets/StageMap/MapBoard.vue%23L951%29%20%E7%AC%AC%20951%E3%80%811037%20%E8%A1%8C%E7%9A%84%2013px%20%E4%BC%9A%E8%B7%9F%E7%9D%80%E5%9C%B0%E5%9B%BE%E7%BC%A9%E5%B0%8F%EF%BC%8C390px%20%E5%B1%8F%E5%B9%95%E4%B8%8A%E5%8F%AA%E6%9C%89%E7%BA%A6%208px%E3%80%82%E5%8F%AF%E4%BB%A5%E6%8C%89%E7%BC%A9%E6%94%BE%E6%AF%94%E4%BE%8B%E5%8F%8D%E7%AE%97%E5%AD%97%E5%8F%B7%E3%80%82%0A%0A%2A%2A2.%20%E6%8C%89%E9%92%AE%E5%81%8F%E5%B0%8F%2A%2A%0A%5B%E6%97%A0%E9%9A%9C%E7%A2%8D%E6%96%87%E6%A1%A3%5D%28https://github.com/MooncellWiki/prts-design/blob/27db086/site/foundations/accessibility.md%29%E8%A6%81%E6%B1%82%E9%BB%98%E8%AE%A4%E9%AB%98%2036px%E3%80%82%E9%87%8F%E5%88%B0%E7%9A%84%E5%A4%A7%E5%B0%8F%EF%BC%9A%0A%0A-%20%E5%87%BA%E5%85%B5%E8%A1%A8%E7%9A%84%E8%B7%AF%E7%BA%BF%E6%8C%89%E9%92%AE%20%60.sm-route-btn%60%EF%BC%9A%E9%AB%98%2024px%EF%BC%8C%E5%AE%BD%2016%20%E5%88%B0%2023px%0A-%20%E8%83%8C%E6%99%AF%E8%89%B2%E5%9D%97%20%60.sv__swatch%60%EF%BC%9A20px%0A-%20%E8%88%9E%E5%8F%B0%E5%B7%A5%E5%85%B7%E6%8C%89%E9%92%AE%20%60.sv__tool%60%EF%BC%9A32px%0A-%20%E5%85%B3%E5%8D%A1%E5%9C%B0%E5%9B%BE%E7%9A%84%E9%9A%BE%E5%BA%A6%E3%80%81%E8%A7%86%E8%A7%92%E3%80%81%E7%BF%BB%E7%BB%84%E6%8C%89%E9%92%AE%EF%BC%9A%E9%AB%98%2030px%0A%0A%E5%8F%AF%E4%BB%A5%E5%8F%AA%E5%9C%A8%20%60pointer:%20coarse%60%20%E6%97%B6%E6%94%BE%E5%A4%A7%E3%80%82%0A%0A%2A%2A3.%20%E5%B0%8F%E5%AD%97%E5%AF%B9%E6%AF%94%E5%BA%A6%E4%B8%8D%E5%A4%9F%EF%BC%88%E8%A6%81%E6%B1%82%204.5:1%EF%BC%89%2A%2A%0A%0A-%20%E5%8A%A8%E4%BD%9C%E5%88%97%E8%A1%A8%E7%9A%84%E4%B8%AD%E6%96%87%E6%B3%A8%E9%87%8A%E7%94%A8%E4%BA%86%20%60--ak-fg-subtle%60%EF%BC%88%60AnimList.vue%60%20%E7%AC%AC%20253%20%E8%A1%8C%EF%BC%89%EF%BC%8C%E6%B5%85%E8%89%B2%203.3%E3%80%81%E6%B7%B1%E8%89%B2%203.5%E3%80%82%E6%8D%A2%E6%88%90%20%60--ak-fg-muted%60%20%E5%8D%B3%E5%8F%AF%EF%BC%8C%E6%B7%B1%E8%89%B2%E7%9A%84%E9%80%89%E4%B8%AD%E8%A1%8C%E8%A6%81%E5%86%8D%E4%BA%AE%E4%B8%80%E7%BA%A7%E3%80%82%0A-%20%E5%89%A7%E6%83%85%E5%AF%BC%E8%88%AA%E5%BD%93%E5%89%8D%E5%85%B3%E5%8D%A1%E7%9A%84%E4%BB%A3%E5%8F%B7%E3%80%81%E5%8A%A8%E4%BD%9C%E5%88%97%E8%A1%A8%E7%9A%84%E9%80%89%E4%B8%AD%E9%A1%B9%E7%94%A8%E4%BA%86%E5%BC%BA%E8%B0%83%E8%93%9D%EF%BC%8C%E6%B5%85%E8%89%B2%202.9%20%E5%92%8C%202.8%E3%80%82%E8%AE%BE%E8%AE%A1%E7%A8%BF%E4%B9%9F%E6%98%AF%E8%BF%99%E6%A0%B7%E7%94%BB%E7%9A%84%EF%BC%8C%E5%8F%AF%E8%83%BD%E8%A6%81%E4%B8%80%E8%B5%B7%E6%94%B9%E3%80%82%0A%0A%2A%2A4.%20%E5%AD%97%E5%8F%B7%E5%86%99%E6%AD%BB%2A%2A%0A%0A-%2011px%20%E6%94%B9%E7%94%A8%20%60--ak-fs-overline%60%EF%BC%8C%E4%BD%8E%E5%88%86%E5%B1%8F%E4%BC%9A%E8%87%AA%E5%8A%A8%E5%8F%98%2012px%EF%BC%9A%60SpineViewer.vue%60%201153%E3%80%81%60AnimList.vue%60%20259%E3%80%81%60ResultWall.vue%60%20142%E3%80%81%60ResourceDetail.vue%60%20733%20%E5%92%8C%20742%0A-%2013px%20%E4%B8%8D%E5%9C%A8%E5%AD%97%E5%8F%B7%E8%A1%A8%E9%87%8C%EF%BC%9A%60AnimList.vue%60%20224%0A%0A%E5%8F%A6%E5%A4%96%EF%BC%8C%E5%85%B3%E5%8D%A1%E5%9C%B0%E5%9B%BE%E5%9C%A8%20PRTS%20Design%20%E9%87%8C%E6%B2%A1%E6%9C%89%E6%A0%B7%E4%BE%8B%E9%A1%B5%EF%BC%8C%E8%A1%A5%E4%B8%80%E9%A1%B5%E4%BC%9A%E6%96%B9%E4%BE%BF%E4%BB%A5%E5%90%8E%E5%AF%B9%E7%85%A7%E3%80%82%0A%0A%E6%B2%A1%E6%9C%89%E5%9C%A8%E7%BA%BF%E4%B8%8A%20wiki%20%E5%92%8C%E7%9C%9F%E6%9C%BA%E4%B8%8A%E6%B5%8B%E3%80%82%0A%0A---%0A_Generated%20by%20%5BClaude%20Code%5D%28https://claude.ai/code%29_%0A)**

## 其他

- 首页的 CSS 后来更新过。如果有人已经从 #563 复制过去试用，要换成现在的版本，旧版里有一处注释会让整段样式失效。
- 四个小部件 PR 都合并后，还有一个清理 PR，删掉没人用的旧组件。
