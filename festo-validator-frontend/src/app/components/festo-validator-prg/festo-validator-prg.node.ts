import { ProgramNode } from '@universal-robots/contribution-api';

export interface FestoValidatorPrgNode extends ProgramNode {
    type: string;
    parameters?: {
        [key: string]: unknown;
    };
    lockChildren?: boolean;
    allowsChildren?: boolean;
}
