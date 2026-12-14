import {defineField, defineType} from 'sanity'
import {altField} from './imageAlt'

// Una foto del concorso Selfie Presepe: compare sulla pagina /selfie-presepe appena pubblicata
export default defineType({
  name: 'selfiePresepe',
  title: 'Selfie Presepe',
  type: 'document',
  fields: [
    defineField({
      name: 'image',
      title: 'Foto',
      type: 'image',
      options: {hotspot: true},
      fields: [altField],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'family',
      title: 'Chi ha mandato la foto',
      type: 'string',
      description: 'Facoltativo: compare scritto sotto la foto. Ad esempio: Famiglia Rossi.',
      validation: (Rule) => Rule.max(60),
    }),
    defineField({
      name: 'caption',
      title: 'Didascalia',
      type: 'string',
      description: 'Facoltativa: una frase breve che accompagna la foto.',
      validation: (Rule) => Rule.max(120),
    }),
    defineField({
      name: 'year',
      title: 'Anno',
      type: 'number',
      description: "L'edizione del Selfie Presepe a cui appartiene la foto.",
      initialValue: () => new Date().getFullYear(),
      validation: (Rule) => Rule.required().integer().min(2020).max(2100),
    }),
  ],
  orderings: [
    {title: 'Più recenti', name: 'createdDesc', by: [{field: '_createdAt', direction: 'desc'}]},
  ],
  preview: {
    select: {family: 'family', year: 'year', caption: 'caption', media: 'image'},
    prepare({family, year, caption, media}) {
      return {title: family || 'Senza nome', subtitle: [year, caption].filter(Boolean).join(' · '), media}
    },
  },
})
