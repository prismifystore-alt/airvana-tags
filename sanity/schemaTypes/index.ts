import {defineField, defineType} from 'sanity'

const product = defineType({
  name: 'product',
  title: 'Products',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Scent Name',
      type: 'string',
      description: 'E.g. Midnight Drift',
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: 'number',
      title: 'Collection Number',
      type: 'string',
      description: 'E.g. 01, 02, 03',
    }),
    defineField({
      name: 'notes',
      title: 'Scent Notes',
      type: 'string',
      description: 'E.g. Vetiver, smoked cedar, dark musk',
    }),
    defineField({
      name: 'price',
      title: 'Price (₹)',
      type: 'number',
      validation: Rule => Rule.required().positive(),
    }),
    defineField({
      name: 'tagColorHex',
      title: 'Tag Colour (hex)',
      type: 'string',
      description: 'E.g. #1a1918 — controls the tag background colour',
    }),
    defineField({
      name: 'inStock',
      title: 'In Stock',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'image',
      title: 'Product Image',
      type: 'image',
      options: {hotspot: true},
    }),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'notes',
      media: 'image',
    },
  },
})

export const schemaTypes = [product]