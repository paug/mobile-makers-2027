// Where each VISUAL FOUNDATIONS bullet of the design system README is shown. Unplaced bullets go to Shape, "More foundations".
export const LEADS = {
  colours: ['Colour', 'One theme', 'Fold shading', 'Tonal surfaces (M3 touch)'],
  typography: ['Type', 'Type motion'],
  spacing: ['Spacing', 'Layout rules'],
  shape: ['Corners', 'Fold scale', 'No fold on controls', 'Creases', 'Borders', 'Shadows', 'Backgrounds', 'Imagery', 'Origami motion', 'Motion (M3 Expressive touch)', 'Transparency/blur'],
  components: ['Cards', 'Text fields (M3 touch)', 'States'],
} as const;

export const PLACED: string[] = Object.values(LEADS).flat();
