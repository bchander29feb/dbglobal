import { describe, it, expect } from 'vitest';
import { sum } from './utils';
import { render, screen } from '@testing-library/react';
import { Button } from './components/Button';

// -------------------------
// Sum Function Tests
// -------------------------
describe('Testing of sum function', () => {

  it('adds 80 + 90 correctly', () => {
    const a = 80;
    const b = 90;
    expect(sum(a, b)).toBe(170);  // Assertion
  });

});

// -------------------------
// Button Component Tests
// -------------------------
describe('Testing Button Component', () => {

  it('renders button with correct label', () => {
    render(<Button label="Hello button testing" />); // pass label
    const buttonText = screen.getByText('Hello button testing');
    expect(buttonText).toBeInTheDocument();       // Assertion
  });

});