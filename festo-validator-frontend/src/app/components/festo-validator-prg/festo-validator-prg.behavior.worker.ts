/// <reference lib="webworker" />
import {
    AdvancedTranslatedProgramLabel,
    OptionalPromise,
    ProgramBehaviorAPI,
    ProgramBehaviors,
    registerProgramBehavior,
    ValidationResponse,
} from '@universal-robots/contribution-api';
import { FestoValidatorAppNode } from '../festo-validator-app/festo-validator-app.node';
import { FestoValidatorPrgNode } from './festo-validator-prg.node';

// Same type string as the application node factory.
const APPLICATION_NODE_TYPE = 'funh-festo-validator-festo-validator-app';
const SIGNAL_COUNT = 4;

/**
 * Read the four dropdown values saved on the application screen.
 * PolyScope calls the label and the validator when it checks this program node
 * (for example when the node is selected). Saving the application screen does not
 * refresh the program node by itself.
 */
async function loadOutputs(): Promise<Array<string | null>> {
    const api = new ProgramBehaviorAPI(self);
    const applicationNode = (await api.applicationService.getApplicationNode(APPLICATION_NODE_TYPE)) as FestoValidatorAppNode;
    const saved = applicationNode?.digitalOutputs ?? [];
    return Array.from({ length: SIGNAL_COUNT }, (_, index) => saved[index] || null);
}

/** Dropdowns that are still on the placeholder, named "signal 1" … "signal 4". */
function missingSignalNames(outputs: Array<string | null>): string[] {
    const names: string[] = [];
    outputs.forEach((value, index) => {
        if (!value) {
            names.push(`signal ${index + 1}`);
        }
    });
    return names;
}

/** Sentence shown on the node when one or more dropdowns are empty. */
function undefinedMessage(missing: string[]): string {
    if (missing.length === 1) {
        return `${missing[0]} is undefined`;
    }
    return `${missing.join(', ')} are undefined`;
}

// Text under the node in the program tree.
// All set:  en.json key "ready"    -> "All application set ready."
// Missing:  en.json key "undefined" -> "{{ message }}"
const createProgramNodeLabel = async (): Promise<AdvancedTranslatedProgramLabel> => {
    const missing = missingSignalNames(await loadOutputs());
    const status =
        missing.length === 0
            ? { type: 'secondary' as const, translationKey: 'program-node-labels.festo-validator-prg.ready' }
            : {
                  type: 'secondary' as const,
                  translationKey: 'program-node-labels.festo-validator-prg.undefined',
                  interpolateParams: { message: undefinedMessage(missing) },
              };

    return [
        {
            type: 'primary',
            translationKey: 'program-node-labels.festo-validator-prg.nodeTitle',
        },
        status,
    ];
};

const createProgramNode = (): OptionalPromise<FestoValidatorPrgNode> => ({
    type: 'funh-festo-validator-festo-validator-prg',
    version: '1.0.0',
    lockChildren: false,
    allowsChildren: false,
    parameters: {},
});

// Invalid when any dropdown is empty. errorMessageKey is the text PolyScope shows on the node.
const validate = async (): Promise<ValidationResponse> => {
    const missing = missingSignalNames(await loadOutputs());
    if (missing.length === 0) {
        return { isValid: true };
    }
    return { isValid: false, errorMessageKey: undefinedMessage(missing) };
};

const behaviors: ProgramBehaviors = {
    programNodeLabel: createProgramNodeLabel,
    factory: createProgramNode,
    validator: validate,
};

registerProgramBehavior(behaviors);
