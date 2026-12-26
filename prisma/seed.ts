import 'dotenv/config';
import { ALL_PROJECTS } from '../src/constants/projectsData';
import { DEFAULT_CHAMPIONSHIPS } from '../src/lib/championships-db';
import { DEFAULT_KSA_PROJECTS } from '../src/lib/ksa-projects-db';
import { prisma } from '../src/lib/prisma';

async function main() {
  console.log(`Seeding ${ALL_PROJECTS.length} projects into MySQL...`);

  for (let i = 0; i < ALL_PROJECTS.length; i++) {
    const p = ALL_PROJECTS[i];
    await prisma.project.upsert({
      where: { id: p.id },
      update: {
        divisionId: p.divisionId,
        divisionName: p.divisionName,
        name: p.name,
        client: p.client,
        location: p.location,
        year: p.year,
        category: p.category,
        scopeBadge: p.scopeBadge,
        image: p.image,
        featured: p.featured,
        summary: p.summary,
        details: p.details,
        tags: p.tags,
        sortOrder: i,
      },
      create: {
        id: p.id,
        divisionId: p.divisionId,
        divisionName: p.divisionName,
        name: p.name,
        client: p.client,
        location: p.location,
        year: p.year,
        category: p.category,
        scopeBadge: p.scopeBadge,
        image: p.image,
        featured: p.featured,
        summary: p.summary,
        details: p.details,
        tags: p.tags,
        sortOrder: i,
      },
    });
  }

  console.log(`Seeding ${DEFAULT_CHAMPIONSHIPS.length} championships into MySQL...`);

  for (let i = 0; i < DEFAULT_CHAMPIONSHIPS.length; i++) {
    const c = DEFAULT_CHAMPIONSHIPS[i];
    await prisma.championship.upsert({
      where: { id: c.id },
      update: {
        name: c.name,
        year: c.year,
        logo: c.logo,
        darkSurface: c.darkSurface,
        sortOrder: i,
      },
      create: {
        id: c.id,
        name: c.name,
        year: c.year,
        logo: c.logo,
        darkSurface: c.darkSurface,
        sortOrder: i,
      },
    });
  }

  console.log(`Seeding ${DEFAULT_KSA_PROJECTS.length} KSA projects into MySQL...`);

  for (let i = 0; i < DEFAULT_KSA_PROJECTS.length; i++) {
    const p = DEFAULT_KSA_PROJECTS[i];
    await prisma.ksaProject.upsert({
      where: { id: p.id },
      update: {
        name: p.name,
        nameAr: p.nameAr ?? null,
        logo: typeof p.logo === 'string' ? p.logo : null,
        cover: typeof p.cover === 'string' ? p.cover : null,
        gallery: p.gallery.filter((g): g is string => typeof g === 'string'),
        location: p.location ?? null,
        locationAr: p.locationAr ?? null,
        category: p.category ?? null,
        categoryAr: p.categoryAr ?? null,
        description: p.description ?? null,
        descriptionAr: p.descriptionAr ?? null,
        status: p.status ?? 'completed',
        statusLabel: p.statusLabel ?? null,
        statusLabelAr: p.statusLabelAr ?? null,
        disciplines: (p.disciplines ?? []) as unknown as object,
        sortOrder: i,
      },
      create: {
        id: p.id,
        name: p.name,
        nameAr: p.nameAr ?? null,
        logo: typeof p.logo === 'string' ? p.logo : null,
        cover: typeof p.cover === 'string' ? p.cover : null,
        gallery: p.gallery.filter((g): g is string => typeof g === 'string'),
        location: p.location ?? null,
        locationAr: p.locationAr ?? null,
        category: p.category ?? null,
        categoryAr: p.categoryAr ?? null,
        description: p.description ?? null,
        descriptionAr: p.descriptionAr ?? null,
        status: p.status ?? 'completed',
        statusLabel: p.statusLabel ?? null,
        statusLabelAr: p.statusLabelAr ?? null,
        disciplines: (p.disciplines ?? []) as unknown as object,
        sortOrder: i,
      },
    });
  }

  console.log('Seed completed successfully.');
}

main()
  .catch((err) => {
    console.error('Seed failed:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
