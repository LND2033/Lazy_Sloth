import sectionSettings from './sections.json';

export interface SectionVisibility {
  published: boolean;
  initialState: 'hidden' | 'shown';
}

// This is an authoring setting, evaluated during the static build. Visibility
// never authorizes or records a form submission.
export function sectionVisibility(name: keyof typeof sectionSettings): SectionVisibility {
  const settings = sectionSettings[name];
  if (!settings || typeof settings.published !== 'boolean' ||
      !['hidden', 'shown'].includes(settings.initialState)) {
    throw new Error(`Invalid visibility settings for ${name}`);
  }
  return { published: settings.published, initialState: settings.initialState as SectionVisibility['initialState'] };
}
