import { SKILL_CATEGORIES, type SkillCategory } from '../data/portfolioData';

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedSubject = values.subject.trim();
  const trimmedMessage = values.message.trim();

  if (!trimmedName) {
    errors.name = 'Please enter your name.';
  } else if (trimmedName.length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!trimmedSubject) {
    errors.subject = 'Please provide a subject for your inquiry.';
  } else if (trimmedSubject.length < 3) {
    errors.subject = 'Subject must be at least 3 characters.';
  }

  if (!trimmedMessage) {
    errors.message = 'Please write a short message.';
  } else if (trimmedMessage.length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  }

  return errors;
}

export function hasValidationErrors(errors: ContactFormErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function buildProjectDemoMailto(recipientEmail: string, projectTitle: string): string {
  const subject = `Project Details & Demo Request: ${projectTitle}`;
  const body = [
    `Hi Aniruth,`,
    ``,
    `I viewed your portfolio and would like to request more details and a demonstration of ${projectTitle}.`,
    ``,
    `Name:`,
    `Organization / Context:`,
    ``,
    `Thank you!`,
  ].join('\n');

  return `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function createProjectInquiryPrefill(projectTitle: string): {
  subject: string;
  message: string;
} {
  return {
    subject: `Project Details & Demo Request: ${projectTitle}`,
    message: `Hi Aniruth, I viewed your portfolio and would like to request more details and a walkthrough/demo of ${projectTitle}.`,
  };
}

export function buildDirectContactMailto(
  recipientEmail: string,
  values: ContactFormValues,
): string {
  const subject = values.subject.trim() || 'Portfolio Inquiry';
  const body = [
    `From: ${values.name.trim()} (${values.email.trim()})`,
    ``,
    values.message.trim(),
  ].join('\n');

  return `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function filterSkillCategories(
  categories: SkillCategory[],
  activeCategoryId: string,
  searchQuery: string,
): SkillCategory[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return categories
    .filter((category) => activeCategoryId === 'all' || category.id === activeCategoryId)
    .map((category) => {
      if (!normalizedQuery) {
        return category;
      }
      const titleMatches = category.title.toLowerCase().includes(normalizedQuery);
      const matchedTechnologies = category.technologies.filter((tech) =>
        tech.toLowerCase().includes(normalizedQuery),
      );
      if (titleMatches) {
        return category;
      }
      if (matchedTechnologies.length > 0) {
        return { ...category, technologies: matchedTechnologies };
      }
      return null;
    })
    .filter((item): item is SkillCategory => item !== null);
}

export function countUniqueTechnologies(categories: SkillCategory[] = SKILL_CATEGORIES): number {
  const set = new Set<string>();
  for (const cat of categories) {
    for (const tech of cat.technologies) {
      set.add(tech);
    }
  }
  return set.size;
}
