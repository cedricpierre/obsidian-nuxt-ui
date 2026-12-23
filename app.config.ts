/**
 * OBSIDIAN — Nuxt UI 4.13.3 • Tailwind CSS 4.3.5
 *
 * Drop into app/app.config.ts (Nuxt 4), or the existing app.config.ts.
 * Assumes the standard @nuxt/ui module + Tailwind CSS entry point.
 * All classes are statically discoverable by Tailwind v4. No CSS file,
 * custom plugin, component, extra dependency or JS color-mode watcher.
 * Native layout, keyboard/focus behavior, sizes, RTL and loading are kept.
 */

// The original dark mockup: satin graphite, muted lavender edges and a
// four-stop gradient confined to tactile controls. Light mode is pearl.
const tone = {
  canvas: 'bg-[#f7f6fb] dark:bg-[#121225] text-default',
  paper: 'bg-[#fff] dark:bg-[#1b1b31]',
  paperMuted: 'bg-[#f0eef6] dark:bg-[#202039]',
  border: '[--obs-edge:#d9d3e6] dark:[--obs-edge:#514b70]',
  rule: 'border-[#e2ddeb] dark:border-[#393653]',
  ink: 'text-[#29243b] dark:text-[#f1effb]',
  muted: 'text-[#625b76] dark:text-[#b6b0ce]',
  dim: 'text-[#716980] dark:text-[#a39dbb]',
  title: 'font-semibold tracking-[-0.025em]',
  radius: 'rounded-[10px]',
  panelRadius: 'rounded-[16px]',
  ring: 'ring ring-inset ring-[color:var(--obs-edge)]',
  panelShadow: 'shadow-[0_1px_2px_#23163b0a,0_5px_18px_#2e1d5510] dark:shadow-[0_1px_2px_#0003,0_8px_24px_#08061435]',
  floatShadow: 'shadow-[0_10px_32px_#20113920,0_2px_6px_#20113912] dark:shadow-[0_16px_44px_#06050f88,0_2px_8px_#06050f66]',
  motion: 'transition-[background-color,border-color,box-shadow,filter,translate] duration-150 ease-out motion-reduce:transition-none',
  focus: 'focus-visible:outline-2 focus-visible:outline-offset-2',
  overlay: 'bg-[#1d1838]/35 dark:bg-[#080712]/70 backdrop-blur-[3px]',
  controlEdge: '[--obs-control-edge:#bfb5d7] dark:[--obs-control-edge:#746b9b] ring ring-inset ring-[color:var(--obs-control-edge)]',
  controlGradient: 'bg-[linear-gradient(180deg,#ffffff_0%,#f8f6fc_26%,#f2eff8_66%,#eeebf7_100%)] dark:bg-[linear-gradient(180deg,#383653_0%,#302e49_26%,#29283f_66%,#27263c_100%)]',
  fieldShadow: 'shadow-[inset_0_1px_1px_#ffffffb3,0_1px_2px_#25164b0b] dark:shadow-[inset_0_1px_1px_#c7b9ff12,inset_0_-1px_1px_#0c0a1a33,0_1px_3px_#09081738]',
  buttonShadow: 'shadow-[inset_0_1px_0_#fff9,0_2px_4px_#39276518] dark:shadow-[inset_0_1px_0_#e2cbff26,0_2px_5px_#08051355]',
  thumb: 'bg-[linear-gradient(180deg,#fff_0%,#fbf8ff_35%,#eae5f5_78%,#dcd5ec_100%)] shadow-[0_1px_3px_#17102c55,inset_0_1px_1px_#fff] ring-0',
  hover: 'hover:not-disabled:not-aria-disabled:brightness-[1.035] dark:hover:not-disabled:not-aria-disabled:brightness-[1.11]',
  press: 'active:not-disabled:not-aria-disabled:translate-y-px active:not-disabled:not-aria-disabled:brightness-95 motion-reduce:active:translate-y-0',
} as const

const join = (...classes: string[]) => classes.filter(Boolean).join(' ')

// Respects Nuxt UI's semantic color API and runtime color palette changes.
// The darker 700/800 shades keep white lettering readable in both modes.
const accent = {
  primary: '[--obs-accent:color-mix(in_srgb,var(--ui-color-primary-700)_72%,#5e54a8)] dark:[--obs-accent:color-mix(in_srgb,var(--ui-color-primary-600)_68%,#5e54a8)] [--obs-ink:var(--ui-color-primary-700)] dark:[--obs-ink:var(--ui-color-primary-300)]',
  secondary: '[--obs-accent:var(--ui-color-secondary-700)] dark:[--obs-accent:var(--ui-color-secondary-600)] [--obs-ink:var(--ui-color-secondary-700)] dark:[--obs-ink:var(--ui-color-secondary-300)]',
  success: '[--obs-accent:var(--ui-color-success-700)] dark:[--obs-accent:var(--ui-color-success-700)] [--obs-ink:var(--ui-color-success-800)] dark:[--obs-ink:var(--ui-color-success-300)]',
  info: '[--obs-accent:var(--ui-color-info-700)] dark:[--obs-accent:var(--ui-color-info-700)] [--obs-ink:var(--ui-color-info-800)] dark:[--obs-ink:var(--ui-color-info-300)]',
  warning: '[--obs-accent:var(--ui-color-warning-800)] dark:[--obs-accent:var(--ui-color-warning-800)] [--obs-ink:var(--ui-color-warning-900)] dark:[--obs-ink:var(--ui-color-warning-300)]',
  error: '[--obs-accent:var(--ui-color-error-700)] dark:[--obs-accent:var(--ui-color-error-700)] [--obs-ink:var(--ui-color-error-800)] dark:[--obs-ink:var(--ui-color-error-300)]',
  neutral: '[--obs-accent:var(--ui-color-neutral-700)] dark:[--obs-accent:var(--ui-color-neutral-500)] [--obs-ink:var(--ui-color-neutral-700)] dark:[--obs-ink:var(--ui-color-neutral-300)]',
} as const

type Accent = keyof typeof accent
const accentNames = Object.keys(accent) as Accent[]
const semantic = (slot: string) => Object.fromEntries(accentNames.map(color => [color, { [slot]: accent[color] }]))

// Four stops — highlights, midtone, body and contact edge. CSS variables
// are assigned by the component's color variant, not constructed class names.
const solidGradient = 'bg-[linear-gradient(180deg,color-mix(in_srgb,var(--obs-accent),white_14%)_0%,color-mix(in_srgb,var(--obs-accent),white_5%)_27%,var(--obs-accent)_64%,color-mix(in_srgb,var(--obs-accent),black_12%)_100%)]'
const accentText = 'text-[color:var(--obs-ink)]'
const accentEdge = 'ring ring-inset ring-[color:color-mix(in_srgb,var(--obs-ink),transparent_25%)]'
const solidEdge = 'ring ring-inset ring-[color:color-mix(in_srgb,var(--obs-accent),white_34%)]'
const softGradient = 'bg-[linear-gradient(180deg,color-mix(in_srgb,var(--obs-accent)_7%,white)_0%,color-mix(in_srgb,var(--obs-accent)_10%,white)_28%,color-mix(in_srgb,var(--obs-accent)_13%,white)_70%,color-mix(in_srgb,var(--obs-accent)_16%,white)_100%)] dark:bg-[linear-gradient(180deg,color-mix(in_srgb,var(--obs-accent)_27%,#2b2843)_0%,color-mix(in_srgb,var(--obs-accent)_21%,#28263b)_28%,color-mix(in_srgb,var(--obs-accent)_16%,#242239)_70%,color-mix(in_srgb,var(--obs-accent)_14%,#211e33)_100%)]'
const control = join(tone.controlGradient, tone.controlEdge, tone.fieldShadow, tone.ink)
const neutralButton = join(tone.controlGradient, tone.controlEdge, tone.buttonShadow, tone.ink)
const filled = join(solidGradient, solidEdge, tone.buttonShadow, 'text-white')
const panel = join(tone.paper, tone.border, tone.ring, tone.panelShadow)
const floating = join(tone.paper, tone.border, tone.ring, tone.floatShadow, 'rounded-xl')
const surface = join(tone.paper, tone.border, tone.rule)
const softPanel = join(tone.paperMuted, tone.border, tone.panelShadow)
const menuItem = join('before:rounded-[7px] data-highlighted:not-data-disabled:before:bg-primary/10', tone.motion)
const menuSlots = { content: floating, item: menuItem, label: tone.title, separator: 'bg-[#e2ddeb] dark:bg-[#393653]' }
const heading = join(tone.title, tone.ink)
const menuInput = { base: join(tone.radius, tone.motion, 'placeholder:text-[#716980] dark:placeholder:text-[#a39dbb]') }

// Inputs share the same construction at every size and for every outlined,
// soft or subtle variant. Ghost and none remain transparent by design.
const inputVariants = {
  outline: join(control, tone.hover),
  subtle: join(control, tone.hover),
  soft: join(tone.controlGradient, tone.fieldShadow, tone.ink, tone.hover),
  ghost: 'bg-none shadow-none',
  none: 'bg-none ring-0 shadow-none',
}
const fieldTheme = {
  slots: menuInput,
  variants: { variant: inputVariants },
  compoundVariants: [
    { color: 'error' as const, highlight: true, variant: ['outline', 'subtle', 'soft'], class: { base: join(accent.error, softGradient, accentEdge) } },
    { color: 'success' as const, highlight: true, variant: ['outline', 'subtle', 'soft'], class: { base: join(accent.success, softGradient, accentEdge) } },
  ],
}
const menuField = {
  ...fieldTheme,
  slots: { ...fieldTheme.slots, ...menuSlots },
}
const fieldIcons = { leadingIcon: tone.dim, trailingIcon: tone.dim }
const panelVariants = {
  outline: { root: panel },
  subtle: { root: panel },
  soft: { root: softPanel },
}
const panelVariantTheme = {
  slots: { root: tone.panelRadius },
  variants: { variant: panelVariants },
}
const navLink = 'before:rounded-[8px] hover:before:bg-primary/8 dark:hover:before:bg-primary/12'
const tracks = 'bg-[#e5e0ed] dark:bg-[#36334e] shadow-[inset_0_1px_2px_#30224720] dark:shadow-[inset_0_1px_3px_#07051466]'
const coloredIndicator = 'shadow-[inset_0_1px_0_#fff3,0_1px_2px_#21124425]'

// Optional Nuxt Content / MDC components. They are only used when those
// integrations are enabled; spreading keeps the config valid without them.
const contentTheme = {
  contentNavigation: { slots: { link: navLink, linkTitle: 'font-medium', listWithChildren: tone.rule } },
  contentSearch: { slots: { modal: 'rounded-xl', input: tone.radius } },
  contentSearchButton: { slots: { base: tone.radius, label: tone.muted } },
  contentSurround: { slots: { link: join(tone.panelRadius, tone.paper, tone.rule), linkLeading: tone.paperMuted, linkTitle: heading } },
  contentToc: { slots: { link: 'rounded-md', title: heading, indicatorLine: 'bg-[#dfd9ec] dark:bg-[#45405f]' } },
  prose: {
    a: { base: 'decoration-primary/40 underline-offset-4' },
    accordion: { slots: { root: tone.panelRadius, trigger: 'font-medium' } },
    accordionItem: { base: tone.rule },
    badge: { base: 'rounded-md' },
    blockquote: { base: 'border-s-[#b69ae8] dark:border-s-[#7460a5]' },
    callout: { slots: { base: tone.panelRadius } },
    card: { slots: { base: join(tone.panelRadius, tone.rule, tone.paper), title: heading } },
    cardGroup: { base: 'gap-4' },
    code: { base: 'rounded-md border-[#ded7eb] dark:border-[#403b5a] bg-[#f0ecf8] dark:bg-[#28243d]' },
    codeCollapse: { slots: { root: tone.panelRadius, footer: tone.paperMuted, trigger: tone.radius } },
    codeGroup: { slots: { root: tone.panelRadius, list: tone.paperMuted, trigger: tone.radius } },
    // codeIcon is an extension-to-icon dictionary, not a visual theme.
    codePreview: { slots: { root: tone.panelRadius, preview: tone.paper } },
    codeTree: { slots: { root: tone.panelRadius, link: navLink, content: tone.paper } },
    collapsible: { slots: { trigger: tone.radius, content: tone.rule } },
    em: { base: 'italic' },
    field: { slots: { root: tone.rule, name: 'font-semibold' } },
    fieldGroup: { base: tone.rule },
    h1: { slots: { base: tone.title } },
    h2: { slots: { base: tone.title } },
    h3: { slots: { base: tone.title } },
    h4: { slots: { base: tone.title } },
    hr: { base: tone.rule },
    icon: { base: 'align-middle' },
    img: { slots: { base: tone.panelRadius } },
    kbd: { base: 'rounded-md' },
    li: { base: 'leading-relaxed' },
    ol: { base: 'marker:text-[#786d96] dark:marker:text-[#ad9fd2]' },
    p: { base: 'leading-relaxed' },
    pre: { slots: { root: tone.panelRadius, header: tone.paperMuted, base: 'bg-[#f8f6fb] dark:bg-[#1b1a2e]' } },
    prompt: { slots: { root: join(tone.panelRadius, tone.rule), icon: 'text-primary' } },
    steps: { base: 'marker:text-primary' },
    strong: { base: 'font-semibold' },
    table: { slots: { root: 'rounded-xl', base: tone.rule } },
    tabs: { slots: { root: 'rounded-xl' } },
    tabsItem: { base: 'rounded-xl' },
    tbody: { base: 'divide-[#e2ddeb] dark:divide-[#393653]' },
    td: { base: tone.rule },
    th: { base: join(tone.paperMuted, 'font-semibold') },
    thead: { base: tone.paperMuted },
    tr: { base: tone.rule },
    ul: { base: 'marker:text-[#786d96] dark:marker:text-[#ad9fd2]' },
  },
}

export default defineAppConfig({
  ui: {
    colors: {
      primary: 'violet',
      secondary: 'indigo',
      neutral: 'mauve',
      success: 'teal',
      info: 'sky',
      warning: 'amber',
      error: 'rose',
    },

    // ── Actions ────────────────────────────────────────────────────────────
    button: {
      slots: { base: join(tone.radius, 'font-semibold', tone.motion, tone.focus, tone.press), label: 'tracking-[-0.01em]' },
      variants: {
        color: accent,
        variant: {
          solid: join(filled, tone.hover),
          outline: join(softGradient, tone.buttonShadow, tone.hover),
          soft: join(softGradient, tone.hover),
          subtle: join(softGradient, tone.buttonShadow, tone.hover),
          ghost: 'bg-none shadow-none',
          link: 'bg-none shadow-none active:translate-y-0',
        },
      },
      compoundVariants: [
        { color: 'neutral', variant: ['solid', 'outline', 'subtle'], class: { base: join(neutralButton, tone.hover) } },
        { color: 'neutral', variant: 'soft', class: { base: join(tone.controlGradient, tone.ink) } },
        ...accentNames.filter(color => color !== 'neutral').map(color => ({ color, variant: 'solid' as const, class: { base: 'text-white' } })),
        ...accentNames.filter(color => color !== 'neutral').map(color => ({ color, variant: ['outline', 'subtle'], class: { base: join(accentText, accentEdge) } })),
        ...accentNames.filter(color => color !== 'neutral').map(color => ({ color, variant: ['soft', 'ghost', 'link'], class: { base: accentText } })),
      ],
    },
    toggle: { base: tone.radius },
    toggleGroup: { slots: { item: tone.radius } },
    fieldGroup: { base: 'isolate' },
    badge: {
      slots: { base: 'rounded-md font-semibold tracking-[-0.01em]' },
      compoundVariants: accentNames.filter(color => color !== 'neutral').map(color => ({ color, variant: 'solid' as const, class: { base: join(accent[color], 'bg-[var(--obs-accent)] text-white') } })),
    },
    kbd: { base: join('rounded-md normal-case', tone.buttonShadow) },
    chip: { slots: { base: 'font-semibold shadow-sm' } },
    link: { base: 'underline-offset-4' },
    pagination: { slots: { list: 'gap-1.5', first: tone.radius, prev: tone.radius, item: tone.radius, next: tone.radius, last: tone.radius } },

    // ── Fields, form state and controls ──────────────────────────────────
    form: { base: 'space-y-4' },
    formField: { slots: { label: 'font-semibold', description: tone.muted, hint: tone.dim, help: tone.muted, error: 'font-medium text-[color:var(--ui-color-error-700)] dark:text-[color:var(--ui-color-error-300)]' } },
    authForm: { slots: { title: tone.title, description: tone.muted, form: 'space-y-5', footer: tone.muted } },
    input: { ...fieldTheme, slots: { ...fieldTheme.slots, ...fieldIcons } },
    textarea: { ...fieldTheme, slots: { ...fieldTheme.slots, ...fieldIcons } },
    inputNumber: fieldTheme,
    inputDate: { ...fieldTheme, slots: { ...fieldTheme.slots, ...fieldIcons, segment: 'rounded-[5px]', separatorIcon: tone.dim } },
    inputTime: { ...fieldTheme, slots: { ...fieldTheme.slots, ...fieldIcons, segment: 'rounded-[5px]', separatorIcon: tone.dim } },
    inputMenu: { ...menuField, slots: { ...menuField.slots, ...fieldIcons, tagsItem: 'rounded-md' } },
    inputTags: { ...fieldTheme, slots: { ...fieldTheme.slots, ...fieldIcons, item: 'rounded-md', itemDelete: 'rounded-sm' } },
    select: { ...menuField, slots: { ...menuField.slots, ...fieldIcons, placeholder: tone.dim } },
    selectMenu: { ...menuField, slots: { ...menuField.slots, ...fieldIcons, placeholder: tone.dim } },
    pinInput: fieldTheme,
    inputRating: { slots: { item: tone.focus, emptyIcon: 'text-[#a9a0bb] dark:text-[#635d80]' } },

    checkbox: {
      slots: { base: join('rounded-[5px]', control, tone.motion), indicator: 'text-white', label: 'font-medium' },
      variants: {
        color: semantic('indicator'),
        variant: { card: { root: tone.panelRadius } },
      },
      compoundVariants: accentNames.map(color => ({ color, class: { indicator: join(solidGradient, solidEdge, coloredIndicator, 'text-white') } })),
    },
    checkboxGroup: { slots: { legend: 'font-semibold' } },
    radioGroup: {
      slots: { base: join(control, 'rounded-full', tone.motion), indicator: 'after:bg-white', label: 'font-medium', legend: 'font-semibold' },
      variants: {
        color: semantic('indicator'),
        variant: { card: { item: tone.panelRadius } },
      },
      compoundVariants: accentNames.map(color => ({ color, class: { indicator: join(solidGradient, solidEdge, coloredIndicator, 'after:bg-white') } })),
    },
    switch: {
      slots: {
        base: join(control, 'rounded-full', tone.motion, tone.focus),
        thumb: join(tone.thumb, 'duration-200 ease-[cubic-bezier(.2,.8,.2,1)]'),
        label: 'font-medium',
      },
      variants: {
        color: semantic('base'),
        // Keep Reka's native size calculations; use its own checked-state
        // selectors to replace only the track's paint.
      },
      compoundVariants: accentNames.map(color => ({
        color,
        class: {
          base: 'data-[state=checked]:bg-[linear-gradient(180deg,color-mix(in_srgb,var(--obs-accent),white_14%)_0%,color-mix(in_srgb,var(--obs-accent),white_5%)_27%,var(--obs-accent)_64%,color-mix(in_srgb,var(--obs-accent),black_12%)_100%)] dark:data-[state=checked]:bg-[linear-gradient(180deg,color-mix(in_srgb,var(--obs-accent),white_14%)_0%,color-mix(in_srgb,var(--obs-accent),white_5%)_27%,var(--obs-accent)_64%,color-mix(in_srgb,var(--obs-accent),black_12%)_100%)] data-[state=checked]:ring-[color:color-mix(in_srgb,var(--obs-accent),white_34%)]',
        },
      })),
    },
    slider: { slots: { track: tracks, range: coloredIndicator, thumb: join(tone.thumb, 'ring-2', tone.focus) } },
    colorPicker: { slots: { selector: 'rounded-lg', selectorBackground: 'rounded-lg', selectorThumb: 'shadow-md', track: 'rounded-full', trackThumb: 'shadow-md' } },
    calendar: { slots: { headingLabel: 'font-semibold', cellTrigger: join('rounded-[7px]', tone.motion, tone.focus), headCell: 'text-muted' } },
    fileUpload: { slots: { base: join(tone.panelRadius, surface, 'border-dashed', tone.motion), label: 'font-semibold', file: 'rounded-lg' } },

    // ── Cards, banners and feedback ──────────────────────────────────────
    card: { ...panelVariantTheme, slots: { ...panelVariantTheme.slots, title: tone.title, description: tone.muted } },
    pageCard: { ...panelVariantTheme, slots: { ...panelVariantTheme.slots, title: tone.title, leadingIcon: 'text-primary' } },
    pricingPlan: { ...panelVariantTheme, slots: { ...panelVariantTheme.slots, title: tone.title, price: 'tracking-tight tabular-nums', featureTitle: tone.muted } },
    pricingPlans: { base: 'gap-4' },
    pricingTable: { slots: { tier: 'rounded-xl', tierTitle: tone.title, tierPrice: 'tracking-tight tabular-nums', sectionTitle: 'font-semibold', th: tone.rule, td: tone.rule } },
    empty: { ...panelVariantTheme, slots: { ...panelVariantTheme.slots, title: tone.title } },
    error: { slots: { statusCode: 'font-semibold text-primary', statusMessage: tone.title, message: tone.muted } },
    alert: { slots: { root: 'rounded-xl', title: tone.title }, compoundVariants: [{ variant: ['outline', 'subtle'], class: { root: tone.panelShadow } }, ...accentNames.filter(color => color !== 'neutral').map(color => ({ color, variant: ['outline', 'subtle', 'soft'], class: { root: join(accent[color], accentText), title: accentText, icon: accentText } }))] },
    toast: { slots: { root: join(floating, 'rounded-xl'), title: tone.title, description: tone.muted, close: 'rounded-md' } },
    toaster: { slots: { viewport: 'gap-2' } },
    banner: { slots: { title: 'font-semibold tracking-tight' } },
    skeleton: { base: 'rounded-lg bg-[#e8e4ef] dark:bg-[#302e46]' },
    avatar: { slots: { root: 'ring-1 ring-inset ring-black/5 dark:ring-white/10', fallback: 'font-semibold' } },
    avatarGroup: { slots: { base: 'ring-2 ring-bg' } },
    user: { slots: { name: 'font-semibold', description: tone.muted } },

    // ── Overlays, menus and commands ─────────────────────────────────────
    modal: { slots: { overlay: tone.overlay, content: floating, title: tone.title, description: tone.muted, header: tone.rule, footer: tone.rule }, variants: { fullscreen: { true: { content: 'rounded-none' } } } },
    slideover: { slots: { overlay: tone.overlay, content: join(tone.paper, tone.border, tone.floatShadow), title: tone.title, description: tone.muted } },
    drawer: { slots: { overlay: tone.overlay, content: join(tone.paper, tone.border, tone.floatShadow), title: tone.title, description: tone.muted } },
    popover: { slots: { content: floating, arrow: 'fill-[#fff] dark:fill-[#1b1b31] stroke-[#d9d3e6] dark:stroke-[#514b70]' } },
    tooltip: { slots: { content: join(floating, 'rounded-lg text-xs'), arrow: 'fill-[#fff] dark:fill-[#1b1b31] stroke-[#d9d3e6] dark:stroke-[#514b70]' } },
    dropdownMenu: { slots: menuSlots },
    contextMenu: { slots: menuSlots },
    listbox: { slots: { root: join(panel, 'rounded-xl'), item: menuItem, label: tone.title, separator: 'bg-[#e2ddeb] dark:bg-[#393653]' } },
    commandPalette: { slots: { root: join(tone.paper, 'rounded-xl'), group: 'p-1.5', item: menuItem, label: tone.title, footer: tone.rule } },
    editorEmojiMenu: { slots: menuSlots },
    editorMentionMenu: { slots: menuSlots },
    editorSuggestionMenu: { slots: menuSlots },

    // ── Data, navigation and disclosure ─────────────────────────────────
    accordion: { slots: { trigger: join('rounded-lg font-semibold', tone.motion), item: tone.rule, body: tone.muted } },
    collapsible: { slots: { content: 'motion-reduce:animate-none' } },
    tabs: {
      slots: { trigger: join('rounded-lg', tone.motion), content: 'rounded-xl' },
      variants: { variant: { pill: { list: join('rounded-xl', tone.paperMuted, tone.border, tone.ring), indicator: 'rounded-lg shadow-sm' } } },
    },
    navigationMenu: { slots: { link: navLink, childLink: navLink, viewport: floating, label: tone.title } },
    breadcrumb: { slots: { link: 'rounded-md', separatorIcon: tone.dim } },
    tree: { slots: { link: navLink, listWithChildren: tone.rule } },
    table: { slots: { root: join(panel, 'rounded-xl'), thead: tone.paperMuted, th: 'font-semibold', td: tone.ink, tr: 'data-[selected=true]:bg-primary/8 dark:data-[selected=true]:bg-primary/12', separator: 'bg-[#d9d3e6] dark:bg-[#514b70]' } },
    separator: { slots: { label: 'font-medium' } },
    stepper: { slots: { trigger: 'shadow-sm', title: 'font-semibold', description: tone.muted } },
    timeline: { slots: { title: 'font-semibold', description: tone.muted, indicator: 'shadow-sm' } },
    progress: { slots: { base: tracks, indicator: coloredIndicator, status: 'tabular-nums' } },
    progressGroup: { slots: { base: tracks, indicator: coloredIndicator, status: 'tabular-nums', itemTrailing: 'tabular-nums' } },
    chart: { slots: { tooltip: floating, tooltipTitle: tone.title, tooltipValue: 'tabular-nums', center: tone.ink } },
    carousel: { slots: { dot: 'transition-colors motion-reduce:transition-none', item: 'min-w-0' } },
    splitter: { slots: { handle: 'hover:bg-primary/10 focus-visible:bg-primary/10' } },
    scrollArea: { slots: { root: 'scrollbar-gutter-stable' } },
    marquee: { slots: { root: 'motion-reduce:[&>*]:animate-none' } },

    // ── Application shell / dashboards ──────────────────────────────────
    container: { base: 'min-w-0' },
    main: { base: tone.canvas },
    header: { slots: { root: join('bg-[#fff]/90 dark:bg-[#18182e]/90 backdrop-blur-md', tone.rule), title: tone.title, header: tone.rule, body: tone.paper } },
    footer: { slots: { root: tone.rule } },
    footerColumns: { slots: { label: heading, link: navLink } },
    sidebar: { slots: { inner: tone.paper, title: tone.title, description: tone.muted, rail: 'hover:after:bg-primary/40' } },
    dashboardGroup: { base: tone.canvas },
    dashboardPanel: { slots: { root: tone.rule, body: tone.canvas } },
    dashboardNavbar: { slots: { root: join(tone.paper, tone.rule), title: tone.title } },
    dashboardToolbar: { slots: { root: join(tone.paper, tone.rule) } },
    dashboardSidebar: { slots: { root: join(tone.paper, tone.rule), content: tone.paper, overlay: tone.overlay } },
    dashboardResizeHandle: { base: 'hover:after:bg-primary/40' },
    dashboardSearch: { slots: { modal: 'rounded-xl', input: tone.radius } },
    dashboardSearchButton: { slots: { base: tone.radius, label: tone.muted } },
    dashboardSidebarCollapse: { base: tone.radius },
    dashboardSidebarToggle: { base: tone.radius },

    // ── Marketing, pages and editorial ──────────────────────────────────
    page: { slots: { root: 'min-w-0' } },
    pageAnchors: { slots: { link: navLink } },
    pageAside: { slots: { root: tone.rule, topHeader: heading } },
    pageBody: { base: 'min-w-0' },
    pageCTA: { ...panelVariantTheme, slots: { ...panelVariantTheme.slots, title: tone.title } },
    pageColumns: { base: 'gap-4' },
    pageFeature: { slots: { title: tone.title, leadingIcon: 'text-primary' } },
    pageGrid: { base: 'gap-4' },
    pageHeader: { slots: { root: tone.rule, title: tone.title, description: tone.muted } },
    pageHero: { slots: { title: 'tracking-[-0.04em]', description: tone.muted } },
    pageLinks: { slots: { title: heading, link: navLink } },
    pageList: { base: 'divide-[#e2ddeb] dark:divide-[#393653]' },
    pageLogos: { slots: { title: tone.title } },
    pageSection: { slots: { title: tone.title, description: tone.muted } },
    blogPost: { ...panelVariantTheme, slots: { root: tone.panelRadius, title: tone.title } },
    blogPosts: { base: 'gap-5' },
    changelogVersion: { slots: { title: tone.title, imageWrapper: tone.panelRadius, description: tone.muted } },
    changelogVersions: { slots: { beam: 'bg-primary/30' } },

    // ── AI and rich editor ──────────────────────────────────────────────
    chatAttachment: { slots: { leading: 'rounded-lg', name: 'font-semibold' }, variants: { variant: { card: { root: join(tone.panelRadius, tone.paper, tone.rule) } } } },
    chatMessage: { slots: { content: 'leading-relaxed', actions: 'gap-1.5' }, compoundVariants: [{ variant: ['subtle', 'outline', 'soft'], class: { content: 'rounded-xl' } }] },
    chatMessages: { slots: { footer: tone.paper } },
    chatPalette: { slots: { root: floating } },
    chatPrompt: { slots: { root: tone.panelRadius, queue: tone.paperMuted, queueItem: 'rounded-md' }, variants: { variant: { outline: { root: control }, subtle: { root: control }, soft: { root: softPanel } } } },
    chatPromptSubmit: { slots: { base: tone.radius } },
    chatReasoning: { slots: { trigger: 'rounded-md', body: 'leading-relaxed' } },
    chatShimmer: { base: 'font-medium' },
    chatTool: { slots: { trigger: 'rounded-md', body: 'leading-relaxed' }, variants: { variant: { card: { root: join(tone.paper, 'rounded-xl') } } } },
    editor: { slots: { root: 'min-w-0', base: 'selection:bg-primary/20' } },
    editorDragHandle: { slots: { handle: join('rounded-md', tone.motion) } },
    editorToolbar: { slots: { base: 'gap-1', separator: 'bg-[#e2ddeb] dark:bg-[#393653]' }, variants: { layout: { bubble: { root: floating }, floating: { root: floating }, fixed: { root: tone.paper } } } },

    ...contentTheme,
  },
})
