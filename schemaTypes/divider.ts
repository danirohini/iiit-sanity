import {defineField, defineType} from 'sanity'

export const divider = defineType({
  name: 'divider',
  title: 'Divider',
  type: 'object',
  fields: [
    defineField({
      name: 'style',
      title: 'Divider Style',
      type: 'string',
      options: {
        list: [
          {title: 'Solid', value: 'solid'},
          {title: 'Dashed', value: 'dashed'},
          {title: 'Dotted', value: 'dotted'},
          {title: 'Double', value: 'double'},
        ],
      },
      initialValue: 'solid',
    }),
    defineField({
      name: 'color',
      title: 'Color',
      type: 'string',
      options: {
        list: [
          {title: 'Light Gray', value: '#e5e7eb'},
          {title: 'Gray', value: '#9ca3af'},
          {title: 'Dark Gray', value: '#4b5563'},
          {title: 'Primary', value: '#1e40af'},
          {title: 'Accent', value: '#dc2626'},
        ],
      },
      initialValue: '#e5e7eb',
    }),
    defineField({
      name: 'thickness',
      title: 'Thickness (px)',
      type: 'number',
      options: {
        list: [
          {title: '1px', value: 1},
          {title: '2px', value: 2},
          {title: '3px', value: 3},
          {title: '4px', value: 4},
        ],
      },
      initialValue: 1,
    }),
    defineField({
      name: 'width',
      title: 'Width',
      type: 'string',
      options: {
        list: [
          {title: 'Full Width', value: 'full'},
          {title: 'Contained', value: 'contained'},
        ],
      },
      initialValue: 'full',
    }),
    defineField({
      name: 'marginTop',
      title: 'Margin Top (px)',
      type: 'number',
      initialValue: 40,
    }),
    defineField({
      name: 'marginBottom',
      title: 'Margin Bottom (px)',
      type: 'number',
      initialValue: 40,
    }),
  ],
  preview: {
    prepare() {
      return {
        title: 'Divider',
      }
    },
  },
})
