import 'dotenv/config';
import { ALL_PROJECTS } from '../src/constants/projectsData';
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
