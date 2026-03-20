import type { CollectionConfig } from 'payload'

export const Projects: CollectionConfig = {
  slug: 'projects',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'status', 'year', 'updatedAt'],
  },
  access: {
    read: () => true,
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      admin: { position: 'sidebar' },
    },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'draft',
      options: [
        { label: 'Utkast', value: 'draft' },
        { label: 'Publisert', value: 'published' },
      ],
      admin: { position: 'sidebar' },
    },
    { name: 'year', type: 'number', admin: { position: 'sidebar' } },
    { name: 'location', type: 'text' },
    {
      name: 'category',
      type: 'select',
      hasMany: true,
      options: [
        { label: 'Bolig', value: 'residential' },
        { label: 'Næring', value: 'commercial' },
        { label: 'Offentlig', value: 'public' },
        { label: 'Interiør', value: 'interior' },
        { label: 'Regulering', value: 'planning' },
      ],
    },
    { name: 'excerpt', type: 'textarea' },
    { name: 'content', type: 'richText' },
    {
      name: 'featuredImage',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'gallery',
      type: 'array',
      fields: [
        { name: 'image', type: 'upload', relationTo: 'media', required: true },
        { name: 'caption', type: 'text' },
      ],
    },
    {
      name: 'details',
      type: 'group',
      fields: [
        { name: 'client', type: 'text' },
        { name: 'area', type: 'text' },
        { name: 'program', type: 'text' },
        { name: 'collaborators', type: 'text' },
        { name: 'photographer', type: 'text' },
      ],
    },
    {
      name: 'team',
      type: 'relationship',
      relationTo: 'people',
      hasMany: true,
    },
    { name: 'sortOrder', type: 'number', admin: { position: 'sidebar' } },
  ],
}
