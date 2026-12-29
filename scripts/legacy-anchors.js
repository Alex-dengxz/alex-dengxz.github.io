'use strict';

// Keep published hexo-toc bookmarks such as #73-主题配置 alongside Marked's #7-3-主题配置.
hexo.extend.filter.register('after_post_render', post => {
  if (post.legacy_anchors) {
    post.content = post.content.replace(
      /<h3 id="(\d+)-(\d+)-([^"]+?)：?">/g,
      '$&<span id="$1$2-$3"></span>'
    );
  }
  return post;
});
