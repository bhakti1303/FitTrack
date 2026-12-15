import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import FormInput from './FormInput';

describe('FormInput', () => {
  it('renders the label and calls onChange when typing', async () => {
    const handleChange = vi.fn();
    render(<FormInput label="Email address" value="" onChange={handleChange} />);

    const input = screen.getByLabelText('Email address');
    await userEvent.type(input, 'a');

    expect(handleChange).toHaveBeenCalled();
  });

  it('shows the error message only after the field is touched', () => {
    const { rerender } = render(
      <FormInput label="Email" value="" onChange={() => {}} error="Email is required." touched={false} />
    );
    expect(screen.queryByText('Email is required.')).not.toBeInTheDocument();

    rerender(
      <FormInput label="Email" value="" onChange={() => {}} error="Email is required." touched={true} />
    );
    expect(screen.getByText('Email is required.')).toBeInTheDocument();
  });
});