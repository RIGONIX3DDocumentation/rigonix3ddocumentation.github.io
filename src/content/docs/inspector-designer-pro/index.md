---
title: "Inspector Designer Pro"
description: "Design inspectors without writing editor code."
sidebar:
  order: 0
  label: "Introduction"
---

Inspector Designer Pro is a Unity Editor extension that gives you complete visual control over how your MonoBehaviour inspectors look and behave — without writing any C# editor code.

Unity's default inspector shows all serialized fields in a flat, unstyled list. For complex components with dozens of fields, this becomes difficult to navigate and unprofessional to present. The traditional solution is writing custom Editor classes and PropertyDrawers — time-consuming work that adds maintenance burden and potential build issues.

Inspector Designer Pro eliminates this entirely. Through right-click menus, popup windows, and a dedicated Designer Window, you can:

- Restyle any field with custom colors, fonts, icons, bold, italic, and alignment
- **Override how fields display**: turn a float into a slider, knob, or progress bar
- Organize fields into tabbed layouts and collapsible foldout groups
- Add visual structure with headers, separators, spaces, and box groups
- Add clickable buttons that call methods on your component
- Set up conditional visibility so fields show/hide based on other values
- Add validation rules with visual error feedback
- Apply preset themes with one click
- Preview AudioClip fields without entering Play mode

All customization is stored in lightweight ScriptableObject profiles — one per MonoBehaviour type.

![A complex component inspector customized with tabs, foldouts, styled fields, and custom buttons](../../../assets/docs/inspector-designer-pro/02.png)

## Support

Questions or a bug? Write to [rigonix3d@gmail.com](mailto:rigonix3d@gmail.com). Please add your Unity version and a screenshot.
