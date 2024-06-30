//import { expect, describe, test} from 'vitest'
import { render } from '@testing-library/svelte';
import { describe, it, expect } from 'vitest';
import TableView from '../components/TableView.svelte';


describe('TableView component', () => {
    it('should render a table element in the DOM', () => {
        const { container } = render(TableView);
        const table = container.querySelector('table');
        expect(table).toBeInTheDocument();
    });
});

