import {
  InquiryServiceOption,
  ProjectFilter,
  STUDIO_SERVICES,
  StudioProject,
} from '../data/studioData';

export interface InquiryFormState {
  clientName: string;
  email: string;
  service: InquiryServiceOption;
  budget: string;
  description: string;
}

export interface InquiryValidationErrors {
  clientName?: string;
  email?: string;
  service?: string;
  budget?: string;
  description?: string;
}

export interface InquiryValidationResult {
  valid: boolean;
  errors: InquiryValidationErrors;
}

export interface ProjectFilterResult {
  items: StudioProject[];
  counts: {
    all: number;
    built: number;
    concept: number;
  };
}

export function filterProjects(
  projects: StudioProject[],
  filter: ProjectFilter,
): ProjectFilterResult {
  const built = projects.filter((p) => p.kind === 'built');
  const concept = projects.filter((p) => p.kind === 'concept');

  const items =
    filter === 'built' ? built : filter === 'concept' ? concept : projects;

  return {
    items,
    counts: {
      all: projects.length,
      built: built.length,
      concept: concept.length,
    },
  };
}

export function isValidEmail(email: string): boolean {
  const trimmed = email.trim();
  if (!trimmed || trimmed.length > 254) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

export function validateInquiry(
  form: InquiryFormState,
): InquiryValidationResult {
  const errors: InquiryValidationErrors = {};

  if (!form.clientName.trim() || form.clientName.trim().length < 2) {
    errors.clientName = 'Please enter your name (at least 2 characters).';
  }

  if (!isValidEmail(form.email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!form.service) {
    errors.service = 'Please select a service.';
  }

  if (!form.budget) {
    errors.budget = 'Please choose an estimated budget.';
  }

  if (!form.description.trim() || form.description.trim().length < 15) {
    errors.description =
      'Please describe your project idea or goals (at least 15 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function formatInquiryBrief(form: InquiryFormState): string {
  return [
    'Project Inquiry — AI Intelligence. Scalable Systems.',
    `Client Name: ${form.clientName.trim()}`,
    `Email: ${form.email.trim()}`,
    `Service Required: ${form.service}`,
    `Estimated Budget: ${form.budget}`,
    '',
    'Project Description:',
    form.description.trim(),
  ].join('\n');
}

export function buildMailtoHref(
  form: InquiryFormState,
  recipientEmail: string,
): string {
  const subject = encodeURIComponent(
    `[Project Inquiry] ${form.service} — ${form.clientName.trim() || 'New Client'}`,
  );
  const body = encodeURIComponent(formatInquiryBrief(form));
  return `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
}

export function mapServiceToInquiryOption(
  serviceId: string,
): InquiryServiceOption {
  const matched = STUDIO_SERVICES.find((s) => s.id === serviceId);
  return matched ? matched.inquiryService : 'Other';
}

export function shouldUseLightweight3D(options: {
  webglSupported: boolean;
  prefersReducedMotion: boolean;
  manualLightweight: boolean;
  contextLost?: boolean;
}): boolean {
  return (
    !options.webglSupported ||
    options.prefersReducedMotion ||
    options.manualLightweight ||
    Boolean(options.contextLost)
  );
}
