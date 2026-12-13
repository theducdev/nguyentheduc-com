import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDatetime: z.coerce.date(),
    author: z.string().default('Nguyễn Thế Đức'),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    readingTime: z.string().optional(),
  }),
});

const products = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    thumbnail: z.string(),
    status: z.enum(['live', 'beta', 'wip', 'paused']).default('live'),
    // service = dịch vụ làm theo yêu cầu: hiện nhãn "Dịch vụ" thay cho trạng thái phát hành
    kind: z.enum(['product', 'service']).default('product'),
    // Ảnh đầu trang chi tiết, hiện nguyên khung (thumbnail vuông vẫn dùng cho danh sách + ảnh chia sẻ)
    heroImage: z.string().optional(),
    heroAlt: z.string().optional(),
    heroCaption: z.string().optional(),
    // slug trong src/data/projects.json, hiện thành thẻ dự án cuối trang chi tiết
    featuredProjects: z.array(z.string()).default([]),
    price: z.string().optional(),
    priceAmount: z.number().optional(),
    priceNote: z.string().optional(),
    salePrice: z.string().optional(),
    salePriceAmount: z.number().optional(),
    saleHardDeadline: z.coerce.date().optional(),
    transferContent: z.string().optional(),
    buyLink: z.string().optional(),
    buyLabel: z.string().default('Mua ngay'),
    ctaNote: z.string().optional(),
    externalLink: z.string().optional(),
    order: z.number().default(99),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog, products };
