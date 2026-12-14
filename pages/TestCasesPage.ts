import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class TestCasesPage extends BasePage {
    public readonly heading: Locator;
    public readonly testCaseTitles: Locator;

    constructor(page: Page) {
        super(page);

        this.heading = page.getByRole('heading', { name: 'Test Cases', exact: true });
        this.testCaseTitles = page.locator('.panel-group .panel-title');
    }

    testCaseTitle(number: number): Locator {
        // The trailing ":" keeps "Test Case 1" from also matching "Test Case 10"…"Test Case 19"
        return this.testCaseTitles.filter({ hasText: `Test Case ${number}:` });
    }

    /** Expands a test case and returns its list of steps. */
    async openTestCase(number: number): Promise<Locator> {
        // `has` resolves its selector inside the panel, so it can't reuse testCaseTitle() (which starts at .panel-group)
        const panel = this.page.locator('.panel', {
            has: this.page.locator('.panel-title', { hasText: `Test Case ${number}:` }),
        });
        // Click the link: the <h4> is block-level, so clicking its center would miss the collapse toggle
        await this.testCaseTitle(number).getByRole('link').click();
        return panel.locator('.list-group-item');
    }
}
