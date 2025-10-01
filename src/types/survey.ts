/**
 * Core survey types based on the design document
 */

export interface SurveyModel {
  id: string;
  title: string;
  description: string;
  pages: PageModel[];
  logic: ConditionalLogic[];
  theme: ThemeConfig;
  languages: LanguageConfig[];
  status: 'draft' | 'published' | 'archived';
  createdAt: string;
  updatedAt: string;
}

export interface PageModel {
  id: string;
  name: string;
  title: string;
  questions: QuestionModel[];
}

export interface QuestionModel {
  id: string;
  type: QuestionType;
  name: string;
  title: string;
  isRequired?: boolean;
  choices?: ChoiceModel[];
  hasOther?: boolean;
  otherText?: string;
}

export interface ChoiceModel {
  value: string;
  text: string;
}

export interface ConditionalLogic {
  id: string;
  condition: string;
  action: 'show' | 'hide' | 'skip';
  targetQuestionId: string;
}

export interface ThemeConfig {
  id: string;
  name: string;
  colors: {
    primary: string;
    secondary: string;
    background: string;
    text: string;
    accent: string;
  };
  typography: {
    fontFamily: string;
    fontSize: {
      small: string;
      medium: string;
      large: string;
    };
  };
  spacing: {
    small: string;
    medium: string;
    large: string;
  };
  borderRadius: string;
  customCSS?: string;
  cssVariables: Record<string, string>;
}

export interface LanguageConfig {
  code: string;
  name: string;
  isDefault: boolean;
  translations: Record<string, string>;
}

export type QuestionType = 
  | 'text'
  | 'radiogroup' 
  | 'checkbox'
  | 'dropdown'
  | 'rating'
  | 'imagepicker'
  | 'nouislider'
  | 'matrix';

export interface SurveyResult {
  surveyId: string;
  responses: Record<string, any>;
  completedAt: Date;
  userId?: string;
  metadata: {
    timeSpent: number;
    dropOffPoint?: string;
    userAgent: string;
  };
}

// LocalStorage data models
export interface StoredSurvey {
  id: string;
  title: string;
  description: string;
  config: any; // SurveyJS configuration
  themeId: string;
  status: 'draft' | 'published';
  createdAt: string;
  updatedAt: string;
}

export interface StoredTheme {
  id: string;
  name: string;
  config: ThemeConfig;
  isDefault: boolean;
  createdAt: string;
}

export interface StoredResponse {
  id: string;
  surveyId: string;
  responses: Record<string, any>;
  completedAt: string;
  metadata: {
    timeSpent: number;
    userAgent: string;
  };
}