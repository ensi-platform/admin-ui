/** Table CSS variables from semantic tokens (--aui-table-*). */
export const docsCssVariables = `/* CSS variables — Table (--aui-table-*) */
--aui-table-bg-primary: var(--aui-surface-bg-primary); /* primary fill */
--aui-table-bg-hover: var(--aui-surface-bg-muted-active); /* hover fill */
--aui-table-bg-selected: var(--aui-surface-bg-muted); /* selected fill */
--aui-table-bg-zebra: var(--aui-neutral-50); /* zebra fill; dark is a quiet white mix */
--aui-table-bg-detail: var(--aui-table-bg-zebra); /* nested row fill */
--aui-table-bg-header: var(--aui-surface-bg-primary); /* header fill */
--aui-table-bg-footer: var(--aui-surface-bg-primary); /* footer fill */

--aui-table-accent-active: var(--aui-control-border-focus); /* accent active */

--aui-table-fg-primary: var(--aui-page-fg-primary); /* primary foreground */
--aui-table-fg-header: var(--aui-page-fg-muted); /* header foreground */
--aui-table-fg-muted: var(--aui-page-fg-muted); /* muted foreground */
--aui-table-fg-danger: var(--aui-control-fg-danger); /* active filter icon */
--aui-table-fg-disabled: var(--aui-page-fg-muted); /* disabled foreground */
--aui-table-border-primary: var(--aui-surface-border-primary); /* primary border */
--aui-table-border-on-fill: var(--aui-page-fg-muted); /* on fill border */
--aui-table-border-focus: var(--aui-control-border-focus); /* focus border */

--aui-table-radius-md: var(--aui-control-radius-sm); /* md radius */
--aui-table-pad-x-sm: var(--aui-spacing-8); /* padding-x sm */
--aui-table-pad-y-sm: var(--aui-spacing-8); /* padding-y sm */
--aui-table-pad-x-md: var(--aui-spacing-12); /* padding-x md */
--aui-table-pad-y-md: var(--aui-spacing-12); /* padding-y md */
--aui-table-pad-x-lg: var(--aui-spacing-16); /* padding-x lg */
--aui-table-pad-y-lg: var(--aui-spacing-16); /* padding-y lg */
--aui-table-pad-x-utility: var(--aui-spacing-8); /* padding-x utility */
--aui-table-pad-y-utility: var(--aui-spacing-4); /* padding-y utility */

--aui-table-font-weight-header: var(--aui-font-weight-medium); /* font weight header */
--aui-table-font-weight-sorted: var(--aui-font-weight-semibold); /* font weight sorted */

--aui-table-checkbox-w: var(--aui-spacing-40); /* checkbox column w */

--aui-table-action-gap: var(--aui-spacing-4); /* row actions gap */

--aui-table-filter-min-w: 22rem; /* header filter panel: two range fields */
--aui-table-filter-sort-gap: var(--aui-spacing-12); /* filter fields to sort actions */
--aui-table-sort-gap: var(--aui-spacing-4); /* sort gap */
--aui-table-sort-bg-hover: var(--aui-surface-bg-muted); /* sort item hover */
--aui-table-sort-bg-active: var(--aui-surface-bg-muted-hover); /* sort item pressed */

--aui-table-footer-gap: var(--aui-spacing-12); /* footer gap */
--aui-table-footer-pad-x: var(--aui-spacing-12); /* footer pad x */
--aui-table-footer-pad-y: var(--aui-spacing-12); /* footer pad y */

--aui-table-pagination-gap: var(--aui-spacing-4); /* pagination gap */
--aui-table-pagination-item-size: var(--aui-spacing-32); /* pagination item size */
--aui-table-pagination-item-pad-x: var(--aui-spacing-8); /* pagination item pad x */
--aui-table-pagination-next-pad-x: var(--aui-spacing-8); /* pagination next pad x */
--aui-table-pagination-chevron-size: var(--aui-spacing-16); /* pagination chevron size */
--aui-table-pagination-current-bg: var(--aui-surface-bg-muted); /* pagination current bg */

--aui-table-page-size-gap: var(--aui-spacing-8); /* page-size gap */
--aui-table-page-size-min: var(--aui-spacing-64); /* page-size select min width */

--aui-table-z-sticky: 2; /* z-index */
--aui-table-z-pin: 1; /* pinned cell z-index */
--aui-table-z-pin-cross: 2; /* pinned row and column intersection z-index */

--aui-table-shadow-sticky: 0 1px 0 var(--aui-table-border-primary); /* sticky shadow */
--aui-table-shadow-pin-start: 1px 0 0 var(--aui-table-border-primary); /* pin seam at the inline start */
--aui-table-shadow-pin-end: -1px 0 0 var(--aui-table-border-primary); /* pin seam at the inline end */
--aui-table-shadow-pin-bottom: 0 -1px 0 var(--aui-table-border-primary); /* pin seam above a bottom row */

--aui-table-duration-fast: var(--aui-control-duration-fast); /* transition duration (fast) */
--aui-table-duration-normal: var(--aui-control-duration-normal); /* Detail open / close height transition */
--aui-table-ease-out: var(--aui-control-ease-out); /* transition easing */

/* Runtime, written by Table.Detail on its content (not tokens) */
--aui-table-detail-indent: 72px; /* content shift: leading utility columns, or the indent prop */
--aui-table-detail-width: 960px; /* content width: the visible scroll area */`;
