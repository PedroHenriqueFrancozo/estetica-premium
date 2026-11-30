import {
  Hand,
  Flame,
  ClipboardList,
  Circle,
  Droplets,
  Waves,
  Leaf,
  Grape,
  Activity,
} from 'lucide-react'

import type { LucideIcon } from 'lucide-react'

import massageImage from '../assets/images/practices/massage.webp'
import hotStonesImage from '../assets/images/practices/hot-stones.webp'
import assessmentImage from '../assets/images/practices/assessment.webp'
import cuppingImage from '../assets/images/practices/cupping.webp'
import facialCleansingImage from '../assets/images/practices/facial-cleansing.webp'
import drainageImage from '../assets/images/practices/drainage.webp'
import clayTherapyImage from '../assets/images/practices/clay-therapy.webp'
import wineTherapyImage from '../assets/images/practices/wine-therapy.webp'
import ultrasoundImage from '../assets/images/practices/ultrasound.webp'

export type PracticeCategory =
  | 'facial'
  | 'corporal'
  | 'wellness'

export type Practice = {
  id: string
  title: string
  description: string
  categories: PracticeCategory[]
  icon: LucideIcon
  image?: string
}

export const practices: Practice[] = [
  {
    id: 'massage',
    title: 'Massagem relaxante',
    description:
      'Técnicas manuais voltadas ao relaxamento, conforto e bem-estar corporal.',
    categories: ['corporal', 'wellness'],
    icon: Hand,
    image: massageImage,
  },
  {
    id: 'hot-stones',
    title: 'Massagem com pedras quentes',
    description:
      'Utilização do calor das pedras como parte de uma experiência de relaxamento e cuidado.',
    categories: ['corporal', 'wellness'],
    icon: Flame,
    image: hotStonesImage,
  },
  {
    id: 'assessment',
    title: 'Avaliação corporal e facial',
    description:
      'Avaliação das características da pele e do corpo, respeitando as necessidades individuais.',
    categories: ['facial', 'corporal'],
    icon: ClipboardList,
    image: assessmentImage,
  },
  {
    id: 'cupping',
    title: 'Ventosaterapia',
    description:
      'Técnica que utiliza ventosas como parte dos cuidados corporais.',
    categories: ['corporal', 'wellness'],
    icon: Circle,
    image: cuppingImage,
  },
  {
    id: 'facial-cleansing',
    title: 'Limpeza facial',
    description:
      'Técnicas de higienização e cuidados estéticos com a pele do rosto.',
    categories: ['facial'],
    icon: Droplets,
    image: facialCleansingImage,
  },
  {
    id: 'drainage',
    title: 'Drenagem facial e corporal',
    description:
      'Técnicas manuais de drenagem aplicadas aos cuidados estéticos faciais e corporais.',
    categories: ['facial', 'corporal'],
    icon: Waves,
    image: drainageImage,
  },
  {
    id: 'clay-therapy',
    title: 'Argiloterapia',
    description:
      'Utilização de argilas como parte dos cuidados estéticos com a pele.',
    categories: ['facial', 'corporal'],
    icon: Leaf,
    image: clayTherapyImage,
  },
  {
    id: 'wine-therapy',
    title: 'Vinhoterapia',
    description:
      'Cuidados estéticos utilizando produtos derivados da uva.',
    categories: ['wellness'],
    icon: Grape,
    image: wineTherapyImage,
  },
  {
    id: 'ultrasound',
    title: 'Ultrassom estético',
    description:
      'Conhecimentos sobre o ultrassom aplicado aos protocolos estéticos voltados à gordura localizada.',
    categories: ['corporal'],
    icon: Activity,
    image: ultrasoundImage,
  },
]

export const practiceCategories = [
  { id: 'all', label: 'Todos' },
  { id: 'facial', label: 'Estética facial' },
  { id: 'corporal', label: 'Estética corporal' },
  { id: 'wellness', label: 'Bem-estar' },
] as const

export type PracticeFilter =
  (typeof practiceCategories)[number]['id']