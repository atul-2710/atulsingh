# Atul Singh — Public Portfolio
## Software Requirements Specification

Version: 1.0
Author: Atul Singh
Project: ATUL Ecosystem
Domain: https://atulsingh.xyz

## 1. Introduction

The public portfolio is the public-facing component
of the ATUL Ecosystem.

It provides a personal digital identity, technical
portfolio, knowledge publishing platform and
curated representation of ongoing activities.

## 2. Objectives

- Establish a distinctive personal identity.
- Showcase technical projects and experience.
- Publish technical articles and insights.
- Document learning and engineering progress.
- Integrate approved public activity from ATUL/OS.
- Provide an accessible and performant experience.
- Maintain a scalable architecture.

## 3. Target Audience

- Recruiters and hiring managers
- Software engineers and developers
- University students and peers
- Potential collaborators
- Professional connections
- General visitors

## 4. Functional Requirements

### FR-01: Homepage

Provide an interactive personal introduction,
featured content and navigation to major sections.

### FR-02: About

Present education, experience, interests,
achievements and personal development.

### FR-03: Work

Display selected projects with descriptions,
technology stacks and detailed case studies.

### FR-04: Insights

Publish technical articles, tutorials,
reflections and engineering notes.

### FR-05: Now

Display current learning objectives,
projects and approved personal activities.

### FR-06: Lab

Showcase experiments, prototypes and
creative technical explorations.

### FR-07: Uses

Document development tools, hardware,
software and personal setup.

### FR-08: Contact

Provide professional contact information
and external social profile links.

### FR-09: Listening Activity

Display explicitly approved music activity
through future ATUL/OS integrations.

### FR-10: Reading Activity

Display approved books and reading progress.

### FR-11: Content Integration

Retrieve published content from the shared
Supabase backend.

Private drafts must remain inaccessible.

### FR-12: Appearance

Support dark, light and system themes
with consistent visual identity.

## 5. Non-Functional Requirements

### Performance

- Optimize images and fonts.
- Minimize unnecessary client-side JavaScript.
- Prefer Server Components for static content.
- Target good Core Web Vitals.
- Reduce expensive animations on limited devices.

### Accessibility

- Target WCAG 2.2 AA.
- Support keyboard navigation.
- Respect reduced-motion preferences.
- Maintain sufficient colour contrast.
- Use semantic HTML and accessible controls.

### Security

- Do not expose private ATUL/OS data.
- Do not expose privileged Supabase credentials.
- Allow only explicitly published public content.
- Enforce database-level access restrictions.
- Validate and safely render external content.

### Search Engine Optimization

- Provide unique page metadata.
- Implement canonical URLs.
- Generate sitemap and robots configuration.
- Support Open Graph and social previews.
- Use semantic document structures.

### Responsiveness

Support mobile, tablet, laptop and desktop
screen sizes without horizontal overflow.

### Maintainability

- Use TypeScript.
- Use reusable components.
- Maintain centralized design tokens.
- Follow consistent coding standards.
- Validate changes through CI.

## 6. Foundation Release Scope

- Application initialization
- Development environment
- Portfolio design system
- Existing landing page migration
- Shared navigation and layout
- Public data integration architecture
- SEO foundation
- Accessibility and performance baseline
- CI and preview deployment
- Technical documentation

## 7. Out of Scope

- Public user registration
- Public user dashboards
- Private ATUL/OS functionality
- Commenting and social networking
- Full content management interface
- Advanced analytics
- AI-powered personalization

These features require separate evaluation
before implementation.

## 8. Success Criteria

The foundation is considered complete when:

- All foundation issues are implemented.
- Existing landing page behaviour is preserved.
- Application builds successfully.
- Automated quality checks pass.
- Public data access is appropriately restricted.
- Responsive and accessible layouts are verified.
- Preview deployments are functional.
- Production migration is documented.