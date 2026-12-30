window.__ModuleLoader__.load({
  id: 'dsh-sidebar-view-density',
  factory() {
    const STYLE_ID = 'dsh-sidebar-view-density-workspace-groups';
    const CSS = [
      /*
       * The grouped workspace browser renders a role=tree whose direct children are
       * workspace group wrappers; each wrapper contains one workspace header row.
       * Only that shape is turned into a two-column grid, so the flat list
       * (session rows directly under the tree) and the search results tree are
       * left alone.
       */
      '[data-sidebar-list-area] [role="tree"]:has(> div > [data-row-key^="workspace:"]) {',
      '  display: grid !important;',
      '  grid-template-columns: repeat(2, minmax(0, 1fr)) !important;',
      '  align-items: start;',
      '  column-gap: 8px;',
      '  row-gap: 4px;',
      '}',
      '[data-sidebar-list-area] [role="tree"]:has(> div > [data-row-key^="workspace:"]) > * {',
      '  margin-top: 0 !important;',
      '  min-width: 0;',
      '}',
    ].join('\n');

    return {
      inject: [],
      apply(ctx) {
        ctx.effect(() => {
          const previous = document.getElementById(STYLE_ID);
          if (previous) previous.remove();
          const style = document.createElement('style');
          style.id = STYLE_ID;
          style.textContent = CSS;
          document.head.appendChild(style);
          return () => {
            style.remove();
          };
        });
      },
    };
  },
});
