import { isTodo } from '../utils/helpers';

export interface PublicationItem {
  id: string;
  title: string;
  authors: string;
  venue: string;
  year: string;
  /** Replace 'TODO' with a DOI or publication URL when available. */
  url: string;
  doi?: string;
}

export interface PublicationsSectionData {
  heading: string;
  subheading: string;
  linkLabel: string;
  items: PublicationItem[];
}

export const publicationsSection: PublicationsSectionData = {
  heading: 'Publications',
  subheading: 'Peer-reviewed articles, preprints, and conference outputs.',
  linkLabel: 'Read publication',
  items: [
    {
      id: 'todo-publication-placeholder',
      title: 'TODO',
      authors: 'TODO',
      venue: 'TODO',
      year: 'TODO',
      url: 'TODO'
    }
  ]
};

/**
 * Returns only real publications (excluding TODO placeholders).
 * When empty, the Publications section and its navbar link are hidden.
 */
export function getVisiblePublications(): PublicationItem[] {
  return publicationsSection.items.filter(
    (item) => !isTodo(item.title) && !isTodo(item.venue)
  );
}
