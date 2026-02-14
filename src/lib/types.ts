export interface StoryboardFrame {
  frameNumber: number;
  narrativeBeat: string;
  cinematicVisualDescription: string;
  shotTypeCameraLanguage: string;
  cameraMovementEnergy: string;
  lightingAtmosphere: string;
  colorPaletteControl: string;
  subjectCharacterAction: string;
  environmentTextureDetails: string;
  imageGenerationPrompt: string;
  videoGenerationPrompt: string;
}

export interface StoryboardResponse {
  frames: StoryboardFrame[];
  title: string;
  totalFrames: number;
}

export interface GenerationRequest {
  story: string;
  apiKey?: string;
}
