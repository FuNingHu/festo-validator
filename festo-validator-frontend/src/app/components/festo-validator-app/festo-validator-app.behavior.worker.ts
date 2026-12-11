/// <reference lib="webworker" />
import { ApplicationBehaviors, OptionalPromise, registerApplicationBehavior } from '@universal-robots/contribution-api';
import { FestoValidatorAppNode } from './festo-validator-app.node';

// Creates the saved application data. null in each slot means the dropdown shows "- Select -".
const createApplicationNode = (): OptionalPromise<FestoValidatorAppNode> => ({
    type: 'funh-festo-validator-festo-validator-app',
    version: '1.0.0',
    digitalOutputs: [null, null, null, null],
});

const behaviors: ApplicationBehaviors = {
    factory: createApplicationNode,
};

registerApplicationBehavior(behaviors);
