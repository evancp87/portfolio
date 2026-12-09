// Validates src/data/projects.json. Runs automatically before `npm run build`.
import { readFile } from 'node:fs/promises';
import { z } from 'zod';

const Project = z
  .object({
    slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'must be kebab-case'),
    title: z.string().min(1),
    description: z.string().min(1),
    image: z.string().url(),
    link: z.string().url(),
    github: z
      .string()
      .url()
      .refine((url) => new URL(url).hostname === 'github.com', {
        message: 'must be a github.com URL (omit it for closed-source work)',
      })
      .optional(),
    categories: z.array(z.string().min(1)).nonempty(),
    stack: z.array(z.string().min(1)).nonempty(),
  })
  .strict();

const Projects = z.array(Project).superRefine((projects, ctx) => {
  const seen = new Set();
  projects.forEach((project, i) => {
    if (seen.has(project.slug)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: [i, 'slug'],
        message: `duplicate slug "${project.slug}"`,
      });
    }
    seen.add(project.slug);
  });
});

const file = new URL('../src/data/projects.json', import.meta.url);
const result = Projects.safeParse(JSON.parse(await readFile(file, 'utf8')));

if (!result.success) {
  console.error('projects.json is invalid:');
  for (const issue of result.error.issues) {
    console.error(`  [${issue.path.join('.')}] ${issue.message}`);
  }
  process.exit(1);
}
console.log(`projects.json OK (${result.data.length} projects)`);
