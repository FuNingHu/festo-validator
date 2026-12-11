import { ApplicationNode } from '@universal-robots/contribution-api';

export interface FestoValidatorAppNode extends ApplicationNode {
  type: string;
  version: string;
  /** Four dropdown values. null means that dropdown is still on "- Select -". Index 0 is signal 1. */
  digitalOutputs: Array<string | null>;
}
