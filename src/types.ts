export interface MagicTrick {
  id: string;
  title: string;
  description: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  requiredItems: string[];
  setup: string;
  performanceSteps: string[];
  secretMethod: string;
  presentationTips: string;
  iconName?: string;
}
