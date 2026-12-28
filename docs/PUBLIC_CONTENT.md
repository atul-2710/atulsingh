# Public Portfolio Content Strategy

## Identity

The portfolio documents Atul Singh's growth as a
Computer Science and Engineering undergraduate,
builder and lifelong learner.

## Content Principles

- Authenticity over exaggerated achievements.
- Real projects over fabricated examples.
- Engineering depth over decorative skill ratings.
- Continuous learning over static credentials.
- Explicit approval before public publication.

## Content Sources

- src/lib/config/profile.ts: Personal identity.
- src/lib/config/site.ts: Site configuration.
- portfolio_publications: Approved publication data.

All shared database migrations remain managed
through the atul-os repository.

## Public Content Modules

- Home: Personal identity and selected highlights.
- About: Education, experience and interests.
- Work: Projects and detailed case studies.
- Insights: Technical writing and reflections.
- Now: Current activities.
- Lab: Experiments and prototypes.
- Uses: Hardware and software tools.
- Contact: Professional connections.

## Privacy

Private notes, personal journals, unpublished
drafts and confidential records must not be exposed.

## Publication Workflow

During v0.2, content is manually reviewed and
approved before publication.

The ATUL/OS publishing studio will be introduced
in a later milestone.

## Launch Policy

Development indexing remains disabled.

The existing production website remains unchanged
until the approved v0.2 production cutover.

## Project Case Studies

Project listings are available at /work.

Individual projects are rendered through
/work/[slug].

ProjectCard and ProjectGrid provide reusable
project presentation components.

Project detail pages retrieve approved Markdown
content from portfolio_publications.

The Markdown renderer supports headings,
lists, tables, code blocks and blockquotes.

Raw HTML and remote Markdown images are disabled.

External project URLs require HTTPS.

Featured projects are explicitly selected through
the is_featured field.

The homepage displays up to three featured
projects containing case study content.

Publications are manually reviewed and approved
before their visibility is enabled.

The authenticated publishing studio remains
planned for v0.3.

## Insights and Technical Articles

Insights provides an editorial collection of
technical articles and engineering reflections.

Articles are available at /insights.

Individual articles are rendered through
/insights/[slug].

Article listings contain lightweight publication
summaries, publication dates and topic tags.

Article detail pages include:

- Author information
- Publication date
- Estimated reading time
- Topic tags
- Markdown content
- Article-specific SEO metadata
- BlogPosting structured data

Reading time is estimated at 200 words per
minute, excluding fenced code blocks.

The shared Markdown renderer disables raw HTML
and remote images.

Only approved public content is accessible.

Search indexing remains disabled until the
production launch.

Article authoring and editing through ATUL/OS
remain planned for v0.3.

## Now Page

The Now page provides a manually curated snapshot
of current activities, interests and priorities.

Route: /now

Content source:

- src/lib/config/now.ts

Reusable components:

- src/components/now/now-section.tsx

Content includes:

- Current focus
- Active development projects
- Learning activities
- Technical interests
- Writing activities
- Upcoming priorities
- Last-updated date

The Now page is statically generated.

The last-updated date must be changed manually
when the public content is meaningfully revised.

No private workspace information or connected
activity is automatically published.

Future releases will introduce owner-authorized
content editing through ATUL/OS and optional
connected activity integrations.

## Lab and Experiments

The Lab provides a collection of small engineering
experiments, prototypes and mathematical explorations.

Routes:

- /lab
- /lab/svd-image-compression

Experiment metadata is maintained in:

- src/lib/config/lab.ts

Interactive experiments are clearly distinguished
from planned concepts.

### Initial Experiments

- Atmospheric Particle Field
- SVD Image Compression

### SVD Demonstration

The SVD experiment illustrates low-rank matrix
approximation using a synthetic grayscale image
with known singular vectors.

Features:

- Interactive rank selection
- Original and reconstructed image comparison
- Retained matrix energy
- Reconstruction RMSE
- Theoretical scalar parameter comparison

The experiment executes entirely in the browser.

No image uploads, external services or private
database access are involved.

Parameter counts do not represent actual
compressed file sizes.

### Future Experiments

- IoT Monitoring Simulator
- AI Playground

The Lab is statically generated. Individual
experiments may contain client-side interactions.

## Uses Page

The Uses page documents the development tools,
technologies and engineering workflow used
throughout personal and academic projects.

Route: /uses

Content configuration:

- src/lib/config/uses.ts

Reusable components:

- src/components/uses/tool-section.tsx

The page contains categorized tools, descriptions,
in-page navigation and a manually maintained
last-updated date.

Tool descriptions should reflect actual usage
rather than unsupported claims of expertise.

The page is statically generated.


## Contact Page

The Contact page provides direct professional
communication channels and collaboration interests.

Route: /contact

Content configuration:

- src/lib/config/contact.ts

Reusable components:

- src/components/contact/contact-card.tsx

GitHub and LinkedIn URLs are reused from the
centralized site configuration.

A professional email address may optionally be
configured after explicit approval for publication.

The email contact card remains hidden when
the configured email is null.

No contact form, visitor data collection or
database writes are introduced.

The page is statically generated.
