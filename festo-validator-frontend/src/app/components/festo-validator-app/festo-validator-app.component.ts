import { TranslateService } from '@ngx-translate/core';
import { first } from 'rxjs/operators';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, inject, Input, OnChanges, SimpleChanges } from '@angular/core';
import { ApplicationPresenterAPI, ApplicationPresenter, RobotSettings } from '@universal-robots/contribution-api';
import { FestoValidatorAppNode } from './festo-validator-app.node';

/** Choices for every dropdown. A name picked in one dropdown is hidden in the others. */
const DIGITAL_OUTPUTS = ['DO0', 'DO1', 'DO2', 'DO3', 'DO4', 'DO5', 'DO6', 'DO7'];

@Component({
    templateUrl: './festo-validator-app.component.html',
    styleUrls: ['./festo-validator-app.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: false
})
export class FestoValidatorAppComponent implements ApplicationPresenter, OnChanges {
    @Input() applicationAPI: ApplicationPresenterAPI;
    @Input() robotSettings: RobotSettings;
    @Input() applicationNode: FestoValidatorAppNode;

    protected readonly translateService = inject(TranslateService);
    protected readonly cd = inject(ChangeDetectorRef);

    /** Dropdown indexes. 0 is "signal 1", 3 is "signal 4". */
    readonly outputSlots = [0, 1, 2, 3];

    /**
     * Options for each dropdown. Stored here, not built in the template:
     * ur-dropdown loses the click if it receives a new array on every check.
     */
    optionLists: string[][] = [[], [], [], []];

    ngOnChanges(changes: SimpleChanges): void {
        // Generated language setup. Not part of the dropdown example.
        if (changes?.robotSettings) {
            if (!changes?.robotSettings?.currentValue) {
                return;
            }

            if (changes?.robotSettings?.isFirstChange()) {
                if (changes?.robotSettings?.currentValue) {
                    this.translateService.use(changes?.robotSettings?.currentValue?.language);
                }
                this.translateService.setDefaultLang('en');
            }

            this.translateService
                .use(changes?.robotSettings?.currentValue?.language)
                .pipe(first())
                .subscribe(() => {
                    this.cd.detectChanges();
                });
        }

        if (changes?.applicationNode) {
            this.rebuildOptions();
        }
    }

    /**
     * Value shown in one dropdown.
     * Return undefined when nothing is chosen. null does not show the "- Select -" placeholder.
     */
    selectedAt(index: number): string | undefined {
        return this.applicationNode?.digitalOutputs?.[index] || undefined;
    }

    /** Clear every dropdown back to the placeholder. */
    resetOutputs(): void {
        this.applicationNode.digitalOutputs = [null, null, null, null];
        this.rebuildOptions();
        this.saveNode();
    }

    onOutputChange(index: number, selection: unknown): void {
        if (!this.applicationNode.digitalOutputs) {
            this.applicationNode.digitalOutputs = [null, null, null, null];
        }
        this.applicationNode.digitalOutputs[index] = this.readSelection(selection);
        this.rebuildOptions();
        this.saveNode();
    }

    /** Rebuild the four lists so a chosen name disappears from the other dropdowns. */
    private rebuildOptions(): void {
        this.optionLists = this.outputSlots.map((index) => this.optionsFor(index));
    }

    private optionsFor(index: number): string[] {
        const usedByOthers = new Set<string>();
        for (const other of this.outputSlots) {
            if (other === index) {
                continue;
            }
            const selected = this.selectedAt(other);
            if (selected) {
                usedByOthers.add(selected);
            }
        }
        return DIGITAL_OUTPUTS.filter((name) => !usedByOthers.has(name));
    }

    /** ur-dropdown emits the chosen name, or sometimes { value: name }. */
    private readSelection(selection: unknown): string | null {
        if (typeof selection === 'string' && selection) {
            return selection;
        }
        if (selection && typeof selection === 'object' && 'value' in selection) {
            const value = (selection as { value?: unknown }).value;
            if (typeof value === 'string' && value) {
                return value;
            }
        }
        return null;
    }

    saveNode() {
        this.cd.detectChanges();
        this.applicationAPI.applicationNodeService.updateNode(this.applicationNode);
    }
}
