import type { StructuredData } from '@marketplace/core/seo/util';
import type { Job, JobKind } from '@marketplace/entities/job/model';

const EMPLOYMENT: Readonly<Record<JobKind, string>> = {
  'full-time': 'FULL_TIME',
  'part-time': 'PART_TIME',
  temporary: 'TEMPORARY',
  apprenticeship: 'INTERN',
};

/** A job in the words of schema.org, so job searches show it with its pay and its last day. */
export function describeJob(job: Job, company: string): StructuredData {
  return {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: job.title,
    description: [job.about, ...job.tasks, ...job.skills].join('\n'),
    datePosted: job.publishedAt,
    validThrough: job.closesAt,
    employmentType: EMPLOYMENT[job.kind],
    hiringOrganization: { '@type': 'Organization', name: company },
    jobLocation: {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        addressLocality: job.city,
        addressCountry: job.country,
      },
    },
    jobLocationType: job.workplace === 'remote' ? 'TELECOMMUTE' : undefined,
    baseSalary: {
      '@type': 'MonetaryAmount',
      currency: job.payFrom.currency,
      value: {
        '@type': 'QuantitativeValue',
        minValue: job.payFrom.amount,
        maxValue: job.payTo.amount,
        unitText: 'MONTH',
      },
    },
  };
}
