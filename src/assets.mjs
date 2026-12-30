// THE LIST OF YOUR ASSETS.
// The home page and the menus are made from this list.
//
// Add a new asset:
//   1. Make a folder with its pages in src/content/docs, for example "my-new-asset".
//      It needs at least a page called index.md.
//   2. Put a cover picture into src/assets/covers with the same name: my-new-asset.webp (png or jpg work too).
//   3. Copy one of the entries below and change it.
//
// "groups" is only for big assets: every group is a sub folder with its own heading in the menu.

export const assets = [
  {
    folder: 'third-person-controller',
    name: 'Third Person Controller',
    text: 'Movement, combat, parkour and swimming for your character.',
    icon: 'puzzle',
    pages: ['index', 'requirements', 'whats-new'],
    groups: [
      { name: 'Getting Started', folder: 'getting-started' },
      { name: 'Modules', folder: 'modules' },
      { name: 'Systems', folder: 'systems' },
      { name: 'Combat', folder: 'combat' },
      { name: 'Add-ons', folder: 'addons' },
      { name: 'Integrations', folder: 'integrations' },
    ],
  },
  {
    folder: 'smart-project-optimizer',
    name: 'Smart Project Optimizer',
    text: 'Find and fix what slows your Unity project down.',
    icon: 'rocket',
  },
  {
    folder: 'procedural-ui-pro',
    name: 'Procedural UI Pro',
    text: 'Draw any UI shape without sprites and shaders.',
    icon: 'pencil',
  },
  {
    folder: 'inspector-designer-pro',
    name: 'Inspector Designer Pro',
    text: 'Design inspectors without writing editor code.',
    icon: 'setting',
  },
  {
    folder: 'one-click-background-remover',
    name: 'One Click Background Remover',
    text: 'Remove image backgrounds in the editor, offline.',
    icon: 'seti:image',
  },
];
