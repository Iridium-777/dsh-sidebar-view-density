# dsh-sidebar-view-density（工作区组两列）

精简 fork，上游：[yz-china/dsh-sidebar-view-density](https://github.com/yz-china/dsh-sidebar-view-density)。

只做一件事：左侧「工作区」在按工作区分组时，把**工作区组**排成两列。  
组内的会话列表、折叠/展开、排序、菜单、搜索等全部沿用 DSH 原生行为。

## 行为

- 生效范围：DSH 左侧 `工作区` 的「按工作区」或「按工作区树」分组视图。
- 「单列表」视图、搜索结果和面板 / 插件页不受影响。
- 组内会话仍为单列；插件不增加按钮、菜单、设置项、快捷键或本地存储。
- 没有自定义列数、行高、间距、紧凑模式或会话操作按钮处理。
- 两个工作区组之间存在高度差时，网格按行对齐，较短一组下方可能留白。

## 安装

在 DSH 的 **插件 → 添加插件** 选择本目录，或把 `dsh-sidebar-view-density` 安装到 profile 后重新加载界面。

要求 DSH `^0.4.0-rc.2`。

## 实现

一个纯客户端样式插件：在分组视图的 `[role="tree"]` 上应用两列网格，只命中直接子级为工作区组的分组 DOM；不读取或修改会话内容，也不调用宿主 API。

## License

MIT；原始版权归 yz-china 所有，见 `LICENSE`。
