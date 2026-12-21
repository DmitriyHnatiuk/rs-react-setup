import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

import { NEXT_BTN, PREV_BTN } from '../../helpers/variables';
import { Pagination } from './Pagination';

import styles from './Pagination.module.css';

type Props = {
  prev?: string | null;
  next?: string | null;
  totalPages?: number;
};

const renderAt = (url: string, { prev = '1', next = '1', totalPages = 5 }: Props = {}) =>
  render(
    <MemoryRouter initialEntries={[url]}>
      <Pagination prev={prev} next={next} totalPages={totalPages} />
    </MemoryRouter>,
  );

describe('Pagination', () => {
  it('hides when totalPages is 0', () => {
    const { container } = renderAt('/', {
      prev: null,
      next: null,
      totalPages: 0,
    });

    expect(container).toBeEmptyDOMElement();
  });

  it('hides when totalPages is 0', () => {
    const { container } = renderAt('/', {
      prev: null,
      next: null,
      totalPages: 0,
    });

    expect(container).toBeEmptyDOMElement();
  });

  it('disables prev/next when null', () => {
    renderAt('/?page=2&name=rick', { prev: null, next: null, totalPages: 5 });

    expect(screen.getByText('Page 2 of 5')).toBeInTheDocument();
    expect(screen.queryAllByRole('link')).toHaveLength(0);

    const prev = screen.getByText(PREV_BTN);
    const next = screen.getByText(NEXT_BTN);

    expect(prev).toBeInstanceOf(HTMLSpanElement);
    expect(next).toBeInstanceOf(HTMLSpanElement);
    expect(prev).toHaveClass(styles.disabled);
    expect(next).toHaveClass(styles.disabled);
  });

  it('builds links with page +-1 and name', () => {
    renderAt('/?page=2&name=rick');

    expect(screen.getByRole('link', { name: PREV_BTN })).toHaveAttribute(
      'href',
      '/?name=rick&page=1',
    );
    expect(screen.getByRole('link', { name: NEXT_BTN })).toHaveAttribute(
      'href',
      '/?name=rick&page=3',
    );
  });
});
