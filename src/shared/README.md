# Shared

跨站点可复用的布局、组件与样式放这里。

各站点页面通过相对路径引用，例如：

```astro
import BaseLayout from '../../shared/layouts/BaseLayout.astro';
```

当前 VloamClip / VloamDb 仍各自保留站点内 layout，共用件抽出时再迁入本目录。
